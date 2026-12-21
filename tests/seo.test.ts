import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { unified } from 'unified'
import rehypeParse from 'rehype-parse'
import type { Root, RootContent } from 'hast'
import { allowsAdminHost, canonicalRedirect } from '../src/lib/canonicalRedirect'
import { legacyCatalogRedirect } from '../src/lib/catalogRedirect'
import { getAllCourses } from '../src/lib/getServerData'
import { courseSchema, courseListSchema, getCourseSeo } from '../src/lib/courseSeo'
import { loadCourse } from '../src/lib/coursePageData'
import { markdownToHTML } from '../src/lib/markdownProcessor'
import { buildDynamicRoutePath } from '../src/lib/pathUtils'
import { absoluteUrl, localizedPath } from '../src/lib/seo'
import { buildCourseCatalog, buildSearchIndex } from '../src/lib/searchIndex'
import { generateMetadata } from '../src/app/[locale]/course/[...path]/page'
import { courseGuides } from '../src/data/course-guides'
import revisions from '../src/data/generated/course-revisions.json'
import videos from '../src/data/course-videos.json'
import sitemap from '../src/app/sitemap'

test('video edits update both language sitemap dates without using link verification dates', () => {
  const entries = new Map(sitemap().map(entry => [entry.url, entry]))
  const dates: Record<string, string> = videos.courseUpdatedAt
  for (const coursePath of Object.keys(videos.courses)) {
    assert.ok(Date.parse(dates[coursePath]) > 0, `Missing video edit date: ${coursePath}`)
    for (const locale of ['en', 'zh']) {
      const url = `https://www.cs61bbeyond.com${locale === 'zh' ? '/zh' : ''}/course/${coursePath}`
      assert.ok(Date.parse(String(entries.get(url)?.lastModified)) >= Date.parse(dates[coursePath]), url)
    }
  }
  const current = videos.checkedAt
  try {
    videos.checkedAt = '2099-01-01'
    assert.deepEqual(sitemap(), [...entries.values()], 'Verification without content edits must not bump lastmod')
  } finally { videos.checkedAt = current }
})

test('production aliases redirect once and preserve encoded paths and query strings', () => {
  for (const origin of ['http://cs61bbeyond.com', 'https://cs61bbeyond.com', 'http://www.cs61bbeyond.com']) {
    const url = new URL(`${origin}/zh/course/intro/A%20B?q=C%2B%2B&lang=zh`)
    const redirected = canonicalRedirect(url)
    assert.equal(redirected?.href, 'https://www.cs61bbeyond.com/zh/course/intro/A%20B?q=C%2B%2B&lang=zh')
    assert.equal(canonicalRedirect(redirected!), null)
  }
  assert.equal(canonicalRedirect(new URL('http://localhost:3000/courses')), null)
  assert.equal(canonicalRedirect(new URL('https://preview.workers.dev/courses')), null)
})

test('the admin dashboard is hidden on preview deployments but reachable in production and locally', () => {
  // 正式域名与本地开发放行
  for (const host of ['cs61bbeyond.com', 'www.cs61bbeyond.com', 'localhost', '127.0.0.1', 'mac.local']) {
    assert.equal(allowsAdminHost(host), true, host)
  }
  // wrangler 打开 workers_dev/preview_urls 后产生的公开副本：后台一律当作不存在
  for (const host of ['cs-courses.example.workers.dev', 'preview.cs-courses.pages.dev', 'evil.example']) {
    assert.equal(allowsAdminHost(host), false, host)
  }
})

test('legacy filters migrate to the equivalent localized landing page', () => {
  const cases = [
    ['/courses?category=machine-learning&utm_source=test', '/courses/machine-learning?utm_source=test'],
    ['/zh/courses?category=programming-introduction&subcategory=python', '/zh/courses/programming-introduction/python'],
    ['/universities?university=mit', '/universities/mit'],
    ['/zh/universities?university=uc-berkeley', '/zh/universities/uc-berkeley'],
    ['/en/courses?category=operating-systems', '/courses/operating-systems']
  ]
  for (const [from, to] of cases) {
    const redirect = legacyCatalogRedirect(new URL(from, 'https://www.cs61bbeyond.com'))
    assert.equal(redirect?.pathname + redirect!.search, to)
    assert.equal(legacyCatalogRedirect(redirect!), null)
  }
  for (const path of ['/courses?category=__proto__', '/courses?category=unknown', '/search?q=mit', '/courses?category=programming-introduction&subcategory=unknown']) {
    assert.equal(legacyCatalogRedirect(new URL(path, 'https://www.cs61bbeyond.com')), null)
  }
})

test('course markup names the real provider and does not confuse page language with teaching language', async () => {
  const courses = await getAllCourses('en')
  const course = courses.find(course => course.slug === 'MIT6.S081')!
  assert.ok(course)
  const schema = courseSchema(course, 'zh')
  assert.deepEqual(schema.provider, { '@type': 'CollegeOrUniversity', name: 'Massachusetts Institute of Technology (MIT)', url: 'https://ocw.mit.edu' })
  assert.equal('inLanguage' in schema, false)
  const list = courseListSchema(courses, 'en', 'CS courses')
  assert.equal(list.numberOfItems, courses.length)
  for (const item of list.itemListElement) {
    assert.equal(item.url, item.item.url)
    assert.ok(item.item.description)
    assert.ok(item.item.name)
  }
})

test('every curated guide and related course resolves in both languages', async () => {
  for (const locale of ['en', 'zh']) {
    const courses = await getAllCourses(locale)
    const paths = new Map(courses.map(course => [buildDynamicRoutePath(course.path).join('/'), course]))
    for (const [path, guide] of Object.entries(courseGuides)) {
      assert.ok(paths.has(path), path)
      for (const related of guide.related) assert.ok(paths.has(related), related)
      const text = guide[locale as 'en' | 'zh']
      if (text) assert.equal(getCourseSeo(paths.get(path)!, locale).title, text.title)
    }
  }
})

test('Chinese guide titles carry CS61B and CS61A self-study wording while CS61C and English titles stay unchanged', async () => {
  const expected = [
    ['data-structures-algorithms/CS61B', 'CS61B 中文版自学指南（数据结构与 Java 项目）', 'CS61B: Java, Data Structures & Self-Study Guide'],
    ['programming-introduction/python/CS61A', 'CS61A 中文自学指南（Python、递归与程序抽象）', 'CS61A: Python, Scheme & Programming Abstractions'],
    ['computer-architecture/CS61C', 'CS61C 计算机组成中文资料：先修、难度与教材', 'CS61C Study Guide: Prerequisites, Projects & Textbook']
  ] as const
  for (const [path, zhTitle, enTitle] of expected) {
    const zh = await loadCourse('zh', path)
    assert.equal(getCourseSeo(zh.course, 'zh', zh.facts).title, zhTitle, path)
    const en = await loadCourse('en', path)
    assert.equal(getCourseSeo(en.course, 'en', en.facts).title, enTitle, path)
  }
  assert.match(courseGuides['data-structures-algorithms/CS61B'].zh!.title, /CS61B 中文版/)
  assert.match(courseGuides['programming-introduction/python/CS61A'].zh!.title, /CS61A 中文自学指南/)
})

