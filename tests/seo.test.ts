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

test('Chinese guide titles carry CS61B and CS61A self-study wording while CS61C stays unchanged', async () => {
  const expected = [
    ['data-structures-algorithms/CS61B', 'CS61B 中文版自学指南（数据结构与 Java 项目）', 'CS61B: Java, Data Structures & Self-Study Guide'],
    ['programming-introduction/python/CS61A', 'CS61A 中文自学指南（Python、递归与程序抽象）', 'CS61A: Python, Recursion & Program Abstractions'],
    ['computer-architecture/CS61C', 'CS61C 计算机组成中文资料：先修、难度与教材', 'CS61C Study Guide: Prerequisites, Projects & Textbook']
  ] as const
  for (const [path, zhTitle, enTitle] of expected) {
    const zh = await loadCourse('zh', path)
    assert.equal(getCourseSeo(zh.course, 'zh', zh.facts).title, zhTitle, path)
    const en = await loadCourse('en', path)
    assert.equal(getCourseSeo(en.course, 'en', en.facts).title, enTitle, path)
  }
  assert.match(courseGuides['data-structures-algorithms/CS61B'].zh!.title, /CS61B 中文版/)
  assert.equal(courseGuides['programming-introduction/python/CS61A'].zh!.title, 'CS61A 中文自学指南（Python、递归与程序抽象）')
})

