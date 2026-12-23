import assert from 'node:assert/strict'
import { test } from 'node:test'
import path from 'node:path'
import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { JSDOM } from 'jsdom'
import { renderToStaticMarkup } from 'react-dom/server'
import type { ReactNode } from 'react'
import { NextIntlClientProvider } from 'next-intl'
import { NextRequest } from 'next/server'
import { AppRouterContext } from 'next/dist/shared/lib/app-router-context.shared-runtime'
import { PathnameContext, SearchParamsContext } from 'next/dist/shared/lib/hooks-client-context.shared-runtime'
import { GET as getCourses } from '../src/app/api/[locale]/courses/route'
import { GET as searchCourses } from '../src/app/api/search/route'
import MDXRenderer from '../src/components/MDXRenderer'
import CourseLearningActions from '../src/components/CourseLearningActions'
import HomeLearningPanel from '../src/components/HomeLearningPanel'
import AboutPage, { generateMetadata as aboutMetadata } from '../src/app/[locale]/about/page'
import CategoryPage from '../src/app/[locale]/courses/[...category]/page'
import CourseFactSheet from '../src/components/CourseFactSheet'
import CourseFaq from '../src/components/CourseFaq'
import CourseComparisonTable from '../src/components/CourseComparisonTable'
import CourseStudyGuide from '../src/components/CourseStudyGuide'
import { categoryFaqs, categoryGuides } from '../src/data/category-guides'
import { courseGuides } from '../src/data/course-guides'
import { loadCourse } from '../src/lib/coursePageData'
import { parseMarkdownFile, type Course } from '../src/lib/courseParser'
import { buildCourseFaq, extractCourseFacts, factSheetRows, formatStudyHours, type FactLocale } from '../src/lib/courseFacts'
import { courseListSchema, courseSchema, faqSchema, getCourseSeo } from '../src/lib/courseSeo'
import { buildDynamicRoutePath, localizedPath } from '../src/lib/pathUtils'
import { markdownToHTML } from '../src/lib/markdownProcessor'
import type { CourseCatalogCategory, SearchResult } from '../src/lib/searchIndex'
import enMessages from '../messages/en.json'
import zhMessages from '../messages/zh.json'

function sampleCourse(overrides: Partial<Course> = {}): Course {
  return {
    id: 'CS123', slug: 'CS123', path: 'example/CS123', title: 'CS123',
    content: '', description: '', hasEnglishVersion: true, ...overrides
  }
}

async function readCourse(locale: FactLocale, route: string): Promise<Course> {
  return sampleCourse({
    ...await parseMarkdownFile(path.join(process.cwd(), 'course-content', locale, `${route}.md`), locale),
    id: route, path: route, slug: route.split('/').pop()!
  })
}

test('CS224n and MIT 6.S191 prerequisites agree across course pages and APIs', async t => {
  const cases = [
    {
      slug: 'CS224n',
      en: 'Python proficiency, calculus, linear algebra, probability and statistics. ML experience helps',
      zh: '熟练使用 Python，具备微积分、线性代数、概率论与统计基础。机器学习经验有帮助',
      guide: true
    },
    {
      slug: 'MIT6.S191',
      en: 'Calculus and linear algebra (Python optional)',
      zh: '基础微积分与线性代数，Python 经验有帮助但不作要求',
      guide: false
    }
  ]
  for (const { slug, guide, ...expected } of cases) {
    for (const locale of ['en', 'zh'] as const) {
      await t.test(`${locale}/${slug}`, async () => {
        const route = `deep-learning/${slug}`
        const { course, facts, faq } = await loadCourse(locale, route)
        const prerequisites = expected[locale]
        assert.equal(facts.prerequisites, prerequisites)
        const question = faq.find(item => (locale === 'zh' ? /先修要求/ : /prerequisites/).test(item.q))
        assert.ok(question)
        assert.ok(question.a.includes(prerequisites))
        assert.equal(courseSchema(course, locale, facts).coursePrerequisites, prerequisites)
        assert.equal(faqSchema(faq, locale).mainEntity.find(item => item.name === question.q)?.acceptedAnswer.text, question.a)

        const dom = new JSDOM(renderToStaticMarkup(<>
          <CourseFactSheet rows={factSheetRows(course, facts, locale)} resources={facts.resources} locale={locale} />
          <CourseFaq items={faq} locale={locale} />
          {guide && <CourseStudyGuide coursePath={route} courses={[]} locale={locale} />}
        </>))
        const { document } = dom.window
        assert.ok([...document.querySelectorAll('dd')].some(row => row.textContent === prerequisites))
        assert.ok([...document.querySelectorAll('details p')].some(answer => answer.textContent === question.a))
        if (guide) assert.ok(document.querySelector('#study-guide-title + p')?.textContent?.includes(prerequisites))
        dom.window.close()

        const catalogResponse = await getCourses(new Request(`https://example.com/api/${locale}/courses`), { params: Promise.resolve({ locale }) })
        assert.equal(catalogResponse.status, 200)
        const catalog: CourseCatalogCategory[] = await catalogResponse.json()
        const entry = catalog.find(category => category.slug === 'deep-learning')?.courses.find(item => item.path === route)
        assert.ok(entry)
        assert.ok(entry.description.includes(prerequisites))

        const query = slug === 'MIT6.S191' ? '6.S191' : slug
        const searchResponse = await searchCourses(new NextRequest(`https://example.com/api/search?q=${query}&locale=${locale}`))
        assert.equal(searchResponse.status, 200)
        const { results }: { results: SearchResult[] } = await searchResponse.json()
        const result = results.find(item => item.course.path === route)?.course
        assert.ok(result)
        assert.equal(locale === 'zh' ? result.description : result.descriptionEn, entry.description)
      })
    }
  }
  await t.test('deep-learning category guide and FAQ', () => {
    const guide = categoryGuides['deep-learning']
    const faq = categoryFaqs['deep-learning']
    assert.match(guide.en, /MIT 6\.S191 requires calculus and linear algebra\. Python is optional/)
    assert.match(guide.zh, /MIT 6\.S191 要求微积分和线性代数，Python 可选/)
    assert.ok(faq.en.some(item => item.a.includes(cases[0].en)))
    assert.ok(faq.zh.some(item => item.a.includes(cases[0].zh)))
  })
})

const cmu10414PrerequisitesEn = 'Systems programming (15-213), linear algebra, calculus, probability, basic proofs, Python, C++, machine learning basics'

for (const [slug, cases] of [
  ['AICS', [
    ['en', 'Linear algebra, probability and statistics, computer organization', 'Intelligent Computing Systems'],
    ['zh', '线性代数、概率论与数理统计、计算机组成原理', '智能计算系统']
  ]],
  ['CMU10-414', [
    ['en', cmu10414PrerequisitesEn, '10-414'],
    ['zh', '系统编程（15-213）、线性代数、微积分、概率论、基础证明、Python 和 C++、机器学习基础', '10-414']
  ]],
  ['CMU15-442', [
    ['en', 'Systems programming (15-213), linear algebra, basic math, Python and C/C++, machine learning or AI', '15-442'],
    ['zh', '系统编程（15-213）、线性代数、基础数学、Python 和 C/C++、机器学习或人工智能基础', '15-442']
  ]]
] as const) test(`${slug} prerequisites agree across course pages and APIs`, async t => {
  const route = `machine-learning-systems/${slug}`
  for (const [locale, prerequisites, query] of cases) {
    await t.test(locale, async () => {
      const { course, facts, faq } = await loadCourse(locale, route)
      assert.equal(facts.prerequisites, prerequisites)
      const question = faq.find(item => (locale === 'zh' ? /先修要求/ : /prerequisites/).test(item.q))
      assert.ok(question)
      assert.ok(question.a.includes(prerequisites))
      assert.equal(courseSchema(course, locale, facts).coursePrerequisites, prerequisites)
      assert.equal(faqSchema(faq, locale).mainEntity.find(item => item.name === question.q)?.acceptedAnswer.text, question.a)

      const dom = new JSDOM(renderToStaticMarkup(<>
        <CourseFactSheet rows={factSheetRows(course, facts, locale)} resources={facts.resources} locale={locale} />
        <CourseFaq items={faq} locale={locale} />
      </>))
      try {
        const { document } = dom.window
        assert.ok([...document.querySelectorAll('dd')].some(row => row.textContent === prerequisites))
        assert.ok([...document.querySelectorAll('details p')].some(answer => answer.textContent === question.a))
      } finally {
        dom.window.close()
      }

      const catalogResponse = await getCourses(new Request(`https://example.com/api/${locale}/courses`), { params: Promise.resolve({ locale }) })
      assert.equal(catalogResponse.status, 200)
      const catalog: CourseCatalogCategory[] = await catalogResponse.json()
      const entry = catalog.find(category => category.slug === 'machine-learning-systems')?.courses.find(item => item.path === route)
      assert.ok(entry)
      assert.ok(entry.description.includes(prerequisites))

      const searchResponse = await searchCourses(new NextRequest(`https://example.com/api/search?q=${encodeURIComponent(query)}&locale=${locale}`))
      assert.equal(searchResponse.status, 200)
      const { results }: { results: SearchResult[] } = await searchResponse.json()
      const result = results.find(item => item.course.path === route)?.course
      assert.ok(result)
      assert.equal(locale === 'zh' ? result.description : result.descriptionEn, entry.description)
    })
  }
})

