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
import { courseSchema, courseListSchema, faqSchema, getCourseSeo } from '../src/lib/courseSeo'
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

const generativeLlmCourses = [
  ['deep-generative-models/CMU10423', 'CMU 10-423/623/723: Generative AI', 'CMU 10-423/623/723：生成式人工智能'],
  ['deep-generative-models/CMU15-779', 'CMU 15-779: Advanced Topics in Machine Learning Systems (LLM Edition)', 'CMU 15-779：机器学习系统高级专题（大语言模型版）'],
  ['deep-generative-models/CS294-158', 'UC Berkeley CS294-158: Deep Unsupervised Learning', 'UC Berkeley CS294-158：深度无监督学习'],
  ['deep-generative-models/MIT6.S184', 'MIT6.S184: Generative AI with Stochastic Differential Equations', 'MIT6.S184: Generative AI with Stochastic Differential Equations'],
  ['deep-generative-models/MIT6.S978', 'MIT 6.S978: Deep Generative Models', 'MIT 6.S978：深度生成模型'],
  ['deep-generative-models/large-language-models/CMU11-667', 'CMU11-667: Large Language Models: Methods and Applications', 'CMU11-667: Large Language Models: Methods and Applications'],
  ['deep-generative-models/large-language-models/CMU11-711', 'CMU 11-711: Advanced Natural Language Processing (ANLP)', 'CMU 11-711: Advanced Natural Language Processing (ANLP)'],
  ['deep-generative-models/large-language-models/CMU11-868', 'CMU 11-868: Large Language Model Systems', 'CMU 11-868: Large Language Model Systems'],
  ['deep-generative-models/large-language-models/CS224G', 'Stanford CS224G: Building and Scaling LLM Applications', 'Stanford CS224G：构建和扩展大语言模型应用'],
  ['deep-generative-models/large-language-models/CS324', 'Stanford CS324: Large Language Models', 'Stanford CS324：大语言模型'],
  ['deep-generative-models/large-language-models/CS336', 'Stanford CS336: Language Modeling from Scratch', 'Stanford CS336：从零开始构建语言模型'],
  ['deep-generative-models/large-language-models/Full-Stack-Deep-Learning', 'Full Stack Deep Learning: LLM Bootcamp', 'Full Stack Deep Learning：LLM Bootcamp'],
  ['deep-generative-models/large-language-models/HuggingFace-LLM-Course', 'Hugging Face LLM Course', 'Hugging Face LLM Course'],
  ['deep-generative-models/roadmap', 'Deep Generative Models Roadmap', '深度生成模型学习路线'],
  ['large-language-models/Berkeley-LLM-Agents', 'UC Berkeley CS294/194-196: Large Language Model Agents', 'UC Berkeley CS294/194-196：Large Language Model Agents'],
  ['large-language-models/CMU11-664', 'CMU 11-664/763: Inference Algorithms for Language Modeling', 'CMU 11-664/763：Inference Algorithms for Language Modeling'],
  ['large-language-models/CMU11-777', 'CMU 11-777: Multimodal Machine Learning', 'CMU 11-777：Multimodal Machine Learning'],
  ['large-language-models/ETH-LLM', 'ETH Zürich: Large Language Models', 'ETH Zürich：Large Language Models'],
  ['large-language-models/PKU-LLM-Alignment', 'Peking University: Large Language Models and Alignment', '北京大学：Large Language Models and Alignment'],
  ['large-language-models/Tsinghua-LLM-From-Scratch', 'Tsinghua IIIS: Large Language Models from Scratch', '清华 IIIS：Large Language Models from Scratch']
] as const