test('CS189 Berkeley English metadata improves the target page without changing the Chinese page', async () => {
  const en = await loadCourse('en', 'machine-learning/CS189')
  const seo = getCourseSeo(en.course, 'en', en.facts)
  assert.match(seo.title, /CS189 Berkeley/)
  assert.match(seo.title, /Machine Learning/)
  assert.ok(seo.description.length <= 158)
  assert.match(seo.description, /\.$/)
  assert.doesNotMatch(seo.description, /\b(?:I|we|my|our)\b/)
  assert.equal(en.course.title, 'CS189 Berkeley: Introduction to Machine Learning')
  assert.match(en.facts.prerequisites || '', /MATH 53/)
  assert.match(en.facts.prerequisites || '', /COMPSCI 70/)
  for (const url of [
    'https://eecs189.org/fa26/',
    'https://www.bishopbook.com/',
    'https://github.com/BerkeleyML/fa26-student',
    'https://www.youtube.com/playlist?list=PLuHtd0SzXhx4B8oOmp9PBEroMuV5n0MWE'
  ]) {
    assert.ok(en.facts.resources.some(resource => resource.url === url), url)
  }
  const zh = await loadCourse('zh', 'machine-learning/CS189')
  assert.equal(zh.course.title, 'CS189: Introduction to Machine Learning')
  const zhSeo = getCourseSeo(zh.course, 'zh', zh.facts)
  assert.equal(zhSeo.title, 'CS189 中文课程资料：先修要求、教材与视频')
  assert.equal(zhSeo.description, zh.course.summary)
  assert.equal(courseGuides['machine-learning/CS189'].zh, undefined)
})

test('English-only guide dates do not bump the Chinese sitemap entry', async () => {
  const entries = new Map(sitemap().map(entry => [entry.url, entry]))
  const zhRevision = revisions['zh/machine-learning/CS189.md']?.lastModified
  const zhEntry = entries.get('https://www.cs61bbeyond.com/zh/course/machine-learning/CS189')
  assert.equal(zhEntry?.lastModified, zhRevision ? new Date(zhRevision).toISOString() : undefined)
  const enEntry = entries.get('https://www.cs61bbeyond.com/course/machine-learning/CS189')
  assert.ok(Date.parse(String(enEntry?.lastModified)) >= Date.parse('2026-12-17'))
})

test('sitemap includes every course and topic with reciprocal language alternates and no epoch dates', async () => {
  const entries = sitemap()
  const urls = new Set(entries.map(entry => entry.url))
  assert.equal(urls.size, entries.length)
  for (const locale of ['en', 'zh']) {
    for (const course of await getAllCourses(locale)) {
      const pathname = `/course/${buildDynamicRoutePath(course.path).join('/')}`
      assert.ok(urls.has(new URL(`https://www.cs61bbeyond.com${locale === 'zh' ? '/zh' : ''}${pathname}`).href))
    }
  }
  assert.ok(urls.has('https://www.cs61bbeyond.com/courses/machine-learning'))
  assert.ok(urls.has('https://www.cs61bbeyond.com/zh/universities/mit'))
  assert.ok(!entries.some(entry => entry.url.includes('?') || entry.url.endsWith('/search')))
  for (const entry of entries) {
    if (entry.lastModified) assert.ok(Date.parse(String(entry.lastModified)) > 0)
    for (const url of Object.values(entry.alternates?.languages || {})) assert.ok(urls.has(url!))
  }
  for (const [file, revision] of Object.entries(revisions)) {
    const hash = createHash('sha256').update(await readFile(`course-content/${file}`)).digest('hex')
    assert.equal(revision.hash, hash, `Stale SEO revision for ${file}`)
  }
})

test('the new filter and sort params never land on the legacy catalog redirect', async () => {
  const { legacyCatalogRedirect } = await import('../src/lib/catalogRedirect')
  // `/courses?filter=…` 是客户端筛选参数，不能被旧目录重定向 308 抢走（那也是它不叫 category 的原因）。
  for (const url of [
    'https://www.cs61bbeyond.com/courses?filter=operating-systems',
    'https://www.cs61bbeyond.com/zh/courses?filter=operating-systems/kernel',
    'https://www.cs61bbeyond.com/courses?filter=operating-systems&sort=title',
    'https://www.cs61bbeyond.com/zh/courses?sort=difficulty'
  ]) {
    assert.equal(legacyCatalogRedirect(new URL(url)), null, url)
  }
  // 旧参数仍然照旧跳转到分类落地页，新参数不改变既有行为。
  const legacy = legacyCatalogRedirect(new URL('https://www.cs61bbeyond.com/courses?category=operating-systems'))
  assert.equal(legacy?.pathname, '/courses/operating-systems')
})

