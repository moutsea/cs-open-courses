import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import type { ReactNode } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { JSDOM } from 'jsdom'
import { NextRequest } from 'next/server'
import { GET as search } from '../src/app/api/search/route'
import type { SearchResult } from '../src/lib/searchIndex'
import { NextIntlClientProvider } from 'next-intl'
import { AppRouterContext } from 'next/dist/shared/lib/app-router-context.shared-runtime'
import { PathnameContext, SearchParamsContext } from 'next/dist/shared/lib/hooks-client-context.shared-runtime'
import UniversityPage from '../src/app/[locale]/universities/[university]/page'
import CategoryPage from '../src/app/[locale]/courses/[...category]/page'
import CoursePage, { generateMetadata as courseMetadata } from '../src/app/[locale]/course/[...path]/page'
import { getCourseSeo } from '../src/lib/courseSeo'
import { markdownToHTML } from '../src/lib/markdownProcessor'
import { absoluteUrl, localizedPath } from '../src/lib/seo'
import { loadCourse } from '../src/lib/coursePageData'
import { courseGuides } from '../src/data/course-guides'
import en from '../messages/en.json'
import zh from '../messages/zh.json'

const messages = { en, zh } as const
type Locale = keyof typeof messages

function renderPage(locale: Locale, page: ReactNode): Document {
  const noop = () => {}
  const router = { back: noop, forward: noop, refresh: noop, push: noop, replace: noop, prefetch: noop }
  const html = renderToStaticMarkup(
    <AppRouterContext.Provider value={router}>
      <PathnameContext.Provider value={localizedPath(locale)}>
        <SearchParamsContext.Provider value={new URLSearchParams()}>
          <NextIntlClientProvider locale={locale} messages={messages[locale]} timeZone="UTC">{page}</NextIntlClientProvider>
        </SearchParamsContext.Provider>
      </PathnameContext.Provider>
    </AppRouterContext.Provider>
  )
  return new JSDOM(html).window.document
}

test('homepage title and H1 use online CS course copy without CS61B or withdrawn wording', () => {
  for (const locale of Object.keys(messages) as Locale[]) {
    const { title } = messages[locale].home.metadata
    const heroTitle = messages[locale].home.hero.title
    const navigation = locale === 'zh' ? /在线计算机科学课程/ : /online cs courses/i
    for (const text of [title, heroTitle]) {
      assert.match(text, navigation)
      assert.doesNotMatch(text, /cs61b/i)
      assert.doesNotMatch(text, /free computer science courses/i)
      assert.doesNotMatch(text, /免费计算机科学课程/)
    }
    // The H1 splits on "&"; current copy must render as a single clean segment.
    assert.doesNotMatch(heroTitle, /[&|]/)
    assert.deepEqual(heroTitle.split(/\s*&\s*/).filter(Boolean), [heroTitle])
  }
})

test('related course pages embed a crawlable localized CS61B body link', async () => {
  const related = ['programming-introduction/python/CS61A', 'computer-architecture/CS61C']
  for (const locale of Object.keys(messages) as Locale[]) {
    const target = localizedPath(locale, '/course/data-structures-algorithms/CS61B')
    for (const coursePath of related) {
      const markdown = await readFile(`course-content/${locale}/${coursePath}.md`, 'utf8')
      const html = await markdownToHTML(markdown, { locale, coursePath }, { removeFirstHeading: true })
      const document = new JSDOM(html).window.document
      const link = [...document.querySelectorAll('a')].find(anchor =>
        anchor.getAttribute('href') === target && anchor.textContent?.trim() === 'CS61B')
      assert.ok(link, `${locale} ${coursePath} missing CS61B body link`)
    }
  }
})

test('Berkeley university page adds the CS61B body link only where intended', async () => {
  for (const locale of Object.keys(messages) as Locale[]) {
    const document = renderPage(locale, await UniversityPage({ params: Promise.resolve({ locale, university: 'uc-berkeley' }) }))
    const paragraph = [...document.querySelectorAll('p')].find(node => /For a balanced core course|若想先补核心基础/.test(node.textContent || ''))
    assert.ok(paragraph, `${locale} Berkeley page missing CS61B recommendation`)
    const link = paragraph.querySelector('a')
    assert.ok(link)
    assert.equal(link.getAttribute('href'), localizedPath(locale, '/course/data-structures-algorithms/CS61B'))
    assert.equal(link.textContent?.trim(), locale === 'zh' ? 'CS61B 数据结构与算法' : 'CS61B: Data Structures and Algorithms')
    for (const university of ['mit', 'stanford']) {
      const other = renderPage(locale, await UniversityPage({ params: Promise.resolve({ locale, university }) }))
      assert.doesNotMatch(other.body.textContent || '', /For a balanced core course|若想先补核心基础/,
        `${locale} ${university} must not receive the Berkeley recommendation`)
    }
  }
})

test('data structures category page adds the CS61B body link only where intended', async () => {
  for (const locale of Object.keys(messages) as Locale[]) {
    const document = renderPage(locale, await CategoryPage({ params: Promise.resolve({ locale, category: ['data-structures-algorithms'] }) }))
    const paragraph = [...document.querySelectorAll('p')].find(node => /To build a structured core|如果希望系统打牢核心基础/.test(node.textContent || ''))
    assert.ok(paragraph, `${locale} data structures page missing CS61B recommendation`)
    const link = paragraph.querySelector('a')
    assert.ok(link)
    assert.equal(link.getAttribute('href'), localizedPath(locale, '/course/data-structures-algorithms/CS61B'))
    assert.equal(link.textContent?.trim(), locale === 'zh' ? 'CS61B 数据结构与算法' : 'CS61B: Data Structures and Algorithms')
    for (const category of [['programming-introduction'], ['machine-learning']]) {
      const other = renderPage(locale, await CategoryPage({ params: Promise.resolve({ locale, category }) }))
      assert.doesNotMatch(other.body.textContent || '', /To build a structured core|如果希望系统打牢核心基础/,
        `${locale} ${category[0]} must not receive the CS61B recommendation`)
    }
  }
})

test('deep learning category FAQ shows CS231n and CS285 prerequisites in both languages', async t => {
  const cases = {
    en: [
      ['What does CS231n require?', /Python.*college calculus.*linear algebra.*basic probability and statistics/i, /machine learning/i],
      ['What are the prerequisites for deep reinforcement learning?', /CS189 or equivalent.*reinforcement learning.*numerical optimization.*machine learning.*CS188.*recommended.*Markov decision processes/i, /requires? CS188/i]
    ],
    zh: [
      ['CS231n 需要什么基础？', /Python.*大学微积分.*线性代数.*基础概率与统计/, /机器学习/],
      ['强化学习课程需要什么先修？', /CS189 或同等基础.*强化学习.*数值优化.*机器学习.*建议.*CS188.*马尔可夫决策过程/, /要求先修 CS188/]
    ]
  } as const
  for (const locale of ['en', 'zh'] as const) {
    const document = renderPage(locale, await CategoryPage({ params: Promise.resolve({ locale, category: ['deep-learning'] }) }))
    const faq = [...document.querySelectorAll('script[type="application/ld+json"]')]
      .map(script => JSON.parse(script.textContent ?? ''))
      .find(schema => schema['@type'] === 'FAQPage')
    assert.ok(faq)
    for (const [question, expected, outdated] of cases[locale]) {
      await t.test(`${locale} ${question}`, () => {
        const heading = [...document.querySelectorAll('section[aria-labelledby="category-faq"] summary h3')]
          .find(node => node.textContent === question)
        const answer = heading?.closest('details')?.querySelector('p')?.textContent ?? ''
        assert.match(answer, expected)
        assert.doesNotMatch(answer, outdated)
        assert.equal(faq.mainEntity.find((item: { name: string }) => item.name === question)?.acceptedAnswer.text, answer)
      })
    }
    document.defaultView?.close()
  }
})

const coreGuides = [
  {
    segments: ['data-structures-algorithms', 'CS61B'],
    zhTitle: 'CS61B 中文版自学指南（数据结构与 Java 项目）',
    enTitle: 'CS61B: Java, Data Structures & Self-Study Guide',
    h1: 'CS61B: Data Structures and Algorithms'
  },
  {
    segments: ['programming-introduction', 'python', 'CS61A'],
    zhTitle: 'CS61A 中文自学指南（Python、递归与程序抽象）',
    enTitle: 'CS61A: Python, Recursion & Program Abstractions',
    h1: 'CS61A: Structure and Interpretation of Computer Programs'
  },
  {
    segments: ['computer-architecture', 'CS61C'],
    zhTitle: 'CS61C 计算机组成中文资料：先修、难度与教材',
    enTitle: 'CS61C Study Guide: Prerequisites, Projects & Textbook',
    h1: 'CS61C: Great Ideas in Computer Architecture'
  }
] as const

function relatedCourseLinks(document: Document): Array<{ href: string | null; text: string }> {
  const section = document.querySelector('section[aria-labelledby="related-courses-title"]')
  assert.ok(section, 'missing related course section')
  return [...section.querySelectorAll('a')].map(link => ({
    href: link.getAttribute('href'),
    text: link.textContent?.trim() || ''
  }))
}

test('CS61B course page keeps its own title, FAQ and canonical', async () => {
  const path = '/course/data-structures-algorithms/CS61B'
  for (const locale of Object.keys(messages) as Locale[]) {
    const { faq } = await loadCourse(locale, path.slice('/course/'.length))
    assert.ok(faq.length > 0)
    const metadata = await courseMetadata({ params: Promise.resolve({ locale, path: ['data-structures-algorithms', 'CS61B'] }) })
    assert.equal(metadata.title, locale === 'zh' ? coreGuides[0].zhTitle : coreGuides[0].enTitle)
    assert.equal(metadata.openGraph?.title, metadata.title)
    assert.equal(metadata.twitter?.title, metadata.title)
    assert.equal(metadata.alternates?.canonical, absoluteUrl(localizedPath(locale, path)))
  }
})

test('course detail titles drop the site suffix everywhere except CS61B while social titles stay strings', async () => {
  const cases = [
    ['data-structures-algorithms/CS61B', 'CS61B'],
    ['machine-learning/CS189', 'CS189'],
    ['deep-learning/CS230', 'CS230'],
    ['computer-architecture/CS61C', 'CS61C']
  ] as const
  for (const locale of Object.keys(messages) as Locale[]) {
    for (const [coursePath, code] of cases) {
      const { course, facts } = await loadCourse(locale, coursePath)
      const seo = getCourseSeo(course, locale, facts)
      assert.match(seo.title, new RegExp(code), `${locale} ${coursePath} seo title`)
      assert.doesNotMatch(seo.title, /CS61B & Beyond/, `${locale} ${coursePath} seo title`)
      const metadata = await courseMetadata({ params: Promise.resolve({ locale, path: coursePath.split('/') }) })
      if (coursePath === 'data-structures-algorithms/CS61B') {
        assert.equal(metadata.title, seo.title, `${locale} ${coursePath} page title stays templated`)
      } else {
        assert.deepEqual(metadata.title, { absolute: seo.title }, `${locale} ${coursePath} page title is absolute`)
      }
      assert.equal(typeof metadata.openGraph?.title, 'string', `${locale} ${coursePath} og title type`)
      assert.equal(metadata.openGraph?.title, seo.title, `${locale} ${coursePath} og title`)
      assert.equal(typeof metadata.twitter?.title, 'string', `${locale} ${coursePath} twitter title type`)
      assert.equal(metadata.twitter?.title, seo.title, `${locale} ${coursePath} twitter title`)
    }
  }
})

test('rewritten machine learning, AI and data science pages expose matching metadata and canonical alternates', async () => {
  const paths = [
    'machine-learning/CS189', 'machine-learning/CS229', 'machine-learning/ML',
    'advanced-machine-learning/CMU10-708', 'advanced-machine-learning/CS229M', 'advanced-machine-learning/STA4273', 'advanced-machine-learning/STAT8201', 'advanced-machine-learning/roadmap',
    'artificial-intelligence/CS188', 'artificial-intelligence/CS50', 'artificial-intelligence/Neural Networks：Zero to Hero',
    'data-science/Data100'
  ]
  for (const locale of Object.keys(messages) as Locale[]) {
    for (const coursePath of paths) {
      const segments = coursePath.split('/')
      const pathname = `/course/${coursePath}`
      const metadata = await courseMetadata({ params: Promise.resolve({ locale, path: segments }) })
      const { course, facts } = await loadCourse(locale, coursePath)
      const seo = getCourseSeo(course, locale, facts)
      assert.deepEqual(metadata.title, { absolute: seo.title }, `${locale} ${coursePath} title`)
      assert.equal(metadata.description, seo.description, `${locale} ${coursePath} description`)
      assert.equal(metadata.openGraph?.title, seo.title, `${locale} ${coursePath} og title`)
      assert.equal(metadata.openGraph?.description, seo.description, `${locale} ${coursePath} og description`)
      assert.equal(metadata.twitter?.title, seo.title, `${locale} ${coursePath} twitter title`)
      assert.equal(metadata.twitter?.description, seo.description, `${locale} ${coursePath} twitter description`)
      assert.equal(metadata.alternates?.canonical, absoluteUrl(localizedPath(locale, pathname)), `${locale} ${coursePath} canonical`)
      assert.deepEqual(metadata.alternates?.languages, {
        en: absoluteUrl(localizedPath('en', pathname)),
        zh: absoluteUrl(localizedPath('zh', pathname)),
        'x-default': absoluteUrl(localizedPath('en', pathname))
      }, `${locale} ${coursePath} alternates`)
    }
  }
})