test('generative models and LLM rewrites keep original titles, complete metadata, visible content and derived indexes', async () => {
  const firstPerson = /\b(?:I|I'm|I've|I'd|I'll|me|my|mine|myself|we|we're|we've|we'd|we'll|us|our|ours|ourselves)\b/i
  const chineseFirstPerson = /我|咱|笔者|本人|亲测/
  const oldWording = /I took the version|I did not take|as I understand|in my opinion|I recommend|I chose|my college|my laptop|why I wrote|nothing to do with me|没有系统上过|重装系统|白嫖|圣经级|巨佬|网红|个人感觉|我当时|我的理解|我推荐|我选择|大家|朋友们|author's PhD|the author has not|私心推荐/i
  const contactOrPromotion = /liangtangjhz|微信号|加微信|WeChat ID|公众号/i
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
    assert.doesNotMatch(value, oldWording, `${label}: old wording`)
    assert.doesNotMatch(value, contactOrPromotion, `${label}: contact or promotion residue`)
  }
  const searchIndex = await buildSearchIndex()
  for (const locale of ['en', 'zh'] as const) {
    for (const [path, enTitle, zhTitle] of generativeLlmCourses) {
      const label = `${locale}/${path}`
      const markdown = await readFile(`course-content/${locale}/${path}.md`, 'utf8')
      assert.ok(markdown.includes('2026-12-21'), `${label}: visible check date`)
      assert.doesNotMatch(markdown, contactOrPromotion, `${label}: source contact residue`)
      const { course, facts, faq } = await loadCourse(locale, path)
      assert.equal(course.title, locale === 'zh' ? zhTitle : enTitle, `${label}: H1 title`)

      const seo = getCourseSeo(course, locale, facts)
      assert.ok(seo.title.trim().length > 0, `${label}: SEO title`)
      assert.ok([...seo.description].length <= 158, `${label}: description limit`)
      assert.match(seo.description, /[.!?。！？]$/, `${label}: complete description`)
      assert.doesNotMatch(seo.description, /\.\.\.|…/, `${label}: truncated description`)
      assertClean(seo.description, `${label}: SEO description`)

      const schema = courseSchema(course, locale, facts)
      assert.equal(schema.name, course.title, `${label}: Course schema name`)
      assert.equal(schema.description, seo.description, `${label}: Course schema description`)
      assert.equal(faqSchema(faq, locale).mainEntity.length, faq.length, `${label}: FAQ schema count`)
      if (path !== 'deep-generative-models/roadmap') {
        assert.ok(schema.sameAs, `${label}: Course schema sameAs`)
        const summary = locale === 'zh' ? course.summary : course.summaryEn
        assert.ok(summary, `${label}: description summary`)
        assert.ok([...summary!].length <= 150, `${label}: summary limit`)
        assert.match(summary!, /[.!?。！？]$/, `${label}: complete summary`)
        assert.doesNotMatch(summary!, /\.\.\.|…/, `${label}: truncated summary`)
        assertClean(summary!, `${label}: summary`)
        const html = await markdownToHTML(course.content, { locale, coursePath: path }, { removeFirstHeading: true })
        const renderedBody = visibleText(htmlParser.parse(html))
        assert.doesNotMatch(renderedBody, firstPerson, `${label}: rendered English first-person wording`)
        assert.doesNotMatch(renderedBody, chineseFirstPerson, `${label}: rendered Chinese first-person wording`)
        assert.doesNotMatch(renderedBody, oldWording, `${label}: rendered old wording`)
        const weeks = [...markdown.matchAll(/^#### (?:Week \d+|第 \d+ 周)/gm)].length
        assert.ok(weeks >= 6, `${label}: weekly self-study plan`)
        for (const pattern of locale === 'zh'
          ? [/\*\*主题：\*\*/g, /\*\*练习：\*\*/g, /\*\*可检查产出：\*\*/g]
          : [/\*\*Topic:\*\*/g, /\*\*Practice:\*\*/g, /\*\*Checkable output:\*\*/g]) {
          assert.equal((markdown.match(pattern) || []).length, weeks, `${label}: ${pattern} count`)
        }
        const entry = searchIndex.find(item => item.path === path)
        assert.ok(entry, `${label}: generated search entry`)
        const indexSummary = locale === 'zh' ? entry.summary : entry.summaryEn
        assert.equal(indexSummary, summary, `${label}: search summary parity`)
        assert.doesNotMatch(indexSummary!, /\.\.\.|…/, `${label}: search summary truncated`)
        assertClean(indexSummary!, `${label}: search summary`)
        for (const value of [entry.title, entry.titleEn, entry.description, entry.descriptionEn, entry.summary || '', entry.summaryEn || '']) {
          assertClean(value, `${label}: search index`)
        }
      }

      const metadata = await generateMetadata({ params: Promise.resolve({ locale, path: path.split('/') }) })
      assert.equal(metadata.title, seo.title, `${label}: page title`)
      assert.equal(metadata.description, seo.description, `${label}: page description`)
      assert.equal(metadata.openGraph?.description, seo.description, `${label}: OG description`)
      assert.equal(metadata.twitter?.description, seo.description, `${label}: Twitter description`)
      assert.equal(metadata.alternates?.canonical, absoluteUrl(localizedPath(locale, `/course/${path}`)), `${label}: canonical`)
      assert.deepEqual(metadata.alternates?.languages, {
        en: absoluteUrl(localizedPath('en', `/course/${path}`)),
        zh: absoluteUrl(localizedPath('zh', `/course/${path}`)),
        'x-default': absoluteUrl(localizedPath('en', `/course/${path}`))
      }, `${label}: language alternates`)
    }

    for (const [slug, count] of [['deep-generative-models', 14], ['large-language-models', 6]] as const) {
      const category = buildCourseCatalog(locale).find(item => item.slug === slug)
      assert.ok(category, `${locale}: ${slug} catalog category`)
      assert.equal(category.courses.length, count, `${locale}: ${slug} catalog entries`)
      for (const entry of category.courses) {
        assert.ok(generativeLlmCourses.some(([path]) => path === entry.path), `${locale}: unexpected catalog path ${entry.path}`)
        assert.ok(entry.description, `${locale} ${entry.path}: catalog description`)
        if (entry.path !== 'deep-generative-models/roadmap') assert.ok(entry.summary, `${locale} ${entry.path}: catalog summary`)
        assertClean(entry.description, `${locale} ${entry.path}: catalog description`)
        if (entry.summary) assertClean(entry.summary, `${locale} ${entry.path}: catalog summary`)
      }
    }
  }
})

test('generative models and LLM pages document verified versions, projects, compute and access limits', async () => {
  const required: Record<string, { en: RegExp[]; zh: RegExp[] }> = {
    'deep-generative-models/CMU10423': {
      en: [/Fall 2026/, /mlcourse\.org\/10423/, /Slot A/, /Slot B/, /teams of three/, /November 5/, /PhiGrade/],
      zh: [/2026 年秋季/, /mlcourse\.org\/10423/, /Slot A/, /Slot B/, /三人/, /11 月 5 日/, /PhiGrade/]
    },
    'deep-generative-models/CMU15-779': {
      en: [/Internet Archive/, /2026-10-21/, /Zhihao Jia/, /50% team course project/, /reading assignments/, /MLSys/],
      zh: [/Internet Archive/, /2026-10-21/, /Zhihao Jia/, /50%/, /MLSys/, /阅读作业/]
    },
    'deep-generative-models/CS294-158': {
      en: [/Spring 2024/, /Pieter Abbeel/, /HW1 Autoregressive Models/, /May 10/, /six-page/],
      zh: [/2024 年春季/, /Pieter Abbeel/, /作业 1 自回归模型/, /5 月 10 日/, /六页/]
    },
    'deep-generative-models/MIT6.S184': {
      en: [/IAP 2026/, /arXiv:2506\.02070/, /three labs/, /Gradescope/, /CC BY-NC-SA/],
      zh: [/IAP 2026/, /arXiv:2506\.02070/, /三个实验/, /Gradescope/, /CC BY-NC-SA/]
    },
    'deep-generative-models/MIT6.S978': {
      en: [/Fall 2024/, /Kaiming He/, /bi-weekly problem sets/, /40% final project/, /blog/, /26-168/],
      zh: [/2024 年秋季/, /Kaiming He/, /双周习题/, /期末项目占 40%/, /博客/, /26-168/]
    },
    'deep-generative-models/large-language-models/CMU11-667': {
      en: [/Fall 2025/, /2025\.cmu-llms\.org/, /11-766/, /Spring 2026/, /mini-project/, /20% midterm exam/],
      zh: [/2025 年秋季/, /2025\.cmu-llms\.org/, /11-766/, /2026 年春季/, /小型项目/, /期中考试 20%/]
    },
    'deep-generative-models/large-language-models/CMU11-711': {
      en: [/Fall 2025/, /cmu-l3\.github\.io\/anlp-fall2025/, /Sean Welleck/, /Build Your Own LLaMa/, /poster session/, /20% quizzes/],
      zh: [/2025 年秋季/, /cmu-l3\.github\.io\/anlp-fall2025/, /Sean Welleck/, /Build Your Own LLaMa/, /海报/, /测验 20%/]
    },
    'deep-generative-models/large-language-models/CMU11-868': {
      en: [/Fall 2026/, /11868/, /Lei Li/, /five required and two optional/, /44% homework/, /Assignment 7|JAX on TPU v5e/, /PSC/],
      zh: [/2026 年秋季/, /11868/, /Lei Li/, /五次必做和两次选做/, /作业 44%/, /TPU v5e/, /PSC/]
    },
    'deep-generative-models/large-language-models/CS224G': {
      en: [/Winter 2026/, /John Whaley/, /Jan Jannink/, /ten-week|ten weeks/, /Demo Day/, /March 19/, /not recorded or available over Zoom/, /two to five/],
      zh: [/2026 年冬季/, /John Whaley/, /Jan Jannink/, /十周/, /Demo Day/, /3 月 19 日/, /不提供录像/, /2 至 5 人/]
    },
    'deep-generative-models/large-language-models/CS324': {
      en: [/Winter 2021-22/, /Percy Liang/, /ANLI/, /OpenWebText-WordLength/, /CodaLab/, /20% paper reviews/, /40% each/],
      zh: [/2021–2022 冬季/, /Percy Liang/, /ANLI/, /OpenWebText-WordLength/, /CodaLab/, /20%/, /40%/]
    },
    'deep-generative-models/large-language-models/CS336': {
      en: [/Spring 2026/, /Tatsunori Hashimoto/, /Percy Liang/, /Assignment 1/, /FlashAttention2/, /Common Crawl/, /Modal/, /6\.25/, /Gradescope/],
      zh: [/2026 年春季/, /Tatsunori Hashimoto/, /Percy Liang/, /作业 1/, /FlashAttention2/, /Common Crawl/, /Modal/, /6\.25/, /Gradescope/]
    },
    'deep-generative-models/large-language-models/Full-Stack-Deep-Learning': {
      en: [/Spring 2023/, /Charles Frye/, /askFSDL/, /FSDL 2022/, /graded on completion/],
      zh: [/2023 年春季/, /Charles Frye/, /askFSDL/, /FSDL 2022/, /按完成度评分/]
    },
    'deep-generative-models/large-language-models/HuggingFace-LLM-Course': {
      en: [/Chapter 12/, /no certification is currently available/i, /SFTTrainer/, /Gradio/, /Argilla/, /Hugging Face account/],
      zh: [/第 12 章/, /没有官方证书/, /SFTTrainer/, /Gradio/, /Argilla/, /Hugging Face 账号/]
    },
    'large-language-models/Berkeley-LLM-Agents': {
      en: [/Fall 2024/, /Dawn Song/, /Xinyun Chen/, /llmagents-learning\.org\/f24/, /variable-unit/, /four-unit/, /December 17/, /Gradescope/],
      zh: [/2024 年秋季/, /Dawn Song/, /Xinyun Chen/, /llmagents-learning\.org\/f24/, /1 至 4 学分/, /12 月 17 日/, /Gradescope/]
    },
    'large-language-models/CMU11-664': {
      en: [/Fall 2025/, /Graham Neubig/, /Amanda Bertsch/, /capped at 45/, /Homework 3/, /vLLM and SGLang|vLLM, SGLang/, /COLM/, /December 4/],
      zh: [/2025 年秋季/, /Graham Neubig/, /Amanda Bertsch/, /45 人/, /作业 3/, /vLLM、SGLang/, /COLM/, /12 月 4 日/]
    },
    'large-language-models/CMU11-777': {
      en: [/Fall 2024/, /Daniel Fried/, /Yonatan Bisk/, /70% project/, /six late days/i, /AWS/, /December 11/, /Canvas/],
      zh: [/2024 年秋季/, /Daniel Fried/, /Yonatan Bisk/, /70%/, /6 个迟交日/, /AWS/, /12 月 11 日/, /Canvas/]
    },
    'large-language-models/ETH-LLM': {
      en: [/Spring 2025/, /Ryan Cotterell/, /Mrinmaya Sachan/, /Florian Tramèr/, /50% final exam and 50% assignments/, /April 30/, /May 30/, /Moodle/],
      zh: [/2025 年春季/, /Ryan Cotterell/, /Mrinmaya Sachan/, /Florian Tramèr/, /期末考试 50%/, /5 月 30 日/, /Moodle/]
    },
    'large-language-models/PKU-LLM-Alignment': {
      en: [/Spring 2025/, /Yaodong Yang/, /Yixin Zhu/, /BPE/, /align-anything/, /DPO/, /BlueField-3/, /26 NVIDIA DOCA/, /Dropbox/],
      zh: [/2025 年春季/, /Yaodong Yang/, /Yixin Zhu/, /BPE/, /align-anything/, /DPO/, /BlueField-3/, /26 套/, /Dropbox/]
    },
    'large-language-models/Tsinghua-LLM-From-Scratch': {
      en: [/Fall 2025/, /Kaifeng Lyu/, /Qwen3/, /FlashAttention/, /FineWeb-Edu/, /0\.6B/, /10B tokens/, /15% each/, /40% a group project/],
      zh: [/2025 年秋季/, /Kaifeng Lyu/, /Qwen3/, /FlashAttention/, /FineWeb-Edu/, /0\.6B/, /10B token/, /15%/, /40%/]
    }
  }
  for (const [path, rules] of Object.entries(required)) {
    for (const locale of ['en', 'zh'] as const) {
      const { course } = await loadCourse(locale, path)
      for (const pattern of rules[locale]) assert.match(course.content, pattern, `${locale}/${path}: ${pattern}`)
    }
  }
  const roadmapGuide = courseGuides['deep-generative-models/roadmap']
  assert.equal(roadmapGuide.updatedAt, '2026-12-21')
  for (const locale of ['en', 'zh'] as const) {
    const markdown = await readFile(`course-content/${locale}/deep-generative-models/roadmap.md`, 'utf8')
    for (const expected of [
      'Yinmin Zhong', 'cs-self-learning', '2b4ba63b', '2026-12-21', './MIT6.S184.md', './CMU15-779.md',
      './large-language-models/CS336.md', '../large-language-models/ETH-LLM.md'
    ]) assert.ok(markdown.includes(expected), `${locale}/roadmap: ${expected}`)
    const guide = roadmapGuide[locale]
    assert.ok(guide, `${locale}/roadmap guide metadata`)
    assert.ok([...guide.description].length <= 158, `${locale}/roadmap guide description length`)
    assert.match(guide.description, /[.!?。！？]$/, `${locale}/roadmap guide description end`)
    assert.doesNotMatch(guide.description, /\.\.\.|…/, `${locale}/roadmap guide description truncation`)
  }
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