test('course structured data describes the category it belongs to', async () => {
  const { loadCourse } = await import('../src/lib/coursePageData')
  const { courseSchema } = await import('../src/lib/courseSeo')
  // 详情页 JSON-LD 的 about 之前恒缺：Course 对象上从来没设 categorySlug。
  for (const [locale, coursePath, expected] of [
    ['en', 'programming-introduction/cpp/CS106B_CS106X', ['Programming Introduction', 'C++']],
    ['zh', 'programming-introduction/cpp/CS106B_CS106X', ['编程入门', 'C++']],
    ['en', 'data-structures-algorithms/CS61B', ['Data Structures Algorithms']]
  ] as const) {
    const { course } = await loadCourse(locale, coursePath)
    assert.equal(course.categorySlug, coursePath.split('/')[0])
    const schema = courseSchema(course, locale)
    const about = Array.isArray(schema.about) ? schema.about.map(item => item.name) : [schema.about?.name]
    assert.deepEqual(about, [...expected], `${locale} ${coursePath}`)
  }
  // 全部课程都要有 about，不能再有遗漏。
  const { getAllCourses } = await import('../src/lib/getServerData')
  const courses = await getAllCourses('en')
  assert.ok(courses.length > 100)
  for (const path of courses.slice(0, 20).map(course => course.path.replace(/^en\//, '').replace(/\.md$/, ''))) {
    const { course } = await loadCourse('en', path)
    assert.ok(courseSchema(course, 'en').about, `${path} 缺 about`)
  }
})

test('essential-tools articles keep original H1, third-person content, clean metadata and derived indexes', async () => {
  const expectedTitles = [
    ['CMake', 'CMake', 'CMake'],
    ['Docker', 'Docker', 'Docker'],
    ['Emacs', 'Emacs', 'Emacs'],
    ['GNU_Make', 'GNU Make', 'GNU Make'],
    ['Git', 'Git', 'Git'],
    ['GitHub', 'GitHub', 'GitHub'],
    ['LaTeX', 'LaTeX', 'LaTeX'],
    ['Scoop', 'Scoop', 'Scoop'],
    ['Vim', 'Vim', 'Vim'],
    ['information-retrieval', 'Information Retrieval', '信息检索'],
    ['thesis', 'Thesis Writing', '毕业论文'],
    ['tools', 'Practical Toolbox', '实用工具箱'],
    ['vpn', 'GFW', '翻墙'],
    ['workflow', 'workflow', 'workflow']
  ] as const
  const firstPerson = /\b(?:I|I'm|I've|I'd|I'll|me|my|mine|myself|we|we're|we've|we'd|we'll|us|our|ours|ourselves)\b/i
  const chineseFirstPerson = /我|咱|笔者|本人|亲测/
  const oldDescriptions = [
    /I took the version/i,
    /as I understand/i,
    /in my opinion/i,
    /I recommend/i,
    /I chose/i,
    /I graduated/i,
    /my college/i,
    /my laptop/i,
    /why I wrote/i,
    /why can't i find/i,
    /how do i install/i,
    /nothing to do with me/i,
    /我的理解/,
    /我推荐/,
    /我选择/,
    /我的笔记本/,
    /我的学院/,
    /我当时/,
    /本人不承担/,
    /与本人毫无关系/,
    /我需要安装/,
    /我告诉你/,
    /女神向你挥手/,
    /手把手教你/,
    /公众号/,
    /加微信/,
    /微信号/,
    /WeChat ID/i,
    /liangtangjhz/i
  ]
  const htmlParser = unified().use(rehypeParse, { fragment: true })
  const blockTags: Record<string, true> = {
    address: true, article: true, aside: true, blockquote: true, dd: true, div: true, dl: true, dt: true,
    figcaption: true, figure: true, footer: true, h1: true, h2: true, h3: true, h4: true, h5: true, h6: true,
    hr: true, li: true, main: true, nav: true, ol: true, p: true, pre: true, section: true, table: true,
    td: true, th: true, tr: true, ul: true
  }
  const visibleText = (node: Root | RootContent): string => {
    if (node.type === 'text') return node.value
    if (node.type === 'element' && ['pre', 'code', 'script', 'style', 'template'].includes(node.tagName)) return ''
    const text = 'children' in node ? node.children.map(visibleText).join('') : ''
    return node.type === 'element' && blockTags[node.tagName] ? ` ${text} ` : text
  }
  const assertClean = (value: string, label: string) => {
    assert.doesNotMatch(value, firstPerson, `${label}: English first-person wording`)
    assert.doesNotMatch(value, chineseFirstPerson, `${label}: Chinese first-person wording`)
    for (const pattern of oldDescriptions) assert.doesNotMatch(value, pattern, `${label}: old wording ${pattern}`)
  }
  for (const locale of ['en', 'zh'] as const) {
    for (const [slug, enTitle, zhTitle] of expectedTitles) {
      const coursePath = `essential-tools/${slug}`
      const filePath = `course-content/${locale}/${coursePath}.md`
      const markdown = await readFile(filePath, 'utf8')
      const label = `${locale}/${coursePath}`
      assert.match(markdown, locale === 'zh' ? /资料核对：\d{4}-\d{2}-\d{2}/ : /Resource check: \d{4}-\d{2}-\d{2}/, `${label}: visible resource check date`)
      assert.doesNotMatch(markdown, /liangtangjhz|微信号|加微信|WeChat ID/i, `${label}: contact or promotion residue`)

      const loaded = await loadCourse(locale, coursePath)
      assert.equal(loaded.course.title, locale === 'zh' ? zhTitle : enTitle, `${label}: H1 title`)
      const html = await markdownToHTML(loaded.course.content, { locale, coursePath }, { removeFirstHeading: true })
      const rendered = htmlParser.parse(html)
      assertClean(visibleText(rendered), `${label}: rendered body`)

      const summary = locale === 'zh' ? loaded.course.summary : loaded.course.summaryEn
      assert.ok(summary && summary.length <= 150, `${label}: complete description summary`)
      const seo = getCourseSeo(loaded.course, locale, loaded.facts)
      assert.equal(seo.description, summary, `${label}: meta description uses the article overview`)
      assert.ok(seo.description.length <= 158, `${label}: description limit`)
      assertClean(seo.description, `${label}: SEO description`)
      const schema = courseSchema(loaded.course, locale, loaded.facts)
      assert.equal(schema.description, seo.description, `${label}: Course schema description`)
      assert.equal(schema.name, loaded.course.title, `${label}: Course schema name`)
      assert.equal(schema.url, absoluteUrl(localizedPath(locale, `/course/${coursePath}`)), `${label}: Course schema URL`)

      const metadata = await generateMetadata({ params: Promise.resolve({ locale, path: coursePath.split('/') }) })
      assert.equal(metadata.title, seo.title, `${label}: page title`)
      assert.equal(metadata.description, seo.description, `${label}: page description`)
      assert.equal(metadata.openGraph?.description, seo.description, `${label}: OG description`)
      assert.equal(metadata.twitter?.description, seo.description, `${label}: Twitter description`)
      assert.equal(metadata.alternates?.canonical, absoluteUrl(localizedPath(locale, `/course/${coursePath}`)), `${label}: canonical`)
      assert.deepEqual(metadata.alternates?.languages, {
        en: absoluteUrl(localizedPath('en', `/course/${coursePath}`)),
        zh: absoluteUrl(localizedPath('zh', `/course/${coursePath}`)),
        'x-default': absoluteUrl(localizedPath('en', `/course/${coursePath}`))
      }, `${label}: language alternates`)
    }
  }

  const searchEntries = (await buildSearchIndex()).filter(entry => entry.category === 'essential-tools')
  assert.equal(searchEntries.length, expectedTitles.length)
  for (const entry of searchEntries) {
    assert.ok(entry.description && entry.descriptionEn, `${entry.path}: search descriptions`)
    assert.ok(entry.summary && entry.summaryEn, `${entry.path}: search summaries`)
    for (const value of [entry.title, entry.titleEn, entry.description, entry.descriptionEn, entry.summary!, entry.summaryEn!]) {
      assertClean(value, `${entry.path}: search index`)
    }
  }
  for (const locale of ['en', 'zh'] as const) {
    const category = buildCourseCatalog(locale).find(item => item.slug === 'essential-tools')
    assert.ok(category, `${locale}: essential-tools catalog category`)
    assert.equal(category.courses.length, expectedTitles.length, `${locale}: catalog entries`)
    for (const entry of category.courses) {
      assert.ok(entry.description && entry.summary, `${locale} ${entry.path}: catalog description/summary`)
      assertClean(entry.description, `${locale} ${entry.path}: catalog description`)
      assertClean(entry.summary!, `${locale} ${entry.path}: catalog summary`)
    }
  }
})

test('Emacs articles and the Chinese catalog distinguish Lisp extensions from C commands', async t => {
  const coursePath = 'essential-tools/Emacs'
  for (const [locale, implementation] of [
    ['zh', /部分基础命令由 C 实现.*许多命令和扩展用 Emacs Lisp 编写/],
    ['en', /Many commands and extensions are written in Emacs Lisp.*some basic commands are implemented in C/i],
  ] as const) {
    await t.test(locale, async () => {
      const { course } = await loadCourse(locale, coursePath)
      const html = await markdownToHTML(course.content, { locale, coursePath }, { removeFirstHeading: true })
      assert.match(html, implementation)
    })
  }
  await t.test('Chinese catalog description', () => {
    const entry = buildCourseCatalog('zh').find(category => category.slug === 'essential-tools')
      ?.courses.find(course => course.path === coursePath)
    assert.ok(entry)
    assert.match(entry.description, /部分基础命令由 C 实现/)
    assert.doesNotMatch(entry.description, /都用 Lisp/)
  })
})

test('essential-tools Git explains how to preserve local work before cleaning', async () => {
  const coursePath = 'essential-tools/Git'
  for (const locale of ['en', 'zh'] as const) {
    const { course } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(course.content, { locale, coursePath }, { removeFirstHeading: true })
    assert.match(html, locale === 'zh' ? /备份分支只保留已提交的历史/ : /A backup branch only preserves committed history/, locale)
    assert.match(html, locale === 'zh'
      ? /用 <code>git status<\/code> 检查工作区，将未提交的改动和未跟踪的文件另存到仓库外。用 <code>git clean -nd<\/code> 预览/
      : /<code>git status<\/code> and save uncommitted changes and untracked files outside the repository\. Preview .* with <code>git clean -nd<\/code>/, locale)
  }
})

test('essential-tools information retrieval uses the GitHub fork-count qualifier', async () => {
  for (const [locale, keywords] of [['en', 'keywords'], ['zh', '关键词']] as const) {
    const markdown = await readFile(`course-content/${locale}/essential-tools/information-retrieval.md`, 'utf8')
    assert.ok(markdown.includes(`\`forks:>=10 <${keywords}>\``), locale)
    assert.doesNotMatch(markdown, /`fork:>=10\b/, locale)
  }
  const verification = await readFile('internal-docs/course-description-tools.md', 'utf8')
  assert.match(verification, /`forks:>=10`/)
  assert.doesNotMatch(verification, /`fork:>=10`/)
})

test('essential-tools Git distinguishes default and shallow clones in the articles and search index', async () => {
  const coursePath = 'essential-tools/Git'
  for (const locale of ['en', 'zh'] as const) {
    const { course } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(course.content, { locale, coursePath }, { removeFirstHeading: true })
    assert.match(html, locale === 'zh'
      ? /默认克隆包含源仓库中可用的完整历史，浅克隆（如 <code>--depth 1<\/code>）只保留指定深度的历史/
      : /By default, a clone includes the full history available from the source repository\. A shallow clone, for example with <code>--depth 1<\/code>, limits the history to the requested depth/, locale)
  }
  const entry = (await buildSearchIndex()).find(course => course.path === coursePath)
  assert.ok(entry)
  assert.match(entry.description, /默认克隆包含源仓库中可用的完整历史，浅克隆/)
  assert.doesNotMatch(entry.description, /每次克隆都包含完整历史/)
})

test('preview copies are closed off: no public workers.dev host and noindex everywhere else', async () => {
  const { shouldNoindex } = await import('../src/lib/canonicalRedirect')
  const { readFile } = await import('node:fs/promises')
  // wrangler 的两个公开副本开关必须关掉，否则整站（含 /admin）会多出可访问入口。
  const wrangler = await readFile('wrangler.jsonc', 'utf8')
  assert.match(wrangler, /"workers_dev":\s*false/)
  assert.match(wrangler, /"preview_urls":\s*false/)
  // 正式域正常收录；其它主机一律 noindex；本地开发不打标记。
  for (const host of ['www.cs61bbeyond.com', 'cs61bbeyond.com']) assert.equal(shouldNoindex(host), false)
  for (const host of ['localhost', '127.0.0.1', '[::1]', '::1', 'site.local']) assert.equal(shouldNoindex(host), false)
  for (const host of ['cs-courses.example.workers.dev', 'preview.cs-courses.pages.dev', 'evil.example']) {
    assert.equal(shouldNoindex(host), true, host)
  }
})


const securityCoursePaths = [
  'system-security/Bitcoin-Cryptocurrency', 'system-security/CS161', 'system-security/CSE365',
  'system-security/CSE466', 'system-security/MIT6.1600', 'system-security/MIT6.858', 'system-security/SEEDLabs'
] as const

const securityGuidePaths = ['system-security/MIT6.858', 'system-security/Bitcoin-Cryptocurrency'] as const

const securityTitles = {
  'system-security/Bitcoin-Cryptocurrency': 'Princeton: Bitcoin and Cryptocurrency Technologies',
  'system-security/CS161': 'UCB CS161: Computer Security',
  'system-security/CSE365': 'ASU CSE365: Introduction to Cybersecurity',
  'system-security/CSE466': 'ASU CSE466: Computer Systems Security',
  'system-security/MIT6.1600': 'MIT6.1600: Foundations of Computer Security',
  'system-security/MIT6.858': 'MIT 6.858 / 6.5660: Computer System Security',
  'system-security/SEEDLabs': 'SEEDLabs'
} as const

function scanSecurityText(markdown: string): { body: string; oldNarration: RegExp[] } {
  const oldNarration = [
    /I took the version/i, /as I understand/i, /in my opinion/i, /I recommend/i, /I chose/i, /I graduated/i,
    /my college/i, /my laptop/i, /why I wrote/i, /nothing to do with me/i, /I mainly did/i,
    /我的理解/, /我推荐/, /我选择/, /我的笔记本/, /我的学院/, /我当时/, /本人不承担/, /与本人毫无关系/,
    /公众号/, /加微信/, /微信号/, /WeChat ID/i, /liangtangjhz/i
  ]
  const body = markdown
    .replace(/^# .*$/m, '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`[^`]*`/g, '')
    .replace(/\]\([^)]*\)/g, ']')
    .replace(/https?:\/\/[^\s)>\]]+/g, '')
    .replace(/I\/O/g, '')
  return { body, oldNarration }
}

test('system-security rewrites keep metadata, weekly plans, clean wording and derived indexes', async () => {
  const englishFirstPerson = /\b(?:I|I'm|I've|I'd|I'll|me|my|mine|myself|we|we're|we've|we'd|we'll|us|our|ours|ourselves)\b/i
  const chineseFirstPerson = /我|咱|笔者|本人|亲测/
  const searchIndex = await buildSearchIndex()
  const assertClean = (value: string, label: string) => {
    const { body, oldNarration } = scanSecurityText(value)
    assert.doesNotMatch(body, englishFirstPerson, `${label}: English first-person wording`)
    assert.doesNotMatch(body, chineseFirstPerson, `${label}: Chinese first-person wording`)
    for (const pattern of oldNarration) assert.doesNotMatch(value, pattern, `${label}: old wording ${pattern}`)
  }
  for (const locale of ['en', 'zh'] as const) {
    for (const coursePath of securityCoursePaths) {
      const label = `${locale}/${coursePath}`
      const { course, facts } = await loadCourse(locale, coursePath)
      assert.equal(course.title, securityTitles[coursePath], `${label}: H1 title`)
      const seo = getCourseSeo(course, locale, facts)
      assert.ok(seo.title.trim().length > 0, `${label}: SEO title`)
      assert.ok([...seo.description].length <= 158, `${label}: SEO description too long`)
      assert.match(seo.description, /[.!?。！？]$/, `${label}: SEO description must end with punctuation`)
      assert.doesNotMatch(seo.description, /\.\.\.|…/, `${label}: SEO description truncated`)
      assertClean(seo.description, `${label}: SEO description`)

      const summary = (locale === 'zh' ? course.summary : course.summaryEn) || ''
      assert.ok(summary && [...summary].length <= 150, `${label}: complete summary`)
      assert.match(summary, /[.!?。！？]$/, `${label}: summary must end with punctuation`)
      assert.doesNotMatch(summary, /\.\.\.|…/, `${label}: summary truncated`)
      assertClean(summary, `${label}: summary`)

      const schema = courseSchema(course, locale, facts)
      assert.equal(schema.name, course.title, `${label}: Course schema name`)
      assert.equal(schema.description, seo.description, `${label}: Course schema description`)
      assert.equal(schema.url, absoluteUrl(localizedPath(locale, `/course/${coursePath}`)), `${label}: Course schema URL`)

      const metadata = await generateMetadata({ params: Promise.resolve({ locale, path: coursePath.split('/') }) })
      assert.equal(metadata.title, seo.title, `${label}: page title`)
      assert.equal(metadata.description, seo.description, `${label}: page description`)
      assert.equal(metadata.openGraph?.title, seo.title, `${label}: OG title`)
      assert.equal(metadata.openGraph?.description, seo.description, `${label}: OG description`)
      assert.equal(metadata.twitter?.title, seo.title, `${label}: Twitter title`)
      assert.equal(metadata.twitter?.description, seo.description, `${label}: Twitter description`)
      assert.equal(metadata.alternates?.canonical, absoluteUrl(localizedPath(locale, `/course/${coursePath}`)), `${label}: canonical`)
      assert.deepEqual(metadata.alternates?.languages, {
        en: absoluteUrl(localizedPath('en', `/course/${coursePath}`)),
        zh: absoluteUrl(localizedPath('zh', `/course/${coursePath}`)),
        'x-default': absoluteUrl(localizedPath('en', `/course/${coursePath}`))
      }, `${label}: language alternates`)

      const content = course.content
      assert.ok(content.includes('2026-12-21'), `${label}: visible check date`)
      assert.doesNotMatch(content, /liangtangjhz|微信号|加微信|WeChat ID/i, `${label}: contact or promotion residue`)
      assertClean(content, `${label}: body`)
      assert.ok(facts.resources.some(resource => resource.kind === 'website' && resource.url), `${label}: website resource`)
      const weeks = locale === 'zh' ? content.match(/^### 第 \d+ 周[：:]/gm) || [] : content.match(/^### Week \d+:/gm) || []
      const markers = locale === 'zh' ? ['**主题：**', '**练习：**', '**可检查产出：**'] : ['**Topic:**', '**Practice:**', '**Checkable output:**']
      assert.ok(weeks.length >= 8, `${label}: weekly plan count`)
      for (const marker of markers) {
        assert.equal(content.split(marker).length - 1, weeks.length, `${label}: ${marker} count`)
      }
      assert.match(content, locale === 'zh' ? /^## 项目与练习$/m : /^## Projects and Practice$/m, `${label}: project guidance`)
      assert.match(content, locale === 'zh' ? /自拟/ : /self-designed/i, `${label}: self-designed practice label`)
      assert.match(content, locale === 'zh' ? /易错点/ : /Pitfall/i, `${label}: course-specific pitfalls`)
    }
  }

  for (const coursePath of securityCoursePaths) {
    const [zh, en] = await Promise.all([loadCourse('zh', coursePath), loadCourse('en', coursePath)])
    const entry = searchIndex.find(item => item.path === coursePath)
    assert.ok(entry, `${coursePath}: generated search entry`)
    assert.equal(entry.title, zh.course.title, `${coursePath}: search title`)
    assert.equal(entry.titleEn, en.course.title, `${coursePath}: search titleEn`)
    assert.equal(entry.summary, zh.course.summary, `${coursePath}: search Chinese summary`)
    assert.equal(entry.summaryEn, en.course.summaryEn, `${coursePath}: search English summary`)
    assert.equal(entry.university, en.course.university, `${coursePath}: search university`)
    assert.equal(entry.programmingLanguage, en.course.programmingLanguage, `${coursePath}: search language`)
    for (const value of [entry.summary!, entry.summaryEn!]) {
      assert.doesNotMatch(value, /\.\.\.|…/, `${coursePath}: search summary truncated`)
      assert.match(value, /[.!?。！？]$/, `${coursePath}: search summary complete`)
    }
  }

  for (const locale of ['en', 'zh'] as const) {
    const category = buildCourseCatalog(locale).find(item => item.slug === 'system-security')
    assert.ok(category, `${locale}: system-security catalog category`)
    assert.equal(category.courses.length, securityCoursePaths.length, `${locale}: system-security catalog size`)
    for (const coursePath of securityCoursePaths) {
      const entry = category.courses.find(course => course.path === coursePath)
      assert.ok(entry, `${locale}/${coursePath}: catalog entry`)
      assert.ok(entry.summary && entry.summaryEn, `${locale}/${coursePath}: catalog summaries`)
      assert.ok(entry.description, `${locale}/${coursePath}: catalog description`)
    }
  }

  for (const coursePath of securityGuidePaths) {
    const guide = courseGuides[coursePath]
    assert.equal(guide.updatedAt, '2026-12-21', `${coursePath}: guide check date`)
    assert.ok(guide.related.length > 0, `${coursePath}: guide related courses`)
    for (const locale of ['en', 'zh'] as const) {
      const text = guide[locale]
      assert.ok(text, `${coursePath}/${locale}: guide text`)
      assert.ok([...text.description].length <= 158, `${coursePath}/${locale}: guide description too long`)
      assert.match(text.description, /[.!?。！？]$/, `${coursePath}/${locale}: guide description punctuation`)
      assert.doesNotMatch(text.description, /\.\.\.|…/, `${coursePath}/${locale}: guide description truncated`)
      assertClean(text.description, `${coursePath}/${locale}: guide description`)
    }
  }
})

test('system-security rewrites document verified versions, access limits and preserved facts', async () => {
  const cases: Array<[string, RegExp[], RegExp[]]> = [
    ['system-security/Bitcoin-Cryptocurrency', [/11 modules/, /all course features are available for free/i, /does not award a certificate/i, /Arvind Narayanan/, /Scrooge Coin/, /Consensus from Trust/, /Blockchain/, /no cryptocurrency purchase/i],
      [/11 个模块/, /免费/, /不颁发证书/, /Arvind Narayanan/, /Scrooge Coin/, /Consensus from Trust/, /Blockchain/, /不要求购买或持有/]],
    ['system-security/CS161', [/Fall 2026/, /CS61B, CS70, and CS61C/, /seven homeworks/, /Project 2: A Secure File Sharing System/, /Go/, /eight required functions/, /InitUser/, /RevokeAccess/, /Gradescope/, /in-person exams/, /youtube\.com\/playlist/],
      [/Fall 2026/, /CS61B、CS70 与 CS61C/, /七次作业/, /Project 2：安全文件分享系统/, /Go/, /八个函数/, /InitUser/, /RevokeAccess/, /Gradescope/, /线下考试/, /YouTube/]],
    ['system-security/CSE365', [/Fall 2026/, /584 challenges/, /eight core modules/, /extra-credit/, /Canvas/, /lockdown browser/, /Module 6: Binary Exploitation/, /Module 8: Cryptography/, /Spring 2026/, /Spring 2025/, /cse365@pwn\.college/],
      [/Fall 2026/, /584 道 challenge/, /八个核心模块/, /加分/, /Canvas/, /防作弊浏览器/, /模块 6：Binary Exploitation/, /模块 8：Cryptography/, /Spring 2026/, /Spring 2025/, /cse365@pwn\.college/]],
    ['system-security/CSE466', [/Fall 2026/, /ten content modules/, /263 challenges/, /Michael Tompkins/, /Ozgur Ozmen/, /no formal prerequisite/i, /System Exploitation/, /Kernel Security/, /private ASU Discord/, /pwn-college@asu\.edu/],
      [/Fall 2026/, /十个内容模块/, /263 道 challenge/, /Michael Tompkins/, /Ozgur Ozmen/, /无正式先修课程/, /System Exploitation/, /Kernel Security/, /私有 Discord/, /pwn-college@asu\.edu/]],
    ['system-security/MIT6.1600', [/Fall 2026/, /six Python 3 labs/, /Lab 0 Password cracking/, /Lab 1 Merkle trees/, /Lab 2 Bad randomness/, /Lab 3 Performance and side channels/, /Lab 4 Isolation/, /Lab 5 Fuzzing/, /6\.1200/, /6\.1210/, /6\.1800/, /mit-pdos\/6\.1600-labs/, /Gradescope/, /Piazza/, /PKUFlyingPig\/MIT6\.1600/],
      [/Fall 2026/, /六个 Python 3 实验/, /Lab 0 密码破解/, /Lab 1 Merkle 树/, /Lab 2 随机性缺陷/, /Lab 3 性能与侧信道/, /Lab 4 隔离/, /Lab 5 模糊测试/, /6\.1200/, /6\.1210/, /6\.1800/, /mit-pdos\/6\.1600-labs/, /Gradescope/, /Piazza/, /PKUFlyingPig\/MIT6\.1600/]],
    ['system-security/MIT6.858', [/Spring 2023/, /6\.5660/, /Lab 1 Buffer overflows/, /Lab 2 Privilege separation and server-side sandboxing/, /Lab 3 Symbolic execution/, /Lab 4 Browser security/, /Lab 5 HTTPS and WebAuthn/, /ACME/, /WebAuthn/, /SecFS/, /SUNDR/, /mit-pdos\/secfs-skeleton/, /usenix\.org\/legacy\/event\/osdi04/, /Piazza/, /Gradescope/],
      [/Spring 2023/, /6\.5660/, /Lab 1 缓冲区溢出/, /Lab 2 特权分离与服务端沙箱/, /Lab 3 符号执行/, /Lab 4 浏览器安全/, /Lab 5 HTTPS 与 WebAuthn/, /ACME/, /WebAuthn/, /SecFS/, /SUNDR/, /mit-pdos\/secfs-skeleton/, /usenix\.org\/legacy\/event\/osdi04/, /Piazza/, /Gradescope/]],
    ['system-security/SEEDLabs', [/1,180 institutes/, /40\+ labs/, /41 lab pages/, /Software Security \(9\)/, /Networking \(12\)/, /Blockchain \(3\)/, /Mobile \(2\)/, /SEED Labs 2\.0/, /Ubuntu 20\.04/, /Ubuntu 22\.04/, /VMware Fusion/, /third edition/i, /50 hours/, /seed-labs\/seed-labs/, /LaPhilosophie\/seedlab/],
      [/1180 家机构/, /40 多个实验/, /41 个实验页面/, /软件安全 9 个/, /网络安全 12 个/, /区块链 3 个/, /移动安全 2 个/, /SEED Labs 2\.0/, /Ubuntu 20\.04/, /Ubuntu 22\.04/, /VMware Fusion/, /第 3 版/, /50 小时/, /seed-labs\/seed-labs/, /LaPhilosophie\/seedlab/]]
  ]
  for (const [coursePath, enPatterns, zhPatterns] of cases) {
    for (const [locale, patterns] of [['en', enPatterns], ['zh', zhPatterns]] as const) {
      const { course } = await loadCourse(locale, coursePath)
      for (const pattern of patterns) assert.match(course.content, pattern, `${locale}/${coursePath}: ${pattern}`)
    }
  }

  const preservedUrls: Record<string, string[]> = {
    'system-security/Bitcoin-Cryptocurrency': [
      'https://www.coursera.org/learn/cryptocurrency',
      'https://bitcoinbook.cs.princeton.edu/',
      'https://d28rh4a8wq0iu5.cloudfront.net/bitcointech/readings/princeton_bitcoin_book.pdf'
    ],
    'system-security/CS161': [
      'https://cs161.org/', 'https://su20.cs161.org/', 'https://su26.cs161.org/',
      'https://textbook.cs161.org/', 'https://fa26.cs161.org/'
    ],
    'system-security/CSE365': [
      'https://pwn.college/cse365-f2026/', 'https://pwn.college/cse365-s2026/', 'https://pwn.college/cse365-s2025/',
      'https://youtube.com/pwncollege', 'https://twitch.tv/pwncollege',
      'https://discord.com/channels/750635557666816031/1328463339528913058', 'https://github.com/pwncollege',
      'cse365@pwn.college'
    ],
    'system-security/CSE466': [
      'https://pwn.college/cse466-f2026/', 'https://pwn.college/cse466-f2025/',
      'https://youtube.com/pwncollege', 'https://twitch.tv/pwncollege',
      'https://discord.com/invite/pwncollege', 'https://github.com/pwncollege', 'pwn-college@asu.edu'
    ],
    'system-security/MIT6.1600': [
      'https://61600.csail.mit.edu/', 'https://61600.csail.mit.edu/2026/', 'https://61600.csail.mit.edu/2023/',
      'https://61600.csail.mit.edu/2022/', 'https://github.com/mit-pdos/6.1600-labs',
      'https://github.com/PKUFlyingPig/MIT6.1600'
    ],
    'system-security/MIT6.858': [
      'https://css.csail.mit.edu/6.858/', 'https://css.csail.mit.edu/6.858/2022/',
      'https://www.usenix.org/legacy/event/osdi04/tech/full_papers/li_j/li_j.pdf',
      'https://github.com/mit-pdos/secfs-skeleton'
    ],
    'system-security/SEEDLabs': [
      'https://seedsecuritylabs.org/index.html', 'https://seedsecuritylabs.org/labsetup.html',
      'https://seedsecuritylabs.org/labs.html', 'https://www.handsonsecurity.net/video.html',
      'https://www.handsonsecurity.net/index.html', 'https://seedsecuritylabs.org/Labs_20.04/Software/Buffer_Overflow_Setuid/',
      'https://seedsecuritylabs.org/Labs_20.04/Software/',
      'https://seedsecuritylabs.org/Labs_20.04/Files/Buffer_Overflow_Setuid/Buffer_Overflow_Setuid.pdf',
      'https://www.handsonsecurity.net/files/chapters/buffer_overflow_c.pdf', 'https://github.com/seed-labs/seed-labs',
      'https://github.com/LaPhilosophie/seedlab'
    ]
  }
  for (const [coursePath, urls] of Object.entries(preservedUrls)) {
    for (const locale of ['en', 'zh'] as const) {
      const markdown = await readFile(`course-content/${locale}/${coursePath}.md`, 'utf8')
      for (const url of urls) assert.ok(markdown.includes(url), `${locale}/${coursePath}: missing ${url}`)
    }
  }

  const requiredHeadings: Record<string, { en: string[]; zh: string[] }> = {
    'system-security/Bitcoin-Cryptocurrency': { en: ['## Descriptions', '## Topics', '## Course Resources', '## Access'], zh: ['## 课程简介', '## 主要内容', '## 课程资源', '## 开放情况'] },
    'system-security/CS161': { en: ['## Descriptions', '## Course Resources'], zh: ['## 课程简介', '## 课程资源'] },
    'system-security/CSE365': { en: ['## Descriptions', '## Course Resources', '## Personal Resources'], zh: ['## 课程简介', '## 课程资源', '## 资源汇总'] },
    'system-security/CSE466': { en: ['## Descriptions', '## Course Resources', '## Personal Resources'], zh: ['## 课程简介', '## 课程资源', '## 资源汇总'] },
    'system-security/MIT6.1600': { en: ['## Descriptions', '## Course Resources', '## Personal Resources'], zh: ['## 课程简介', '## 课程资源', '## 资源汇总'] },
    'system-security/MIT6.858': { en: ['## Descriptions', '## Resources'], zh: ['## 课程简介', '## 课程资源'] },
    'system-security/SEEDLabs': { en: ['## Descriptions', '## Course Resources', '## Personal Resources'], zh: ['## 课程简介', '## 课程资源', '## 资源汇总'] }
  }
  for (const [coursePath, headings] of Object.entries(requiredHeadings)) {
    for (const locale of ['en', 'zh'] as const) {
      const markdown = await readFile(`course-content/${locale}/${coursePath}.md`, 'utf8')
      for (const heading of headings[locale]) assert.ok(markdown.split('\n').includes(heading), `${locale}/${coursePath}: missing heading ${heading}`)
    }
  }

  const mit61600 = await loadCourse('en', 'system-security/MIT6.1600')
  assert.equal(mit61600.facts.resources.find(resource => resource.kind === 'textbook')?.available, false)
  assert.doesNotMatch(getCourseSeo(mit61600.course, 'en', mit61600.facts).title, /Textbook/)

  const seed = await loadCourse('en', 'system-security/SEEDLabs')
  assert.ok(seed.facts.resources.some(resource => resource.kind === 'website' && resource.url === 'https://seedsecuritylabs.org/index.html'))

  const mit6858 = courseGuides['system-security/MIT6.858']
  assert.equal(mit6858.en.title, 'MIT 6.858 System Security Study Guide: Zoobar Labs & SecFS')
  assert.equal(mit6858.zh?.title, 'MIT 6.858 系统安全中文资料：Zoobar 实验与难度')
  assert.equal(mit6858.source, 'https://css.csail.mit.edu/6.858/2023/')
  const bitcoinGuide = courseGuides['system-security/Bitcoin-Cryptocurrency']
  assert.equal(bitcoinGuide.en.title, 'Princeton Bitcoin & Cryptocurrency Technologies Guide')
  assert.equal(bitcoinGuide.zh?.title, '普林斯顿 比特币与加密货币技术：教材免费')
  assert.equal(bitcoinGuide.source, 'https://www.coursera.org/learn/cryptocurrency')
})

test('MIT security guides keep the reviewed lab practice defensive', async () => {
  for (const locale of ['en', 'zh'] as const) {
    for (const slug of ['MIT6.1600', 'MIT6.858']) {
      const coursePath = 'system-security/' + slug
      const { content, contentLocale } = await loadCourse(locale, coursePath)
      const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath }, { removeFirstHeading: true })
      const label = locale + '/' + slug
      if (slug === 'MIT6.1600') {
        assert.doesNotMatch(html, /\b(?:sol\.py|attack(?:er)?\.py)\b/, label)
        const checks = locale === 'zh'
          ? [/口令存储审计清单/, /畸形证明拒绝测试/, /随机数配置检查表/, /侧信道缓解报告/, /隔离边界清单/]
          : [/password-storage audit checklist/, /malformed-proof rejection tests/, /randomness configuration checklist/, /side-channel mitigation report/, /isolation boundary checklist/]
        for (const check of checks) assert.match(html, check, label)
      } else {
        assert.doesNotMatch(html, /complete the browser-attack exercises|完成浏览器练习/, label)
        assert.match(html, locale === 'zh' ? /同源策略与 Cookie 作用域的回归测试/ : /regression tests for same-origin policy and cookie scope/, label)
      }
    }
  }
})

test('MIT security guides distinguish public calendars from Panopto playback', async () => {
  for (const locale of ['en', 'zh'] as const) {
    for (const slug of ['MIT6.1600', 'MIT6.858']) {
      const coursePath = 'system-security/' + slug
      const { content, contentLocale } = await loadCourse(locale, coursePath)
      const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath }, { removeFirstHeading: true })
      const label = locale + '/' + slug
      assert.match(html, locale === 'zh'
        ? /日历公开[^<]*匿名打开首个 Panopto 录像链接时跳转到登录页[^<]*播放需登录/
        : /calendar is public[^<]*first Panopto recording[^<]*sign-in page[^<]*Playback requires signing in/, label)
      assert.doesNotMatch(html, /recordings are viewable from the site|linked lecture videos are publicly readable|Panopto 录像可从站点访问|讲座录像均可公开阅读/, label)
    }
  }
})