for (const { slug, resource } of [
  { slug: 'CS229M', resource: '无指定教材' },
  { slug: 'STAT8201', resource: '无，归档页未列出教材' }
]) {
  test(`Chinese ${slug} omits unavailable textbooks from page and share titles`, async () => {
    const params = Promise.resolve({ locale: 'zh', path: ['advanced-machine-learning', slug] })
    const metadata = await courseMetadata({ params })
    const document = renderPage('zh', await CoursePage({ params }))
    const webPage = [...document.querySelectorAll('script[type="application/ld+json"]')]
      .flatMap(script => (JSON.parse(script.textContent || '{}')['@graph'] ?? []) as Array<{ '@type': string, name?: string }>)
      .find(item => item['@type'] === 'WebPage')
    const pageTitle = metadata.title && typeof metadata.title === 'object' && 'absolute' in metadata.title
      ? metadata.title.absolute
      : null
    assert.equal(typeof pageTitle, 'string', 'page')
    for (const [surface, title] of [
      ['page', pageTitle],
      ['Open Graph', metadata.openGraph?.title],
      ['Twitter', metadata.twitter?.title],
      ['WebPage', webPage?.name]
    ] as const) {
      assert.equal(typeof title, 'string', surface)
      assert.match(String(title), /中文课程资料/, surface)
      assert.doesNotMatch(String(title), /教材/, surface)
    }
    assert.ok(document.querySelector('article')?.textContent?.includes(resource))
  })
}

