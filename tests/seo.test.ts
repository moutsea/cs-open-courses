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

test('programming-languages-design and compilers pages keep original titles, clean third-person content and complete metadata', async () => {
  const courses = [
    ['programming-languages-design/CS242', 'CS242 Programming Languages', 'CS242 Programming Languages'],
    ['programming-languages-design/Cambridge-Semantics', 'Cambridge: Semantics of Programming Languages', 'Cambridge: Semantics of Programming Languages'],
    ['programming-languages-design/NJU-SoftwareAnalysis', 'NJU Software Analysis', 'NJU 软件分析'],
    ['programming-languages-design/PKU-SoftwareAnalysis', 'PKU Software Analysis', '北京大学 软件分析技术'],
    ['compilers/CS143', 'Stanford CS143: Compilers', 'Stanford CS143: Compilers'],
    ['compilers/CS420', 'CS420: Compiler Design', 'CS420: Compiler Design'],
    ['compilers/NJU-Compilers', 'NJU Compilers', 'NJU 编译原理'],
    ['compilers/PKU-Compilers', 'PKU Compiler Principles Practice', 'PKU 编译原理实践'],
    ['compilers/SJTU-Compilers', 'SJTU Compiler Principles', 'SJTU 编译原理'],
    ['compilers/USTC-Compilers', 'USTC: Principles and Techniques of Compiler', 'USTC: Principles and Techniques of Compiler']
  ] as const
  const firstPerson = /\b(?:I|I'm|I've|I'd|I'll|me|my|mine|myself|we|we're|we've|we'd|we'll|us|our|ours|ourselves)\b/i
  const chineseFirstPerson = /我|咱|笔者|本人|亲测/
  const oldWording = [
    /I took the version/i, /as I understand/i, /in my opinion/i, /I recommend/i, /I chose/i,
    /why I wrote/i, /my college/i, /my laptop/i, /我的理解/, /我推荐/, /我选择/, /我的学院/,
    /我当时/, /本人不承担/, /与本人毫无关系/, /我需要安装/, /我告诉你/
  ]
  // Chinese course pages receive a shared contact promo after the 课程资源 heading
  // from markdownProcessor; keep that out-of-scope injection out of the article scan
  // and assert instead that the submitted Markdown has no contact residue.
  const contactPromo = /公众号|加微信|微信号|WeChat ID|liangtangjhz/i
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
    for (const pattern of oldWording) assert.doesNotMatch(value, pattern, `${label}: old wording ${pattern}`)
  }
  const searchEntries = await buildSearchIndex()
  for (const locale of ['en', 'zh'] as const) {
    for (const [coursePath, enTitle, zhTitle] of courses) {
      const filePath = `course-content/${locale}/${coursePath}.md`
      const markdown = await readFile(filePath, 'utf8')
      const label = `${locale}/${coursePath}`
      assert.match(markdown, locale === 'zh' ? /资料核对：2026-12-21/ : /Resource check: 2026-12-21/, `${label}: visible check date`)
      assert.match(markdown, locale === 'zh' ? /^### 自学周计划$/m : /^### Weekly Self-Study Plan$/m, `${label}: study plan heading`)
      assert.match(markdown, locale === 'zh' ? /^### 常见误区$/m : /^### Common Pitfalls$/m, `${label}: pitfalls heading`)
      assert.ok((markdown.match(locale === 'zh' ? /^- \*\*可检查产出：\*\*/gm : /^- \*\*Checkable output:\*\*/gm) || []).length >= 8, `${label}: checkable outputs`)
      assert.doesNotMatch(markdown, contactPromo, `${label}: contact or promotion residue`)

      const loaded = await loadCourse(locale, coursePath)
      assert.equal(loaded.course.title, locale === 'zh' ? zhTitle : enTitle, `${label}: H1 title`)
      const summary = locale === 'zh' ? loaded.course.summary : loaded.course.summaryEn
      assert.ok(summary && summary.length <= 150 && !summary.includes('...'), `${label}: complete summary`)
      assertClean(summary, `${label}: summary`)
      assert.doesNotMatch(summary, contactPromo, `${label}: summary contact residue`)

      const html = await markdownToHTML(loaded.course.content, { locale, coursePath }, { removeFirstHeading: true })
      const rendered = htmlParser.parse(html)
      const body = visibleText(rendered)
      assert.match(body, locale === 'zh' ? /资料核对：2026-12-21/ : /Resource check: 2026-12-21/, `${label}: visible check date`)
      assertClean(body, `${label}: rendered body`)

      const seo = getCourseSeo(loaded.course, locale, loaded.facts)
      assert.ok(seo.description.length <= 158, `${label}: description length`)
      assertClean(seo.description, `${label}: SEO description`)
      assert.doesNotMatch(seo.description, contactPromo, `${label}: SEO contact residue`)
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

      const search = searchEntries.find(entry => entry.path === coursePath)
      assert.ok(search, `${label}: search entry`)
      for (const value of [search.title, search.titleEn, search.description, search.descriptionEn, search.summary!, search.summaryEn!]) {
        assert.ok(value, `${label}: search metadata`)
        assertClean(value, `${label}: search metadata`)
        assert.doesNotMatch(value, contactPromo, `${label}: search contact residue`)
      }
      const categorySlug = coursePath.split('/')[0]
      const catalogEntry = buildCourseCatalog(locale).find(category => category.slug === categorySlug)
        ?.courses.find(course => course.path === coursePath)
      assert.ok(catalogEntry, `${label}: catalog entry`)
      assert.ok(catalogEntry.description && catalogEntry.summary, `${label}: catalog text`)
      assertClean(catalogEntry.description, `${label}: catalog description`)
      assertClean(catalogEntry.summary, `${label}: catalog summary`)
      assert.doesNotMatch(catalogEntry.description, contactPromo, `${label}: catalog contact residue`)
      assert.doesNotMatch(catalogEntry.summary, contactPromo, `${label}: catalog summary contact residue`)
    }
  }
})

test('language and compiler pages record verified version, access and course-specific corrections', async () => {
  const expectations: Array<[string, string, RegExp, RegExp]> = [
    ['programming-languages-design/CS242', 'en', /Fall 2026/, /Fall 2019/],
    ['programming-languages-design/CS242', 'zh', /2026 秋季/, /2019 秋季/],
    ['programming-languages-design/Cambridge-Semantics', 'en', /2023\/24/, /supervision/i],
    ['programming-languages-design/Cambridge-Semantics', 'zh', /2023\/24/, /supervision/i],
    ['programming-languages-design/NJU-SoftwareAnalysis', 'en', /Tai-e/, /educational email/i],
    ['programming-languages-design/NJU-SoftwareAnalysis', 'zh', /Tai-e/, /教育邮箱/],
    ['programming-languages-design/PKU-SoftwareAnalysis', 'en', /Fall 2026/, /JavaSMT/],
    ['programming-languages-design/PKU-SoftwareAnalysis', 'zh', /2026 秋季/, /JavaSMT/],
    ['compilers/CS143', 'en', /Spring 2026/, /four written assignments/i],
    ['compilers/CS143', 'zh', /2026 春季/, /4 次书面作业/],
    ['compilers/CS420', 'en', /KECC/, /RISC-V/],
    ['compilers/CS420', 'zh', /KECC/, /RISC-V/],
    ['compilers/NJU-Compilers', 'en', /2024/, /4\.9\.1/],
    ['compilers/NJU-Compilers', 'zh', /2024/, /4\.9\.1/],
    ['compilers/PKU-Compilers', 'en', /Koopa IR/, /maxxing\/compiler-dev/],
    ['compilers/PKU-Compilers', 'zh', /Koopa IR/, /maxxing\/compiler-dev/],
    ['compilers/SJTU-Compilers', 'en', /2026/, /CompilerLab/],
    ['compilers/SJTU-Compilers', 'zh', /2026/, /CompilerLab/],
    ['compilers/USTC-Compilers', 'en', /2023/, /Mem2Reg/],
    ['compilers/USTC-Compilers', 'zh', /2023/, /Mem2Reg/]
  ] as const
  for (const [coursePath, locale, version, detail] of expectations) {
    const { course, facts } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(course.content, { locale, coursePath }, { removeFirstHeading: true })
    assert.match(html, version, `${locale}/${coursePath}: version`)
    assert.match(html, detail, `${locale}/${coursePath}: verified detail`)
    if (coursePath === 'compilers/CS143') {
      assert.equal(course.programmingLanguage, 'C++', `${locale}/${coursePath}: current language`)
      const markdown = await readFile(`course-content/${locale}/${coursePath}.md`, 'utf8')
      assert.doesNotMatch(markdown, locale === 'zh' ? /5 个书面作业加 5 个编程作业/ : /5 written assignments \+ 5 programming labs/i)
    }
    if (coursePath === 'compilers/SJTU-Compilers') {
      assert.match(html, locale === 'zh' ? /自行设计源语言/ : /design their own source language|design a typed, Turing-complete source language/i, `${locale}/${coursePath}: 2026 self-designed lab`)
      assert.doesNotMatch(html, /gitee\.com\/east-china-normal-university/i, `${locale}/${coursePath}: stale lab link`)
    }
    if (coursePath === 'programming-languages-design/CS242') {
      assert.equal(facts.resources.some(resource => resource.kind === 'video' && resource.available !== false), false, `${locale}/${coursePath}: no public video`)
    }
    if (coursePath === 'programming-languages-design/PKU-SoftwareAnalysis') {
      assert.equal(facts.resources.some(resource => resource.kind === 'textbook' && resource.available !== false), false, `${locale}/${coursePath}: no textbook`)
      assert.match(html, locale === 'zh' ? /href="\/zh\/course\/programming-languages-design\/NJU-SoftwareAnalysis"/ : /href="\/course\/programming-languages-design\/NJU-SoftwareAnalysis"/, `${locale}/${coursePath}: NJU internal link`)
    }
  }
  const guides = courseGuides as Record<string, { updatedAt: string; en?: { description: string }; zh?: { description: string } }>
  for (const key of ['compilers/CS143', 'programming-languages-design/Cambridge-Semantics', 'compilers/USTC-Compilers']) {
    assert.equal(guides[key]?.updatedAt, '2026-12-21', `${key}: guide update date`)
  }
  assert.match(guides['compilers/CS143']?.en?.description || '', /four labs/)
  assert.doesNotMatch(guides['compilers/CS143']?.zh?.description || '', /5 个书面作业加 5 个编程作业/)
  assert.doesNotMatch(guides['programming-languages-design/Cambridge-Semantics']?.en?.description || '', /denotational/)
  assert.doesNotMatch(guides['programming-languages-design/Cambridge-Semantics']?.zh?.description || '', /指称语义/)
  assert.match(guides['compilers/USTC-Compilers']?.en?.description || '', /six C\+\+ labs/)
})

test('PKU Software Analysis A1 separates analyzer output from grading bounds', async () => {
  const coursePath = 'programming-languages-design/PKU-SoftwareAnalysis'
  for (const locale of ['en', 'zh'] as const) {
    const { course } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(course.content, { locale, coursePath }, { removeFirstHeading: true })
    assert.match(html, locale === 'zh'
      ? /每个查询[^。]*一个抽象符号[^。]*<code>1: \+0<\/code>/
      : /one abstract sign per query[^.]*<code>1: \+0<\/code>/, locale)
    assert.match(html, locale === 'zh'
      ? /参考答案[^。]*<code>id: L \.\. U<\/code>[^。]*判分/
      : /reference answer file[^.]*<code>id: L \.\. U<\/code>[^.]*grading/, locale)
  }
})

test('SJTU compiler lab weights all five components against the final course grade', async () => {
  const coursePath = 'compilers/SJTU-Compilers'
  for (const locale of ['en', 'zh'] as const) {
    const { course } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(course.content, { locale, coursePath }, { removeFirstHeading: true })
    const weights = locale === 'zh'
      ? [/编译器设计与实现（总评 30%）/, /语言功能完备性（总评 15%）/, /选做任务（总评 10%）/, /语言设计和其他开放性内容占总评 3%/, /软件开发管理占总评 2%/, /五项合计占总评 60%/]
      : [/Compiler design and implementation \(30% of the final grade\)/, /Language feature completeness \(15% of the final grade\)/, /Optional task selection \(10% of the final grade\)/, /Language design and other open-ended work account for 3% of the final grade/, /software development management accounts for 2%/, /five components total 60% of the final grade/]
    for (const weight of weights) assert.match(html, weight, `${locale}: ${weight}`)
    assert.doesNotMatch(html, /实验 (?:30|15|10)%|(?:30|15|10)% of the lab/)
  }
})

for (const locale of ['en', 'zh'] as const) {
  test(`CS143 PA1 and PA4 use the student's implementation (${locale})`, async () => {
    const coursePath = 'compilers/CS143'
    const { course } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(course.content, { locale, coursePath }, { removeFirstHeading: true })
    const pa1 = html.split('\n').find(line => line.startsWith('<li><strong>PA1 ')) || ''
    const pa4 = html.split('\n').find(line => line.startsWith('<li><strong>PA4 ')) || ''
    assert.match(pa1, /<code>cool\.flex<\/code>.*<code>test\.cl<\/code>.*<code>make lexer<\/code>/)
    assert.doesNotMatch(pa1, /lexer\.flex/)
    assert.match(pa4, /<code>cgen<\/code>.*<code>\.\/mycoolc file\.cl<\/code>.*<code>file\.s<\/code>.*SPIM/)
    assert.match(pa4, locale === 'zh' ? /<code>coolc<\/code> 是参考编译器/ : /<code>coolc<\/code> is the reference compiler/)
    assert.match(html, /<h4[^>]*>[^<]*(?:Week 8|第 8 周)[^<]*<\/h4>[\s\S]*?<code>mycoolc<\/code>[^\n]*SPIM/)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test(`Cambridge past questions are public and solution notes require Raven (${locale})`, async () => {
    const coursePath = 'programming-languages-design/Cambridge-Semantics'
    const { course } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(course.content, { locale, coursePath }, { removeFirstHeading: true })
    const access = locale === 'zh' ? /所有往年试题题解均需 Raven 登录/ : /All past-paper solution notes require a Raven login/
    const selfCheck = locale === 'zh' ? /用公开讲义中的操作语义或类型规则自检/ : /check .* against the operational semantics or typing rules in the public lecture notes/i
    assert.match(html.split('\n').find(line => line.includes('1994')) || '', access)
    assert.match(html.split('\n').find(line => line.includes('t-SemanticsofProgrammingLanguages.html')) || '', access)
    assert.match(html.split('\n').find(line => line.includes(locale === 'zh' ? '并发与综合' : 'Concurrency and consolidation')) || '', selfCheck)
    assert.match(html.split('\n').find(line => line.includes(locale === 'zh' ? '交错图、可串行化论证' : 'An interleaving diagram, a serializability argument')) || '', selfCheck)
    assert.doesNotMatch(html, /public solution notes|some solution notes|公开答案|部分答案/i)
    const guide = courseGuides[coursePath][locale]
    assert.ok(guide, `${locale}: Cambridge course guide exists`)
    assert.match(guide.version, access)
    assert.match(guide.pitfalls, access)
    assert.match(guide.steps[3], selfCheck)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test(`NJU Compilers L8 checks one-dimensional array parameters in LLVM IR (${locale})`, async () => {
    const coursePath = 'compilers/NJU-Compilers'
    const { course } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(course.content, { locale, coursePath }, { removeFirstHeading: true })
    const lab8 = html.split('\n').find(line => line.startsWith('<li><strong>L8')) || ''
    assert.match(lab8, locale === 'zh' ? /一维数组作为函数参数/ : /one-dimensional arrays as function parameters/)
    assert.match(lab8, /LLVM IR.*<code>combine<\/code>/)
    assert.doesNotMatch(lab8, /assembly|nested arrays|multidimensional|汇编|多维/i)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test(`NJU Compilers L2 and L3 use different diagnostic counts (${locale})`, async () => {
    const coursePath = 'compilers/NJU-Compilers'
    const { course } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(course.content, { locale, coursePath }, { removeFirstHeading: true })
    const item = html.split('\n').find(line => /^<li><strong>(?:Mixing up L2 and L3 diagnostics|Reporting only the first syntax or semantic error|混用 L2 与 L3|只报告第一个错误)/.test(line)) || ''
    assert.match(item, locale === 'zh' ? /L2 报告所有语法错误/ : /L2 reports all syntax errors/)
    assert.match(item, locale === 'zh'
      ? /L3 中，.*<code>int b = a\(c\);<\/code>.*多种错误类型时只报一次/
      : /L3 reports one diagnostic when.*<code>int b = a\(c\);<\/code>.*triggers multiple error types/)
    assert.match(item, locale === 'zh' ? /同一种错误触发几次就报几次/ : /reports each occurrence when the same error type is triggered repeatedly/)
  })
}

test('NJU Compilers L3 checks the success message on standard error', async () => {
  const coursePath = 'compilers/NJU-Compilers'
  const { course } = await loadCourse('en', coursePath)
  const html = await markdownToHTML(course.content, { locale: 'en', coursePath }, { removeFirstHeading: true })
  const l3 = html.split('\n').find(line => line.startsWith('<li><strong>L3')) || ''
  const check = l3.split('Check: ')[1] || ''
  assert.match(check, /valid programs print <code>No semantic errors in the program!<\/code> on standard error without false positives/)
})

for (const locale of ['en', 'zh'] as const) {
  test(`USTC Compilers Lab2 and Lab4 list platform submissions (${locale})`, async () => {
    const coursePath = 'compilers/USTC-Compilers'
    const { course } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(course.content, { locale, coursePath }, { removeFirstHeading: true })
    const item = html.split('\n').find(line => /^<li><strong>(?:Lab2 )/.test(line)) || ''
    assert.match(item, locale === 'zh'
      ? /阶段一在希冀提交 <code>answer\.pdf<\/code> 和实验仓库 URL.*阶段二、三在希冀提交实验仓库 URL/
      : /Submit <code>answer\.pdf<\/code> and the lab repository URL on 希冀 for Stage 1.*repository URL on 希冀 for Stages 2 and 3/)
    const lab4 = html.split('\n').find(line => line.startsWith('<li><strong>Lab4 ')) || ''
    assert.match(lab4, locale === 'zh'
      ? /在希冀提交实验仓库 URL 和实验报告，报告包含实现方法、正确性验证与性能验证/
      : /On 希冀, submit the lab repository URL and a report covering the implementation, correctness checks and performance validation/)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test(`Cambridge L1 and L2 examples both run in Standard ML (${locale})`, async () => {
    const coursePath = 'programming-languages-design/Cambridge-Semantics'
    const { course } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(course.content, { locale, coursePath }, { removeFirstHeading: true })
    const item = html.split('\n').find(line => /^<li><strong>(?:Functional programming|函数式编程)/.test(line)) || ''
    assert.match(item, locale === 'zh'
      ? /L1 提供 OCaml、Java 和 Standard ML 实现，L2 提供 Standard ML 实现/
      : /L1 implementations are available in OCaml, Java and Standard ML\. The L2 implementation uses Standard ML/)
    assert.match(item, locale === 'zh'
      ? /在本地运行两套示例时请选择 Standard ML/
      : /Use Standard ML to run both sets of examples locally/)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test(`CS143 Spring 2026 submissions use myth and the correct PA commands (${locale})`, async () => {
    const coursePath = 'compilers/CS143'
    const { course } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(course.content, { locale, coursePath }, { removeFirstHeading: true })
    const submission = html.split('\n').find(line => line.includes('<code>myth</code>')) || ''
    assert.match(submission, /PA1–PA4[^.。]*<code>make submit<\/code>/)
    assert.match(submission, /PA5[^.。]*<code>\/afs\/ir\/class\/cs143\/bin\/pa_submit PA5<\/code>/)
    assert.doesNotMatch(html, /\brice\b/i)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test(`SJTU compiler lab extensions do not affect grading (${locale})`, async () => {
    const coursePath = 'compilers/SJTU-Compilers'
    const { course } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(course.content, { locale, coursePath }, { removeFirstHeading: true })
    const item = html.split('\n').find(line => /Optional task selection|选做任务（总评/.test(line)) || ''
    for (const addition of locale === 'zh' ? ['多个错误', '递归变体类型'] : ['multiple errors', 'recursive variant types']) {
      assert.match(item, new RegExp(locale === 'zh'
        ? `不影响评分的附加项包括[^。]*${addition}`
        : `Ungraded extensions include[^.]*${addition}`))
    }
    assert.doesNotMatch(item, /requires[^.]*deterministic error reporting|requires[^.]*recursive variant types|要求[^；。]*多错误|要求[^；。]*和递归类型/)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test(`CS242 Fall 2019 final has option-specific submissions (${locale})`, async () => {
    const coursePath = 'programming-languages-design/CS242'
    const { course } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(course.content, { locale, coursePath }, { removeFirstHeading: true })
    const item = html.split('\n').find(line => /Take-home final \(four options\)|期末大作业（四选一）/.test(line)) || ''
    const deliverables = locale === 'zh'
      ? [/Lean[^；。]*提交证明压缩包/, /RLU[^；。]*<code>final\.pdf<\/code>[^；。]*仅用于额外加分/, /NFStar[^；。]*书面报告/, /DLang[^；。]*<code>dlang\.zip<\/code>[^；。]*单独提交 PDF 书面报告/]
      : [/Lean[^.]*submit the proof archive/, /RLU[^.]*<code>final\.pdf<\/code>[^.]*for extra credit only/, /NFStar[^.]*written report/, /DLang[^.]*<code>dlang\.zip<\/code>[^.]*separate written report/]
    for (const deliverable of deliverables) assert.match(item, deliverable)
    const capstone = html.split('\n').find(line => line.startsWith(locale === 'zh' ? '<p>自学结课项目' : '<p>For a self-study capstone')) || ''
    assert.match(capstone, locale === 'zh' ? /一页设计报告/ : /short design note/)
    const finalWeek = html.split('\n').find(line => line.includes(locale === 'zh' ? '所选期末方向的交付物' : "selected final option's deliverables")) || ''
    assert.match(finalWeek, locale === 'zh' ? /自学结课项目另附/ : /For the self-study capstone, also include/)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test(`SJTU compiler lab late submissions retain a percentage of the original score (${locale})`, async () => {
    const coursePath = 'compilers/SJTU-Compilers'
    const { course } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(course.content, { locale, coursePath }, { removeFirstHeading: true })
    const submission = html.split('\n').find(line => /Submission and delivery|提交与答辩/.test(line)) || ''
    assert.match(submission, locale === 'zh'
      ? /迟交三天内按 90%、一周内按 80%、超过一周按 70% 计分/
      : /Late submissions retain 90% of the original lab score within three days, 80% after three days and up to one week, and 70% after one week/)
    if (locale === 'en') assert.match(submission, /score of 55 becomes 44 if submitted four days late/)
    assert.doesNotMatch(submission, /late penalties of/i)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test(`USTC Compilers Lab0 lists warmup files and platform submissions (${locale})`, async () => {
    const coursePath = 'compilers/USTC-Compilers'
    const { course } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(course.content, { locale, coursePath }, { removeFirstHeading: true })
    const lab = html.split('\n').find(line => line.startsWith('<li><strong>Lab0 ')) || ''
    assert.match(lab, locale === 'zh'
      ? /生成 <code>Test\.ll<\/code>，完成 Git 练习/
      : /Generate <code>Test\.ll<\/code> and complete the Git exercises/)
    assert.match(lab, /<code>2023_warm_up_b<\/code>[^.。]*<code>warm_up\.txt<\/code>[^.。]*<code>readme\.md<\/code>[^.。]*<code>Test\.ll<\/code>/)
    assert.match(lab, locale === 'zh'
      ? /检查：在希冀上传 <code>answer\.pdf<\/code> 并提交该仓库链接/
      : /Check: upload <code>answer\.pdf<\/code> and submit the repository URL on 希冀/)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test(`USTC Compilers Jianmu Cup scope is consistent with Week 11 (${locale})`, async () => {
    const coursePath = 'compilers/USTC-Compilers'
    const { course } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(course.content, { locale, coursePath }, { removeFirstHeading: true })
    const lab = html.split('\n').find(line => /<li><strong>(?:Jianmu Cup|建木杯)/.test(line)) || ''
    const week = html.match(/<h4[^>]*>(?:Week 11|第 11 周)[\s\S]*?(?=<h4)/)?.[0] || ''
    const target = locale === 'zh' ? /将 SysY 编译为龙芯汇编/ : /compile SysY to Loongson assembly/
    const scoring = locale === 'zh' ? /功能测试通过率、性能分数[^。]*答辩/ : /functional test pass rate(?:,| and) performance score[^.]*defense/
    for (const section of [lab, week]) {
      assert.match(section, target)
      assert.match(section, scoring)
    }
    assert.match(week, locale === 'zh' ? /自拟扩展：/ : /Self-designed extension:/)
    assert.doesNotMatch(lab, /original compilation tool|原创编译方向/)
  })
}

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

for (const locale of ['en', 'zh'] as const) {
  test('Cambridge Semantics separates the written exam from ungraded supervisions (' + locale + ')', async () => {
    const coursePath = 'programming-languages-design/Cambridge-Semantics'
    const { course } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(course.content, { locale, coursePath }, { removeFirstHeading: true })
    const assessment = html.match(/<h3[^>]*>(?:Assignments and Project Work|作业与自拟练习)<\/h3>\s*<p>([^<]*)/)?.[1] || ''
    assert.match(assessment, locale === 'zh'
      ? /笔试对应 Paper 6 的第 9、10 题。官方建议安排 3 小时辅导，辅导不计分/
      : /written assessment is Paper 6, Questions 9 and 10\. The syllabus recommends three hours of supervisions, which are ungraded/)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('SJTU Compilers checks the full suite after implementing both algorithms in Week 10 (' + locale + ')', async () => {
    const coursePath = 'compilers/SJTU-Compilers'
    const { course } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(course.content, { locale, coursePath }, { removeFirstHeading: true })
    const week8 = html.match(/<h4[^>]*>(?:Week 8|第 8 周)[\s\S]*?(?=<h4)/)?.[0] || ''
    const week10 = html.match(/<h4[^>]*>(?:Week 10|第 10 周)[\s\S]*?(?=<h3)/)?.[0] || ''
    assert.match(week8, locale === 'zh'
      ? /在课程 Docker 镜像内验证配置与功能点/
      : /check the configuration and required language features inside the course Docker image/)
    assert.match(week8, locale === 'zh'
      ? /<code>compilerlab\.yaml<\/code> 校验无误，必做功能点测试通过/
      : /<code>compilerlab\.yaml<\/code> validates and the required feature tests pass/)
    assert.doesNotMatch(week8, /算法题|algorithm tests|public suite/i)
    assert.match(week10, locale === 'zh'
      ? /用自设计语言实现两道算法题，将源码登记到 <code>compilerlab\.yaml<\/code> 的 <code>algorithms<\/code> 列表/
      : /Implement both algorithms in the designed language and register the source files under <code>algorithms<\/code> in <code>compilerlab\.yaml<\/code>/)
    assert.match(week10, locale === 'zh'
      ? /完整公开套件通过，包括功能点和两道算法题/
      : /The full public suite passes, including the feature tests and both algorithm tasks/)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test(`PKU Software Analysis separates Docker self-testing and submission packaging (${locale})`, async () => {
    const coursePath = 'programming-languages-design/PKU-SoftwareAnalysis'
    const { course } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(course.content, { locale, coursePath }, { removeFirstHeading: true })
    const week = html.match(/<h4[^>]*>(?:Week 8|第 8 周)[\s\S]*?(?=<h3)/)?.[0] || ''
    assert.match(week, locale === 'zh'
      ? /Docker grader 自测[\s\S]*在 <code>handout\/<\/code> 运行 <code>make package<\/code>/
      : /Docker grader to self-test[\s\S]*run <code>make package<\/code> in <code>handout\/<\/code>/)
    assert.match(week, locale === 'zh'
      ? /可检查产出[^\n]*仓库根目录的 <code>submission\.tar\.gz<\/code>/
      : /Checkable output[^\n]*<code>submission\.tar\.gz<\/code> in the repository root/)
    assert.doesNotMatch(week, /package the assigned project with the container grader|用容器 grader 打包/)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test(`CS242 A5 checks the browser tests and the written WASM rules (${locale})`, async () => {
    const coursePath = 'programming-languages-design/CS242'
    const { course } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(course.content, { locale, coursePath }, { removeFirstHeading: true })
    const assignment = html.split('\n').find(line => line.startsWith('<li><strong>WebAssembly')) || ''
    const week = html.match(/<h4[^>]*>(?:Week 5|第 5 周)[\s\S]*?(?=<h4)/)?.[0] || ''
    assert.match(assignment, /45%/)
    for (const section of [assignment, week]) {
      assert.match(section, locale === 'zh'
        ? /<code>mystery\.wat<\/code>[^。\n]*通过浏览器测试/
        : /<code>mystery\.wat<\/code>[^.\n]*pass(?:es)? (?:the )?browser tests/)
      assert.match(section, /<code>if<\/code>.*<code>for<\/code>.*<code>try<\/code>\/<code>except<\/code>/)
      assert.match(section, locale === 'zh'
        ? /类型规则与单步求值规则[^。\n]*<code>assign5\/written\/solution\.tex<\/code>/
        : /typing and small-step evaluation rules[^.\n]*<code>assign5\/written\/solution\.tex<\/code>/)
      assert.match(section, locale === 'zh' ? /控制流完整性/ : /control-flow integrity/)
    }
    assert.doesNotMatch(week, /Valid WebAssembly for all extension cases|所有扩展用例均有合法模块/)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test(`CS242 A6 includes the Problem 1 written submission (${locale})`, async () => {
    const coursePath = 'programming-languages-design/CS242'
    const { course } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(course.content, { locale, coursePath }, { removeFirstHeading: true })
    const assignment = html.split('\n').find(line => line.startsWith('<li><strong>Linear Types')) || ''
    const week = html.match(/<h4[^>]*>(?:Week 6|第 6 周)[\s\S]*?(?=<h4)/)?.[0] || ''
    assert.match(assignment, locale === 'zh'
      ? /第 1 题（占作业 60%）[^。]*第 1\.1 节（占作业 20%）[^。]*Wadler/
      : /Problem 1 \(60% of the assignment\)[^.]*Section 1\.1 \(20% of the assignment\)[^.]*Wadler/)
    assert.match(assignment, locale === 'zh'
      ? /给出示例程序的类型或解释为何无法定型/
      : /give each example program’s type or explain why it cannot be typed/)
    assert.match(assignment, locale === 'zh'
      ? /产出：第 1 题书面答案与通过测试的两部分程序/
      : /Output is the Problem 1 write-up and both tested programs/)
    assert.match(assignment, /<code>assign6\.zip<\/code>/)
    assert.match(week, /Wadler[\s\S]*<code>Concat<\/code>/)
    assert.match(week, locale === 'zh'
      ? /可检查产出：<\/strong> 第 1 题书面答案齐备，两组测试通过/
      : /Checkable output:<\/strong> The Problem 1 write-up is complete and both test suites pass/)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test(`CS242 A7 independently verifies async reading and pointer uses (${locale})`, async () => {
    const coursePath = 'programming-languages-design/CS242'
    const { course } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(course.content, { locale, coursePath }, { removeFirstHeading: true })
    const assignment = html.split('\n').find(line => line.startsWith('<li><strong>Futures')) || ''
    const week = html.match(/<h4[^>]*>(?:Week 7|第 7 周)[\s\S]*?(?=<h4)/)?.[0] || ''
    for (const section of [assignment, week]) {
      assert.match(section, locale === 'zh'
        ? /<code>FileReader<\/code>[^。]*异步读取文件/
        : /<code>FileReader<\/code>[^.]*read files asynchronously/)
      assert.match(section, locale === 'zh'
        ? /<code>UseCounter<\/code>[^。]*统计[^。]*引用的次数/
        : /<code>UseCounter<\/code>[^.]*count how many times a reference is created/)
      assert.match(section, locale === 'zh'
        ? /取消 <code>tests\/usecount_tests\.rs<\/code> 中的测试注释后运行 <code>cargo test<\/code>/
        : /Uncomment the tests in <code>tests\/usecount_tests\.rs<\/code> before running <code>cargo test<\/code>/)
    }
    assert.doesNotMatch(week, /where time and allocations|时间与分配热点/)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test(`PKU Compilers checks short-circuit IR in Lv6 and call side effects in Lv8 (${locale})`, async () => {
    const coursePath = 'compilers/PKU-Compilers'
    const { course } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(course.content, { locale, coursePath }, { removeFirstHeading: true })
    const levels = html.split('\n')
    const lv3 = levels.find(line => line.startsWith('<li><strong>Lv3')) || ''
    const lv6 = levels.find(line => line.startsWith('<li><strong>Lv6')) || ''
    const lv8 = levels.find(line => line.startsWith('<li><strong>Lv8')) || ''
    const week7 = html.match(/<h4[^>]*>(?:Week 7|第 7 周)[\s\S]*?(?=<h4)/)?.[0] || ''
    const week9 = html.match(/<h4[^>]*>(?:Week 9|第 9 周)[\s\S]*?(?=<h4)/)?.[0] || ''

    assert.match(lv3, locale === 'zh' ? /检查：.*运算符优先级、布尔转换/ : /Check:.*operator precedence and boolean conversion/)
    assert.doesNotMatch(lv3, /short-circuit|短路/)
    for (const section of [lv6, week7]) {
      assert.match(section, /short-circuit|短路/)
      assert.match(section, locale === 'zh'
        ? /嵌套条件.*IR 分支.*跳过右操作数/
        : /nested conditionals.*IR branches.*skip the right operand/)
      assert.doesNotMatch(section, /side effect|side-effect|副作用/)
    }
    for (const section of [lv8, week9]) {
      assert.match(section, locale === 'zh'
        ? /短路时.*跳过右操作数.*函数调用.*副作用/
        : /short-circuiting.*skips.*right-hand function call.*side effects/)
    }
  })
}

for (const locale of ['en', 'zh'] as const) {
  test(`PKU Compilers checks shadowing only after introducing nested blocks in Lv5 (${locale})`, async () => {
    const coursePath = 'compilers/PKU-Compilers'
    const { course } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(course.content, { locale, coursePath }, { removeFirstHeading: true })
    const lv4 = html.split('\n').find(line => line.startsWith('<li><strong>Lv4')) || ''
    const lv5 = html.split('\n').find(line => line.startsWith('<li><strong>Lv5')) || ''
    const week5 = html.match(/<h4[^>]*>(?:Week 5|第 5 周)[\s\S]*?(?=<h4)/)?.[0] || ''
    const week6 = html.match(/<h4[^>]*>(?:Week 6|第 6 周)[\s\S]*?(?=<h4)/)?.[0] || ''
    for (const section of [lv4, week5]) {
      assert.match(section, locale === 'zh' ? /声明、初始化与赋值/ : /declarations, initializers and assignments/)
      assert.doesNotMatch(section, /shadow|遮蔽/)
    }
    for (const section of [lv5, week6]) {
      assert.match(section, locale === 'zh' ? /内层同名绑定遮蔽外层绑定/ : /inner bindings shadow outer bindings of the same name/)
    }
  })
}