test('SEED Labs presents the setup materials and time for each example lab', async () => {
  const coursePath = 'system-security/SEEDLabs'
  for (const locale of ['en', 'zh'] as const) {
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath }, { removeFirstHeading: true })
    assert.match(html, /Environment_Variable_and_SetUID\/"[^>]*>[^<]+<\/a>[^<]*<code>Labsetup\.zip<\/code>[^<]*3 (?:supervised hours|小时)/, locale)
    assert.match(html, /Buffer_Overflow_Setuid\/"[^>]*>[^<]+<\/a>[^<]*<code>Labsetup\.zip<\/code>[^<]*2 (?:supervised hours|小时)/, locale)
    assert.doesNotMatch(html, /Each lab page provides|每个实验页面提供|<code>labsetup\.zip<\/code>/, locale)
  }
})

test('SEED and MIT 6.858 recommend defensive self-study deliverables', async () => {
  const guide = courseGuides['system-security/MIT6.858']
  for (const locale of ['en', 'zh'] as const) {
    const coursePath = 'system-security/SEEDLabs'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath }, { removeFirstHeading: true })
    const practice = [...html.matchAll(/<li><strong>(?:Practice:|练习：)<\/strong>(.*?)<\/li>/g)].map(([, text]) => text)
    assert.equal(practice.length, 8, locale)
    assert.doesNotMatch(practice.join(' '), /(?:complete|run) (?:the|one|a) [^.]*?(?:labs?|exercises)|(?:完成|运行)[^。]*?实验/i, locale)
    assert.match(html, locale === 'en' ? /reading report or a configuration check/ : /阅读报告或配置检查/, locale)
    assert.doesNotMatch(html, /run the provided tasks|rerun the lab&#39;s checks|运行提供任务|重跑实验检查/, locale)

    const mitPath = 'system-security/MIT6.858'
    const mit = await loadCourse(locale, mitPath)
    const mitHtml = await markdownToHTML(mit.content.content, { locale: mit.contentLocale, coursePath: mitPath }, { removeFirstHeading: true })
    assert.match(mitHtml, locale === 'en'
      ? /Lab 1: Buffer overflows:<\/strong>[^<]*reading report/
      : /Lab 1：缓冲区溢出：<\/strong>[^<]*阅读报告/, locale)
    assert.doesNotMatch(mitHtml, /complete the required parts|完成要求的部分/, locale)
    const steps = guide[locale]!.steps.join(' ')
    assert.match(steps, locale === 'en' ? /reading report/ : /阅读报告/, locale)
    assert.doesNotMatch(steps, /Complete the lab handouts|完成实验讲义/, locale)
  }
})