for (const locale of ['en', 'zh'] as const) {
  test(`CS188 shows both prerequisite alternatives in the fact sheet and Course schema (${locale})`, async () => {
    const document = renderPage(locale, await CoursePage({ params: Promise.resolve({ locale, path: ['artificial-intelligence', 'CS188'] }) }))
    const isZh = locale === 'zh'
    const expected = isZh
      ? /编程经验（CS 61A 或 CS 61B）[，、]命题逻辑与概率基础（CS 70 或 Math 55）/
      : /Programming experience \(CS 61A or CS 61B\) and basic propositional logic and probability \(CS 70 or Math 55\)/
    const factSheet = document.querySelector(`section[aria-label="${isZh ? '课程速览' : 'Course at a glance'}"]`)
    const label = [...(factSheet?.querySelectorAll('dt') ?? [])].find(item => item.textContent === (isZh ? '先修要求' : 'Prerequisites'))
    const value = label?.nextElementSibling?.textContent ?? ''
    assert.match(value, expected)
    const course = [...document.querySelectorAll('script[type="application/ld+json"]')]
      .flatMap(script => (JSON.parse(script.textContent || '{}')['@graph'] ?? []) as Array<{ '@type': string, coursePrerequisites?: string }>)
      .find(item => item['@type'] === 'Course')
    assert.equal(course?.coursePrerequisites, value)
    assert.match(document.querySelector('article')?.textContent ?? '', isZh
      ? /推荐[^\n]*CS 61A、CS 61B 和 CS 70/
      : /CS 61A, CS 61B, and CS 70 is recommended/)
  })

  test(`CS188 links the lecture calendar from the materials and resources (${locale})`, async () => {
    const document = renderPage(locale, await CoursePage({ params: Promise.resolve({ locale, path: ['artificial-intelligence', 'CS188'] }) }))
    const url = 'https://inst.eecs.berkeley.edu/~cs188/fa26/#course-calendar'
    assert.equal(document.querySelectorAll(`article p a[href="${url}"]`).length, 1)
    assert.equal(document.querySelectorAll(`article li a[href="${url}"]`).length, 1)
    assert.equal(document.querySelectorAll('a[href="https://inst.eecs.berkeley.edu/~cs188/fa26/calendar/"]').length, 0)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test(`CS126 uses the current Berkeley course site and retains the labeled archive (${locale})`, async () => {
    const document = renderPage(locale, await CoursePage({ params: Promise.resolve({ locale, path: ['advanced-mathematics', 'CS126'] }) }))
    const website = 'https://inst.eecs.berkeley.edu/~ee126/'
    const oldWebsite = `${website}fa20/content.html`
    const archive = `https://web.archive.org/web/20201219194241/${oldWebsite}`
    const isZh = locale === 'zh'
    const current = [...document.querySelectorAll('article li')].find(item =>
      item.textContent?.startsWith(isZh ? '当前课程页面（需 CalNet）' : 'Course page (current, CalNet required)'))
    assert.equal(current?.querySelector('a')?.getAttribute('href'), website, 'current link in the article')
    const factSheet = document.querySelector(`section[aria-label="${isZh ? '课程速览' : 'Course at a glance'}"]`)
    assert.ok(factSheet?.querySelector(`a[href="${website}"]`), 'official resource card')
    assert.ok(document.querySelector(`section[aria-labelledby="course-faq"] a[href="${website}"]`), 'visible FAQ')
    const course = [...document.querySelectorAll('script[type="application/ld+json"]')]
      .flatMap(script => (JSON.parse(script.textContent || '{}')['@graph'] ?? []) as Array<{ '@type': string, sameAs?: string }>)
      .find(item => item['@type'] === 'Course')
    assert.equal(course?.sameAs, website, 'Course JSON-LD')
    assert.equal(document.querySelectorAll(`a[href="${oldWebsite}"]`).length, 0, 'direct links to the old course site')
    assert.ok([...document.querySelectorAll(`article li a[href="${archive}"]`)].some(link =>
      link.closest('li')?.textContent?.startsWith(isZh ? 'Fall 2020 归档' : 'Archived Fall 2020 content')), 'labeled Fall 2020 archive')
  })
}

for (const { slug, expected } of [
  {
    slug: 'CS229M',
    expected: {
      en: /^Calculus, linear algebra, probability, and machine learning\. EE364A and CS168 are recommended but optional\.$/,
      zh: /^微积分、线性代数、概率和机器学习。EE364A 与 CS168 为建议课程，均非必修。$/
    }
  },
  {
    slug: 'STA4273',
    expected: {
      en: /^No formal prerequisites\. Prior coursework in machine learning and a strong foundation in linear algebra, multivariate calculus, probability, and programming are strongly recommended\.$/,
      zh: /^无硬性先修要求。强烈建议修过机器学习课程，并具备扎实的线性代数、多元微积分、概率和编程基础。$/
    }
  },
  {
    slug: 'STAT8201',
    expected: {
      en: /^Probabilistic machine learning at the FoGM level or higher, deep learning at the AML level or higher, and experience programming in Python with a machine learning library\.$/,
      zh: /^概率机器学习（达到 FoGM 或更高水平）、深度学习（达到 AML 或更高水平），以及使用 Python 和机器学习库编程的能力。$/
    }
  }
]) {
  for (const locale of ['en', 'zh'] as const) {
    test(`${slug} renders the official prerequisites in the fact sheet, FAQ and structured data (${locale})`, async () => {
      const document = renderPage(locale, await CoursePage({ params: Promise.resolve({ locale, path: ['advanced-machine-learning', slug] }) }))
      const isZh = locale === 'zh'
      const factSheet = document.querySelector(`section[aria-label="${isZh ? '课程速览' : 'Course at a glance'}"]`)
      const label = [...(factSheet?.querySelectorAll('dt') ?? [])].find(item => item.textContent === (isZh ? '先修要求' : 'Prerequisites'))
      const value = label?.nextElementSibling?.textContent ?? ''
      assert.match(value, expected[locale], 'fact sheet prerequisites')

      const faq = [...document.querySelectorAll('section[aria-labelledby="course-faq"] details')]
        .find(item => item.querySelector('summary h3')?.textContent?.includes(isZh ? '的先修要求是什么？' : 'What are the prerequisites for '))
      const question = faq?.querySelector('summary h3')?.textContent
      const answer = faq?.querySelector('p')?.textContent
      assert.ok(question && answer?.includes(value), 'visible FAQ prerequisites')

      const schemas = [...document.querySelectorAll('script[type="application/ld+json"]')].flatMap(script => {
        const schema = JSON.parse(script.textContent || '{}')
        return schema['@graph'] ?? [schema]
      }) as Array<{ '@type': string, coursePrerequisites?: string, mainEntity?: Array<{ name: string, acceptedAnswer: { text: string } }> }>
      assert.equal(schemas.find(item => item['@type'] === 'Course')?.coursePrerequisites, value, 'Course JSON-LD prerequisites')
      assert.equal(schemas.find(item => item['@type'] === 'FAQPage')?.mainEntity?.find(item => item.name === question)?.acceptedAnswer.text, answer, 'FAQPage JSON-LD prerequisites')
    })
  }
}

for (const { path, selector } of [
  { path: 'machine-learning/CS229', selector: 'article' },
  { path: 'machine-learning/CS229', selector: 'section[aria-labelledby="study-guide-title"]' },
  { path: 'advanced-machine-learning/CS229M', selector: 'article' }
]) {
  test(`Chinese ${path} renders Tengyu Ma's correct name in ${selector}`, async () => {
    const document = renderPage('zh', await CoursePage({ params: Promise.resolve({ locale: 'zh', path: path.split('/') }) }))
    const content = document.querySelector(selector)?.textContent ?? ''
    assert.match(content, selector === 'article' ? /马腾宇（Tengyu Ma）/ : /马腾宇与 Chris Ré/)
    assert.doesNotMatch(content, /滕宇/)
  })
}

test('core course pages use guide titles in metadata, WebPage data and related links while CS61B and CS61C stay unchanged', async () => {
  for (const guide of coreGuides) {
    const coursePath = guide.segments.join('/')
    const pathname = `/course/${coursePath}`

    for (const locale of Object.keys(messages) as Locale[]) {
      const title = locale === 'zh' ? guide.zhTitle : guide.enTitle
      const metadata = await courseMetadata({ params: Promise.resolve({ locale, path: [...guide.segments] }) })
      const { course, facts } = await loadCourse(locale, coursePath)
      const seo = getCourseSeo(course, locale, facts)
      if (coursePath === 'data-structures-algorithms/CS61B') {
        assert.equal(metadata.title, title, `${locale} ${coursePath} title`)
      } else {
        assert.deepEqual(metadata.title, { absolute: title }, `${locale} ${coursePath} title`)
      }
      assert.equal(metadata.description, seo.description, `${locale} ${coursePath} description`)
      if (locale === 'zh' || coursePath !== 'computer-architecture/CS61C') {
        assert.equal(metadata.description, courseGuides[coursePath][locale]!.description, `${locale} ${coursePath} guide summary`)
      }
      assert.equal(metadata.openGraph?.title, title, `${locale} ${coursePath} og title`)
      assert.equal(metadata.openGraph?.description, metadata.description, `${locale} ${coursePath} og description`)
      assert.equal(metadata.twitter?.title, title, `${locale} ${coursePath} twitter title`)
      assert.equal(metadata.twitter?.description, metadata.description, `${locale} ${coursePath} twitter description`)
      assert.equal(metadata.alternates?.canonical, absoluteUrl(localizedPath(locale, pathname)))
      assert.deepEqual(metadata.alternates?.languages, {
        en: absoluteUrl(localizedPath('en', pathname)),
        zh: absoluteUrl(localizedPath('zh', pathname)),
        'x-default': absoluteUrl(localizedPath('en', pathname))
      })
      assert.equal(course.title, guide.h1, `${locale} ${coursePath} H1`)
    }

    const zhDocument = renderPage('zh', await CoursePage({ params: Promise.resolve({ locale: 'zh', path: [...guide.segments] }) }))
    assert.deepEqual([...zhDocument.querySelectorAll('h1')].map(node => node.textContent), [guide.h1])
    const webPage = [...zhDocument.querySelectorAll('script[type="application/ld+json"]')]
      .flatMap(script => {
        const data = JSON.parse(script.textContent || '{}') as { '@graph'?: Array<Record<string, unknown>> }
        return data['@graph'] || []
      })
      .find(node => node['@type'] === 'WebPage')
    assert.equal(webPage?.['name'], guide.zhTitle)
    assert.equal(webPage?.['description'], courseGuides[coursePath].zh!.description)
    assert.equal(webPage?.['url'], absoluteUrl(localizedPath('zh', pathname)))
    assert.equal(webPage?.['inLanguage'], 'zh-CN')

    const zhLinks = relatedCourseLinks(zhDocument)
    assert.ok(zhLinks.length > 0)
    if (coursePath !== 'data-structures-algorithms/CS61B') {
      assert.deepEqual(zhLinks.find(link => link.href === localizedPath('zh', '/course/data-structures-algorithms/CS61B')), {
        href: localizedPath('zh', '/course/data-structures-algorithms/CS61B'),
        text: coreGuides[0].zhTitle
      })
    } else {
      assert.deepEqual(zhLinks.find(link => link.href === localizedPath('zh', '/course/programming-introduction/python/CS61A')), {
        href: localizedPath('zh', '/course/programming-introduction/python/CS61A'),
        text: coreGuides[1].zhTitle
      })
      assert.deepEqual(zhLinks.find(link => link.href === localizedPath('zh', '/course/computer-architecture/CS61C')), {
        href: localizedPath('zh', '/course/computer-architecture/CS61C'),
        text: coreGuides[2].zhTitle
      })
    }
  }

  const enDocument = renderPage('en', await CoursePage({ params: Promise.resolve({ locale: 'en', path: ['data-structures-algorithms', 'CS61B'] }) }))
  const enLinks = relatedCourseLinks(enDocument)
  assert.deepEqual(enLinks.find(link => link.href === localizedPath('en', '/course/programming-introduction/python/CS61A')), {
    href: localizedPath('en', '/course/programming-introduction/python/CS61A'),
    text: coreGuides[1].enTitle
  })
  assert.deepEqual(enLinks.find(link => link.href === localizedPath('en', '/course/computer-architecture/CS61C')), {
    href: localizedPath('en', '/course/computer-architecture/CS61C'),
    text: coreGuides[2].enTitle
  })
  const enWebPage = [...enDocument.querySelectorAll('script[type="application/ld+json"]')]
    .flatMap(script => {
      const data = JSON.parse(script.textContent || '{}') as { '@graph'?: Array<Record<string, unknown>> }
      return data['@graph'] || []
    })
    .find(node => node['@type'] === 'WebPage')
  assert.equal(enWebPage?.['name'], coreGuides[0].enTitle)
})

function courseSection(document: Document, heading: RegExp): Element {
  const title = [...document.querySelectorAll('article h3')].find(node => heading.test(node.textContent ?? ''))
  const list = title?.nextElementSibling
  assert.ok(list && list.matches('ul'), 'missing course section ' + heading)
  return list
}

for (const locale of ['en', 'zh'] as const) {
  test('CS50x rework Scratch publishes requirements and file submission (' + locale + ')', async () => {
    const params = Promise.resolve({ locale, path: ['programming-introduction', 'c', 'CS50'] })
    const document = renderPage(locale, await CoursePage({ params }))
    const assignment = courseSection(document, /^Problem Set 0/)
    const week = courseSection(document, /^(Week 0|第 0 周)/)
    const text = assignment.textContent ?? ''
    assert.match(text, locale === 'zh' ? /2 个角色[^。]*一个[^。]*猫/ : /two sprites[^.]*one[^.]*cat/)
    assert.match(text, locale === 'zh' ? /3 段脚本[^。]*循环[^。]*条件[^。]*变量/ : /three scripts[^.]*loop[^.]*conditional[^.]*variable/)
    assert.match(text, locale === 'zh' ? /至少一个输入[^。]*自定义积木/ : /custom block[^.]*at least one input/)
    assert.ok(assignment.querySelector('a[href="https://submit.cs50.io/upload/cs50/problems/2026/x/scratch"]'))
    for (const section of [assignment, week]) {
      assert.match(section.textContent ?? '', /\.sb3/)
      assert.match(section.textContent ?? '', /check50/)
    }
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('CS50x rework Sort identifies three compiled programs and records reasons (' + locale + ')', async () => {
    const params = Promise.resolve({ locale, path: ['programming-introduction', 'c', 'CS50'] })
    const document = renderPage(locale, await CoursePage({ params }))
    const assignment = courseSection(document, /^Problem Set 3/)
    const week = courseSection(document, /^(Week 3|第 3 周)/)
    const text = assignment.textContent ?? ''
    assert.match(text, /sort1.*sort2.*sort3/)
    assert.match(text, locale === 'zh' ? /已编译/ : /precompiled/)
    assert.match(text, locale === 'zh' ? /选择排序、冒泡排序或归并排序/ : /selection, bubble, or merge sort/)
    assert.match(text, locale === 'zh' ? /已排序、逆序和随机/ : /sorted, reversed, and shuffled/)
    assert.match(text, locale === 'zh' ? /理由[^。]*answers\.txt/ : /answers\.txt[^.!?]*reason/)
    assert.match(text, /check50 cs50\/problems\/2026\/x\/sort/)
    for (const section of [assignment, week]) {
      assert.match(section.textContent ?? '', /answers\.txt/)
      assert.match(section.textContent ?? '', /Plurality[\s\S]*Runoff[\s\S]*Tideman/i)
      assert.doesNotMatch(section.textContent ?? '', /pixels?|像素/i)
    }
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('CS50x rework final project includes form, code submission and gradebook (' + locale + ')', async () => {
    const params = Promise.resolve({ locale, path: ['programming-introduction', 'c', 'CS50'] })
    const document = renderPage(locale, await CoursePage({ params }))
    const assignment = courseSection(document, /^Final Project/)
    const week = courseSection(document, /^(Week 10|第 10 周)/)
    const text = assignment.textContent ?? ''
    assert.match(text, /(?:video|视频).*(?:form|表单).*README\.md.*(?:video URL|视频链接).*submit50/)
    assert.match(text, /submit50 cs50\/problems\/2026\/x\/project/)
    assert.ok(assignment.querySelector('a[href^="https://forms.cs50.io/"]'))
    assert.ok(assignment.querySelector('a[href="https://cs50.me/cs50x"]'))
    for (const section of [assignment, week]) {
      assert.match(section.textContent ?? '', /submit50/)
      assert.match(section.textContent ?? '', locale === 'zh' ? /成绩簿[^。]*绿色/ : /gradebook[\s\S]*green/i)
    }
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('DeCal Lab 2 renders the phonebook acceptance checks (' + locale + ')', async () => {
    const params = Promise.resolve({ locale, path: ['programming-introduction', 'DeCal'] })
    const document = renderPage(locale, await CoursePage({ params }))
    const week = courseSection(document, /^(Week 2|第 2 周)/)
    const output = week.lastElementChild?.textContent ?? ''

    for (const command of ['new', 'list', 'lookup', 'remove', 'clear']) {
      assert.match(output, new RegExp(`\\b${command}\\b`))
    }
    assert.match(output, locale === 'zh' ? /同一姓名.*两个号码.*lookup.*两个号码/ : /two numbers.*same name.*lookup.*both numbers/)
    assert.match(output, /clear.*list.*phonebook is empty/)
    assert.match(week.textContent ?? '', locale === 'zh' ? /tmux 为选做/ : /tmux is optional/)
    assert.ok(week.querySelector('a[href="https://decal.ocf.berkeley.edu/labs/2/#scripting-lab-assignment"]'))
  })

  test('DeCal Week 3 renders the packaging, troubleshooting, and inspection deliverables (' + locale + ')', async () => {
    const params = Promise.resolve({ locale, path: ['programming-introduction', 'DeCal'] })
    const document = renderPage(locale, await CoursePage({ params }))
    const week = courseSection(document, /^(Week 3|第 3 周)/)
    const output = week.lastElementChild?.textContent ?? ''

    assert.match(output, locale === 'zh' ? /编译.*hellopenguin.*打包.*安装.*\.deb/ : /compiling.*hellopenguin.*building and installing.*\.deb/)
    assert.match(output, /Hello Penguin!/)
    assert.match(output, locale === 'zh' ? /ocfspy.*缺失.*依赖.*修复.*输出的口令/ : /missing dependency.*ocfspy.*password.*prints after the fix/)
    assert.match(output, locale === 'zh' ? /解包.*Debian 软件包.*依赖.*声明位置.*目录/ : /extracted.*dependencies.*declared.*directory/)
    assert.ok(week.querySelector('a[href="https://decal.ocf.berkeley.edu/labs/3/#exercise-1-compiling-and-packaging"]'))
  })

  test('DeCal Lab 4 requires verified automatic recovery in both sections (' + locale + ')', async () => {
    const params = Promise.resolve({ locale, path: ['programming-introduction', 'DeCal'] })
    const document = renderPage(locale, await CoursePage({ params }))
    const week = courseSection(document, /^(Week 4|第 4 周)/)
    const lab = courseSection(document, /^Lab 4\b/)

    for (const section of [week, lab]) {
      const content = section.textContent ?? ''
      assert.match(content, /toy\.service.*\[Service\].*Restart=always.*RestartSec=10.*systemctl daemon-reload/)
      assert.match(content, locale === 'zh' ? /记录.*崩溃.*命令/ : /record.*command.*crash/i)
      assert.match(content, locale === 'zh' ? /再次触发.*约 10 秒.*自动恢复.*保留.*toy\.service/ : /crash it again.*automatically.*about 10 seconds.*save.*toy\.service/i)
    }
    assert.ok(lab.querySelector('a[href="https://decal.ocf.berkeley.edu/labs/4/#crash-the-service"]'))
  })

  test('DeCal Weeks 5 and 6 render the official networking and web server deliverables (' + locale + ')', async () => {
    const params = Promise.resolve({ locale, path: ['programming-introduction', 'DeCal'] })
    const document = renderPage(locale, await CoursePage({ params }))
    const networking = courseSection(document, /^(Week 5|第 5 周)/)
    const webServers = courseSection(document, /^(Week 6|第 6 周)/)
    const networkingOutput = networking.lastElementChild?.textContent ?? ''
    const webServerOutput = webServers.lastElementChild?.textContent ?? ''

    assert.match(networkingOutput, /is_on\.sh.*OK.*Host is not reachable/)
    assert.match(networkingOutput, /mac\.sh.*ens3.*MAC/)
    assert.match(webServerOutput, /2a–2d.*BIND9.*db\.example\.com.*dig @localhost/)
    assert.match(webServerOutput, /3a–3f.*HAProxy.*(?:health checks|健康检查)/)
    assert.match(webServerOutput, locale === 'zh' ? /一台后端.*全部后端.*HTTP 状态码/ : /one backend.*HTTP status.*all backends/)
    assert.ok(networking.querySelector('a[href="https://decal.ocf.berkeley.edu/labs/5/#programming-exercise"]'))
    assert.ok(webServers.querySelector('a[href="https://decal.ocf.berkeley.edu/labs/6/"]'))
  })

  test('DeCal Week 7 renders the official checkoff separately from the signature exercise (' + locale + ')', async () => {
    const params = Promise.resolve({ locale, path: ['programming-introduction', 'DeCal'] })
    const document = renderPage(locale, await CoursePage({ params }))
    const week = courseSection(document, /^(Week 7|第 7 周)/)
    const output = week.lastElementChild?.textContent ?? ''
    assert.match(output, locale === 'zh' ? /file1\.txt\.gpg.*file2\.txt\.gpg.*解密/ : /decrypted.*file1\.txt\.gpg.*file2\.txt\.gpg/)
    assert.match(output, locale === 'zh' ? /导入.*导出.*列出.*密钥/ : /import.*export.*list.*keys/)
    assert.match(output, locale === 'zh' ? /file3\.txt 的 MD5/ : /MD5 of file3\.txt/)
    assert.match(output, /SHA1\(MD5\(file3\.txt\)\)/)
    assert.match(output, locale === 'zh'
      ? /file4\.txt.*权限.*file5.*可执行.*输出.*file6\.txt.*所有权.*file7\.txt.*仅自己可读.*file8\.txt.*仅 root 可读.*无写入权限.*file9\.txt.*原所有者.*读取权限/
      : /permissions on file4\.txt.*output.*file5 executable.*ownership of file6\.txt.*file7\.txt readable only to you.*file8\.txt readable only by root.*no write permission.*file9\.txt.*previous owner's read access/)
    assert.doesNotMatch(output, /sign(?:ature|ing)|签名|验签/i)
    assert.ok(week.querySelector('a[href="https://decal.ocf.berkeley.edu/labs/7/#lab-checkoff"]'))
    const signing = week.querySelector('a[href="https://decal.ocf.berkeley.edu/labs/7/#signatures"]')?.closest('li')
    assert.match(signing?.textContent ?? '', locale === 'zh' ? /签名.*验签/ : /sign.*verify/i)
  })

  test('DeCal Lab 10 renders the EULA decision before rebuilding and the server checks (' + locale + ')', async () => {
    const params = Promise.resolve({ locale, path: ['programming-introduction', 'DeCal'] })
    const document = renderPage(locale, await CoursePage({ params }))
    const week = courseSection(document, /^(Week 10|第 10 周)/)
    const output = week.lastElementChild?.textContent ?? ''

    assert.match(week.textContent ?? '', locale === 'zh'
      ? /阅读.*EULA.*自行决定是否接受.*若接受.*services\.minecraft-server.*eula = true.*重建并重新启动.*虚拟机/
      : /read.*EULA.*decide whether to accept.*if you accept.*services\.minecraft-server.*eula = true.*rebuild and restart the NixOS VM/i)
    assert.match(output, locale === 'zh'
      ? /默认游戏模式.*创造模式.*启用白名单.*至少一名玩家.*更换.*服务端版本/
      : /default game mode.*Creative.*enable the whitelist.*at least one player.*change the server version/i)
    assert.match(output, /sudo journalctl -u minecraft-server/)
    assert.match(output, locale === 'zh' ? /无需购买客户端/ : /without buying the client/i)
    assert.ok(week.querySelector('a[href="https://decal.ocf.berkeley.edu/labs/10/#21-basic-minecraft-configuration"]'))
    assert.ok(week.querySelector('a[href="https://decal.ocf.berkeley.edu/labs/10/#23-extra-features"]'))
  })

  test('DeCal optional Lab 11 renders the Helm and own deployment deliverables (' + locale + ')', async () => {
    const params = Promise.resolve({ locale, path: ['programming-introduction', 'DeCal'] })
    const document = renderPage(locale, await CoursePage({ params }))
    const week = courseSection(document, /^(Week 11.*optional|第 11 周.*可选)/)
    const output = week.lastElementChild?.textContent ?? ''

    assert.match(output, /values\.yaml.*kubectl get deployments -A.*mocktail-space.*kubectl get pods -A.*3.*ocf-mocktail.*Pod/)
    assert.match(output, locale === 'zh' ? /安装和暴露.*步骤.*命令.*截图.*受阻.*学到/ : /steps and commands.*install and expose.*screenshot.*got stuck.*learned/i)
    assert.ok(week.querySelector('a[href="https://decal.ocf.berkeley.edu/labs/11/#extending-helm-deployments"]'))
    assert.ok(week.querySelector('a[href="https://decal.ocf.berkeley.edu/labs/11/#choose-your-own-adventure"]'))
  })
}

for (const locale of ['en', 'zh'] as const) {
  const assignmentCount = locale === 'zh' ? /6 个 C\+\+ 作业和 1 个 Python 3 作业/ : /six C\+\+ assignments and one Python 3 assignment/

  test('Amirkabir rework metadata describes six C++ assignments and one Python 3 assignment (' + locale + ')', async () => {
    const path = ['programming-introduction', 'cpp', 'AUT1400']
    const { description } = await courseMetadata({ params: Promise.resolve({ locale, path }) })
    assert.match(description ?? '', assignmentCount)
  })

  test('Amirkabir rework search returns the localized assignment count (' + locale + ')', async () => {
    const response = await search(new NextRequest('http://localhost/api/search?q=Amirkabir&locale=' + locale))
    assert.equal(response.status, 200)
    const { results }: { results: SearchResult[] } = await response.json()
    const course = results.find(result => result.course.path === 'programming-introduction/cpp/AUT1400')?.course
    assert.ok(course, 'missing Amirkabir course in search')
    assert.match((locale === 'zh' ? course.summary : course.summaryEn) ?? '', assignmentCount)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C03 CS50x Week 8 publishes both Trivia question types and the Homepage checklist (' + locale + ')', async () => {
    const params = Promise.resolve({ locale, path: ['programming-introduction', 'c', 'CS50'] })
    const document = renderPage(locale, await CoursePage({ params }))
    const assignment = courseSection(document, /^Problem Set 8/)
    const week = courseSection(document, /^(Week 8|第 8 周)/)
    const [steps, check] = [...assignment.children].map(item => item.textContent ?? '')
    assert.match(steps, locale === 'zh' ? /单选题.*自由回答题/ : /multiple-choice question.*free-response question/)
    assert.match(steps, /Homepage.*Bootstrap.*styles\.css.*JavaScript/)
    assert.match(check, locale === 'zh' ? /浏览器.*两种题型.*答对.*答错/ : /browser.*correct and incorrect.*both question types/)
    assert.match(check, locale === 'zh' ? /至少 4 个.*页面.*任意.*页面/ : /at least four.*pages.*every other page.*links/)
    assert.match(check, /specification\.txt/)
    assert.match(check, locale === 'zh' ? /HTML 校验/ : /validate.*HTML/)
    assert.doesNotMatch(assignment.textContent ?? '', /check50/)
    assert.match(week.textContent ?? '', /specification\.txt/)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C03 COS126 NBody publishes command-line arguments and final standard output (' + locale + ')', async () => {
    const params = Promise.resolve({ locale, path: ['programming-introduction', 'java', 'COS126'] })
    const document = renderPage(locale, await CoursePage({ params }))
    const assignment = courseSection(document, /^(Assignment:|作业：) *N-Body/)
    const week = courseSection(document, /^(Week 4|第 4 周)/)
    const [steps, check] = [...assignment.children].map(item => item.textContent ?? '')
    assert.match(steps, locale === 'zh' ? /命令行参数.*T.*Δt.*标准输入/ : /command-line arguments.*T.*Δt.*standard input/)
    assert.match(steps, locale === 'zh' ? /终态.*标准输出/ : /final state.*standard output/)
    assert.match(check, locale === 'zh' ? /样例.*终态/ : /final state.*sample output/)
    assert.doesNotMatch(assignment.textContent ?? '', /nbody\.txt|number of bodies and time steps|输入中的天体数与时间步数/i)
    assert.match(week.textContent ?? '', locale === 'zh' ? /终态输出/ : /final state output/)
  })

  test('C03 COS126 GuitarHero publishes keyboard input and optional visualization (' + locale + ')', async () => {
    const params = Promise.resolve({ locale, path: ['programming-introduction', 'java', 'COS126'] })
    const document = renderPage(locale, await CoursePage({ params }))
    const assignment = courseSection(document, /^(Assignment:|作业：) *Guitar Hero/)
    const [steps, check] = [...assignment.children].map(item => item.textContent ?? '')
    assert.match(steps, locale === 'zh' ? /StdDraw.*37 个按键/ : /StdDraw.*37 keys/)
    assert.match(steps, locale === 'zh' ? /波形.*加分项/ : /plotting.*waveform.*extra credit/i)
    assert.match(check, locale === 'zh' ? /按键.*音高/ : /keys.*pitches/)
    assert.doesNotMatch(assignment.textContent ?? '', /standard input|标准输入/i)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C03 MIT 6.092 publishes the OCW assignment numbering (' + locale + ')', async () => {
    const params = Promise.resolve({ locale, path: ['programming-introduction', 'java', 'MIT 6.092'] })
    const document = renderPage(locale, await CoursePage({ params }))
    const assignments = [...document.querySelectorAll('article h3')].flatMap(node => {
      const match = /^(?:Assignment|作业) (\d+)[:：]\s*(.+?)\s*[(（]/.exec(node.textContent ?? '')
      return match ? [[Number(match[1]), match[2]]] : []
    })
    assert.deepEqual(assignments, [
      [1, 'GravityCalculator'], [2, 'FooCorporation'], [3, 'Marathon'], [4, 'Library'],
      [5, 'Graphics!'], [6, 'Graphics strikes back!'], [7, 'Magic squares']
    ])
  })

  test('C03 MIT 6.092 Magic squares requires equal row sums with optional extensions (' + locale + ')', async () => {
    const params = Promise.resolve({ locale, path: ['programming-introduction', 'java', 'MIT 6.092'] })
    const document = renderPage(locale, await CoursePage({ params }))
    const assignment = courseSection(document, /^(Assignment|作业) \d+[:：] *Magic squares/)
    const week = courseSection(document, /^(Week 7|第 7 周)/)
    const [steps, check] = [...assignment.children].map(item => item.textContent ?? '')
    assert.match(steps, /Mercury\.txt.*Luna\.txt/)
    assert.match(steps, locale === 'zh' ? /各行的和是否相等.*列和对角线.*选做/ : /all rows have the same sum.*[Oo]ptionally.*columns and diagonals/)
    assert.match(check, locale === 'zh' ? /行和是否一致/ : /row sums agree/)
    const output = week.lastElementChild?.textContent ?? ''
    assert.match(output, locale === 'zh' ? /各行的和是否相等/ : /row sums agree/)
    assert.doesNotMatch(output, /column|diagonal|行列|对角线/)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C03 R3 Stanford Assignment 6 publishes all linked-list deliverables (' + locale + ')', async () => {
    const params = Promise.resolve({ locale, path: ['programming-introduction', 'cpp', 'CS106B_CS106X'] })
    const document = renderPage(locale, await CoursePage({ params }))
    const assignment = courseSection(document, /^Assignment 6[:：]/)
    const week = courseSection(document, /^(Week 6|第 6 周)/)
    const parts = /The Labyrinth[\s\S]*Doubly Linked List Warmup[\s\S]*Particle System/
    const text = assignment.textContent ?? ''
    assert.match(text, parts)
    assert.match(text, /\bprev\b.*\bnext\b/)
    assert.match(text, /Labyrinth\.cpp.*LabyrinthEscape\.cpp.*DoublyLinkedLists\.cpp.*ParticleSystem\.h.*ParticleSystem\.cpp/)
    assert.doesNotMatch(text, /singly linked|单向链表/)
    assert.match(week.lastElementChild?.textContent ?? '', parts)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C03 R3 CS50P Coke Machine keeps accepting coins after an invalid denomination (' + locale + ')', async () => {
    const params = Promise.resolve({ locale, path: ['programming-introduction', 'python', 'CS50P'] })
    const document = renderPage(locale, await CoursePage({ params }))
    const week = courseSection(document, /^(Week 2|第 2 周)/)
    const output = week.lastElementChild?.textContent ?? ''
    assert.match(output, /Coke Machine.*30.*Amount Due: 50/)
    assert.match(output, locale === 'zh' ? /继续收币.*累计有效金额至少.*50.*结束.*找零/ : /keep prompting.*at least 50.*stop.*change/i)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C03 R3 MIT 6.092 Graphics checks bouncing and straight motion separately (' + locale + ')', async () => {
    const params = Promise.resolve({ locale, path: ['programming-introduction', 'java', 'MIT 6.092'] })
    const document = renderPage(locale, await CoursePage({ params }))
    const assignment = courseSection(document, /^(Assignment|作业) 6[:：] *Graphics strikes back!/)
    const week = courseSection(document, /^(Week 6|第 6 周)/)
    const [steps, check] = [...assignment.children].map(item => item.textContent ?? '')
    assert.match(steps, locale === 'zh' ? /非矩形.*Sprite/ : /non-rectangular.*Sprite/)
    assert.match(steps, /DrawGraphics.*ArrayList<Mover>/)
    const motion = locale === 'zh'
      ? /两个\s*Bouncer.*反弹.*两个\s*StraightMover.*移出窗口/
      : /two Bouncers.*bounce.*two StraightMovers.*move off[- ]screen/i
    assert.match(check, motion)
    assert.match(week.lastElementChild?.textContent ?? '', motion)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C03 R3 MIT 6.092 Marathon uses the 16 runners in the official data (' + locale + ')', async () => {
    const params = Promise.resolve({ locale, path: ['programming-introduction', 'java', 'MIT 6.092'] })
    const document = renderPage(locale, await CoursePage({ params }))
    const assignment = courseSection(document, /^(Assignment|作业) 3[:：] *Marathon/)
    const check = assignment.children[1]?.textContent ?? ''
    assert.match(check, locale === 'zh' ? /16 名跑者/ : /16 runners/)
    assert.doesNotMatch(check, /17 (名跑者|runners)/)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('CS61A Cats uses one Provenance ZIP for each submission (' + locale + ')', async () => {
    const params = Promise.resolve({ locale, path: ['programming-introduction', 'python', 'CS61A'] })
    const document = renderPage(locale, await CoursePage({ params }))
    const project = courseSection(document, /^(Project 2:|项目 2：)\s*Computer Aided Typing Software/)
    const pitfalls = project.lastElementChild?.textContent ?? ''
    assert.match(pitfalls, locale === 'zh' ? /只修改\s*cats\.py/ : /edit only cats\.py/i)
    assert.match(pitfalls, locale === 'zh'
      ? /检查点和正式提交.*各.*上传.*Provenance.*一个 ZIP/
      : /checkpoint and final submission.*upload one ZIP.*Provenance/i)
    assert.match(pitfalls, /Gradescope/)
    assert.doesNotMatch(pitfalls, /multi-file submission|多文件提交/i)
  })
}

test('Missing Semester overview distinguishes translation and subtitle sources and preserves the resource links', async () => {
  const path = ['programming-introduction', 'MIT-Missing-Semester']
  const english = renderPage('en', await CoursePage({ params: Promise.resolve({ locale: 'en', path }) }))
  const overview = [...english.querySelectorAll('article p')].find(p => p.textContent?.includes('Bilibili subtitle collections'))
  const link = overview?.querySelector('a[href="/zh/course/programming-introduction/MIT-Missing-Semester"]')
  assert.ok(link, 'missing link from the English overview to the Chinese guide')
  assert.match(link.textContent ?? '', /Chinese version/i)
  assert.match(overview?.textContent ?? '', /Course Resources/)
  assert.match(overview?.textContent ?? '', /official site.*lists.*community Chinese translation.*not vetted by MIT/i)
  assert.match(overview?.textContent ?? '', /Bilibili subtitle collections are community resources collected by this site/i)

  const chinese = renderPage('zh', await CoursePage({ params: Promise.resolve({ locale: 'zh', path }) }))
  const chineseOverview = [...chinese.querySelectorAll('article p')].find(p => p.textContent?.includes('B 站字幕合集'))
  assert.match(chineseOverview?.textContent ?? '', /官网.*列出.*社区中文译站.*未经 MIT 审核/)
  assert.match(chineseOverview?.textContent ?? '', /B 站字幕合集由本站另行整理/)
  for (const href of [
    'https://missing-semester-cn.github.io/',
    'https://space.bilibili.com/1010983811?spm_id_from=333.337.search-card.all.click',
    'https://space.bilibili.com/518734451?spm_id_from=333.337.search-card.all.click',
  ]) assert.ok(chinese.querySelector(`article li a[href="${href}"]`), 'missing Chinese resource ' + href)
})

for (const locale of ['en', 'zh'] as const) {
  test('CS106B resources label the Stanford redirect as the Autumn 2026 archive (' + locale + ')', async () => {
    const params = Promise.resolve({ locale, path: ['programming-introduction', 'cpp', 'CS106B_CS106X'] })
    const document = renderPage(locale, await CoursePage({ params }))
    const link = document.querySelector('article li a[href="https://cs106b.stanford.edu/"]')
    assert.ok(link, 'missing Stanford redirect in course resources')
    assert.match(link.textContent ?? '', locale === 'zh' ? /2026 秋季归档/ : /Autumn 2026 archive/i)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('Haskell MOOC week 8 teaches parallelism and concurrency within an uneven schedule (' + locale + ')', async () => {
    const params = Promise.resolve({ locale, path: ['programming-introduction', 'functional', 'Haskell-MOOC'] })
    const document = renderPage(locale, await CoursePage({ params }))
    const plan = [...document.querySelectorAll('article h2')].find(node => /Weekly Self-Study Plan|自学周计划/.test(node.textContent ?? ''))
    assert.match(plan?.nextElementSibling?.textContent ?? '', locale === 'zh' ? /平均每周两讲/ : /average of two lectures per week/i)
    const week7 = courseSection(document, /^(Week 7|第 7 周)/)
    const week8 = courseSection(document, /^(Week 8|第 8 周)/)
    assert.match(week7.firstElementChild?.textContent ?? '', locale === 'zh' ? /第 13–15 讲/ : /Lectures 13–15/)
    assert.match(week8.firstElementChild?.textContent ?? '', locale === 'zh'
      ? /第 16 讲：.*并行与并发/
      : /Lecture 16:.*parallelism and concurrency/i)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C03 R4 Stanford Assignment 5 includes all stages and submitted files (' + locale + ')', async () => {
    const params = Promise.resolve({ locale, path: ['programming-introduction', 'cpp', 'CS106B_CS106X'] })
    const document = renderPage(locale, await CoursePage({ params }))
    const assignment = courseSection(document, /^Assignment 5[:：]/)
    const week = courseSection(document, /^(Week 5|第 5 周)/)
    const files = ['StringInstrument.cpp', 'StringInstrument.h', 'ToneMatrix.cpp', 'ToneMatrix.h', 'short_answer.txt']
    const parts = /Debugging Warmup[\s\S]*Simulating a String Instrument[\s\S]*Implementing the Tone Matrix/
    assert.match(assignment.textContent ?? '', parts)
    for (const section of [assignment, week]) {
      const delivered = [...section.querySelectorAll('code')].map(node => node.textContent)
      for (const file of files) assert.ok(delivered.includes(file), 'missing ' + file)
    }
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C03 R4 AUT1400 HW3 switches to GoogleTest and checks its output (' + locale + ')', async () => {
    const params = Promise.resolve({ locale, path: ['programming-introduction', 'cpp', 'AUT1400'] })
    const document = renderPage(locale, await CoursePage({ params }))
    const assignment = courseSection(document, /^(Homework|作业) 3[:：]/)
    const week = courseSection(document, /^(Week 3|第 3 周)/)
    const steps = assignment.firstElementChild?.textContent ?? ''
    const check = assignment.children[1]?.textContent ?? ''
    assert.match(check, /src\/main\.cpp.*\btrue\b.*\bfalse\b/)
    assert.match(check, locale === 'zh' ? /重新编译/ : /rebuild/i)
    assert.match(check, /RUNNING TESTS.*<<<SUCCESS>>>/)
    assert.match(week.lastElementChild?.textContent ?? '', /<<<SUCCESS>>>/)
    assert.match(steps, /get_root.*bfs.*length.*add_node.*find_node.*find_parrent.*find_successor.*delete_node/)
    assert.doesNotMatch(steps, /minimum|maximum|predecessor|最小|最大|前驱/i)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C03 R4 AUT1400 HW5 names its abstract class and required drinks (' + locale + ')', async () => {
    const params = Promise.resolve({ locale, path: ['programming-introduction', 'cpp', 'AUT1400'] })
    const document = renderPage(locale, await CoursePage({ params }))
    const assignment = courseSection(document, /^(Homework|作业) 5[:：]/)
    const steps = assignment.firstElementChild?.textContent ?? ''
    assert.match(steps, /\bIngredient\b.*\bEspressoBased\b.*\bCappuccino\b.*\bMocha\b/)
    assert.doesNotMatch(steps, /\bIngredients\b|\bLatte\b/)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C03 R4 CS50x guide distinguishes course AI from external AI (' + locale + ')', async () => {
    const params = Promise.resolve({ locale, path: ['programming-introduction', 'c', 'CS50'] })
    const document = renderPage(locale, await CoursePage({ params }))
    const guide = document.querySelector('section[aria-labelledby="study-guide-title"]')
    assert.ok(guide)
    const text = guide.textContent ?? ''
    assert.match(text, locale === 'zh' ? /可使用 CS50 自有的 AI 工具.*Duck/ : /may use CS50’s own AI tools.*Duck/i)
    assert.match(text, locale === 'zh' ? /外部 AI 仅可用于最终项目/ : /External AI is allowed only for the final project/i)
    assert.match(text, locale === 'zh' ? /在代码注释中注明来源/ : /cite.*in code comments/i)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C03 R5 AUT1400 HW6 uses the four headers and runs all nine tests (' + locale + ')', async () => {
    const params = Promise.resolve({ locale, path: ['programming-introduction', 'cpp', 'AUT1400'] })
    const document = renderPage(locale, await CoursePage({ params }))
    const assignment = courseSection(document, /^(Homework|作业) 6[:：]/)
    const week = courseSection(document, /^(Week 6|第 6 周)/)
    const [steps, check] = [...assignment.children].map(item => item.textContent ?? '')
    for (const n of [1, 2, 3, 4]) assert.match(steps, new RegExp('include/q' + n + '\\.h.*\\bq' + n + '\\b'))
    assert.doesNotMatch(steps, /src\/hw6\.cpp/)
    assert.match(check, locale === 'zh' ? /src\/unit_test\.cpp.*取消注释/ : /uncomment.*src\/unit_test\.cpp/i)
    const nineTests = locale === 'zh' ? /9 个.*测试.*实际运行.*通过/ : /9 tests.*actually run and pass/i
    assert.match(check, nineTests)
    assert.match(week.lastElementChild?.textContent ?? '', nineTests)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C03 R5 CS431 hash_table names the two sanitizer test targets (' + locale + ')', async () => {
    const params = Promise.resolve({ locale, path: ['programming-introduction', 'rust', 'cs431'] })
    const document = renderPage(locale, await CoursePage({ params }))
    const assignment = courseSection(document, /^(Homework: Lock-free hash table|作业：无锁哈希表)/)
    const week = courseSection(document, /^(Week 9|第 9 周)/)
    const overview = [...document.querySelectorAll('article p')].find(p => p.textContent?.includes('cargo test --test <module>'))?.textContent ?? ''
    assert.match(overview, /hash_table.*growable_array.*split_ordered_list/)
    assert.match(assignment.firstElementChild?.textContent ?? '', /homework\/doc\/hash_table\.md/)
    for (const text of [assignment.children[1]?.textContent ?? '', week.lastElementChild?.textContent ?? '']) {
      assert.match(text, /growable_array.*split_ordered_list/)
      assert.match(text, /cargo_asan.*cargo_tsan/)
      assert.doesNotMatch(text, /(?:--test\s+hash_table|hash_table\s+(?:test module|测试模块))/)
    }
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C03 R5 DeCal Lab 8 checks branches, conflicts, a pull request and answers (' + locale + ')', async () => {
    const params = Promise.resolve({ locale, path: ['programming-introduction', 'DeCal'] })
    const document = renderPage(locale, await CoursePage({ params }))
    const week = courseSection(document, /^(Week 8|第 8 周)/)
    const practice = week.children[1]?.textContent ?? ''
    const output = week.lastElementChild?.textContent ?? ''
    assert.match(practice, locale === 'zh' ? /分支.*合并冲突.*PR.*问答/ : /branch.*merge conflict.*pull request.*questions/i)
    assert.match(practice, locale === 'zh' ? /备份.*自拟/ : /backup.*self-designed/i)
    assert.match(output, locale === 'zh' ? /选课学生.*Gradescope.*PR 链接.*问答/ : /enrolled.*Gradescope.*PR link.*answers/i)
    assert.match(output, locale === 'zh' ? /校外自学.*自查/ : /independent learners.*self-check/i)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('DeCal Lab 9 renders the official Docker tasks and their checks (' + locale + ')', async () => {
    const params = Promise.resolve({ locale, path: ['programming-introduction', 'DeCal'] })
    const document = renderPage(locale, await CoursePage({ params }))
    const lab = courseSection(document, /^Lab 9[:：]/)
    const chinese = locale === 'zh'
    const steps = [...lab.children].map(item => item.textContent ?? '')

    assert.match(steps[0], /docker run hello-world.*Hello from Docker!/)
    assert.match(steps[1], /docker run -it ubuntu:latest/)
    assert.match(steps[1], chinese ? /容器 ID/ : /container IDs/)
    assert.match(steps[2], /missile\.py.*docker build -t missile:latest \..*docker run missile:latest/)
    assert.match(steps[2], chinese ? /开场动画/ : /opening animation/)
    assert.match(steps[3], /ubuntu:bionic.*\bfortune\b.*fortunes-min.*\/usr\/games\/fortune.*docker images/)
    assert.match(steps[3], chinese ? /打印一条短语/ : /prints a saying/)
    assert.match(steps[4], /httpd/)
    for (const port of [4000, 4001, 4002]) {
      assert.ok(steps[4].includes(`${port}:80`), `missing Apache port mapping ${port}:80`)
      assert.ok(steps[4].includes(`curl localhost:${port}`), `missing curl check for port ${port}`)
    }
    assert.match(steps[4], /docker ps.*docker stop.*docker ps/)
    assert.match(steps[4], chinese ? /三个.*Apache.*默认页/ : /three.*Apache.*default page/i)
    assert.match(steps[5], /HOST_PORT:CONTAINER_PORT/)
    assert.ok(lab.querySelector('a[href="https://decal.ocf.berkeley.edu/labs/9/"]'))
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C03 R6 AUT1400 requires every official HW1–5 test to run (' + locale + ')', async () => {
    const document = renderPage(locale, await CoursePage({ params: Promise.resolve({ locale, path: ['programming-introduction', 'cpp', 'AUT1400'] }) }))
    for (const [index, count] of [24, 15, 31, 21, 12].entries()) {
      const n = index + 1
      const assignment = courseSection(document, new RegExp('^(Homework|作业) ' + n + '[:：]'))
      const week = courseSection(document, new RegExp('^(Week ' + n + '\\b|第 ' + n + ' 周)'))
      const check = assignment.children[1]?.textContent ?? ''
      const ranAndPassed = new RegExp(locale === 'zh' ? count + ' 个官方用例.*实际运行.*通过' : count + ' official tests.*actually run and pass', 'i')
      assert.match(check, locale === 'zh' ? /本地测试副本.*src\/unit_test\.cpp.*取消注释/ : /local test copy.*uncomment.*src\/unit_test\.cpp/i)
      assert.match(check, locale === 'zh' ? /重新编译.*退出码.*SUCCESS/ : /rebuild.*exit code.*SUCCESS/i)
      assert.match(check, ranAndPassed)
      assert.match(week.lastElementChild?.textContent ?? '', ranAndPassed)
      if ([1, 3, 4].includes(n)) assert.match(check, /src\/main\.cpp.*\btrue\b.*\bfalse\b/)
    }
  })

  test('AUT1400 HW1 directs learners to declare the interfaces before implementing them (' + locale + ')', async () => {
    const params = Promise.resolve({ locale, path: ['programming-introduction', 'cpp', 'AUT1400'] })
    const document = renderPage(locale, await CoursePage({ params }))
    const assignment = courseSection(document, /^(Homework|作业) 1[:：]/)
    const week = courseSection(document, /^(Week 1:|第 1 周：)/)
    for (const steps of [assignment.firstElementChild, week.children[1]]) {
      assert.match(steps?.textContent ?? '', locale === 'zh'
        ? /README.*先在 include\/hw1\.h.*Matrix.*algebra.*声明.*再在 src\/hw1\.cpp.*实现/
        : /README.*first.*include\/hw1\.h.*Matrix.*declare.*algebra.*Then implement.*src\/hw1\.cpp/)
    }
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('CS61A Week 1 exposes public materials and explains enrollment requirements (' + locale + ')', async () => {
    const params = Promise.resolve({ locale, path: ['programming-introduction', 'python', 'CS61A'] })
    const document = renderPage(locale, await CoursePage({ params }))
    const access = [...document.querySelectorAll('article p')].find(paragraph =>
      (locale === 'zh' ? /核对访问条件/ : /^Access checked/).test(paragraph.textContent ?? ''))
    assert.ok(access)
    assert.match(access.textContent ?? '', locale === 'zh' ? /Lab 0.*Lab 1.*起始包.*Discussion 0.*公开/ : /Lab 0.*Lab 1.*starter ZIPs.*Discussion 0.*public/)
    assert.match(access.textContent ?? '', locale === 'zh' ? /选课学生.*Gradescope.*计分.*考勤/ : /Enrolled students.*Gradescope.*credit.*attendance/)
    assert.ok(access.querySelector('a[href="https://cs61a.org/fa26/discussions/disc00/"]'))

    const week = courseSection(document, /^(Week 1:|第 1 周：)/)
    for (const lab of ['lab00', 'lab01']) {
      assert.ok(week.querySelector('a[href="https://cs61a.org/fa26/labs/' + lab + '/"]'))
      assert.ok(week.querySelector('a[href="https://cs61a.org/fa26/labs/' + lab + '/' + lab + '.zip"]'))
    }
    assert.match(week.children[1]?.textContent ?? '', locale === 'zh' ? /本地测试/ : /local.*tests/)
  })

  test('C03 R6 CS61A puts exam prep before recursion and separates Hog submissions (' + locale + ')', async () => {
    const document = renderPage(locale, await CoursePage({ params: Promise.resolve({ locale, path: ['programming-introduction', 'python', 'CS61A'] }) }))
    const week = (n: number) => courseSection(document, new RegExp('^(Week ' + n + '\\b|第 ' + n + ' 周)'))
    const hog = courseSection(document, /^(Project|项目) 1[:：]/)
    assert.match(week(2).textContent ?? '', locale === 'zh' ? /9 月 14 日.*期中.*前.*第 1–6 讲/ : /before.*September 14.*Lectures 1–6/i)
    assert.match(week(3).textContent ?? '', locale === 'zh' ? /9 月 16 日.*递归/ : /recursion.*September 16/i)
    assert.match(week(3).textContent ?? '', locale === 'zh' ? /选课者.*9 月 17 日.*提交.*checkoff/ : /enrolled students.*submit.*September 17.*checkoff/i)
    assert.match(hog.children[1]?.textContent ?? '', locale === 'zh' ? /自学.*本地测试.*选课.*提交.*checkoff/ : /self-study.*local tests.*enrolled students.*submit.*checkoff/i)
    assert.match(week(3).lastElementChild?.textContent ?? '', locale === 'zh' ? /Hog.*本地测试.*通过/ : /Hog.*local tests.*pass/i)
    assert.match(week(4).textContent ?? '', locale === 'zh' ? /9 月 21 日.*发布 Cats/ : /Cats.*released.*September 21/i)
    assert.doesNotMatch(week(4).textContent ?? '', /September 14|9 月 14 日/)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('CS61A Hog shows both permitted partner submission methods (' + locale + ')', async () => {
    const params = Promise.resolve({ locale, path: ['programming-introduction', 'python', 'CS61A'] })
    const document = renderPage(locale, await CoursePage({ params }))
    const hog = courseSection(document, /^(Project|项目) 1[:：]/)
    const chinese = locale === 'zh'
    const text = hog.textContent ?? ''

    assert.match(text, chinese
      ? /同一台电脑.*轮流输入.*共同完成.*各自从该电脑提交同一个 Provenance ZIP/
      : /complete the project together.*same computer.*taking turns typing.*both.*submit the same Provenance ZIP from that computer/i)
    assert.match(text, chinese
      ? /不同电脑.*各自输入所有解答.*提交自己输入的完整项目/
      : /separate computers.*each type out every solution.*submit the complete project they typed/i)
    const overview = hog.previousElementSibling?.previousElementSibling?.textContent ?? ''
    assert.match(overview, chinese
      ? /每位学生.*理解.*按各项目.*提交/
      : /each student.*understand.*follow.*submission rules/i)
    assert.doesNotMatch(hog.lastElementChild?.textContent ?? '', chinese ? /共用一份代码/ : /sharing typed code/i)
    assert.ok(hog.querySelector('a[href="https://cs61a.org/fa26/projects/hog/"]'))
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C03 R6 CS106L distinguishes the activity policy and follows the weekly links (' + locale + ')', async () => {
    const document = renderPage(locale, await CoursePage({ params: Promise.resolve({ locale, path: ['programming-introduction', 'cpp', 'CS106L'] }) }))
    const week = (n: number) => courseSection(document, new RegExp('^(Week ' + n + '\\b|第 ' + n + ' 周)'))
    const activity = courseSection(document, /^(In-Class Activities|课堂活动)/)
    assert.match(activity.textContent ?? '', locale === 'zh' ? /政策.*第 2 周.*14.*课表.*第 1 周/ : /policy.*14.*Week 2.*schedule.*Week 1/i)
    assert.match(week(1).textContent ?? '', locale === 'zh' ? /可用.*C\+\+20.*自查/ : /C\+\+20.*self-check/i)
    for (const n of [2, 3, 4, 5, 6, 8]) {
      assert.match(week(n).lastElementChild?.textContent ?? '', locale === 'zh' ? /当周两个活动/ : /both activities for the week/i)
    }
    assert.match(week(7).textContent ?? '', locale === 'zh' ? /11 月 3 日.*停课.*11 月 5 日.*移动语义/ : /November 3.*no class.*November 5.*move semantics/i)
    assert.match(week(7).lastElementChild?.textContent ?? '', locale === 'zh' ? /当周一个活动/ : /one activity for the week/i)
    assert.doesNotMatch(week(7).textContent ?? '', /optional/i)
    assert.match(week(8).textContent ?? '', locale === 'zh' ? /11 月 10 日.*std::optional/ : /November 10.*std::optional/i)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C03 R7 Haskell MOOC uses both Set 2 test files (' + locale + ')', async () => {
    const document = renderPage(locale, await CoursePage({ params: Promise.resolve({ locale, path: ['programming-introduction', 'functional', 'Haskell-MOOC'] }) }))
    const week = courseSection(document, /^(Week 1\b|第 1 周)/).textContent ?? ''
    assert.match(week, /Set2a\.hs/)
    assert.match(week, /Set2b\.hs/)
    for (const set of ['1', '2a', '2b']) {
      assert.match(week, new RegExp('stack runhaskell Set' + set + 'Test\\.hs'))
    }
    assert.doesNotMatch(week, /\bSet2Test\.hs\b/)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C03 R7 CS61A separates Ants and Animator self-study checks from Gradescope (' + locale + ')', async () => {
    const document = renderPage(locale, await CoursePage({ params: Promise.resolve({ locale, path: ['programming-introduction', 'python', 'CS61A'] }) }))
    const week = (n: number) => courseSection(document, new RegExp('^(Week ' + n + '\\b|第 ' + n + ' 周)'))
    const ants = courseSection(document, /^(Project|项目) 3[:：]/)
    const animator = courseSection(document, /^(Project|项目) 4[:：]/)
    for (const section of [ants, animator, week(7), week(9), week(10), week(11)]) {
      assert.match(section.textContent ?? '', /(?:[Ee]nrolled students|选课者)[^\n。]*Gradescope/)
      const output = [...section.querySelectorAll('li')].find(item => /^(?:Checkable output:|可检查产出：)/.test(item.textContent ?? ''))
      if (output) assert.doesNotMatch(output.textContent ?? '', /submit|提交/i)
    }
    assert.match(week(7).textContent ?? '', /local tests and GUI|本地测试与 GUI/)
    assert.match(week(9).textContent ?? '', /local interpreter tests|本地解释器测试/)
    assert.match(animator.textContent ?? '', /Phase 2 grading tests are not included|Phase 2 评分测试未随项目提供/)
    assert.match(week(10).textContent ?? '', /browser|浏览器/)
    assert.match(week(10).textContent ?? '', /animation.*sliders.*(?:save|saving).*reload|动画.*滑块.*保存.*刷新/)
    assert.doesNotMatch(week(10).textContent ?? '', /interface tests green|界面测试通过/)
  })
}

test('C03 R7 CS3110 Chinese page describes the third semester', async () => {
  const locale = 'zh'
  const document = renderPage(locale, await CoursePage({ params: Promise.resolve({ locale, path: ['programming-introduction', 'functional', 'CS3110'] }) }))
  const body = document.querySelector('article')?.textContent ?? ''
  assert.equal(body.match(/第三学期/g)?.length, 2)
  assert.doesNotMatch(body, /三年级/)
})

for (const locale of ['en', 'zh'] as const) {
  test('CS3110 renders the environment model reading in the same week as its evaluator (' + locale + ')', async () => {
    const document = renderPage(locale, await CoursePage({ params: Promise.resolve({ locale, path: ['programming-introduction', 'functional', 'CS3110'] }) }))
    const week8 = courseSection(document, /^(Week 8|第 8 周)/)
    const week9 = courseSection(document, /^(Week 9|第 9 周)/)
    assert.match(week8.firstElementChild?.textContent ?? '', /10\.1–10\.3\b/)
    assert.match(week9.firstElementChild?.textContent ?? '', /10\.4–10\.6\b/)
    assert.match(week9.children[1]?.textContent ?? '', /environment-based evaluator|基于环境的求值器/)
  })

  test('CS3110 renders chapter exercises and star targets only where available (' + locale + ')', async () => {
    const document = renderPage(locale, await CoursePage({ params: Promise.resolve({ locale, path: ['programming-introduction', 'functional', 'CS3110'] }) }))
    const after = (heading: RegExp) => [...document.querySelectorAll('article h2, article h3')]
      .find(node => heading.test(node.textContent ?? ''))?.nextElementSibling?.textContent ?? ''
    assert.match(after(/^(Overview|概述)$/), /Chapter 1[^.]*has no exercise set|第 1 章[^。]*没有章末习题/)
    assert.match(after(/^(Weekly Self-Study Plan|自学周计划)$/),
      /three-star exercise in chapters that offer one|有 3 星题的章节[^。]*至少尝试一道/)
    assert.match(after(/^(Textbook Exercises|教材习题)/),
      /If it offers three-star exercises[^.]*include tests|若该章有 3 星题[^。]*附测试/)
    assert.match(after(/^(Course Resources|课程资源)$/),
      /end-of-chapter exercises where available|有章末习题的章节/)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C03 R8 CS50P Response Validation uses an email validator without re (' + locale + ')', async () => {
    const document = renderPage(locale, await CoursePage({ params: Promise.resolve({ locale, path: ['programming-introduction', 'python', 'CS50P'] }) }))
    for (const heading of [/^Problem Set 7/, /^(Week 7|第 7 周)/]) {
      const section = courseSection(document, heading)
      const response = [...section.children].find(item => /Response Validation/.test(item.textContent ?? '') && !!item.querySelector('code'))
      assert.ok(response)
      assert.deepEqual([...response.querySelectorAll('code')].map(node => node.textContent), ['response.py', 'validator-collection', 'validators', 're'])
      assert.match(response.textContent ?? '', locale === 'zh' ? /不得使用 re/ : /Do not use re/)
      assert.match(section.textContent ?? '', /\bValid\b.*\bInvalid\b/)
    }
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C03 R8 CS50P twttr removes vowels from text (' + locale + ')', async () => {
    const document = renderPage(locale, await CoursePage({ params: Promise.resolve({ locale, path: ['programming-introduction', 'python', 'CS50P'] }) }))
    for (const heading of [/^Problem Set 2/, /^(Week 2|第 2 周)/]) {
      const section = courseSection(document, heading)
      assert.match(section.textContent ?? '', locale === 'zh' ? /twttr[^。]*文本[^。]*元音/ : /twttr[^.]*remove[^.]*vowels[^.]*text/i)
      assert.doesNotMatch(section.textContent ?? '', /twttr handle|twttr 用户名/i)
    }
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C03 R8 CS50P checks read-only Jar properties (' + locale + ')', async () => {
    const document = renderPage(locale, await CoursePage({ params: Promise.resolve({ locale, path: ['programming-introduction', 'python', 'CS50P'] }) }))
    const assignment = courseSection(document, /^Problem Set 8/)
    const week = courseSection(document, /^(Week 8|第 8 周)/)
    for (const section of [assignment, week]) {
      assert.match(section.textContent ?? '', locale === 'zh' ? /只读属性 capacity 和 size/ : /read-only properties capacity and size/)
      assert.match(section.textContent ?? '', /pytest test_jar\.py/)
      assert.doesNotMatch(section.textContent ?? '', /setter/)
    }
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C03 R8 CS50P checks the Shirtificate PDF and keeps inheritance optional (' + locale + ')', async () => {
    const document = renderPage(locale, await CoursePage({ params: Promise.resolve({ locale, path: ['programming-introduction', 'python', 'CS50P'] }) }))
    const assignment = courseSection(document, /^Problem Set 8/)
    const week = courseSection(document, /^(Week 8|第 8 周)/)
    for (const section of [assignment, week]) {
      assert.match(section.textContent ?? '', /shirtificate\.pdf/)
      assert.match(section.textContent ?? '', locale === 'zh' ? /继承 FPDF 可选/ : /Subclassing FPDF is optional/)
    }
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C03 R8 CS106L self-study checks are independent of course submissions (' + locale + ')', async () => {
    const document = renderPage(locale, await CoursePage({ params: Promise.resolve({ locale, path: ['programming-introduction', 'cpp', 'CS106L'] }) }))
    const overview = [...document.querySelectorAll('article p')].find(node => node.textContent?.includes('Paperless'))?.textContent ?? ''
    assert.match(overview, locale === 'zh' ? /作业提交仅限斯坦福选课者/ : /Assignment submission is for enrolled Stanford students only/)
    for (const n of [6, 8]) {
      const section = courseSection(document, new RegExp('^(Week ' + n + '\\b|第 ' + n + ' 周)'))
      assert.doesNotMatch(section.textContent ?? '', /submit|submission|Paperless|提交/i)
      assert.match(section.lastElementChild?.textContent ?? '', n === 6 ? /local.*autograder|本地.*自动评分/ : /SFML.*(?:window|窗口).*(?:starter|起始项目)/)
    }
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C03 R8 CS106L preserves the activity count in each official source (' + locale + ')', async () => {
    const document = renderPage(locale, await CoursePage({ params: Promise.resolve({ locale, path: ['programming-introduction', 'cpp', 'CS106L'] }) }))
    const activity = courseSection(document, /^(In-Class Activities|课堂活动)/).textContent ?? ''
    assert.match(activity, locale === 'zh' ? /政策.*第 2 周.*14.*课表.*第 1 周.*第 2 至 8 周.*13/ : /policy.*14.*Week 2.*schedule.*Week 1.*13.*Weeks 2–8/i)
    assert.doesNotMatch(activity, /counting the Week 1.*graded total|把第 1 周的练习算入计分活动/)
    assert.match(activity, locale === 'zh' ? /自学.*运行结果/ : /Self-study.*output/)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C03 R8 MIT 6.100L assigns Hangman for Problem Set 2 (' + locale + ')', async () => {
    const document = renderPage(locale, await CoursePage({ params: Promise.resolve({ locale, path: ['programming-introduction', 'python', 'MIT6.100L'] }) }))
    const week5 = courseSection(document, /^(Week 5|第 5 周)/)
    const week6 = courseSection(document, /^(Week 6|第 6 周)/)
    assert.match(week5.textContent ?? '', /Problem Set 2.*Hangman/)
    assert.match(week5.lastElementChild?.textContent ?? '', /test_ps2_student\.py/)
    assert.match(week5.textContent ?? '', /self-designed.*tuples|自拟.*元组/)
    assert.match(week6.lastElementChild?.textContent ?? '', /Hangman.*test_ps2_student\.py/)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C03 R8 MIT 6.100L assigns document distance to PS3 and recursive trees to PS4 (' + locale + ')', async () => {
    const document = renderPage(locale, await CoursePage({ params: Promise.resolve({ locale, path: ['programming-introduction', 'python', 'MIT6.100L'] }) }))
    const week7 = courseSection(document, /^(Week 7|第 7 周)/)
    const week8 = courseSection(document, /^(Week 8|第 8 周)/)
    assert.match(week7.textContent ?? '', locale === 'zh' ? /Problem Set 3.*Document Distance.*字典.*辅助函数/ : /Problem Set 3.*Document Distance.*dictionaries.*helper functions/)
    assert.match(week7.textContent ?? '', /Problem Set 4 Part A.*(?:recursive tree operations|递归树操作)/)
    assert.match(week7.lastElementChild?.textContent ?? '', /test_ps3_student\.py.*test_ps4a_student\.py/)
    assert.match(week8.textContent ?? '', /Problem Set 4 Parts B and C|Problem Set 4 的 Part B 和 Part C/)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C03 R9 CS110L maps exercises and outputs to the Stanford handouts (' + locale + ')', async () => {
    const document = renderPage(locale, await CoursePage({ params: Promise.resolve({ locale, path: ['programming-introduction', 'rust', 'CS110L'] }) }))
    const week = (n: number) => courseSection(document, new RegExp('^(Week ' + n + '\\b|第 ' + n + ' 周)'))
    const chinese = locale === 'zh'
    const assignmentBase = 'https://reberhardt.com/cs110l/spring-2021/assignments'
    assert.match(week(1).textContent ?? '', /C\/C\+\+.*clang-tidy.*Valgrind/)
    assert.match(week(1).lastElementChild?.textContent ?? '', chinese ? /PDF.*选课者.*Gradescope/ : /PDF.*enrolled students.*Gradescope/i)
    assert.doesNotMatch(week(1).textContent ?? '', /Cargo|Hello World/i)
    assert.match(week(2).textContent ?? '', /Hello World.*Shopping List.*Guess the Word/)
    assert.match(week(2).lastElementChild?.textContent ?? '', /cargo run.*part-3-ownership\.txt/)
    assert.match(week(7).textContent ?? '', chinese ? /Farm.*多线程/ : /Farm.*worker threads/)
    assert.match(week(7).lastElementChild?.textContent ?? '', /cargo build && cargo test/)
    assert.match(week(8).textContent ?? '', /test_passive_health_checks/)
    assert.doesNotMatch(week(8).textContent ?? '', /multiprocessing|多进程/)
    for (const n of [1, 2, 7]) {
      assert.ok(week(n).querySelector('a[href="' + assignmentBase + '/week-' + n + '-exercises/"]'))
    }
    for (const n of [2, 7]) {
      assert.match(week(n).lastElementChild?.textContent ?? '', chinese ? /选课者.*git push.*提交/ : /enrolled students submit.*git push/i)
      assert.match(week(n).textContent ?? '', chinese
        ? new RegExp('选课者.*cs110l/week' + n + '-(?:YOUR)?SUNETID.*邀请')
        : new RegExp('enrolled students.*invitation.*cs110l/week' + n + '-(?:YOUR)?SUNETID', 'i'))
    }
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C03 R9 Haskell MOOC checks credit eligibility per lecture in both parts (' + locale + ')', async () => {
    const document = renderPage(locale, await CoursePage({ params: Promise.resolve({ locale, path: ['programming-introduction', 'functional', 'Haskell-MOOC'] }) }))
    const chinese = locale === 'zh'
    const overview = [...document.querySelectorAll('article p')].find(node => node.textContent?.includes('My status'))?.textContent ?? ''
    assert.match(overview, chinese
      ? /学分.*每一讲.*50%。.*成绩.*50%.*3 分.*80%.*4 分.*99%.*5 分/
      : /credits.*50%[^.]*each lecture\..*grade thresholds.*50%.*grade 3.*80%.*grade 4.*99%.*grade 5/i)
    const exercises = courseSection(document, /^(Exercise Sets 1|练习集 1)/)
    assert.match(exercises.textContent ?? '', chinese ? /学分.*每一讲.*50%/ : /credit.*each lecture.*50%/i)
    for (const [n, part] of [[4, 1], [8, 2]]) {
      const output = courseSection(document, new RegExp('^(Week ' + n + '\\b|第 ' + n + ' 周)')).lastElementChild?.textContent ?? ''
      assert.match(output, new RegExp('Part ' + part + (chinese ? '.*每一讲.*50%' : '.*each lecture.*50%')))
    }
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C03 R9 CS50x includes the required Finance personal touch (' + locale + ')', async () => {
    const document = renderPage(locale, await CoursePage({ params: Promise.resolve({ locale, path: ['programming-introduction', 'c', 'CS50'] }) }))
    const assignment = courseSection(document, /^Problem Set 9/)
    const week = courseSection(document, /^(Week 9\b|第 9 周)/)
    const chinese = locale === 'zh'
    const finance = [...assignment.children].find(item => item.querySelector('a[href="https://cs50.harvard.edu/x/2026/psets/9/finance/"]'))?.textContent ?? ''
    assert.match(finance, chinese
      ? /至少一项个性化功能.*修改密码.*增加.*余额.*持仓.*同等规模/
      : /at least one personal touch.*chang(e|ing).*password.*add(ing)?.*cash.*portfolio.*comparable scope/i)
    assert.match(finance, chinese ? /手动验证.*个性化功能/ : /manually.*personal touch/i)
    assert.match(finance, /check50/)
    assert.match(week.children[1]?.textContent ?? '', chinese ? /Finance 个性化功能/ : /Finance personal touch/i)
    assert.match(week.lastElementChild?.textContent ?? '', chinese
      ? /Finance.*至少(?:有)?一项.*手动验证.*个性化功能/
      : /Finance.*at least one.*manually verified.*personal touch/i)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C03 R10 CS220 publishes the homework sharing rule (' + locale + ')', async () => {
    const document = renderPage(locale, await CoursePage({ params: Promise.resolve({ locale, path: ['programming-introduction', 'rust', 'cs220'] }) }))
    const issues = document.querySelector('article a[href="https://github.com/kaist-cp/cs220/issues"]')
    assert.ok(issues)
    const guidance = issues.closest('p')?.textContent ?? ''
    assert.match(guidance, /must keep (?:your )?assignment work private|不得向他人公开作业/)
    assert.match(guidance, /[Cc]lone the upstream repository directly.*private repository|直接克隆上游仓库.*私有仓库/)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('CS220 renders the official Why3 assignment and its separate verification path (' + locale + ')', async () => {
    const document = renderPage(locale, await CoursePage({ params: Promise.resolve({ locale, path: ['programming-introduction', 'rust', 'cs220'] }) }))
    const assignment = courseSection(document, /^(Assignment 5:|作业 5：)/)
    const week = courseSection(document, /^(Week 4:|第 4 周：)/)
    const resourcesHeading = [...document.querySelectorAll('article h2')].find(node => /^(Course Resources|课程资源)$/.test(node.textContent ?? ''))
    const afterResourcesHeading = resourcesHeading?.nextElementSibling
    const resources = afterResourcesHeading?.matches('ul') ? afterResourcesHeading : afterResourcesHeading?.nextElementSibling
    assert.ok(resources && resources.matches('ul'))
    assert.ok(resources.querySelector('a[href="https://github.com/kaist-cp/cs220/blob/0e95aa028d43b597a42d9648c8d52b35e87f8ec0/assets/why3/assignment05/README.md"]'))
    assert.ok(resources.querySelector('a[href="https://github.com/kaist-cp/cs220/tree/main/src/assignments"]'))
    assert.ok(assignment.querySelector('a[href="https://www.why3.org/try/"]'))
    assert.match(assignment.firstElementChild?.textContent ?? '', /max\.mlw.*binary_search\.mlw.*pascal\.mlw/)
    assert.match(assignment.textContent ?? '', /(?:all verification goals in all three files|三个文件的所有验证目标)/)
    assert.match(assignment.firstElementChild?.textContent ?? '', /\.\/scripts\/submit\.sh.*target\/assignment05\.zip/)
    assert.match(week.firstElementChild?.textContent ?? '', /Why3.*(?:Assignment 5|作业 5)/)
    assert.match(week.lastElementChild?.textContent ?? '', /(?:all verification goals in all three Why3 files|三个 Why3 文件的全部验证目标)/)
    const overviewHeading = [...document.querySelectorAll('article h3')].find(node => /^(Overview|概述)$/.test(node.textContent ?? ''))
    assert.match(overviewHeading?.nextElementSibling?.textContent ?? '', /(?:13 official assignments|13 份官方作业)/)
    assert.match(overviewHeading?.nextElementSibling?.nextElementSibling?.textContent ?? '', /(?:only for the Rust assignments|仅适用于 Rust 作业)/)
    assert.doesNotMatch(document.querySelector('article')?.textContent ?? '', /grade\.sh\s+0?5\b/)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C03 R10 CS110L gives public alternatives to invite-only exercises (' + locale + ')', async () => {
    const document = renderPage(locale, await CoursePage({ params: Promise.resolve({ locale, path: ['programming-introduction', 'rust', 'CS110L'] }) }))
    assert.match(document.querySelector('article')?.textContent ?? '', /starter code and supplied tests require.*invitations|起始代码和配套测试.*仓库邀请/)
    for (const [week, official, output] of [
      [3, 3, /inspect-fds.*(?:lists open file descriptors|列出.*文件描述符)/],
      [4, 5, /(?:test.*plant.*animal|测试.*植物.*动物)/],
      [9, 8, /parallel_map.*(?:input order|输入顺序)/]
    ] as const) {
      const section = courseSection(document, new RegExp('^(Week ' + week + '\\b|第 ' + week + ' 周)'))
      assert.ok(section.querySelector('a[href="https://reberhardt.com/cs110l/spring-2021/assignments/week-' + official + '-exercises/"]'))
      assert.match(section.textContent ?? '', new RegExp('cs110l/week' + official + '-YOURSUNETID'))
      assert.match(section.lastElementChild?.textContent ?? '', /(?:Without an invitation|没有邀请)/)
      assert.match(section.lastElementChild?.textContent ?? '', output)
    }
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C03 R10 CS61A places Homework 4–7 after their official releases (' + locale + ')', async () => {
    const document = renderPage(locale, await CoursePage({ params: Promise.resolve({ locale, path: ['programming-introduction', 'python', 'CS61A'] }) }))
    assert.match(document.querySelector('article')?.textContent ?? '', /self-study schedule.*Official Fall 2026 dates|自学节奏.*2026 年秋季官方日期/)
    const week = (n: number) => courseSection(document, new RegExp('^(Week ' + n + '\\b|第 ' + n + ' 周)')).textContent ?? ''
    for (const [section, assignment, day] of [[5, 4, 2], [6, 5, 9], [7, 6, 16], [8, 7, 30]]) {
      assert.match(week(section), new RegExp('Homework ' + assignment + '.*(?:October ' + day + '\\b|10 月 ' + day + ' 日)'))
      assert.doesNotMatch(week(section - 1), new RegExp('Homework ' + assignment + '\\b'))
    }
    assert.match(week(5), /Cats[\s\S]*?(?:October 2\b|10 月 2 日)/)
    assert.match(week(7), /Ants[\s\S]*?(?:October 23\b|10 月 23 日)/)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C03 R11 CS110L separates invited project materials from public self-checks (' + locale + ')', async () => {
    const document = renderPage(locale, await CoursePage({ params: Promise.resolve({ locale, path: ['programming-introduction', 'rust', 'CS110L'] }) }))
    const chinese = locale === 'zh'
    const overview = [...document.querySelectorAll('article p')].find(node => node.textContent?.includes('restricted/solutions'))?.textContent ?? ''
    assert.match(overview, chinese
      ? /项目题面.*无需.*项目.*起始代码.*调试.*配套测试.*仓库邀请/
      : /project specifications.*without a Stanford login.*project.*starter code.*debuggee.*supplied tests.*repository invitations/i)
    for (const n of [1, 2]) {
      const project = courseSection(document, new RegExp('^Project ' + n + '\\b'))
      const steps = project.firstElementChild?.textContent ?? ''
      const check = project.children[1]?.textContent ?? ''
      assert.ok(project.querySelector('a[href="https://reberhardt.com/cs110l/spring-2021/assignments/project-' + n + '/"]'))
      assert.match(steps, new RegExp('cs110l/proj' + n + '-YOURSUNETID'))
      assert.match(steps, /invitation.*Milestone 0|邀请.*Milestone 0/)
      assert.match(check, /With repository access|有仓库权限时/)
      assert.match(check, /Without an invitation|没有邀请时/)
      assert.match(check, n === 1
        ? /(?:own debuggee.*backtrace.*stop location.*breakpoint|自编.*被调试程序.*回溯.*停止位置.*断点)/
        : /(?:local HTTP backends.*passive.*active.*rate limit.*concurrent|本地 HTTP 后端.*被动.*主动.*限流.*并发)/)
    }
    const week = (n: number) => courseSection(document, new RegExp('^(Week ' + n + '\\b|第 ' + n + ' 周)'))
    const output = (n: number) => week(n).lastElementChild?.textContent ?? ''
    for (const n of [5, 8]) {
      assert.match(week(n).children[1]?.textContent ?? '', /With repository access.*Milestone 0|有仓库权限时.*Milestone 0/)
    }
    assert.match(output(5), /pause.*resume.*restart|暂停.*恢复.*重启/)
    assert.match(output(6), /backtrace.*stop location|回溯.*停止位置/)
    assert.match(output(7), /without an invitation.*own debuggee|没有邀请时.*自编.*被调试程序/i)
    assert.match(output(8), /With repository access.*test_passive_health_checks.*Without an invitation.*local HTTP backends|有仓库权限时.*test_passive_health_checks.*没有邀请时.*本地 HTTP 后端/)
    assert.match(output(9), /With Project 2 repository access.*active_health_checks.*Without a Project 2 invitation.*(?:rate-limit|rate limit)|有 Project 2 仓库权限时.*active_health_checks.*没有 Project 2 邀请时.*限流/)
    assert.match(output(10), /With repository access.*full.*suite.*Without an invitation.*concurrent.*shutdown|有仓库权限时.*完整.*测试.*没有邀请时.*并发.*退出/i)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C03 R11 CS110L identifies the Spring 2021 route as an archive (' + locale + ')', async () => {
    const document = renderPage(locale, await CoursePage({ params: Promise.resolve({ locale, path: ['programming-introduction', 'rust', 'CS110L'] }) }))
    const article = document.querySelector('article')
    assert.doesNotMatch(article?.textContent ?? '', /latest public offering|最新公开版本/i)
    const overview = [...document.querySelectorAll('article p')].find(node => node.textContent?.includes('Ryan Eberhardt'))?.textContent ?? ''
    assert.match(overview, locale === 'zh' ? /2021 年春季.*归档/ : /Spring 2021.*archive/)
    const links = [...document.querySelectorAll('article a[href="https://reberhardt.com/cs110l/spring-2021/"]')]
    assert.ok(links.some(link => /Spring 2021 (?:course archive|课程归档)/.test(link.textContent ?? '')))
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('CS431 distinguishes official teaching and exam weeks from the self-study plan (' + locale + ')', async () => {
    const document = renderPage(locale, await CoursePage({ params: Promise.resolve({ locale, path: ['programming-introduction', 'rust', 'cs431'] }) }))
    const plan = [...document.querySelectorAll('article h2')].find(node => /^(Weekly Self-Study Plan|自学周计划)$/.test(node.textContent ?? ''))
    const introduction = plan?.nextElementSibling?.textContent ?? ''
    assert.match(introduction, locale === 'en'
      ? /^The official semester has 14 teaching weeks and 2 exam weeks\. This twelve-week self-study plan groups topics with homework and sets aside time for review\./
      : /^官方学期有 14 个教学周和 2 个考试周。这份 12 周自学计划按主题安排课程内容和作业，并留出时间复习。/)
    const weeks = [...document.querySelectorAll('article h3')].flatMap(node => {
      const week = /^(?:Week |第 )(\d+)(?::| 周：)/.exec(node.textContent ?? '')
      return week ? [Number(week[1])] : []
    })
    assert.deepEqual(weeks, Array.from({ length: 12 }, (_, index) => index + 1))
  })

  test('C03 R11 CS431 Week 12 verifies all targets for the seven assignments (' + locale + ')', async () => {
    const document = renderPage(locale, await CoursePage({ params: Promise.resolve({ locale, path: ['programming-introduction', 'rust', 'cs431'] }) }))
    const week = courseSection(document, /^(Week 12\b|第 12 周)/)
    const output = week.lastElementChild?.textContent ?? ''
    assert.match(output, locale === 'zh' ? /7 份作业.*全部测试/ : /all tests for the seven homework assignments/i)
    assert.match(output, /grade-hello_server\.sh[^.。]*\bcache\b.*\btcp\b.*\bthread_pool\b/)
    assert.match(output, /grade-hash_table\.sh[^.。]*\bgrowable_array\b.*\bsplit_ordered_list\b/)
    assert.doesNotMatch(output, /seven homework test modules|7 个作业测试模块/i)
  })
}

for (const locale of ['en', 'zh'] as const) {
  for (const [course, directory, setupUrl] of [
    ['CS50', 'c', 'https://cs50.harvard.edu/x/2026/psets/0/#preliminary-course-setup'],
    ['CS50P', 'python', 'https://cs50.harvard.edu/python/psets/0/#what-to-do'],
  ]) {
    test('C03 R12 first submission setup for ' + course + ' (' + locale + ')', async () => {
      const document = renderPage(locale, await CoursePage({ params: Promise.resolve({ locale, path: ['programming-introduction', directory, course] }) }))
      const access = [...document.querySelectorAll('article p')].find(node => /Access checked|核对访问条件/.test(node.textContent ?? ''))
      const steps = courseSection(document, /^Problem Set 0/).firstElementChild
      for (const section of [access, steps]) {
        assert.match(section?.textContent ?? '', locale === 'zh'
          ? /GitHub.*Authorize CS50.*授课方.*访问.*提交.*Join course/i
          : /GitHub.*Authorize CS50.*grant.*staff access.*submission.*Join course/i)
      }
      assert.ok(steps?.querySelector('a[href="' + setupUrl + '"]'))
    })
  }
}

for (const locale of ['en', 'zh'] as const) {
  test('C03 R12 CS50P Bitcoin requires a CoinCap v3 API key (' + locale + ')', async () => {
    const document = renderPage(locale, await CoursePage({ params: Promise.resolve({ locale, path: ['programming-introduction', 'python', 'CS50P'] }) }))
    const access = [...document.querySelectorAll('article p')].find(node => /Access checked|核对访问条件/.test(node.textContent ?? ''))
    const assignment = courseSection(document, /^Problem Set 4/)
    const week = courseSection(document, /^(Week 4\b|第 4 周)/)
    for (const section of [access, assignment.firstElementChild, week.children[1]]) {
      assert.match(section?.textContent ?? '', locale === 'zh'
        ? /注册 CoinCap 账号.*v3 API 密钥/
        : /create a CoinCap account.*v3 API key/i)
    }
    assert.ok(assignment.querySelector('a[href="https://cs50.harvard.edu/python/psets/4/bitcoin/#before-you-begin"]'))
    assert.match(assignment.children[1]?.textContent ?? '', locale === 'zh'
      ? /实际.*CoinCap v3.*check50.*模拟/
      : /live.*CoinCap v3.*check50.*mock/i)
    assert.match(week.lastElementChild?.textContent ?? '', /bitcoin\.py.*CoinCap v3/)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C03 R12 CS50x Songs requires SQL files and the written reflection (' + locale + ')', async () => {
    const document = renderPage(locale, await CoursePage({ params: Promise.resolve({ locale, path: ['programming-introduction', 'c', 'CS50'] }) }))
    const assignment = courseSection(document, /^Problem Set 7/)
    const week = courseSection(document, /^(Week 7\b|第 7 周)/)
    for (const section of [assignment.firstElementChild, week.lastElementChild]) {
      assert.match(section?.textContent ?? '', locale === 'zh'
        ? /Songs[^。]*8 个 SQL 文件[^。]*反思[^。]*answers\.txt/
        : /Songs[^.]*eight SQL files.*reflection.*answers\.txt/i)
    }
    assert.ok(assignment.querySelector('a[href="https://cs50.harvard.edu/x/2026/psets/7/songs/#spotify-wrapped"]'))
    assert.match(assignment.children[1]?.textContent ?? '', locale === 'zh'
      ? /听歌偏好.*局限.*改进/
      : /listening habits.*limitations.*improvements/i)
  })

  test('C03 R12 CS50x Fiftyville requires a commented log and the answer template (' + locale + ')', async () => {
    const document = renderPage(locale, await CoursePage({ params: Promise.resolve({ locale, path: ['programming-introduction', 'c', 'CS50'] }) }))
    const assignment = courseSection(document, /^Problem Set 7/)
    const week = courseSection(document, /^(Week 7\b|第 7 周)/)
    for (const section of [assignment.firstElementChild, week.lastElementChild]) {
      assert.match(section?.textContent ?? '', locale === 'zh'
        ? /Fiftyville[^。]*log\.sql[^。]*逐条注释[^。]*模板[^。]*answers\.txt/
        : /Fiftyville[^.]*log\.sql.*comment.*each query.*answers\.txt.*template/i)
    }
    assert.ok(assignment.querySelector('a[href="https://cs50.harvard.edu/x/2026/psets/7/fiftyville/#specification"]'))
    const check = assignment.children[1]?.textContent ?? ''
    assert.match(check, locale === 'zh' ? /小偷.*城市.*同伙/ : /thief.*city.*accomplice/i)
    assert.match(check, locale === 'zh' ? /保留模板原文和行数/ : /preserving the template text and line count/i)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C03 R13 CS50P final project includes all three submission steps (' + locale + ')', async () => {
    const document = renderPage(locale, await CoursePage({ params: Promise.resolve({ locale, path: ['programming-introduction', 'python', 'CS50P'] }) }))
    const project = courseSection(document, /^Final Project/)
    const steps = project.firstElementChild?.textContent ?? ''
    assert.match(steps, locale === 'zh'
      ? /上传.*视频.*不公开列出.*私享.*提交.*表单.*README\.md.*视频 URL.*项目目录.*submit50/
      : /upload.*video.*unlisted.*private.*submit the form.*README\.md.*video URL.*project directory.*submit50/i)
    assert.ok(project.querySelector('a[href="https://cs50.harvard.edu/python/project/#how-to-submit"]'))
    assert.ok([...project.querySelectorAll('code')].some(node => node.textContent === 'submit50 cs50/problems/2022/python/project'))
    assert.match(project.children[1]?.textContent ?? '', locale === 'zh'
      ? /提交几分钟后.*打开.*cs50\.me\/cs50p.*确认.*完成/
      : /a few minutes after submitting.*open.*cs50\.me\/cs50p.*confirm.*completion/i)
    assert.ok(project.querySelector('a[href="https://cs50.me/cs50p"]'))
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C03 R13 CS431 validates hazard protection before dereferencing (' + locale + ')', async () => {
    const document = renderPage(locale, await CoursePage({ params: Promise.resolve({ locale, path: ['programming-introduction', 'rust', 'cs431'] }) }))
    const assignment = courseSection(document, /^(Homework: Hazard pointers|作业：Hazard Pointer)/)
    const pitfalls = assignment.lastElementChild?.textContent ?? ''
    assert.match(pitfalls, locale === 'zh'
      ? /加载.*发布.*校验.*清除.*新指针.*重试.*校验成功前.*不得解引用/
      : /load.*publish.*validate.*clear.*retry with the new pointer.*do not dereference.*until validation succeeds/i)
    assert.match(pitfalls, locale === 'zh'
      ? /从共享结构移除.*退休.*仍.*保护.*没有.*保护.*回收/
      : /remove.*from the shared structure.*retire.*still (?:be )?protected.*reclaim.*only when no hazard pointer protects/i)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C03 R13 CS50x separates the Birthdays and Finance checks (' + locale + ')', async () => {
    const document = renderPage(locale, await CoursePage({ params: Promise.resolve({ locale, path: ['programming-introduction', 'c', 'CS50'] }) }))
    const chinese = locale === 'zh'
    const assignment = courseSection(document, /^Problem Set 9/)
    const birthdays = [...assignment.children].find(item => item.querySelector('a[href="https://cs50.harvard.edu/x/2026/psets/9/birthdays/#testing"]'))?.textContent ?? ''
    assert.match(birthdays, chinese ? /手动.*添加.*生日.*表格.*没有.*check50/ : /manually.*add.*birthdays.*table.*no check50/i)
    assert.doesNotMatch(birthdays, /password|transaction|密码|交易/i)
    const finance = [...assignment.children].find(item => item.querySelector('a[href="https://cs50.harvard.edu/x/2026/psets/9/finance/"]'))?.textContent ?? ''
    assert.match(finance, chinese ? /密码哈希.*交易记录.*check50/ : /password hashes.*transaction history.*check50/i)
    const week = courseSection(document, /^(Week 9\b|第 9 周)/)
    const output = week.lastElementChild?.textContent ?? ''
    assert.match(week.children[1]?.textContent ?? '', chinese
      ? /Birthdays[^。]*手动.*添加.*生日.*表格/
      : /Birthdays[^.]*manually.*add.*birthdays.*table/i)
    assert.match(output, chinese ? /Birthdays[^。]*表格[^。]*。Finance.*哈希密码.*交易记录/ : /Birthdays[^.]*table\. Finance.*hashed passwords.*transaction history/i)
  })
}