test('AICS labels the archived resources by purpose and links the textbook in both FAQs', async t => {
  const base = 'https://web.archive.org/web/'
  const origin = 'https://novel.ict.ac.cn/aics/kcjj/'
  const archives = [
    ['other', `${base}20260726230940/${origin}kcjj/`, 'Related resources', '相关资源'],
    ['other', `${base}20260726230943/${origin}kcdg/`, 'Related resources', '相关资源'],
    ['assignment', `${base}20260726231436/${origin}kcsy/`, 'Assignments & labs', '作业与实验'],
    ['textbook', `${base}20260726230942/${origin}kcjc/`, 'Textbook', '课程教材']
  ] as const
  const textbookUrl = archives[3][1]
  for (const locale of ['en', 'zh'] as const) {
    await t.test(locale, async () => {
      const { facts, faq } = await loadCourse(locale, 'machine-learning-systems/AICS')
      const dom = new JSDOM(renderToStaticMarkup(<>
        <CourseFactSheet rows={[]} resources={facts.resources} locale={locale} />
        <CourseFaq items={faq} locale={locale} />
      </>))
      const { document } = dom.window
      for (const [kind, url, enLabel, zhLabel] of archives) {
        assert.deepEqual(facts.resources.filter(resource => resource.url === url).map(resource => resource.kind), [kind], url)
        const badge = document.querySelector(`ul a[href="${url}"] span`)
        assert.equal(badge?.textContent, locale === 'zh' ? zhLabel : enLabel, url)
      }
      const question = faq.find(item => (locale === 'zh' ? /有教材吗/ : /Is there a textbook/).test(item.q))
      assert.ok(question)
      const answer = [...document.querySelectorAll('details')].find(item => item.querySelector('h3')?.textContent === question.q)
      assert.ok(answer)
      assert.deepEqual([...answer.querySelectorAll('a')].map(link => link.getAttribute('href')), [textbookUrl])
      const schemaAnswer = faqSchema(faq, locale).mainEntity.find(item => item.name === question.q)?.acceptedAnswer.text
      assert.ok(schemaAnswer)
      assert.ok(schemaAnswer.includes(textbookUrl))
      assert.doesNotMatch(schemaAnswer, /Course Overview|课程简介|\/kcjj\/kcjj\//)
      dom.window.close()
    })
  }
})

test('resource fragments survive extraction, fact sheet links and rendered FAQ links', async () => {
  const cases = [
    ['zh', 'programming-languages-design/PKU-SoftwareAnalysis', 'https://liveclass.org.cn/cloudCourse/#/courseDetail/8mI06L2eRqk8GcsW'],
    ['en', 'programming-languages-design/PKU-SoftwareAnalysis', 'https://liveclass.org.cn/cloudCourse/#/courseDetail/8mI06L2eRqk8GcsW'],
    ['en', 'computer-systems-basics/CSAPP', 'https://scs.hosted.panopto.com/Panopto/Pages/Sessions/List.aspx#folderID=%22b96d90ae-9871-4fae-91e2-b1627b43e25e%22']
  ] as const
  for (const [locale, route, url] of cases) {
    const course = await readCourse(locale, route)
    const facts = extractCourseFacts(course.content, locale)
    assert.equal(facts.resources.find(resource => resource.kind === 'video')?.url, url, route)
    const faq = buildCourseFaq(course, facts, locale)
    for (const component of [
      <CourseFactSheet key="facts" rows={[]} resources={facts.resources} locale={locale} />,
      <CourseFaq key="faq" items={faq} locale={locale} />
    ]) {
      const dom = new JSDOM(renderToStaticMarkup(component))
      assert.ok([...dom.window.document.querySelectorAll('a')].some(link => link.getAttribute('href') === url), route)
      dom.window.close()
    }
    assert.ok(faqSchema(faq, locale).mainEntity.some(item => item.acceptedAnswer.text.includes(url)))
  }
})

test('URL cleanup removes tracking parameters but preserves functional queries and distinct fragments', () => {
  const facts = extractCourseFacts(`## Resources
- Textbooks: [Notes](https://example.org/course?edition=2026&lang=zh&utm_source=share#%E8%AF%BE%E7%A8%8B)
- Assignments: <https://example.org/course?edition=2026&lang=zh&vd_source=share#homework>
- Videos: [Unmodified](https://example.org/player?q=course%20name#/course/12?part=3)
`, 'en')
  assert.deepEqual(facts.resources.map(resource => resource.url).sort(), [
    'https://example.org/course?edition=2026&lang=zh#%E8%AF%BE%E7%A8%8B',
    'https://example.org/course?edition=2026&lang=zh#homework',
    'https://example.org/player?q=course%20name#/course/12?part=3'
  ].sort())
})

test('EE16 textbook and assignment section links are not deduplicated into its homepage', async () => {
  const course = await readCourse('en', 'electronics-basics/EE16')
  const facts = extractCourseFacts(course.content, 'en')
  for (const [kind, url] of [
    ['website', 'https://eecs16b.org/'],
    ['textbook', 'https://eecs16b.org/#notes'],
    ['assignment', 'https://eecs16b.org/#schedule']
  ]) assert.ok(facts.resources.some(resource => resource.kind === kind && resource.url === url), url)
})

test('CS571 weekly workload is preserved as text and omitted from total-duration schema', async () => {
  for (const locale of ['zh', 'en'] as const) {
    const course = await readCourse(locale, 'web-development/CS571')
    const facts = extractCourseFacts(course.content, locale)
    assert.match(facts.hours || '', locale === 'zh' ? /3 学分.*75 分钟.*6 小时/ : /3 credits.*75-minute.*hrs\/week/)
    assert.equal('timeRequired' in courseSchema(course, locale, facts), false)
    const collection = courseListSchema([course], locale, 'Courses', new Map([[course.path, facts]]))
    assert.equal('timeRequired' in collection.itemListElement[0].item, false)
    const withoutSummary = { ...course, summary: '', summaryEn: '' }
    assert.doesNotMatch(getCourseSeo(withoutSummary, locale, facts).description, /~3 hours|约 3 学时/)
  }
})

test('structured total duration accepts only explicit finite positive hours', () => {
  const durations: Array<[Course['duration'], string]> = [
    ['60 小时', 'PT60H'], ['20', 'PT20H'], ['2.5 hours', 'PT2.5H'], ['0.5h', 'PT0.5H'],
    ['75 学时', 'PT75H'], [{ value: 150, originalText: '150 hours' }, 'PT150H'],
    [{ value: 2, originalText: '2.5 hours' }, 'PT2.5H'], [{ value: 2.5, originalText: '' }, 'PT2.5H']
  ]
  for (const [duration, expected] of durations) {
    assert.equal(courseSchema(sampleCourse({ duration }), 'en').timeRequired, expected, JSON.stringify(duration))
  }
})

test('ranges, bounds, weekly workloads and non-hour units never become a single total', () => {
  const ambiguous = ['60–80 hours', '少于 15 小时', '100h+', '约 60 小时', '因人而异',
    'Varying according to the learner', '2 hrs/week, 12 weeks', '2 weeks', '20 minutes', '0', '-2', 'Infinity', 'NaN']
  for (const originalText of ambiguous) {
    for (const duration of [originalText, { value: 2, originalText }]) {
      assert.equal('timeRequired' in courseSchema(sampleCourse({ duration }), 'zh'), false, JSON.stringify(duration))
    }
  }
  for (const value of [0, -1, Infinity, NaN]) {
    assert.equal('timeRequired' in courseSchema(sampleCourse({ duration: { value, originalText: '' } }), 'en'), false)
  }
  const facts = extractCourseFacts('## Introduction\n- Class Hour: 2 hrs/week, 12 weeks', 'en')
  assert.equal('timeRequired' in courseSchema(sampleCourse({ duration: '2 hours' }), 'en', facts), false)
})

test('workload FAQ repeats the source estimate without inventing its origin, scope or extra effort', async () => {
  for (const locale of ['zh', 'en'] as const) {
    const course = await readCourse(locale, 'web-development/CS571')
    const facts = extractCourseFacts(course.content, locale)
    const faq = buildCourseFaq(course, facts, locale)
    const answer = faq.find(item => /难吗|how (?:hard|long)/.test(item.q))!.a
    assert.ok(facts.hours && answer.includes(facts.hours))
    assert.doesNotMatch(answer, /官方|只包含|一半|official|lectures and reading only|50%/i)
    assert.equal(faqSchema(faq, locale).mainEntity.find(item => item.acceptedAnswer.text === answer)?.acceptedAnswer.text, answer)
  }
})

test('qualitative workload, ranges and lower bounds retain their wording in facts and FAQ', () => {
  for (const locale of ['zh', 'en'] as const) {
    for (const hours of [locale === 'zh' ? '因人而异' : 'Varying according to the learner', '100h+', '60–80 hours']) {
      const course = sampleCourse({ duration: hours })
      const facts = { resources: [], hours }
      assert.equal(factSheetRows(course, facts, locale).find(row => /学时|hours/.test(row.label))?.value, hours)
      const answer = buildCourseFaq(course, facts, locale)[0].a
      assert.ok(answer.includes(hours))
      assert.doesNotMatch(answer, /因人而异 小时|learner hours|只包含|50%|官方给出/)
    }
  }
})

test('FAQ does not imply an estimate exists when only difficulty is provided', () => {
  for (const locale of ['zh', 'en'] as const) {
    const faq = buildCourseFaq(sampleCourse({ difficulty: 'Intermediate' }), { resources: [] }, locale)
    assert.equal(faq.length, 1)
    assert.match(faq[0].a, locale === 'zh' ? /进阶/ : /Intermediate/)
    assert.doesNotMatch(faq[0].a, /时长|学时|小时|一半|time|estimate|hours|50%/i)
    assert.deepEqual(buildCourseFaq(sampleCourse(), { resources: [] }, locale), [])
  }
})

for (const locale of ['en', 'zh'] as const) {
  test(`CS144 ${locale} supplies CS111 to fact sheet, comparison, FAQ and schema`, async () => {
    const course = await readCourse(locale, 'computer-networks/CS144')
    const facts = extractCourseFacts(course.content, locale)
    assert.equal(facts.prerequisites, 'CS111')
    assert.equal(facts.language, 'C++')
    assert.equal(facts.hours, locale === 'en' ? '100 hours' : '100 小时')
    const rows = factSheetRows(course, facts, locale)
    assert.ok(rows.some(row => row.label === (locale === 'en' ? 'Prerequisites' : '先修要求') && row.value === 'CS111'))
    assert.ok(buildCourseFaq(course, facts, locale).some(item => /prerequisites|先修要求/.test(item.q) && item.a.includes('CS111')))
    assert.equal(courseSchema(course, locale, facts).coursePrerequisites, 'CS111')
    const html = renderToStaticMarkup(<CourseComparisonTable locale={locale} rows={[{title: course.title, routePath: course.path, prerequisites: facts.prerequisites}]} />)
    assert.ok(html.includes('CS111'))
  })

  test(`MIT 6.824 ${locale} uses the official prerequisites in facts, comparison, FAQ and schema`, async () => {
    const course = await readCourse(locale, 'parallel-distributed-systems/MIT6.824')
    const facts = extractCourseFacts(course.content, locale)
    const prerequisites = locale === 'en'
      ? 'MIT 6.1910 and one of 6.1800 or 6.1810 (or equivalent); substantial programming experience is recommended'
      : 'MIT 6.1910 和 6.1800 或 6.1810 中的一门（或同等基础）；建议具备较强编程经验'
    assert.equal(facts.prerequisites, prerequisites)
    assert.match(course.content, locale === 'en'
      ? /6\.1810 \(or equivalent\) as prerequisites\. Substantial programming experience is helpful/
      : /6\.1810 中的一门（或同等基础）。具备较强编程经验有助于完成实验/)

    const rows = factSheetRows(course, facts, locale)
    assert.ok(rows.some(row => row.label === (locale === 'en' ? 'Prerequisites' : '先修要求') && row.value === prerequisites))
    const comparison = renderToStaticMarkup(<CourseComparisonTable locale={locale} rows={[
      { title: course.title, routePath: course.path, prerequisites: facts.prerequisites }
    ]} />)
    assert.ok(comparison.includes(prerequisites))

    const faq = buildCourseFaq(course, facts, locale)
    const prerequisiteFaq = faq.find(item => /prerequisites|先修要求/.test(item.q))
    assert.ok(prerequisiteFaq)
    assert.ok(prerequisiteFaq.a.includes(prerequisites))
    assert.equal(faqSchema(faq, locale).mainEntity.find(item => item.name === prerequisiteFaq.q)?.acceptedAnswer.text, prerequisiteFaq.a)
    assert.equal(courseSchema(course, locale, facts).coursePrerequisites, prerequisites)
    const list = courseListSchema([course], locale, 'Distributed Systems', new Map([[course.path, facts]]))
    assert.equal(list.itemListElement[0].item.coursePrerequisites, prerequisites)

    const guide = courseGuides['parallel-distributed-systems/MIT6.824'][locale]
    assert.ok(guide)
    assert.ok(guide.prerequisites.includes('6.1910'))
    assert.ok(guide.prerequisites.includes(locale === 'en' ? '6.1800 or 6.1810' : '6.1800 或 6.1810'))
    assert.match(guide.prerequisites, locale === 'en'
      ? /substantial programming experience is recommended/
      : /建议具备较强编程经验/)
  })

  test(`CS346 ${locale} uses the archived course homepage across visible links and schema`, async () => {
    const { course, facts, faq } = await loadCourse(locale, 'database-systems/CS346')
    const original = 'https://web.stanford.edu/class/cs346/2015/'
    const archive = `https://web.archive.org/web/20260924064932/${original}`
    const dom = new JSDOM(renderToStaticMarkup(<>
      <CourseFactSheet rows={factSheetRows(course, facts, locale)} resources={facts.resources} locale={locale} />
      <CourseFaq items={faq} locale={locale} variant="flat" />
    </>) + await markdownToHTML(course.content))
    try {
      const { document } = dom.window
      assert.equal(document.querySelector('section[aria-label] a')?.getAttribute('href'), archive)
      const faqAnswer = document.querySelector(`section[aria-labelledby="course-faq"] a[href="${archive}"]`)?.closest('details')
      assert.ok(faqAnswer)
      const question = faqAnswer.querySelector('h3')?.textContent
      assert.ok(faqSchema(faq, locale).mainEntity.find(item => item.name === question)?.acceptedAnswer.text.includes(archive))
      assert.equal(courseSchema(course, locale, facts).sameAs, archive)
      assert.equal(document.querySelector(`a[href="${original}"]`), null)
      const resource = document.querySelector(`body > ul a[href="${archive}"]`)?.closest('li')
      assert.equal(resource?.querySelector('code')?.textContent, original)
      assert.match(resource?.textContent ?? '', /404/)
    } finally {
      dom.window.close()
    }
  })

  test(`CS144 ${locale} keeps optional reading without a textbook FAQ`, async () => {
    const { course, faq } = await loadCourse(locale, 'computer-networks/CS144')
    const dom = new JSDOM(await markdownToHTML(course.content) +
      renderToStaticMarkup(<CourseFaq items={faq} locale={locale} variant="flat" />))
    try {
      const { document } = dom.window
      const absence = locale === 'zh' ? '课程教材：无' : 'Textbook: None'
      assert.ok([...document.querySelectorAll('li')].some(item => item.textContent === absence))
      for (const url of [
        'https://ocw.mit.edu/courses/res-6-004-principles-of-computer-system-design-an-introduction-spring-2009/mitres6_033_s09_textbook.pdf',
        'https://gaia.cs.umass.edu/kurose_ross/index.php',
        'https://book.systemsapproach.org/'
      ]) {
        assert.ok(document.querySelector(`li a[href="${url}"]`), url)
      }

      const textbook = locale === 'zh' ? /教材/ : /textbook/i
      const questions = [...document.querySelectorAll('details summary')].map(item => item.textContent ?? '')
      assert.ok(questions.length > 0)
      assert.deepEqual(questions.filter(q => textbook.test(q)), [])
      assert.deepEqual(faqSchema(faq, locale).mainEntity.filter(item => textbook.test(item.name)), [])
    } finally {
      dom.window.close()
    }
  })
}

test('metadata heading aliases respect section boundaries and Windows line endings', () => {
  for (const heading of ['## Introduction', '### INTRODUCTION', '## Course Introduction', '## Descriptions', '## 课程简介']) {
    const facts = extractCourseFacts(`${heading}\r\n- Prerequisites: CS106L\r\n## Notes\r\n- Language: Wrong\r\n- Class Hour: 999 hours\r\n`)
    assert.equal(facts.prerequisites, 'CS106L', heading)
    assert.equal(facts.language, undefined)
    assert.equal(facts.hours, undefined)
  }
})

test('Haskell MOOC advertises its shared textbook URL but never nonexistent recordings', async () => {
  for (const locale of ['zh', 'en'] as const) {
    const course = await readCourse(locale, 'programming-introduction/functional/Haskell-MOOC')
    const facts = extractCourseFacts(course.content, locale)
    const title = getCourseSeo(course, locale, facts).title
    assert.doesNotMatch(title, /视频|Videos/)
    assert.match(title, /教材|Textbook/)
    assert.ok(facts.resources.some(item => item.kind === 'textbook' && item.url === 'https://haskell.mooc.fi/'))
  }
})

test('SEO media labels distinguish absent resources from actual books and videos', () => {
  for (const locale of ['zh', 'en'] as const) {
    for (const absent of ['None', 'N/A', 'Not available', 'None, use the course notes', '无', '暂无', '无，主要学习途径是课程笔记', '没有指定教材']) {
      const facts = extractCourseFacts(`## Resources\n- Textbook: ${absent}\n- Videos: ${absent}`, locale)
      assert.doesNotMatch(getCourseSeo(sampleCourse(), locale, facts).title, /教材|视频|Textbook|Videos/, absent)
    }
    for (const [resource, expected, excluded] of [
      ['Textbook: Computer Systems: A Programmer\'s Perspective, 3/E', /教材|Textbook/, /视频|Videos/],
      ['Textbook: [Book](https://example.org/book)', /教材|Textbook/, /视频|Videos/],
      ['Videos: [Recordings](https://example.org/lectures)', /视频|Videos/, /教材|Textbook/]
    ] as const) {
      const facts = extractCourseFacts(`## Resources\n- ${resource}`, locale)
      const title = getCourseSeo(sampleCourse(), locale, facts).title
      assert.match(title, expected)
      assert.doesNotMatch(title, excluded)
    }
    const both = extractCourseFacts('## Resources\n- Textbook: CSAPP\n- Videos: [Lectures](https://example.org/lectures)', locale)
    const title = getCourseSeo(sampleCourse(), locale, both).title
    assert.match(title, /教材|Textbook/)
    assert.match(title, /视频|Videos/)
  }
})

test('a link to alternative notes on a no-video line is not advertised as a recording', () => {
  const facts = extractCourseFacts('## 课程资源\n- 课程视频：无，直接看[lecture](https://example.org/notes)就可以了', 'zh')
  assert.doesNotMatch(getCourseSeo(sampleCourse(), 'zh', facts).title, /视频/)
  assert.equal(buildCourseFaq(sampleCourse(), facts, 'zh').some(item => /有视频/.test(item.q)), false)
})

test('resource display limits do not remove CS61A textbooks or assignments from the facts', async () => {
  const course = await readCourse('en', 'programming-introduction/python/CS61A')
  const facts = extractCourseFacts(course.content, 'en')
  assert.ok(facts.resources.length > 8)
  assert.ok(facts.resources.some(item => item.kind === 'textbook' && item.url === 'https://www.composingprograms.com/'))
  assert.ok(facts.resources.some(item => item.kind === 'assignment' && item.url === 'https://cs61a.org/'))
  const dom = new JSDOM(renderToStaticMarkup(<CourseFactSheet rows={[]} resources={facts.resources} locale="en" />))
  const links = [...dom.window.document.querySelectorAll('a')]
  assert.equal(links.length, 8)
  assert.ok(links.some(link => link.getAttribute('href') === 'https://www.composingprograms.com/'))
  assert.ok(links.some(link => link.textContent?.includes('Assignments & labs')))
  assert.ok(links.some(link => link.textContent?.includes('Lecture videos')))
  dom.window.close()
})

test('study guide renders nothing without a guide or related courses, but keeps a related link', () => {
  const only = sampleCourse()
  const sibling = sampleCourse({ id: 'CS456', slug: 'CS456', path: 'example/CS456', title: 'CS456' })
  const routeOf = (course: Course) => buildDynamicRoutePath(course.path).join('/')
  // A lone course in its category used to leave an empty bordered wrapper: a stray divider above the footer.
  assert.equal(renderToStaticMarkup(<CourseStudyGuide coursePath={routeOf(only)} courses={[only]} locale="en" />), '')
  const dom = new JSDOM(renderToStaticMarkup(<CourseStudyGuide coursePath={routeOf(only)} courses={[only, sibling]} locale="en" />))
  const links = [...dom.window.document.querySelectorAll('a')].map(link => link.getAttribute('href'))
  assert.deepEqual(links, [`/course/${routeOf(sibling)}`])
  dom.window.close()
})

test('Cambridge Semantics distinguishes the self-study archive from the 2026/27 page', async () => {
  const coursePath = 'programming-languages-design/Cambridge-Semantics'
  for (const locale of ['en', 'zh'] as const) {
    const course = await readCourse(locale, coursePath)
    const body = await markdownToHTML(course.content, { locale, coursePath }, { removeFirstHeading: true })
    const guide = renderToStaticMarkup(<CourseStudyGuide coursePath={coursePath} courses={[course]} locale={locale} />)
    for (const [section, html] of [['body', body], ['guide', guide]]) {
      const label = `${locale}: ${section}`
      assert.match(html, locale === 'zh' ? /2023\/24[^。]*归档/ : /2023\/24 archive/, label)
      assert.match(html, /2026\/27/, label)
      assert.doesNotMatch(html, /latest public|最新公开|当前能核对到的是 2023\/24/i, label)
      assert.match(html, /href="https:\/\/www\.cl\.cam\.ac\.uk\/teaching\/2324\/Semantics\/"/, label)
    }
    assert.match(body, /href="https:\/\/www\.cl\.cam\.ac\.uk\/teaching\/2627\/Semantics\/"/, locale)
    assert.equal(courseSchema(course, locale, extractCourseFacts(course.content, locale)).sameAs,
      'https://www.cl.cam.ac.uk/teaching/2324/Semantics/', locale)
  }
})

for (const locale of ['en', 'zh'] as const) {
  test(`USTC Compilers separates the 2023 archive from the Fall 2026 lab requirements (${locale})`, async t => {
    const coursePath = 'compilers/USTC-Compilers'
    const current = 'https://ustc-compiler-2026.github.io/homepage/'
    const archive = 'https://ustc-compiler-principles.github.io/2023'
    const { course, facts } = await loadCourse(locale, coursePath)
    const body = await markdownToHTML(course.content, { locale, coursePath }, { removeFirstHeading: true })

    await t.test('course content and resources', () => {
      const dom = new JSDOM(body)
      const { document } = dom.window
      const lab4 = document.querySelector(`a[href="${current}lab4/"]`)
      assert.ok(lab4)
      const requirements = lab4.closest('p')?.textContent || ''
      assert.match(requirements, locale === 'zh'
        ? /2026.*阶段一.*支配分析.*Mem2Reg.*阶段二.*循环检测.*LICM/
        : /2026.*Stage 1.*dominator analysis.*Mem2Reg.*Stage 2.*loop detection.*LICM/)
      const archiveLab4 = [...document.querySelectorAll('ol li')].find(item => item.textContent?.startsWith('Lab4 '))
      assert.ok(archiveLab4)
      assert.match(archiveLab4.parentElement?.previousElementSibling?.textContent || '',
        locale === 'zh' ? /2023.*归档/ : /2023 archive/)
      assert.match(archiveLab4.textContent || '', /Mem2Reg.*SSA/)
      assert.doesNotMatch(archiveLab4.textContent || '', /LICM/)
      assert.doesNotMatch(document.body.textContent || '', /latest public|最新公开/i)
      const sites = facts.resources.filter(item => item.kind === 'website').map(item => item.url)
      assert.deepEqual(sites, [current, archive])
      assert.equal(courseSchema(course, locale, facts).sameAs, current)
      dom.window.close()
    })

    await t.test('lecture slide and textbook resource links', () => {
      const dom = new JSDOM(body)
      const { document } = dom.window
      const slideUrl = `${archive}/#${encodeURIComponent('教学课件')}`
      const slides = document.querySelector(`a[href="${slideUrl}"]`)
      assert.ok(slides?.closest('p'), 'Lecture slides should link directly to the 2023 archive section in the overview')
      assert.match(slides.textContent || '', locale === 'zh' ? /教学课件/ : /lecture slides/i)
      const textbook = slides.closest('p')?.querySelector('a[href="https://ustc-compiler-principles.github.io/textbook/"]')
      assert.ok(textbook)
      assert.match(textbook.nextSibling?.textContent || '', locale === 'zh'
        ? /^提供教材代码、六个实验框架压缩包和编译器慕课链接。龙芯慕课课件需申请获取。/
        : /^ links to the textbook code, six lab framework archives and a compiler construction MOOC\. Loongson MOOC slides are available on request\./)
      assert.ok(document.querySelector('a[href="https://www.bilibili.com/video/BV1D7421N7c4"]'))
      dom.window.close()
    })

    await t.test('self-study guide and official schedule link', () => {
      const guide = renderToStaticMarkup(<CourseStudyGuide coursePath={coursePath} courses={[course]} locale={locale} />)
      const dom = new JSDOM(guide)
      const section = dom.window.document.querySelector('section[aria-labelledby="study-guide-title"]')
      assert.ok(section)
      assert.match(section.querySelector('ol')?.textContent || '',
        locale === 'zh' ? /2023.*归档.*Lab 4.*Mem2Reg/ : /2023 archive.*Lab 4.*Mem2Reg/)
      assert.match(section.textContent || '', locale === 'zh'
        ? /2026 秋季.*Lab 4.*阶段一.*Mem2Reg.*阶段二.*循环检测.*LICM/
        : /Fall 2026.*Lab 4.*Stage 1.*Mem2Reg.*Stage 2.*loop detection.*LICM/)
      assert.doesNotMatch(section.textContent || '', /latest public|最新公开/i)
      assert.equal(section.querySelector('a')?.getAttribute('href'), current)
      dom.window.close()
    })
  })
}

test('bare USTC and MIT resource URLs reach fact sheets, FAQ links and Course schema', async () => {
  for (const locale of ['en', 'zh'] as const) {
    for (const [route, website] of [
      ['computer-graphics/USTC ComputerGraphics', 'http://staff.ustc.edu.cn/~lgliu/Courses/ComputerGraphics_2020_spring-summer/default.htm'],
      ['deep-generative-models/MIT6.S184', 'https://diffusion.csail.mit.edu/']
    ]) {
      const course = await readCourse(locale, route)
      const facts = extractCourseFacts(course.content, locale)
      assert.ok(facts.resources.some(item => item.kind === 'website' && item.url === website), `${locale}/${route}`)
      assert.equal(courseSchema(course, locale, facts).sameAs, website)
      const faq = buildCourseFaq(course, facts, locale)
      assert.ok(faqSchema(faq, locale).mainEntity.some(item => item.acceptedAnswer.text.includes(website)))
      for (const component of [
        <CourseFactSheet key="facts" rows={[]} resources={facts.resources} locale={locale} />,
        <CourseFaq key="faq" items={faq} locale={locale} />
      ]) {
        const dom = new JSDOM(renderToStaticMarkup(component))
        assert.ok([...dom.window.document.querySelectorAll('a')].some(link => link.getAttribute('href') === website))
        dom.window.close()
      }
      if (route.startsWith('computer-graphics')) {
        assert.ok(facts.resources.some(item => item.kind === 'video' && item.url.startsWith('https://www.bilibili.com/video/BV1iT4y1o7oM/')))
        assert.ok(facts.resources.some(item => item.kind === 'assignment' && item.url === website))
      }
    }
  }
})

test('mixed Markdown, autolink and bare resource URLs retain roles, queries and fragments', () => {
  const facts = extractCourseFacts(`## Resources
- Course Website: [Current](https://example.org/website), <https://example.org/archive> and https://example.org/textbook?term=2026&utm_source=share#schedule.
- Videos: **https://example.org/video#part-2**
- Assignments: https://example.org/homework，
- Textbooks: [Book](https://example.org/Book_(2026)) and https://example.org/notes。
- Other: \`https://example.org/code\` ![Cover](https://example.org/cover.png) [Unsafe](javascript:alert(1))
`, 'en')
  const linked = facts.resources.filter(item => item.url)
  assert.equal(linked.length, 7)
  assert.deepEqual(linked.filter(item => item.kind === 'website').map(item => item.url), [
    'https://example.org/website', 'https://example.org/archive', 'https://example.org/textbook?term=2026#schedule'
  ])
  assert.equal(linked.find(item => item.kind === 'assignment')?.url, 'https://example.org/homework')
  assert.deepEqual(linked.filter(item => item.kind === 'textbook').map(item => item.url), [
    'https://example.org/Book_(2026)', 'https://example.org/notes'
  ])
  assert.ok(linked.every(item => !/code|cover|javascript/.test(item.url)))
})

test('resource classification keeps generic material descriptions and assignment label aliases', async () => {
  for (const [locale, route, kind, url] of [
    ['en', 'deep-learning/EECS498-007', 'textbook', 'https://www.deeplearningbook.org/'],
    ['en', 'deep-learning/CS231', 'assignment', 'http://cs231n.stanford.edu/schedule.html'],
    ['zh', 'operating-systems/COS318', 'assignment', 'https://www.cs.princeton.edu/courses/archive/fall20/cos318/projects.html'],
    ['zh', 'computer-graphics/15462', 'video', 'https://www.bilibili.com/video/BV1QZ4y1K7ga'],
    ['en', 'system-security/SEEDLabs', 'website', 'https://seedsecuritylabs.org/index.html'],
    ['en', 'compilers/USTC-Compilers', 'assignment', 'https://ustc-compiler-principles.github.io/textbook']
  ] as const) {
    const course = await readCourse(locale, route)
    const facts = extractCourseFacts(course.content, locale)
    assert.ok(facts.resources.some(item => item.kind === kind && item.url === url), `${locale}/${route}`)
  }
})

test('URLs with balanced parentheses remain intact in fact sheet and FAQ anchors', () => {
  const url = 'https://example.org/Book_(2026)?edition=2#chapter-1'
  const facts = extractCourseFacts(`## Resources\n- Textbook: [Book](${url})`, 'en')
  const faq = buildCourseFaq(sampleCourse(), facts, 'en')
  const wrapped = { q: 'Reference', a: `Read the notes (${url}).` }
  for (const component of [
    <CourseFactSheet key="facts" rows={[]} resources={facts.resources} locale="en" />,
    <CourseFaq key="faq" items={[...faq, wrapped]} locale="en" />
  ]) {
    const dom = new JSDOM(renderToStaticMarkup(component))
    const links = [...dom.window.document.querySelectorAll('a')]
    assert.ok(links.length)
    assert.ok(links.every(link => link.getAttribute('href') === url))
    dom.window.close()
  }
})

test('None and 无 never become programming languages or toolchain advice in real-course FAQs', async () => {
  const routes = ['advanced-mathematics/CS70', 'computer-networks/topdown', 'computer-networks/topdown_ustc',
    'mathematics-basics/MITLA', 'mathematics-basics/MITmaths', 'mathematics-basics/information']
  for (const locale of ['en', 'zh'] as const) {
    for (const route of routes) {
      const course = await readCourse(locale, route)
      const facts = extractCourseFacts(course.content, locale)
      const faq = buildCourseFaq(course, facts, locale)
      const answer = faq.find(item => /编程语言|programming language/.test(item.q))!.a
      assert.match(answer, locale === 'zh' ? /未指定编程语言要求/ : /do not specify a programming language requirement/)
      assert.doesNotMatch(answer, /uses None|written None|toolchain|environment setup|使用.*无|环境配置|边学边补/)
      assert.ok(faqSchema(faq, locale).mainEntity.some(item => item.acceptedAnswer.text === answer))
    }
  }
})

test('language qualifiers survive extraction and FAQ answers without invented setup guidance', () => {
  for (const language of ['Python preferred', 'Anything would be OK, Python preferred', 'C++ (preferred)', 'Java']) {
    const facts = extractCourseFacts(`## Introduction\n- Programming Language: ${language}`, 'en')
    assert.equal(facts.language, language)
    const answer = buildCourseFaq(sampleCourse(), facts, 'en')[0].a
    assert.ok(answer.includes(language))
    assert.doesNotMatch(answer, /uses .* for its coursework|environment setup|pick it up/)
  }
  for (const locale of ['en', 'zh'] as const) {
    for (const language of ['None', '无', 'N/A', 'Not specified']) {
      const course = sampleCourse({ programmingLanguage: language })
      assert.match(buildCourseFaq(course, { resources: [] }, locale)[0].a, locale === 'zh' ? /未指定编程语言要求/ : /do not specify a programming language requirement/)
      assert.doesNotMatch(getCourseSeo(course, locale).description, /None|N\/A|Not specified|无 实现/i)
    }
  }
})

test('absent and qualified prerequisites are quoted without inventing extra requirements', async () => {
  const routes = ['programming-introduction/python/CS50P', 'programming-introduction/java/COS126',
    'deep-generative-models/CMU15-779', 'deep-generative-models/large-language-models/CMU11-711', 'advanced-mathematics/CS70']
  for (const locale of ['en', 'zh'] as const) {
    for (const route of routes) {
      const course = await readCourse(locale, route)
      const facts = extractCourseFacts(course.content, locale)
      const faq = buildCourseFaq(course, facts, locale)
      const answer = faq.find(item => /先修要求|prerequisites/.test(item.q))!.a
      assert.ok(facts.prerequisites && answer.includes(facts.prerequisites), `${locale}/${route}`)
      assert.doesNotMatch(answer, /foundation course first|later assignments assume|write and debug|先补完|动手写代码|基本语法|官方/)
      assert.ok(faqSchema(faq, locale).mainEntity.some(item => item.acceptedAnswer.text === answer))
    }
  }
})

test('English no-textbook statements do not advertise textbooks in actual course titles', async () => {
  for (const route of ['programming-introduction/python/CS50P', 'artificial-intelligence/CS50', 'system-security/MIT6.1600']) {
    const course = await readCourse('en', route)
    const facts = extractCourseFacts(course.content, 'en')
    assert.equal(facts.resources.find(item => item.kind === 'textbook')?.available, false, route)
    assert.doesNotMatch(getCourseSeo(course, 'en', facts).title, /Textbook/, route)
    assert.equal(buildCourseFaq(course, facts, 'en').some(item => /textbook/.test(item.q)), false)
  }
})

test('no-textbook wording is distinguished from real titles beginning with No', () => {
  for (const value of ['No textbook required', 'No textbook is needed in this course.',
    'There is no required textbook, but the lecture notes are good reading materials.']) {
    const facts = extractCourseFacts(`## Resources\n- Textbooks: ${value}`, 'en')
    assert.doesNotMatch(getCourseSeo(sampleCourse(), 'en', facts).title, /Textbook/)
  }
  for (const value of ['No Silver Bullet', '[No Silver Bullet](https://example.org/book)', 'NoSQL Distilled']) {
    const facts = extractCourseFacts(`## Resources\n- Textbooks: ${value}`, 'en')
    assert.match(getCourseSeo(sampleCourse(), 'en', facts).title, /Textbook/)
    assert.notEqual(facts.resources[0].available, false)
  }
})

test('English workload aliases populate real-course metadata, comparisons, FAQ and schema', async () => {
  const cases = [
    ['compilers/CS143', '150', 150], ['compilers/NJU-Compilers', '80', 80],
    ['deep-generative-models/MIT6.S184', '20', 20],
    ['deep-generative-models/large-language-models/CMU11-667', '100+ hours', null],
    ['operating-systems/HITOS', '100 hours+', null],
    ['programming-languages-design/NJU-SoftwareAnalysis', '60 hours', 60],
    ['programming-languages-design/PKU-SoftwareAnalysis', '60 hours', 60]
  ] as const
  for (const [route, text, total] of cases) {
    const course = await readCourse('en', route)
    const facts = extractCourseFacts(course.content, 'en')
    assert.equal(facts.hours, text, route)
    assert.deepEqual(course.duration, { value: total, originalText: text }, route)
    const displayedHours = formatStudyHours(text, 'en')
    assert.equal(factSheetRows(course, facts, 'en').find(row => row.label === 'Estimated hours')?.value, displayedHours)
    assert.ok(buildCourseFaq(course, facts, 'en').some(item => item.a.includes(displayedHours)))
    const comparison = renderToStaticMarkup(<CourseComparisonTable locale="en" rows={[{title: course.title, routePath: course.path, hours: displayedHours}]} />)
    assert.ok(comparison.includes(displayedHours))
    const schema = courseSchema(course, 'en', facts)
    assert.equal(schema.timeRequired, total === null ? undefined : `PT${total}H`, route)
    const collection = courseListSchema([course], 'en', 'Courses', new Map([[course.path, facts]]))
    assert.equal(collection.itemListElement[0].item.timeRequired, schema.timeRequired)
  }
})

test('metadata workload values preserve bounds and weekly units while accepting decimal totals', async () => {
  const directory = await mkdtemp(path.join(tmpdir(), 'course-hours-'))
  const file = path.join(directory, 'course.md')
  try {
    for (const label of ['Learning Hours', 'estimated study hours', 'Class Hours', 'Estimated Study Time', 'Estimated Time Commitment', 'Estimated Workload', '预计学时']) {
      for (const [text, total] of [['2.5 hours', 2.5], ['20', 20], ['100+ hours', null], ['100 hours+', null],
        ['2 hrs/week, 12 weeks', null], ['每周 2 小时，共 12 周', null], ['30-40 hours', null]] as const) {
        const markdown = `# Example\n\n## Introduction\n\n- **${label}**: ${text}\n`
        await writeFile(file, markdown)
        const parsed = await parseMarkdownFile(file, 'en')
        assert.deepEqual(parsed.duration, { value: total, originalText: text }, `${label}: ${text}`)
        assert.equal(extractCourseFacts(markdown, 'en').hours, text)
      }
    }
  } finally {
    await rm(directory, { recursive: true, force: true })
  }
})

test('CMU11-711 URL labels produce separate valid FAQ anchors in both languages', async () => {
  const assignment = 'https://www.phontron.com/class/anlp-fall2024/assignments/'
  const website = 'https://www.phontron.com/class/anlp-fall2024/'
  for (const locale of ['en', 'zh'] as const) {
    const course = await readCourse(locale, 'deep-generative-models/large-language-models/CMU11-711')
    const facts = extractCourseFacts(course.content, locale)
    const faq = buildCourseFaq(course, facts, locale)
    const dom = new JSDOM(renderToStaticMarkup(<CourseFaq items={faq} locale={locale} />))
    const links = [...dom.window.document.querySelectorAll('a')].map(link => link.getAttribute('href'))
    assert.ok(links.includes(assignment))
    assert.ok(links.every(url => url === assignment || url === website), JSON.stringify(links))
    assert.ok(faqSchema(faq, locale).mainEntity.some(item => item.acceptedAnswer.text.includes(assignment)))
    dom.window.close()
  }
})

test('FAQ URL boundaries exclude quotation marks while preserving URL punctuation and fragments', () => {
  const url = "https://example.org/O'Reilly_(2026)?label=%22quoted%22#part-2"
  for (const [open, close] of [['"', '"'], ['「', '」'], ['『', '』'], ['“', '”'], ['《', '》']]) {
    const answer = `${open}${url}${close}：${url}。`
    const dom = new JSDOM(renderToStaticMarkup(<CourseFaq items={[{q: 'Reference', a: answer}]} locale="zh" />))
    assert.deepEqual([...dom.window.document.querySelectorAll('a')].map(link => link.getAttribute('href')), [url, url])
    dom.window.close()
  }
})

test('CMU10-414 metadata continuation preserves prerequisites, later fields and the real summary', async () => {
  const course = await readCourse('en', 'machine-learning-systems/CMU10-414')
  assert.match(course.content, /- Prerequisites: [^\n]+\n {2}Python, C\+\+, machine learning basics/)
  const facts = extractCourseFacts(course.content, 'en')
  const prerequisites = cmu10414PrerequisitesEn
  assert.equal(facts.prerequisites, prerequisites)
  assert.equal(course.programmingLanguage, 'Python, C++')
  assert.equal(course.difficulty, 'Intermediate')
  assert.deepEqual(course.duration, {value: 100, originalText: '100 hours'})
  assert.match(course.summaryEn || '', /^The rise of deep learning/)
  assert.doesNotMatch(getCourseSeo(course, 'en', facts).description, /Programming Languages:|Estimated Hours:|Difficulty:/)
  const schema = courseSchema(course, 'en', facts)
  assert.equal(schema.coursePrerequisites, prerequisites)
  assert.equal(schema.educationalLevel, 'Intermediate')
  assert.equal(schema.timeRequired, 'PT100H')
  assert.ok(buildCourseFaq(course, facts, 'en').some(item => item.a.includes(prerequisites)))
})

test('CMU10-414 category guide and FAQ use the same prerequisite facts', () => {
  const guide = categoryGuides['machine-learning-systems']
  const faq = categoryFaqs['machine-learning-systems']
  for (const text of [guide.en, faq.en[0].a]) {
    assert.match(text, /systems programming.*linear algebra.*calculus.*probability.*(?:basic )?proofs.*machine learning basics/)
    assert.match(text, /Python and C\+\+/)
    assert.doesNotMatch(text, /intro deep learning/i)
  }
  for (const text of [guide.zh, faq.zh[0].a]) {
    assert.match(text, /系统编程.*线性代数.*微积分.*概率论.*基础证明.*机器学习基础/)
    assert.match(text, /Python 与 C\+\+/)
    assert.doesNotMatch(text, /深度学习入门/)
  }
})

test('multiline metadata respects paragraphs, section boundaries and fenced examples', async () => {
  const markdown = `# Example

## Course Introduction

- University: Example University
- Prerequisites: Linear algebra,
  probability and calculus
- Programming Languages: Python,
  C++
- Course Difficulty: 🌟🌟🌟
- Estimated Workload: 80 hours

The actual description.

## Notes

- Estimated Workload: 999 hours

\`\`\`markdown
## Course Introduction
- Programming Languages: Wrong
## Resources
- Videos: https://example.org/fake
\`\`\`
`.replace(/\n/g, '\r\n')
  const directory = await mkdtemp(path.join(tmpdir(), 'course-metadata-'))
  try {
    const file = path.join(directory, 'course.md')
    await writeFile(file, markdown)
    const parsed = await parseMarkdownFile(file, 'en')
    const facts = extractCourseFacts(markdown, 'en')
    assert.equal(facts.prerequisites, 'Linear algebra, probability and calculus')
    assert.equal(facts.language, 'Python, C++')
    assert.equal(parsed.programmingLanguage, facts.language)
    assert.equal(parsed.difficulty, 'Intermediate')
    assert.deepEqual(parsed.duration, {value: 80, originalText: '80 hours'})
    assert.equal(parsed.summaryEn, 'The actual description.')
    assert.deepEqual(facts.resources, [])
  } finally {
    await rm(directory, {recursive: true, force: true})
  }
})

test('existing introductory subheadings and Difficulty Level metadata retain their values', async () => {
  for (const locale of ['en', 'zh'] as const) {
    const course = await readCourse(locale, 'programming-introduction/functional/CS3110')
    const summary = locale === 'zh' ? course.summary : course.summaryEn
    assert.match(summary || '', locale === 'zh' ? /^康奈尔 CS3110/ : /^Cornell CS3110/)
    assert.match(course.content, /### Evaluation for course: Modern SICP|### 课程评价： modern SICP/)
    assert.match(course.content, /### A Brief History of CS 3110|### 课程简史，摘自课程教材/)
    assert.equal(course.programmingLanguage, 'OCaml')
    assert.equal(course.difficulty, 'Intermediate')
  }
  assert.equal((await readCourse('en', 'computer-architecture/CA')).difficulty, 'Intermediate')
})

test('nested CMU15-799 homepages retain their website role in facts, FAQ and schema', async () => {
  for (const locale of ['en', 'zh'] as const) {
    const course = await readCourse(locale, 'database-systems/15799')
    const facts = extractCourseFacts(course.content, locale)
    const websites = facts.resources.filter(item => item.kind === 'website' && item.url)
    assert.deepEqual(websites.map(item => item.url), [
      'https://15799.courses.cs.cmu.edu/fall2013',
      'https://15799.courses.cs.cmu.edu/spring2022/',
      'https://15799.courses.cs.cmu.edu/spring2025/'
    ])
    assert.equal(courseSchema(course, locale, facts).sameAs, websites[0].url)
    assert.ok(buildCourseFaq(course, facts, locale).some(item => item.a.includes(websites[0].url)))
  }
})

for (const locale of ['en', 'zh'] as const) {
  test(`CMU 15-799 ${locale} exposes both project languages in the fact sheet, FAQ and APIs`, async () => {
    const route = 'database-systems/15799'
    const language = 'Java, C++'
    const { course, facts, faq } = await loadCourse(locale, route)
    assert.equal(facts.language, language)
    assert.ok(factSheetRows(course, facts, locale).some(row =>
      row.label === (locale === 'en' ? 'Language' : '编程语言') && row.value === language))
    const question = faq.find(item => /programming language|编程语言/.test(item.q))
    assert.ok(question)
    assert.ok(question.a.includes(language))
    assert.equal(faqSchema(faq, locale).mainEntity.find(item => item.name === question.q)?.acceptedAnswer.text, question.a)

    const catalogResponse = await getCourses(new Request(`https://example.com/api/${locale}/courses`), { params: Promise.resolve({ locale }) })
    assert.equal(catalogResponse.status, 200)
    const catalog: CourseCatalogCategory[] = await catalogResponse.json()
    assert.equal(catalog.find(category => category.slug === 'database-systems')?.courses.find(item => item.path === route)?.programmingLanguage, language)

    const searchResponse = await searchCourses(new NextRequest(`https://example.com/api/search?q=15-799&locale=${locale}`))
    assert.equal(searchResponse.status, 200)
    const { results }: { results: SearchResult[] } = await searchResponse.json()
    assert.equal(results.find(item => item.course.path === route)?.course.programmingLanguage, language)
  })
}

test('CMU15-462 nested videos and supplementary textbooks keep their resource roles', async () => {
  for (const locale of ['en', 'zh'] as const) {
    const course = await readCourse(locale, 'computer-graphics/15462')
    const facts = extractCourseFacts(course.content, locale)
    assert.ok(facts.resources.some(item => item.kind === 'video' && item.url.startsWith('https://www.youtube.com/')))
    const books = facts.resources.filter(item => item.kind === 'textbook' && item.url)
    assert.equal(books.length, 3)
    assert.ok(books.every(item => item.available !== false))
    const faq = buildCourseFaq(course, facts, locale)
    assert.ok(faq.some(item => item.a.includes(books[0].url)))
  }
})

test('nested resource roles stay scoped and explicit child roles override the parent', () => {
  const facts = extractCourseFacts(`## Resources
- Course Website
  - Archives
    - [2025](https://example.org/2025)
  - Videos: [Recordings](https://example.org/watch)
- Textbook
  - [A Book About Video](https://example.org/book)
- Other: [Forum](https://example.org/forum)
- Videos: None, read these notes instead
  - [Notes](https://example.org/notes)
## Personal Resources
- Textbook: [Personal](https://example.org/personal)
`, 'en')
  const linked = facts.resources.filter(item => item.url)
  assert.equal(linked.find(item => item.url.endsWith('/2025'))?.kind, 'website')
  assert.equal(linked.find(item => item.url.endsWith('/watch'))?.kind, 'video')
  assert.equal(linked.find(item => item.url.endsWith('/book'))?.kind, 'textbook')
  assert.equal(linked.find(item => item.url.endsWith('/forum'))?.kind, 'other')
  assert.equal(linked.find(item => item.url.endsWith('/notes'))?.available, false)
  assert.equal(linked.some(item => item.url.endsWith('/personal')), false)
})

test('CMU11-868 FAQ selects actual assignments instead of the syllabus', async () => {
  const course = await readCourse('en', 'deep-generative-models/large-language-models/CMU11-868')
  const facts = extractCourseFacts(course.content, 'en')
  assert.equal(facts.resources.find(item => item.label === 'Syllabus')?.kind, 'other')
  assert.equal(facts.resources.find(item => item.kind === 'assignment' && item.url)?.url, 'https://llmsystem.github.io/llmsystemhomework/')
  const faq = buildCourseFaq(course, facts, 'en')
  assert.match(faq.find(item => /assignments and labs/.test(item.q))!.a, /https:\/\/llmsystem.github.io\/llmsystemhomework\//)
})

test('English resource keywords match whole words without losing Chinese labels', () => {
  for (const label of ['Syllabus', 'Collaboration', 'Videography', 'Readington']) {
    const facts = extractCourseFacts(`## Resources\n- ${label}: [Link](https://example.org/link)`, 'en')
    assert.equal(facts.resources[0].kind, 'other', label)
  }
  for (const label of ['Labs', 'Lab', 'Coursework', 'Assignments', 'Problem Sets', '课程作业', '课程项目']) {
    const facts = extractCourseFacts(`## Resources\n- ${label}: [Link](https://example.org/link)`, 'en')
    assert.equal(facts.resources[0].kind, 'assignment', label)
  }
})

test('CS168 materials and CS230 page identify Stanford CS230, its summary and H1', async () => {
  const cs168 = await readCourse('en', 'computer-networks/CS168')
  const cs168Facts = extractCourseFacts(cs168.content, 'en')
  assert.equal(courseSchema(cs168, 'en', cs168Facts).sameAs, 'https://fa26.cs168.io/')
  for (const url of ['https://fa26.cs168.io/', 'https://su26.cs168.io/', 'https://sp25.cs168.io/']) {
    assert.ok(cs168Facts.resources.some(item => item.kind === 'website' && item.url === url), url)
  }
  assert.ok(buildCourseFaq(cs168, cs168Facts, 'en').some(item => item.a.includes('https://fa26.cs168.io/')))
  assert.ok(cs168Facts.resources.some(item => item.kind === 'textbook' && item.url === 'https://textbook.cs168.io/'))

  const course = await readCourse('en', 'deep-learning/CS230')
  const facts = extractCourseFacts(course.content, 'en')
  const website = 'https://cs230.stanford.edu/'
  const specialization = 'https://www.coursera.org/specializations/deep-learning'
  const summary = "Stanford CS230 is a flipped deep learning course pairing weekly in-person lectures with DeepLearning.AI's Deep Learning Specialization on Coursera."
  const seo = getCourseSeo(course, 'en', facts)
  assert.equal(course.title, 'CS230')
  assert.equal(course.summaryEn, summary)
  assert.equal(seo.title, 'CS230 Study Guide: Prerequisites & Videos')
  assert.equal(seo.description, summary)
  assert.doesNotMatch(seo.description, /Yet another|\.\.\.|…/)
  assert.equal(courseSchema(course, 'en', facts).sameAs, website)
  assert.ok(facts.resources.some(item => item.kind === 'website' && item.url === website))
  assert.ok(facts.resources.some(item => item.kind === 'video' && item.url === specialization && /Coursera/.test(item.label)))
  assert.ok(facts.resources.some(item => item.kind === 'assignment' && item.url === specialization && /Coursera/.test(item.label)))
  assert.ok(buildCourseFaq(course, facts, 'en').some(item => item.a.includes(website)))

  const html = await markdownToHTML(course.content, { locale: 'en', coursePath: 'deep-learning/CS230' }, { removeFirstHeading: true })
  const noop = () => {}
  const router = { back: noop, forward: noop, refresh: noop, push: noop, replace: noop, prefetch: noop }
  const dom = new JSDOM(renderToStaticMarkup(
    <AppRouterContext.Provider value={router}>
      <NextIntlClientProvider locale="en" messages={{}}>
        <MDXRenderer content={html} locale="en" title={course.title} coursePath={['deep-learning', 'CS230']} />
      </NextIntlClientProvider>
    </AppRouterContext.Provider>
  ))
  assert.deepEqual([...dom.window.document.querySelectorAll('h1')].map(node => node.textContent), ['CS230'])
  dom.window.close()
})

test('CS230 week 8 covers the Transformer module in both languages', async t => {
  const route = 'deep-learning/CS230'
  for (const [locale, week, topic] of [
    ['en', /^Week 8:/, /Course 5 modules 2–4:.*Transformers/],
    ['zh', /^第 8 周：/, /专项课程 5 模块 2–4：.*Transformer/]
  ] as const) {
    await t.test(locale, async () => {
      const { course } = await loadCourse(locale, route)
      const dom = new JSDOM(await markdownToHTML(course.content, { locale, coursePath: route }, { removeFirstHeading: true }))
      try {
        const heading = [...dom.window.document.querySelectorAll('h3')].find(node => week.test(node.textContent ?? ''))
        assert.match(heading?.nextElementSibling?.querySelector('li')?.textContent ?? '', topic)
      } finally {
        dom.window.close()
      }
    })
  }
})

test('website fields in course introductions populate facts and schema for all affected courses', async () => {
  for (const locale of ['en', 'zh'] as const) {
    for (const name of ['CMU10-708', 'CS229M', 'STA4273', 'STAT8201']) {
      const course = await readCourse(locale, `advanced-machine-learning/${name}`)
      const facts = extractCourseFacts(course.content, locale)
      const website = facts.resources.find(item => item.kind === 'website' && item.url)
      assert.ok(website, `${locale}/${name}`)
      assert.equal(courseSchema(course, locale, facts).sameAs, website.url)
      assert.ok(buildCourseFaq(course, facts, locale).some(item => item.a.includes(website.url)))
      const dom = new JSDOM(renderToStaticMarkup(<CourseFactSheet rows={[]} resources={facts.resources} locale={locale} />))
      assert.ok([...dom.window.document.querySelectorAll('a')].some(link => link.getAttribute('href') === website.url))
      dom.window.close()
    }
  }
})

test('rewritten ML and AI course facts retain language, availability and source links', async () => {
  for (const locale of ['en', 'zh'] as const) {
    const cs229 = await readCourse(locale, 'machine-learning/CS229')
    const cs229Facts = extractCourseFacts(cs229.content, locale)
    assert.match(cs229Facts.language || '', /Python/)
    assert.ok(cs229Facts.resources.some(item => item.kind === 'website' && item.url === 'https://cs229.stanford.edu/'))
    assert.ok(!cs229Facts.resources.some(item => item.kind === 'textbook' && item.url))
    assert.ok(!cs229Facts.resources.some(item => item.kind === 'assignment' && item.url))
    assert.ok(buildCourseFaq(cs229, cs229Facts, locale).some(item => /CS229/.test(item.q)))
  }
  const cs50 = await readCourse('en', 'artificial-intelligence/CS50')
  const cs50Facts = extractCourseFacts(cs50.content, 'en')
  assert.equal(cs50Facts.resources.find(item => item.kind === 'textbook')?.available, false)
  assert.ok(cs50Facts.resources.some(item => item.kind === 'website' && item.url === 'https://cs50.harvard.edu/ai/'))
  const zero = await readCourse('en', 'artificial-intelligence/Neural Networks：Zero to Hero')
  const zeroFacts = extractCourseFacts(zero.content, 'en')
  assert.match(zeroFacts.prerequisites || '', /Python/)
  assert.ok(zeroFacts.resources.some(item => item.kind === 'video' && item.url.includes('youtube.com/playlist')))
  assert.ok(zeroFacts.resources.some(item => item.label.includes('GitHub')))
  const data100 = await readCourse('zh', 'data-science/Data100')
  const data100Facts = extractCourseFacts(data100.content, 'zh')
  assert.ok(data100Facts.resources.some(item => item.kind === 'assignment' && item.url === 'https://github.com/DS-100/fa26-student'))
  assert.ok(data100Facts.resources.some(item => item.kind === 'video' && item.url === 'https://www.youtube.com/playlist?list=PLX-t99G7fm2g'))
})

test('introduction resource extraction excludes links in prerequisite and university values', () => {
  const facts = extractCourseFacts(`## Introduction
- University: [University Labs](https://example.org/university)
- Prerequisites: [Textbook](https://example.org/prerequisite)
- Course Website: [Home](https://example.org/home)

Description with [videos](https://example.org/prose).

## Notes
- Course Website: [Unrelated](https://example.org/unrelated)
`, 'en')
  assert.deepEqual(facts.resources.filter(item => item.url).map(item => item.url), ['https://example.org/home'])
  assert.equal(facts.prerequisites, 'Textbook')
})

test('Estimated Workload populates the two real English courses and total-duration schema', async () => {
  for (const [name, hours] of [['CMU11-711', 100], ['CMU11-868', 120]] as const) {
    const course = await readCourse('en', `deep-generative-models/large-language-models/${name}`)
    const facts = extractCourseFacts(course.content, 'en')
    assert.equal(facts.hours, `${hours} hours`)
    assert.deepEqual(course.duration, {value: hours, originalText: `${hours} hours`})
    assert.equal(factSheetRows(course, facts, 'en').find(row => row.label === 'Estimated hours')?.value, `${hours} hours`)
    assert.ok(buildCourseFaq(course, facts, 'en').some(item => item.a.includes(`${hours} hours`)))
    assert.equal(courseSchema(course, 'en', facts).timeRequired, `PT${hours}H`)
    const collection = courseListSchema([course], 'en', 'LLM Courses', new Map([[course.path, facts]]))
    assert.equal(collection.itemListElement[0].item.timeRequired, `PT${hours}H`)
  }
})

test('real reference-style resources reach fact sheets, FAQ links and FAQ schema', async () => {
  for (const locale of ['en', 'zh'] as const) {
    for (const [route, kind, expectedCount] of [
      ['machine-learning-systems/MLC', 'video', 1],
      ['computer-architecture/N2T', 'textbook', 1],
      ...(locale === 'zh' ? [['advanced-mathematics/CS126', 'textbook', 3] as const] : [])
    ] as const) {
      const course = await readCourse(locale, route)
      const facts = extractCourseFacts(course.content, locale)
      const resources = facts.resources.filter(item => item.kind === kind && item.url)
      assert.equal(resources.length, expectedCount, `${locale}/${route}`)
      const faq = buildCourseFaq(course, facts, locale)
      const dom = new JSDOM(renderToStaticMarkup(<>
        <CourseFactSheet rows={[]} resources={facts.resources} locale={locale} />
        <CourseFaq items={faq} locale={locale} />
      </>))
      const d = dom.window.document
      for (const resource of resources) {
        assert.ok([...d.querySelectorAll('section[aria-label] a')].some(a => a.getAttribute('href') === resource.url))
      }
      assert.ok([...d.querySelectorAll('section[aria-labelledby="course-faq"] a')].some(a => a.getAttribute('href') === resources[0].url))
      assert.ok(faqSchema(faq, locale).mainEntity.some(item => item.acceptedAnswer.text.includes(resources[0].url)))
      dom.window.close()
    }
  }
})

test('reference variants preserve nested roles, functional URLs and document scope', () => {
  const facts = extractCourseFacts(`## Course Introduction
- Course Website: [Site][site]

## Course Resources
- Videos:
  - [**Lecture**][LECTURE]
  - [Archive][]
- Textbook: [Book]
- Assignments: [Lab][lab]
- Other: \`[Not a link][fake]\` ![Image][image] [Contact][mail]

## Personal Resources
- Videos: [Personal][private]

[site]: https://example.org/course
[lecture]: https://example.org/watch?edition=2026&utm_source=share#part-2
[archive]: https://example.org/archive
[book]: https://example.org/Book_(2026)
[lab]: https://example.org/course#labs
[fake]: https://example.org/fake
[image]: https://example.org/image.png
[mail]: mailto:hello@example.org
[private]: https://example.org/private
`, 'en')
  assert.deepEqual(facts.resources.filter(item => item.url).map(({kind, label, url}) => ({kind, label, url})), [
    {kind: 'website', label: 'Site', url: 'https://example.org/course'},
    {kind: 'video', label: 'Lecture', url: 'https://example.org/watch?edition=2026#part-2'},
    {kind: 'video', label: 'Archive', url: 'https://example.org/archive'},
    {kind: 'textbook', label: 'Book', url: 'https://example.org/Book_(2026)'},
    {kind: 'assignment', label: 'Lab', url: 'https://example.org/course#labs'}
  ])
  assert.equal(courseSchema(sampleCourse(), 'en', facts).sameAs, 'https://example.org/course')
})

test('unspecified and unpublished textbooks are not advertised by real-course SEO', async () => {
  for (const [locale, route] of [
    ['en', 'programming-introduction/DeCal'],
    ['en', 'computer-architecture/CA'],
    ['zh', 'software-engineering/17803']
  ] as const) {
    const course = await readCourse(locale, route)
    const facts = extractCourseFacts(course.content, locale)
    assert.equal(facts.resources.find(item => item.kind === 'textbook')?.available, false, route)
    assert.doesNotMatch(getCourseSeo(course, locale, facts).title, /Textbook|教材/)
    assert.equal(buildCourseFaq(course, facts, locale).some(item => /textbook|教材/.test(item.q)), false)
  }
})

test('negative textbook qualifiers do not hide optional reference books or titles beginning with No', () => {
  for (const value of ['No specified textbook', 'No designated textbook; see the readings.', '未公开，每节课前会有阅读材料']) {
    const facts = extractCourseFacts(`## Resources\n- Textbook: ${value}`, 'en')
    assert.equal(facts.resources[0].available, false, value)
    assert.doesNotMatch(getCourseSeo(sampleCourse(), 'en', facts).title, /Textbook/)
  }
  for (const value of ['No Silver Bullet', 'NoSQL Distilled', 'Nothing Is Impossible']) {
    const facts = extractCourseFacts(`## Resources\n- Textbook: [${value}](https://example.org/book)`, 'en')
    assert.notEqual(facts.resources[0].available, false, value)
    assert.match(buildCourseFaq(sampleCourse(), facts, 'en')[0].a, /https:\/\/example.org\/book/)
  }
  const optional = extractCourseFacts(`## Resources
- Textbooks: No designated textbook, but these supplementary books are recommended:
  - [Optional book][book]

[book]: https://example.org/optional
`, 'en')
  assert.equal(optional.resources.find(item => !item.url)?.available, false)
  assert.notEqual(optional.resources.find(item => item.url)?.available, false)
  assert.match(buildCourseFaq(sampleCourse(), optional, 'en')[0].a, /https:\/\/example.org\/optional/)
})

test('MIT6.050J summaries and SEO contain the visible reference label without its definition', async () => {
  const course = await readCourse('zh', 'mathematics-basics/information')
  const expected = 'MIT 6.050J 是面向大一新生的信息与熵入门课，Penfield 与 Seth Lloyd 合授，配有课程教材和 13 个单元，内容从编码、压缩延伸到量子信息。'
  const facts = extractCourseFacts(course.content, 'zh')
  assert.equal(course.summary, expected)
  assert.equal(getCourseSeo(course, 'zh', facts).description, expected)
  assert.equal(courseSchema(course, 'zh', facts).description, expected)
})

test('summary text preserves visible formatting and punctuation without reference or HTML markup', async () => {
  const directory = await mkdtemp(path.join(tmpdir(), 'course-summary-'))
  try {
    const file = path.join(directory, 'course.md')
    await writeFile(file, `# Example
## Course Introduction
- Programming Language: C#

[book]: https://example.org/Book_(2026)

### Overview

Read [the **book**][book], [Book][], and [guide](https://example.org/guide_(2026)). Use \`C#\`, *care*, and &#x4e2d; &amp; English.

> Quote with <em>visible</em> text.<br>Next line.

<div><p>First paragraph.</p><p>Second paragraph.</p></div>

<!-- hidden comment -->
<script>hidden script</script>

### Details
Not part of the summary.

## Resources
- Textbook: [Book]
`)
    const course = await parseMarkdownFile(file, 'en')
    assert.equal(course.programmingLanguage, 'C#')
    assert.equal(course.summaryEn, 'Read the book, Book, and guide. Use C#, care, and 中 & English. Quote with visible text. Next line. First paragraph. Second paragraph.')
    assert.equal(course.summary, '')
  } finally {
    await rm(directory, {recursive: true, force: true})
  }
})

test('unavailable linked textbooks have identical behavior across inline and reference syntax', () => {
  for (const [locale, label] of [['en', 'No designated textbook'], ['zh', '未公开']] as const) {
    const url = 'https://example.org/policy'
    const variants = [
      `[${label}](${url})`,
      `[${label}][policy]\n\n[policy]: ${url}`,
      `[${label}][]\n\n[${label}]: ${url}`,
      `[${label}]\n\n[${label}]: ${url}`,
      `[**${label}**][policy]\n\n[policy]: ${url}`
    ]
    for (const value of variants) {
      const facts = extractCourseFacts(`## Resources\n- Textbook: ${value}`, locale)
      assert.deepEqual(facts.resources, [{kind: 'textbook', label, url, available: false}], value)
      assert.doesNotMatch(getCourseSeo(sampleCourse(), locale, facts).title, /Textbook|教材/)
      const faq = buildCourseFaq(sampleCourse(), facts, locale)
      assert.deepEqual(faq, [])
      assert.deepEqual(faqSchema(faq, locale).mainEntity, [])
      const dom = new JSDOM(renderToStaticMarkup(<CourseFactSheet rows={[]} resources={facts.resources} locale={locale} />))
      assert.equal(dom.window.document.querySelectorAll('a').length, 0)
      dom.window.close()
    }
  }
})

test('reference availability uses visible wording rather than reference identifiers', () => {
  const unavailable = extractCourseFacts(`## Resources
- Textbooks: [No designated textbook][recommended]
  - [Alternative notes][notes]

[recommended]: https://example.org/policy
[notes]: https://example.org/notes
`, 'en')
  assert.ok(unavailable.resources.every(item => item.available === false))
  assert.deepEqual(buildCourseFaq(sampleCourse(), unavailable, 'en'), [])

  const optional = extractCourseFacts(`## Resources
- Textbooks: [No designated textbook][policy]; [recommended][advice] reference books:
  - [No Silver Bullet][book]

[policy]: https://example.org/policy
[advice]: https://example.org/advice
[book]: https://example.org/book
`, 'en')
  assert.equal(optional.resources.find(item => item.url.endsWith('/policy'))?.available, false)
  assert.notEqual(optional.resources.find(item => item.url.endsWith('/book'))?.available, false)
  const faq = buildCourseFaq(sampleCourse(), optional, 'en')
  assert.match(faq[0].a, /No Silver Bullet/)
  assert.doesNotMatch(faq[0].a, /No designated textbook/)
})

test('entity-encoded query separators match body links in facts, FAQ and schema', async () => {
  for (const separator of ['&amp;', '&#38;', '&#x26;']) {
    const sourceUrl = `https://www.youtube.com/watch?v=lecture${separator}list=course#part-2`
    const expected = 'https://www.youtube.com/watch?v=lecture&list=course#part-2'
    for (const [link, definitions] of [
      [`[Lecture](${sourceUrl})`, ''],
      ['[Lecture][video]', `\n\n[video]: ${sourceUrl}`],
      [`<${sourceUrl}>`, ''],
      [sourceUrl, '']
    ]) {
      const markdown = `## Resources\n- Course Website: ${link}\n- Videos: ${link}${definitions}`
      const body = new JSDOM(await markdownToHTML(markdown))
      const facts = extractCourseFacts(markdown, 'en')
      assert.deepEqual([...body.window.document.querySelectorAll('a')].map(a => a.getAttribute('href')), [expected, expected])
      assert.deepEqual(facts.resources.map(item => item.url), [expected, expected], markdown)
      assert.equal(new URL(facts.resources[1].url).searchParams.get('list'), 'course')
      assert.equal(courseSchema(sampleCourse(), 'en', facts).sameAs, expected)
      const faq = buildCourseFaq(sampleCourse(), facts, 'en')
      assert.ok(faqSchema(faq, 'en').mainEntity.every(item => item.acceptedAnswer.text.includes(expected)))
      const rendered = new JSDOM(renderToStaticMarkup(<>
        <CourseFactSheet rows={[]} resources={facts.resources} locale="en" />
        <CourseFaq items={faq} locale="en" />
      </>))
      assert.deepEqual([...rendered.window.document.querySelectorAll('a')].map(a => a.getAttribute('href')), [expected, expected, expected, expected])
      body.window.close()
      rendered.window.close()
    }
  }
})

test('link entity decoding happens once and preserves percent encoding and attribute-context ampersands', async () => {
  for (const [sourceUrl, expected] of [
    ['https://example.org/?a=1&amp;amp;list=literal', 'https://example.org/?a=1&amp;list=literal'],
    ['https://example.org/?q=%26amp%3B&amp;list=course#%E8%AF%BE%E7%A8%8B', 'https://example.org/?q=%26amp%3B&list=course#%E8%AF%BE%E7%A8%8B'],
    ['https://example.org/?a=1&copycat=2&notit=3', 'https://example.org/?a=1&copycat=2&notit=3'],
    ['https://example.org/Book_(2026)?q=O&#39;Reilly&amp;edition=2', 'https://example.org/Book_(2026)?q=O%27Reilly&edition=2']
  ]) {
    const markdown = `## Resources\n- Textbook: [Book][book]\n\n[book]: ${sourceUrl}`
    const body = new JSDOM(await markdownToHTML(markdown))
    assert.equal(body.window.document.querySelector('a')?.href, expected)
    const facts = extractCourseFacts(markdown, 'en')
    assert.equal(facts.resources[0].url, expected)
    const faq = new JSDOM(renderToStaticMarkup(<CourseFaq items={buildCourseFaq(sampleCourse(), facts, 'en')} locale="en" />))
    assert.equal(faq.window.document.querySelector('a')?.getAttribute('href'), expected)
    body.window.close()
    faq.window.close()
  }
})

test('tracking removal and deduplication operate on decoded targets without losing functional queries', () => {
  const facts = extractCourseFacts(`## Resources
- Videos: [Video][video], [Same video](https://example.org/watch?v=lecture&list=course#part-2)

[video]: https://example.org/watch?v=lecture&amp;list=course&amp;utm_source=share#part-2
`, 'en')
  assert.deepEqual(facts.resources, [{kind: 'video', label: 'Video', url: 'https://example.org/watch?v=lecture&list=course#part-2'}])
})

test('decoding link targets never admits non-HTTP schemes or image and code sources', () => {
  const facts = extractCourseFacts(`## Resources
- Videos: [Unsafe][unsafe], [Contact][mail], ![Image][image], \`[Code][code]\`

[unsafe]: java&#x73;cript:alert(1)
[mail]: mailto:hello@example.org
[image]: https://example.org/image.png
[code]: https://example.org/code
`, 'en')
  assert.equal(facts.resources.some(item => item.url), false)
})

test('FAQ preserves terminal URL entities across inline and reference links in both languages', async () => {
  for (const locale of ['en', 'zh'] as const) {
    for (const [sourceUrl, expected] of [
      ['https://example.org/book?chapter=1&#59;', 'https://example.org/book?chapter=1;'],
      ['https://example.org/book?q=&amp;amp;', 'https://example.org/book?q=&amp;'],
      ['https://example.org/book?chapter=1%3B', 'https://example.org/book?chapter=1%3B']
    ]) {
      for (const markdown of [
        `## Resources\n- Textbook: [Book](${sourceUrl})`,
        `## Resources\n- Textbook: [Book][book]\n\n[book]: ${sourceUrl}`
      ]) {
        const facts = extractCourseFacts(markdown, locale)
        const faq = buildCourseFaq(sampleCourse(), facts, locale)
        const body = new JSDOM(await markdownToHTML(markdown))
        const rendered = new JSDOM(renderToStaticMarkup(<>
          <CourseFactSheet rows={[]} resources={facts.resources} locale={locale} />
          <CourseFaq items={faq} locale={locale} />
        </>))
        try {
          assert.equal(body.window.document.querySelector('a')?.href, expected)
          assert.equal(facts.resources[0].url, expected)
          assert.deepEqual([...rendered.window.document.querySelectorAll('a')].map(a => a.getAttribute('href')), [expected, expected])
          assert.equal(new URL(rendered.window.document.querySelector('section[aria-labelledby] a')!.getAttribute('href')!).search,
            new URL(expected).search)
          assert.equal(faqSchema(faq, locale).mainEntity[0].acceptedAnswer.text, faq[0].a)
          const answer = rendered.window.document.querySelector('details p')!
          assert.equal(answer.textContent, faq[0].a.replace(expected, expected.replace(/^https?:\/\//, '')))
          assert.equal(answer.querySelector('a')?.nextSibling?.textContent?.startsWith(locale === 'zh' ? '。' : '. '), true)
        } finally {
          body.window.close()
          rendered.window.close()
        }
      }
    }
  }
})

test('FAQ preserves legitimate trailing punctuation in every resource answer', () => {
  for (const locale of ['en', 'zh'] as const) {
    for (const suffix of ['.', ',', ';', ':', '!', '?', ')', '#part;']) {
      const website = `https://example.org/site?chapter=1${suffix}`
      const assignment = `https://example.org/labs?chapter=1${suffix}`
      const video = `https://example.org/watch?chapter=1${suffix}`
      const textbook = `https://example.org/book?chapter=1${suffix}`
      const facts = extractCourseFacts(`## Resources
- Website: [Home](<${website}>)
- Assignments: [Labs](<${assignment}>)
- Videos: [Lectures](<${video}>)
- Textbook: [Book](<${textbook}>)`, locale)
      for (const resources of [facts.resources, facts.resources.filter(item => item.kind === 'website')]) {
        const faq = buildCourseFaq(sampleCourse(), {resources}, locale)
        const dom = new JSDOM(renderToStaticMarkup(<CourseFaq items={faq} locale={locale} />))
        try {
          assert.deepEqual([...dom.window.document.querySelectorAll('a')].map(a => a.getAttribute('href')),
            resources.length === 1 ? [website] : [textbook, video, assignment, website], `${locale}: ${suffix}`)
          assert.deepEqual(faqSchema(faq, locale).mainEntity.map(item => item.acceptedAnswer.text), faq.map(item => item.a))
        } finally {
          dom.window.close()
        }
      }
    }
  }
})

test('FAQ keeps resource targets distinct from URL labels and other URLs sharing their prefix', () => {
  const website = 'https://example.org/course'
  const assignment = 'https://example.org/course/labs?part=1;'
  const labelUrl = 'https://example.org/course/syllabus'
  for (const locale of ['en', 'zh'] as const) {
    const facts = extractCourseFacts(`## Resources
- Website: [Home](${website})
- Assignments: [${labelUrl}](${assignment})`, locale)
    const faq = buildCourseFaq(sampleCourse(), facts, locale)
    const dom = new JSDOM(renderToStaticMarkup(<CourseFaq items={faq} locale={locale} />))
    try {
      assert.deepEqual([...dom.window.document.querySelectorAll('a')].map(a => a.getAttribute('href')), [labelUrl, assignment, website])
      const text = dom.window.document.querySelector('details p')!.textContent
      assert.equal(text, faq[0].a.replace(/https?:\/\//g, ''))
    } finally {
      dom.window.close()
    }
  }
})

test('FAQ URL labels retain terminal punctuation for inline and reference resources in both languages', () => {
  for (const locale of ['en', 'zh'] as const) {
    for (const suffix of [';', '.', ',', ':', '!', '?', ')', '#part;']) {
      const url = `https://example.org/resource?chapter=1${suffix}`
      for (const reference of [false, true]) {
        const link = reference ? `[${url}][resource]` : `[${url}](<${url}>)`
        const facts = extractCourseFacts(`## Resources
- Website: [Home](https://example.org/)
- Textbook: ${link}
- Videos: ${link}
- Assignments: ${link}
${reference ? `\n[resource]: <${url}>` : ''}`, locale)
        const faq = buildCourseFaq(sampleCourse(), facts, locale)
        const dom = new JSDOM(renderToStaticMarkup(<CourseFaq items={faq} locale={locale} />))
        try {
          assert.deepEqual([...dom.window.document.querySelectorAll('a')].map(a => a.getAttribute('href')),
            [url, url, url, url, url, url, 'https://example.org/'], `${locale}, ${suffix}, reference=${reference}`)
          assert.deepEqual([...dom.window.document.querySelectorAll('details p')].map(p => p.textContent),
            faq.map(item => item.a.replace(/https?:\/\//g, '')))
          assert.deepEqual(faqSchema(faq, locale).mainEntity.map(item => item.acceptedAnswer.text), faq.map(item => item.a))
        } finally {
          dom.window.close()
        }
      }
    }
  }
})

test('FAQ preserves distinct URL labels without substituting a resource target or matching a shorter prefix', () => {
  const website = 'https://example.org/course'
  const labelUrl = 'https://example.org/course/labs?edition=old;'
  const targetUrl = 'https://example.org/course/labs?edition=new;'
  for (const locale of ['en', 'zh'] as const) {
    const facts = extractCourseFacts(`## Resources
- Website: [Home](${website})
- Assignments: [${labelUrl}](${targetUrl})`, locale)
    const faq = buildCourseFaq(sampleCourse(), facts, locale)
    const dom = new JSDOM(renderToStaticMarkup(<CourseFaq items={faq} locale={locale} />))
    try {
      assert.deepEqual([...dom.window.document.querySelectorAll('a')].map(a => a.getAttribute('href')),
        [labelUrl, targetUrl, website])
      assert.equal(dom.window.document.querySelector('details p')?.textContent, faq[0].a.replace(/https?:\/\//g, ''))
    } finally {
      dom.window.close()
    }
  }
})

test('FAQ URL labels use visible Markdown text and decode entities only once', async () => {
  for (const locale of ['en', 'zh'] as const) {
    for (const [sourceUrl, expected] of [
      ['https://example.org/book?chapter=1&#59;', 'https://example.org/book?chapter=1;'],
      ['https://example.org/book?q=&amp;amp;', 'https://example.org/book?q=&amp;'],
      ['https://example.org/book?q=%26amp%3B', 'https://example.org/book?q=%26amp%3B']
    ]) {
      for (const markup of [`[${sourceUrl}](${sourceUrl})`, `[*${sourceUrl}*][book]\n\n[book]: ${sourceUrl}`]) {
        const markdown = `## Resources\n- Textbook: ${markup}`
        const body = new JSDOM(await markdownToHTML(markdown))
        const facts = extractCourseFacts(markdown, locale)
        const faq = buildCourseFaq(sampleCourse(), facts, locale)
        const dom = new JSDOM(renderToStaticMarkup(<>
          <CourseFactSheet rows={[]} resources={facts.resources} locale={locale} />
          <CourseFaq items={faq} locale={locale} />
        </>))
        try {
          assert.equal(body.window.document.querySelector('a')?.textContent, expected)
          assert.equal(facts.resources[0].label, expected)
          assert.deepEqual([...dom.window.document.querySelectorAll('a')].map(a => a.getAttribute('href')), [expected, expected, expected])
          assert.ok(faqSchema(faq, locale).mainEntity[0].acceptedAnswer.text.includes(expected))
        } finally {
          body.window.close()
          dom.window.close()
        }
      }
    }
  }
})

test('FAQ still distinguishes ordinary label prose and non-HTTP labels from complete URL labels', () => {
  const url = 'https://example.org/book?chapter=1;'
  const cases = [
    ['Lecture notes (https://example.org/guide).', ['https://example.org/guide', url]],
    ['No Silver Bullet', [url]],
    ['mailto:hello@example.org', [url]],
    ['javascript:alert(1)', [url]]
  ] as const
  for (const [label, expected] of cases) {
    const facts = extractCourseFacts(`## Resources\n- Textbook: [${label}](${url})`, 'en')
    const faq = buildCourseFaq(sampleCourse(), facts, 'en')
    const dom = new JSDOM(renderToStaticMarkup(<CourseFaq items={faq} locale="en" />))
    try {
      assert.deepEqual([...dom.window.document.querySelectorAll('a')].map(a => a.getAttribute('href')), expected)
      assert.equal(dom.window.document.querySelector('details p')?.textContent, faq[0].a.replace(/https?:\/\//g, ''))
    } finally {
      dom.window.close()
    }
  }
})

test('single-language courses never claim a version they do not have', () => {
  const enOnly = sampleCourse({ hasEnglishVersion: true, hasChineseVersion: false })
  const zhOnly = sampleCourse({ hasEnglishVersion: false, hasChineseVersion: true })
  const bilingual = sampleCourse({ hasEnglishVersion: true, hasChineseVersion: true })
  const legacy = sampleCourse({ hasEnglishVersion: true }) // 旧调用方没给中文标记
  const versionRow = (course: Course, locale: FactLocale) =>
    factSheetRows(course, extractCourseFacts('', locale), locale)
      .find(row => /语言版本|Language versions/.test(row.label))?.value

  assert.deepEqual(courseSchema(enOnly, 'en').availableLanguage, ['en'])
  assert.deepEqual(courseSchema(zhOnly, 'zh').availableLanguage, ['zh-CN'])
  assert.deepEqual(courseSchema(bilingual, 'en').availableLanguage, ['zh-CN', 'en'])
  assert.deepEqual(courseSchema(legacy, 'en').availableLanguage, ['zh-CN', 'en'], '缺中文标记时按双语处理，保持旧行为')

  assert.equal(versionRow(enOnly, 'zh'), 'English')
  assert.equal(versionRow(enOnly, 'en'), 'English')
  assert.equal(versionRow(zhOnly, 'zh'), '中文')
  assert.equal(versionRow(zhOnly, 'en'), 'Chinese')
  assert.equal(versionRow(bilingual, 'zh'), '中文 / English')
  assert.equal(versionRow(bilingual, 'en'), 'English / Chinese')
  assert.equal(versionRow(legacy, 'en'), 'English / Chinese')
  assert.equal(versionRow(sampleCourse({ hasEnglishVersion: false }), 'en'), undefined)
})

test('FAQ questions are real headings and the summary keeps only phrasing content', async () => {
  const course = await readCourse('en', 'computer-systems-basics/CSAPP')
  const facts = extractCourseFacts(course.content, 'en')
  const faq = buildCourseFaq(course, facts, 'en')
  assert.ok(faq.length > 0)
  const dom = new JSDOM(renderToStaticMarkup(<CourseFaq items={faq} locale="en" />))
  const { document } = dom.window
  // 问题文本是 h3，且 h3 的祖先里不能有 span（span 只允许 phrasing content，原来 h3 嵌在 span 里）。
  const headings = [...document.querySelectorAll('summary h3')]
  assert.equal(headings.length, faq.length)
  for (const heading of headings) {
    assert.equal(heading.closest('span'), null)
    assert.equal(heading.parentElement?.tagName, 'SUMMARY')
  }
  // 装饰箭头对读屏隐藏，标题文字仍可读。
  const arrow = document.querySelector('summary span[aria-hidden="true"]')
  assert.ok(arrow)
  assert.equal(arrow.textContent?.trim(), '▸')
  dom.window.close()
})

test('LLM category FAQ accepts CMU machine learning coursework as a prerequisite', async t => {
  for (const [locale, question, prerequisite] of [
    ['en', 'What background is needed before an LLM course?', /CMU 11-664 accepts[^.]*machine learning courses, including 10-401\/601\/701/],
    ['zh', '学 LLM 之前要先补什么？', /CMU 11-664 接受[^。]*机器学习课程作为先修[^。]*10-401\/601\/701/]
  ] as const) {
    await t.test(locale, () => {
      const items = categoryFaqs['large-language-models'][locale]
      const dom = new JSDOM(renderToStaticMarkup(<CourseFaq items={items} locale={locale} />))
      try {
        const heading = [...dom.window.document.querySelectorAll('summary h3')].find(node => node.textContent === question)
        const answer = heading?.closest('details')?.querySelector('p')?.textContent
        assert.match(answer ?? '', prerequisite)
        assert.match(faqSchema(items, locale).mainEntity.find(item => item.name === question)?.acceptedAnswer.text ?? '', prerequisite)
      } finally {
        dom.window.close()
      }
    })
  }
})

test('LLM application FAQ recommends Berkeley for agent topics and ETH for RAG', async t => {
  for (const [locale, question, agentTopics] of [
    ['en', 'Are inference systems needed for application-only work?', /tool (use|calling).*evaluation/i],
    ['zh', '只做应用和 Agent，需要学推理系统吗？', /工具调用.*评测/]
  ] as const) {
    await t.test(locale, () => {
      const items = categoryFaqs['large-language-models'][locale]
      const dom = new JSDOM(renderToStaticMarkup(<CourseFaq items={items} locale={locale} />))
      try {
        const document: Document = dom.window.document
        const heading = [...document.querySelectorAll('summary h3')].find(node => node.textContent === question)
        const answer = heading?.closest('details')?.querySelector('p')?.textContent ?? ''
        const sentences = answer.split(/[.。]/)
        const eth = sentences.find(sentence => sentence.includes('ETH Zürich')) ?? ''
        assert.match(eth, /RAG/)
        assert.doesNotMatch(eth, /tool (use|calling)|evaluation|工具调用|评测/i)
        assert.match(sentences.find(sentence => sentence.includes('Berkeley')) ?? '', agentTopics)
        assert.equal(faqSchema(items, locale).mainEntity.find(item => item.name === question)?.acceptedAnswer.text, answer)
      } finally {
        dom.window.close()
      }
    })
  }
})

const englishFirstPerson = /\b(?:I|I'm|I've|I'd|I'll|me|my|mine|myself|we|we're|we've|we'd|we'll|us|our|ours|ourselves)\b/i
const chineseFirstPerson = /我|咱|笔者|本人|亲测/

function assertPublicCopyClean(text: string, locale: 'en' | 'zh', label: string) {
  // Exclude Roman numerals in these documented names from the pronoun check.
  const normalized = text
    .replace(/Algorithms I & II/g, 'Algorithms 1 & 2')
    .replace(/\bNand2Tetris Part I\b/g, 'Nand2Tetris Part 1')
  assert.doesNotMatch(normalized, locale === 'zh' ? chineseFirstPerson : englishFirstPerson, label)
}

const publicMessages = { en: enMessages, zh: zhMessages } as const

function renderPublicPage(locale: 'en' | 'zh', page: ReactNode): JSDOM {
  const noop = () => {}
  const router = { back: noop, forward: noop, refresh: noop, push: noop, replace: noop, prefetch: noop }
  const html = renderToStaticMarkup(
    <AppRouterContext.Provider value={router}>
      <PathnameContext.Provider value={localizedPath(locale)}>
        <SearchParamsContext.Provider value={new URLSearchParams()}>
          <NextIntlClientProvider locale={locale} messages={publicMessages[locale]} timeZone="UTC">{page}</NextIntlClientProvider>
        </SearchParamsContext.Provider>
      </PathnameContext.Provider>
    </AppRouterContext.Provider>
  )
  return new JSDOM(html)
}

test('category guides and FAQs avoid first-person wording and keep visible FAQPage data in sync', () => {
  for (const [slug, guide] of Object.entries(categoryGuides)) {
    for (const locale of ['en', 'zh'] as const) {
      assertPublicCopyClean(guide[locale], locale, `category guide ${slug}/${locale}`)
      const items = categoryFaqs[slug]?.[locale]
      assert.ok(items && items.length > 0, `${slug}/${locale} category FAQ`)
      for (const item of items) {
        assertPublicCopyClean(item.q, locale, `category question ${slug}/${locale}: ${item.q}`)
        assertPublicCopyClean(item.a, locale, `category answer ${slug}/${locale}: ${item.q}`)
      }
      const dom = new JSDOM(renderToStaticMarkup(<CourseFaq items={items} locale={locale} />))
      try {
        const visible = [...dom.window.document.querySelectorAll('details')].map(details => ({
          q: details.querySelector('summary h3')?.textContent ?? '',
          a: details.querySelector('p')?.textContent ?? ''
        }))
        assert.deepEqual(visible, items.map(item => ({ q: item.q, a: item.a })))
        assert.deepEqual(
          faqSchema(items, locale).mainEntity.map(item => ({ q: item.name, a: item.acceptedAnswer.text })),
          visible
        )
      } finally {
        dom.window.close()
      }
    }
  }
})

for (const locale of ['en', 'zh'] as const) {
  test(`CS61B category guide and FAQ show the Spring 2026 homework requirement (${locale})`, async () => {
    const params = Promise.resolve({ locale, category: ['data-structures-algorithms'] })
    const dom = renderPublicPage(locale, await CategoryPage({ params }))
    try {
      const { document } = dom.window
      const guideTitle = locale === 'zh' ? '如何安排学习' : 'Plan your studies'
      const guide = [...document.querySelectorAll('h2')].find(heading => heading.textContent === guideTitle)
      const firstFaq = document.querySelector('section[aria-labelledby="category-faq"] details')
      const answer = firstFaq?.querySelector('p')?.textContent ?? ''
      const requirement = locale === 'zh'
        ? /Spring 2026 学期至少有 10 次必做作业/
        : /Spring 2026 offering requires at least ten homework assignments/
      const semesterNote = locale === 'zh' ? /每学期.*调整/ : /assignment schedules vary by semester/i
      for (const copy of [guide?.nextElementSibling?.textContent ?? '', answer]) {
        assert.match(copy, requirement)
        assert.match(copy, semesterNote)
        assert.doesNotMatch(copy, /fourteen labs|14 个 lab|seven homeworks|7 次作业/i)
      }

      const faq = [...document.querySelectorAll('script[type="application/ld+json"]')]
        .map(script => JSON.parse(script.textContent ?? ''))
        .find(schema => schema['@type'] === 'FAQPage')
      assert.ok(faq)
      assert.equal(faq.mainEntity[0].name, firstFaq?.querySelector('summary h3')?.textContent)
      assert.equal(faq.mainEntity[0].acceptedAnswer.text, answer)
    } finally {
      dom.window.close()
    }
  })
}

test('course FAQ asks where assignments are without first-person wording and preserves links and schema', () => {
  const course = sampleCourse({ id: 'CS61B', slug: 'CS61B', title: 'CS61B', path: 'data-structures-algorithms/CS61B' })
  const facts = extractCourseFacts(`## Resources
- Course Website: [Course home](https://example.org/course)
- Assignments: [Labs](https://example.org/labs)`, 'en')
  const faq = buildCourseFaq(course, facts, 'en')
  const assignment = faq.find(item => /assignments and labs/.test(item.q))
  assert.equal(assignment?.q, 'Where are CS61B assignments and labs?')
  for (const item of faq) assertPublicCopyClean(`${item.q}\n${item.a}`, 'en', 'course FAQ')

  const expected = assignment!.a.replace(/https?:\/\//g, '')
  const dom = new JSDOM(renderToStaticMarkup(<CourseFaq items={faq} locale="en" />))
  try {
    const details = [...dom.window.document.querySelectorAll('details')].find(item =>
      item.querySelector('summary h3')?.textContent === assignment?.q)
    assert.ok(details)
    assert.equal(details.querySelector('p')?.textContent, expected)
    assert.deepEqual(
      [...details.querySelectorAll('p a')].map(link => link.getAttribute('href')),
      ['https://example.org/labs', 'https://example.org/course']
    )
    assert.equal(
      faqSchema(faq, 'en').mainEntity.find(item => item.name === assignment!.q)?.acceptedAnswer.text,
      assignment!.a
    )
  } finally {
    dom.window.close()
  }
})

test('public page copy avoids first-person wording while keeping metadata, links, controls and fallback content', async () => {
  for (const locale of ['en', 'zh'] as const) {
    const messages = publicMessages[locale]
    assertPublicCopyClean(JSON.stringify(messages), locale, `messages/${locale}`)

    const metadata = await aboutMetadata({ params: Promise.resolve({ locale }) })
    assert.equal(metadata.title, locale === 'zh' ? '关于本站' : 'About')
    assert.equal(typeof metadata.description, 'string')
    assertPublicCopyClean(String(metadata.description), locale, `about metadata/${locale}`)

    const aboutDom = renderPublicPage(locale, await AboutPage({ params: Promise.resolve({ locale }) }))
    try {
      const text = aboutDom.window.document.body.textContent ?? ''
      assertPublicCopyClean(text, locale, `about page/${locale}`)
      assert.ok(text.includes('cfjwlchangji@gmail.com'), 'about email preserved')
      assert.ok(text.includes(locale === 'zh' ? '新加坡' : 'Singapore'), 'about location preserved')
      assert.ok(text.includes(locale === 'zh' ? '其他项目' : 'Other Projects'), 'footer project section preserved')
      assert.ok(aboutDom.window.document.querySelector(`footer a[href="${localizedPath(locale, '/about')}"]`), 'footer about link preserved')
      assert.ok(aboutDom.window.document.querySelector(`footer a[href="${localizedPath(locale, '/courses')}"]`), 'footer courses link preserved')
    } finally {
      aboutDom.window.close()
    }

    const panelDom = renderPublicPage(locale, <HomeLearningPanel locale={locale} />)
    try {
      const text = panelDom.window.document.body.textContent ?? ''
      assertPublicCopyClean(text, locale, `home learning panel/${locale}`)
      assert.ok(text.includes(messages.home.learningPanel.chooseDescription), 'learning panel description preserved')
      const hrefs = [...panelDom.window.document.querySelectorAll('a[href]')].map(link => link.getAttribute('href'))
      for (const direction of ['programming-introduction', 'data-structures-algorithms', 'computer-systems-basics', 'machine-learning']) {
        assert.ok(hrefs.includes(localizedPath(locale, `/courses/${direction}`)), `learning direction link ${direction}`)
      }
    } finally {
      panelDom.window.close()
    }

    const actionDom = renderPublicPage(
      locale,
      <CourseLearningActions course={{ path: 'data-structures-algorithms/CS61B', title: 'CS61B', locale }} />
    )
    try {
      const text = actionDom.window.document.body.textContent ?? ''
      assertPublicCopyClean(text, locale, `course learning actions/${locale}`)
      assert.match(text, locale === 'zh' ? /学习记录.*收藏.*进度/ : /Study progress.*Save.*Progress/)
    } finally {
      actionDom.window.close()
    }

    const fallbackDom = renderPublicPage(
      locale,
      <MDXRenderer content="<p>Fallback body</p>" locale={locale} isFallback title="Sample course" coursePath={['category', 'Sample']} />
    )
    try {
      const text = fallbackDom.window.document.body.textContent ?? ''
      assertPublicCopyClean(text, locale, `MDX fallback/${locale}`)
      assert.match(text, locale === 'zh' ? /当前展示英文原版/ : /Chinese version is shown instead/)
      assert.ok(text.includes('Fallback body'), 'fallback body still renders')
    } finally {
      fallbackDom.window.close()
    }
  }
})