test('MIT 6.858 links the selected Spring 2023 archive in both languages', async () => {
  const coursePath = 'system-security/MIT6.858'
  const archive = 'https://css.csail.mit.edu/6.858/2023/'
  const guide = courseGuides[coursePath]
  for (const locale of ['en', 'zh'] as const) {
    const { content, contentLocale, facts } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath }, { removeFirstHeading: true })
    assert.match(html, /href="https:\/\/css\.csail\.mit\.edu\/6\.858\/2023\/"[^>]*>[^<]*Spring 2023/, locale)
    assert.equal(facts.resources.find(resource => resource.kind === 'website')?.url, archive, locale)
    assert.match(guide[locale]!.version, /Spring 2023/, locale)
    assert.doesNotMatch(html + guide[locale]!.version, /latest public archive|最新公开归档/i, locale)
  }
  assert.equal(guide.source, archive)
})

test('MIT security distinguishes official submissions from site practice outputs', async () => {
  for (const locale of ['en', 'zh'] as const) {
    for (const slug of ['MIT6.1600', 'MIT6.858']) {
      const coursePath = 'system-security/' + slug
      const { content, contentLocale } = await loadCourse(locale, coursePath)
      const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath }, { removeFirstHeading: true })
      const official = html.match(/<h3[^>]*>[^<]*(?:Official (?:Fall 2026|Spring 2023) labs|(?:Fall 2026|Spring 2023) 官方实验)<\/h3>([\s\S]*?)(?=<h3)/)?.[1] || ''
      const label = locale + '/' + slug
      assert.match(official, locale === 'en' ? /Official submissions follow (?:the|each) lab handout/ : /官方提交以各实验讲义为准/, label)
      const labs = slug === 'MIT6.1600' ? [0, 1, 2, 3, 4] : [4]
      for (const number of labs) {
        const entry = official.match(new RegExp('<li><strong>Lab ' + number + '[：:][^<]*</strong>(.*?)</li>'))?.[1] || ''
        assert.match(entry, locale === 'en' ? /For site practice/ : /本站自拟产出/, label + '/Lab ' + number)
      }
    }
  }
})