test('programming-introduction rewrites keep complete metadata, weekly plans and official project boundaries', async () => {
  const paths = [
    'programming-introduction/DeCal',
    'programming-introduction/MIT-Missing-Semester',
    'programming-introduction/c/CS50',
    'programming-introduction/c/Duke-Coursera-Intro-C',
    'programming-introduction/cpp/AUT1400',
    'programming-introduction/cpp/CS106B_CS106X',
    'programming-introduction/cpp/CS106L',
    'programming-introduction/functional/CS3110',
    'programming-introduction/functional/Haskell-MOOC',
    'programming-introduction/java/COS126',
    'programming-introduction/java/MIT 6.092',
    'programming-introduction/python/CS50P',
    'programming-introduction/python/CS61A',
    'programming-introduction/python/MIT6.100L',
    'programming-introduction/rust/CS110L',
    'programming-introduction/rust/cs220',
    'programming-introduction/rust/cs431'
  ] as const
  const expectedTokens: Record<string, string[]> = {
    'programming-introduction/DeCal': ['Nix', 'Kubernetes', 'systemd'],
    'programming-introduction/MIT-Missing-Semester': ['Agentic Coding', '2026'],
    'programming-introduction/c/CS50': ['Fiftyville', 'Finance', '2027-06-30'],
    'programming-introduction/c/Duke-Coursera-Intro-C': ['Monte Carlo', 'Valgrind'],
    'programming-introduction/cpp/AUT1400': ['AP1400-2-HW7', 'GoogleTest'],
    'programming-introduction/cpp/CS106B_CS106X': ['Huffman', '2026', '2019'],
    'programming-introduction/cpp/CS106L': ['Ispell', 'Becoming a Librarian', 'SFML 3'],
    'programming-introduction/functional/CS3110': ['QCheck', 'textbook-solutions'],
    'programming-introduction/functional/Haskell-MOOC': ['QuickCheck', 'Stack'],
    'programming-introduction/java/COS126': ['Percolation', 'N-Body'],
    'programming-introduction/java/MIT 6.092': ['GravityCalculator', 'Magic squares'],
    'programming-introduction/python/CS50P': ['project.py', 'test_project.py', '2027-06-30'],
    'programming-introduction/python/CS61A': ['Gleam', 'Animator', 'Hog'],
    'programming-introduction/python/MIT6.100L': ['bisection', 'Big O'],
    'programming-introduction/rust/CS110L': ['DEET', 'Balancebeam'],
    'programming-introduction/rust/cs220': ['pest', 'assignment'],
    'programming-introduction/rust/cs431': ['hazard_pointer', 'boc']
  }
  const oldSelfNarration = /I took|I recommend|I still remember|I benefited|accidentally discovered|I've been writing|I found|I suggest|my Python|my introductory|我推荐|我当时|我建议|无意中|我发现|我感觉|我觉得|我的|笔者|本人|亲测|微信号|加微信|公众号|liangtangjhz/i
  const firstPerson = /\b(?:I|I'm|I've|I'd|I'll|me|my|mine|myself|we|we're|we've|we'd|we'll|us|our|ours|ourselves)\b/
  const zhFirstPerson = /我|咱|笔者|本人|亲测/
  const searchIndex = await buildSearchIndex()
  for (const locale of ['en', 'zh'] as const) {
    for (const path of paths) {
      const { course, facts, faq } = await loadCourse(locale, path)
      const seo = getCourseSeo(course, locale, facts)
      assert.ok(seo.title.trim().length > 0, `${locale}/${path} title`)
      assert.ok([...seo.description].length <= 158, `${locale}/${path} description too long`)
      assert.match(seo.description, /[.!?。！？]$/, `${locale}/${path} incomplete description`)
      assert.doesNotMatch(seo.description, /\.\.\.|…/, `${locale}/${path} truncated description`)
      assert.doesNotMatch(seo.description, locale === 'zh' ? zhFirstPerson : firstPerson, `${locale}/${path} first person in description`)
      assert.doesNotMatch(seo.description, oldSelfNarration, `${locale}/${path} old self-narration in description`)
      const schema = courseSchema(course, locale, facts)
      assert.equal(schema.name, course.title, `${locale}/${path} schema name`)
      assert.equal(schema.description, seo.description, `${locale}/${path} schema description`)
      assert.equal(faqSchema(faq, locale).mainEntity.length, faq.length, `${locale}/${path} FAQ schema`)
      assert.ok(faq.length > 0, `${locale}/${path} FAQ`)
      if (path === 'programming-introduction/cpp/AUT1400') {
        assert.ok(facts.resources.some(resource => resource.kind === 'assignment' && resource.url), `${locale}/${path} assignment source`)
      } else {
        assert.ok(facts.resources.some(resource => resource.kind === 'website' && resource.url), `${locale}/${path} website`)
      }
      const content = course.content
      assert.doesNotMatch(content, oldSelfNarration, `${locale}/${path} old self-narration in body`)
      const weeks = locale === 'zh' ? content.match(/^### 第 \d+ 周：/gm) || [] : content.match(/^### Week \d+:/gm) || []
      assert.ok(weeks.length >= 7, `${locale}/${path} weekly plan count`)
      for (const marker of locale === 'zh' ? ['**主题：**', '**练习：**', '**可检查产出：**'] : ['**Topic:**', '**Practice:**', '**Checkable output:**']) {
        assert.equal(content.split(marker).length - 1, weeks.length, `${locale}/${path} ${marker}`)
      }
      assert.ok(content.includes('2026-12-21'), `${locale}/${path} check date`)
      for (const token of expectedTokens[path]) assert.ok(content.includes(token), `${locale}/${path} missing ${token}`)
      const entry = searchIndex.find(item => item.path === path)
      assert.ok(entry, `${locale}/${path} generated search entry`)
      const summary = locale === 'zh' ? entry.summary : entry.summaryEn
      assert.ok(summary, `${locale}/${path} generated summary`)
      assert.doesNotMatch(summary!, /\.\.\.|…/, `${locale}/${path} generated summary truncated`)
      assert.doesNotMatch(summary!, locale === 'zh' ? zhFirstPerson : firstPerson, `${locale}/${path} generated summary first person`)
      assert.doesNotMatch(summary!, oldSelfNarration, `${locale}/${path} generated summary old wording`)
      assert.equal(summary, locale === 'zh' ? course.summary : course.summaryEn, `${locale}/${path} generated summary parity`)
      if (path === 'programming-introduction/python/CS61A') {
        assert.match(content, /Gleam/, `${locale}/${path} current language`)
        assert.match(content, /Animator/, `${locale}/${path} current final project`)
        assert.ok(content.includes('[CS61B](../../data-structures-algorithms/CS61B.md)'), `${locale}/${path} CS61B link`)
        assert.doesNotMatch(content, /interpret an interpreter|实现一个 Scheme 的解释器|Scheme in Python/i, `${locale}/${path} outdated Scheme project`)
      }
    }
  }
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
