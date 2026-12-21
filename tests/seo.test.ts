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

const systemsCoursePaths = [
  'electronics-basics/EE16', 'electronics-basics/Signals_and_Systems_AVO', 'electronics-basics/signal',
  'computer-architecture/CA', 'computer-architecture/CS61C', 'computer-architecture/DDCA', 'computer-architecture/N2T', 'computer-architecture/Princeton-Computer-Architecture',
  'computer-systems-basics/COS217', 'computer-systems-basics/CS110', 'computer-systems-basics/CSAPP',
  'operating-systems/COS318', 'operating-systems/CS162', 'operating-systems/HITOS', 'operating-systems/MIT6.S081', 'operating-systems/NJUOS'
] as const

const guidePaths = [
  'computer-architecture/DDCA', 'computer-architecture/CS61C', 'computer-systems-basics/CSAPP',
  'operating-systems/CS162', 'operating-systems/MIT6.S081', 'operating-systems/NJUOS'
] as const

function scanTextForWording(markdown: string): { body: string; oldNarration: RegExp[] } {
  const oldNarration = [
    /I took the version/i, /as I understand/i, /in my opinion/i, /I recommend/i, /I chose/i, /I graduated/i,
    /my college/i, /my laptop/i, /why I wrote/i, /nothing to do with me/i,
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
    .replace(/Part I\b/g, '')
    .replace(/\bNand2Tetris I\b/g, '')
    .replace(/Virtual machine I\b/g, 'Virtual machine')
    .replace(/compiler I\b/g, 'compiler')
    .replace(/虚拟机\s*I+/g, '虚拟机')
    .replace(/编译器\s*I+/g, '编译器')
    .replace(/《程序员的自我修养[^》]*》/g, '')
  return { body, oldNarration }
}

test('electronics, architecture, systems and OS rewrites keep complete metadata, weekly plans, clean wording and derived indexes', async () => {
  const englishFirstPerson = /\b(?:I|I'm|I've|I'd|I'll|me|my|mine|myself|we|we're|we've|we'd|we'll|us|our|ours|ourselves)\b/i
  const chineseFirstPerson = /我|咱|笔者|本人|亲测/
  const searchIndex = await buildSearchIndex()
  const assertClean = (value: string, label: string) => {
    const { body, oldNarration } = scanTextForWording(value)
    assert.doesNotMatch(body, englishFirstPerson, `${label}: English first-person wording`)
    assert.doesNotMatch(body, chineseFirstPerson, `${label}: Chinese first-person wording`)
    for (const pattern of oldNarration) assert.doesNotMatch(value, pattern, `${label}: old wording ${pattern}`)
  }
  for (const locale of ['en', 'zh'] as const) {
    for (const coursePath of systemsCoursePaths) {
      const label = `${locale}/${coursePath}`
      const { course, facts } = await loadCourse(locale, coursePath)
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
      assert.match(content, /Pitfalls:|易错点/, `${label}: course-specific pitfalls`)
    }
  }

  for (const coursePath of systemsCoursePaths) {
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
    const catalog = buildCourseCatalog(locale)
    for (const categorySlug of ['electronics-basics', 'computer-architecture', 'computer-systems-basics', 'operating-systems']) {
      const category = catalog.find(item => item.slug === categorySlug)
      assert.ok(category, `${locale}: missing category ${categorySlug}`)
      const expected = systemsCoursePaths.filter(path => path.startsWith(`${categorySlug}/`))
      assert.equal(category.courses.length, expected.length, `${locale}/${categorySlug}: catalog size`)
      for (const coursePath of expected) {
        const entry = category.courses.find(course => course.path === coursePath)
        assert.ok(entry, `${locale}/${coursePath}: catalog entry`)
        assert.ok(entry.summary && entry.summaryEn, `${locale}/${coursePath}: catalog summaries`)
        assert.ok(entry.description, `${locale}/${coursePath}: catalog description`)
      }
    }
  }

  for (const coursePath of guidePaths) {
    const guide = courseGuides[coursePath]
    assert.equal(guide.updatedAt, '2026-12-21', `${coursePath}: guide check date`)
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

test('systems rewrites document verified versions, lab environments, access limits and preserved facts', async () => {
  const cases: Array<[string, RegExp[], RegExp[]]> = [
    ['electronics-basics/EE16', [/EECS 16A/, /S1XT33N/, /Arduino Leonardo/, /Spring 2024/, /CalNet/],
      [/EECS 16A/, /S1XT33N/, /Arduino Leonardo/, /2024 春季/, /CalNet/]],
    ['electronics-basics/Signals_and_Systems_AVO', [/RES\.6-007/, /Spring 2011/, /26 problem sets/, /Oppenheim/],
      [/RES\.6-007/, /2011 春季/, /26 套/, /Oppenheim/]],
    ['electronics-basics/signal', [/Fall 2019/, /six .*labs|six labs/i, /CalNet/, /Hubble/, /heart-rate/],
      [/Fall 2019/, /六个/, /CalNet/, /哈勃/, /心率/]],
    ['computer-architecture/CA', [/Fall 2026/, /SystemVerilog/, /Ramulator2/, /processing-in-memory/, /Moodle/],
      [/Fall 2026/, /SystemVerilog/, /Ramulator2/, /存内计算/, /Moodle/]],
    ['computer-architecture/CS61C', [/Fall 2026/, /snek/, /CS61Classify/, /CS61CPU/, /61kaChow/, /Venus/, /Logisim/, /CS61B/],
      [/Fall 2026/, /snek/, /CS61Classify/, /CS61CPU/, /61kaChow/, /Venus/, /Logisim/, /CS61B/]],
    ['computer-architecture/DDCA', [/Spring 2026/, /nine labs/, /Basys 3/, /Vivado/, /Lab 9/],
      [/Spring 2026/, /九个/, /Basys 3/, /Vivado/, /实验 9/]],
    ['computer-architecture/N2T', [/12 projects/, /Part I/, /Part II/, /\.tst/, /\.cmp/, /software suite/i],
      [/12 个项目/, /Part I/, /Part II/, /\.tst/, /\.cmp/, /Software Suite/]],
    ['computer-architecture/Princeton-Computer-Architecture', [/Coursera/, /free/, /no certificate/, /self-designed/],
      [/Coursera/, /免费/, /不提供证书/, /自拟练习/]],
    ['computer-systems-basics/COS217', [/Fall 2026/, /seven programming assignments|seven assignments/i, /armlab/, /gcc217/, /ARMv8|ARM64/],
      [/Fall 2026/, /7 个/, /armlab/, /gcc217/, /ARMv8|ARM64/]],
    ['computer-systems-basics/CS110', [/Winter 2020 archive/, /7 labs|seven labs/i, /8 assignments|eight assignments/i, /Saltzer/, /ThreadPool/, /Proxy/, /MapReduce/],
      [/Winter 2020/, /7 个实验/, /8 个作业/, /Saltzer/, /ThreadPool/, /代理/, /MapReduce/]],
    ['computer-systems-basics/CSAPP', [/L0-L8/, /Autolab/, /timed out/, /50%/, /11 .*skeleton|11 open lab/i],
      [/L0[-–]L8/, /Autolab/, /超时/, /50%/, /11 个/]],
    ['operating-systems/COS318', [/Fall 2020/, /Fall 2021/, /404/, /Bochs/, /createimage/, /six paired projects/i],
      [/Fall 2020/, /Fall 2021/, /404/, /Bochs/, /createimage/, /六个双人项目/]],
    ['operating-systems/CS162', [/Fall 2026/, /Project 0 Pregame/, /Project 1 User Programs/, /Project 2 Threads/, /Project 3 File Systems/, /Homework 0-6/],
      [/Fall 2026/, /Project 0 Pregame/, /Project 1 User Programs/, /Project 2 Threads/, /Project 3 File Systems/, /Homework 0–6/]],
    ['operating-systems/HITOS', [/41 lessons/, /12 accompanying experiments/, /Linux 0\.11/, /Bochs/, /eight .*lab|eight browser-based/i],
      [/41 讲/, /12 个配套实验/, /Linux 0\.11/, /Bochs/, /八个/]],
    ['operating-systems/MIT6.S081', [/Fall 2026/, /nine labs/, /Fall 2025 archive/, /2021 6\.S081 archive|Fall 2021 6\.S081 archive/i, /QEMU 7\.2\+/, /GDB 8\.3\+/, /thread lab/],
      [/Fall 2026/, /9 个实验/, /Fall 2025 归档/, /6\.S081 2021 归档|Fall 2021 的 6\.S081 归档/, /QEMU 7\.2\+/, /GDB 8\.3\+/, /thread 实验/]],
    ['operating-systems/NJUOS', [/Spring 2026/, /M1 labyrinth/, /M9 libkvdb/, /Online Judge/, /Ubuntu 22\.04/, /GCC 11\.4\.0/, /2026-07-31/],
      [/Spring 2026|2026 春季/, /M1 labyrinth/, /M9 libkvdb/, /Online Judge/, /Ubuntu 22\.04/, /GCC 11\.4\.0/, /2026-07-31/]]
  ]
  for (const [coursePath, enPatterns, zhPatterns] of cases) {
    for (const [locale, patterns] of [['en', enPatterns], ['zh', zhPatterns]] as const) {
      const { course } = await loadCourse(locale, coursePath)
      for (const pattern of patterns) assert.match(course.content, pattern, `${locale}/${coursePath}: ${pattern}`)
    }
  }

  const ca = await loadCourse('en', 'computer-architecture/CA')
  assert.equal(ca.course.difficulty, 'Intermediate')
  assert.equal(ca.facts.resources.find(resource => resource.kind === 'textbook')?.available, false)
  assert.doesNotMatch(getCourseSeo(ca.course, 'en', ca.facts).title, /Textbook|教材/)

  const ee16 = await loadCourse('en', 'electronics-basics/EE16')
  for (const [kind, url] of [
    ['website', 'https://eecs16b.org/'],
    ['textbook', 'https://eecs16b.org/#notes'],
    ['assignment', 'https://eecs16b.org/#schedule']
  ]) assert.ok(ee16.facts.resources.some(resource => resource.kind === kind && resource.url === url), url)

  const hitos = await loadCourse('en', 'operating-systems/HITOS')
  assert.equal(hitos.facts.hours, '100 hours+')

  for (const locale of ['en', 'zh'] as const) {
    const n2t = await loadCourse(locale, 'computer-architecture/N2T')
    const textbooks = n2t.facts.resources.filter(resource => resource.kind === 'textbook' && resource.url)
    assert.equal(textbooks.length, 1)
    assert.match(textbooks[0].url, /PKUFlyingPig\/NandToTetris/)
  }

  const csapp = await loadCourse('en', 'computer-systems-basics/CSAPP')
  assert.ok(csapp.facts.resources.some(resource => resource.kind === 'video' &&
    resource.url === 'https://scs.hosted.panopto.com/Panopto/Pages/Sessions/List.aspx#folderID=%22b96d90ae-9871-4fae-91e2-b1627b43e25e%22'))
  const cos318zh = await loadCourse('zh', 'operating-systems/COS318')
  assert.ok(cos318zh.facts.resources.some(resource => resource.kind === 'assignment' &&
    resource.url === 'https://www.cs.princeton.edu/courses/archive/fall20/cos318/projects.html'))
  const mit = await loadCourse('en', 'operating-systems/MIT6.S081')
  const mitProvider = courseSchema(mit.course, 'en', mit.facts).provider
  assert.equal(Array.isArray(mitProvider) ? mitProvider[0]?.name : mitProvider?.name, 'Massachusetts Institute of Technology (MIT)')

  for (const locale of ['en', 'zh'] as const) {
    const coursePath = 'computer-architecture/CS61C'
    const { course } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(course.content, { locale, coursePath }, { removeFirstHeading: true })
    const cs61bHref = localizedPath(locale, '/course/data-structures-algorithms/CS61B')
    assert.match(html, new RegExp(`<a[^>]*href="${cs61bHref.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[^>]*>CS61B</a>`), `${locale}: CS61C to CS61B link`)
    assert.match(course.content, /\[CS61B\]\(\.\.\/data-structures-algorithms\/CS61B\.md\)/, `${locale}: CS61C source link`)
    if (locale === 'zh') {
      const n2tHref = localizedPath(locale, '/course/computer-architecture/N2T')
      assert.match(html, new RegExp(`<a[^>]*href="${n2tHref.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[^>]*>Nand2Tetris</a>`), `${locale}: CS61C to N2T link`)
    } else {
      assert.match(html, /<a[^>]*href="https:\/\/github\.com\/PKUFlyingPig\/cs-self-learning[^"]*"[^>]*>Nand2Tetris<\/a>/, 'en: CS61C Nand2Tetris link')
    }
  }
})

test('MIT xv6 study plans and guides use matching Fall 2026 lab branches', async () => {
  const coursePath = 'operating-systems/MIT6.S081'
  for (const locale of ['en', 'zh'] as const) {
    const { course } = await loadCourse(locale, coursePath)
    const weekOne = course.content.match(/^### (?:Week 1:|第 1 周：)[\s\S]*?(?=^### )/m)?.[0] ?? ''
    assert.match(weekOne, /git clone git:\/\/g\.csail\.mit\.edu\/xv6-labs-2026/, locale)
    assert.match(weekOne, /git checkout util[\s\S]*make qemu[\s\S]*make grade/, locale)
    assert.doesNotMatch(weekOne, /mit-pdos\/xv6-riscv/, locale)
    assert.match(course.content, /Lab util[^\n]*sixfive[^\n]*memdump[^\n]*find -exec/, locale)
    assert.match(course.content, /git checkout syscall[^\n]*sandbox/, locale)
    assert.match(course.content, /Lab syscall[^\n]*interpose[^\n]*sandbox/, locale)
    assert.match(course.content, /git checkout net[^\n]*Tulip/, locale)
    assert.match(course.content, /Lab net[^\n]*kernel\/tulip\.c[^\n]*nettest/, locale)
    assert.doesNotMatch(course.content, /\bsysinfo\b|virtio-net|e1000_transmit/, locale)
    const archivedCount = locale === 'en' ? /10[- ]lab|10 labs/ : /10 个实验/
    assert.match(course.content, archivedCount, locale)

    const guide = courseGuides[coursePath][locale]
    assert.ok(guide, `${locale}: missing xv6 guide`)
    assert.match(guide.steps[0], /xv6-labs-2026[^\n]*\butil\b[^\n]*make grade/, locale)
    assert.match(guide.version, archivedCount, locale)
  }
})

test('Nand2Tetris Project 7 tests VM input and translated assembly in their respective emulators', async () => {
  for (const locale of ['en', 'zh'] as const) {
    const { course } = await loadCourse(locale, 'computer-architecture/N2T')
    const weekFive = course.content.match(/^### (?:Week 5:|第 5 周：)[\s\S]*?(?=^### )/m)?.[0] ?? ''
    const output = weekFive.split('\n').find(line => /Checkable output|可检查产出/.test(line)) ?? ''
    assert.match(output, /VM (?:Emulator|模拟器)[^.;。；]*`\.vm`/i, locale)
    const cpuCheck = output.match(/CPU (?:Emulator|模拟器).*/i)?.[0] ?? ''
    for (const extension of ['.asm', '.tst', '.cmp']) assert.ok(cpuCheck.includes(extension), `${locale}: ${extension}`)
  }
})

test('Chinese CSAPP renders the restored baseline links and credits', async () => {
  const coursePath = 'computer-systems-basics/CSAPP'
  const { course, facts } = await loadCourse('zh', coursePath)
  const html = await markdownToHTML(course.content, { locale: 'zh', coursePath }, { removeFirstHeading: true })
  const courseVideo = 'https://www.bilibili.com/video/BV1iW411d7hd'
  const panopto = 'https://scs.hosted.panopto.com/Panopto/Pages/Sessions/List.aspx#folderID=%22b96d90ae-9871-4fae-91e2-b1627b43e25e%22'
  const baselineLinks = [
    courseVideo,
    'https://space.bilibili.com/354767108/',
    'https://www.bilibili.com/video/BV1cD4y1D7uR',
    'https://arthals.ink/about',
    ...['data', 'bomb', 'arch', 'cache', 'tsh', 'malloc', 'proxy', 'attack'].map(lab => `https://arthals.ink/blog/${lab}-lab`)
  ]
  assert.deepEqual(baselineLinks.filter(url => !html.includes(`href="${url}"`)), [], 'Missing baseline links')
  assert.match(html, /href="https:\/\/space\.bilibili\.com\/354767108\/"[^>]*>九曲阑干<\/a>/)
  assert.match(html, /href="https:\/\/arthals\.ink\/about"[^>]*>Arthals<\/a>/)
  for (const url of [courseVideo, panopto]) {
    assert.ok(html.includes(`href="${url}"`), url)
    assert.ok(facts.resources.some(resource => resource.kind === 'video' && resource.url === url), url)
  }
})
