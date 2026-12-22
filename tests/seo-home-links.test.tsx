import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import type { ReactNode } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { JSDOM } from 'jsdom'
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
    enTitle: 'CS61A: Python, Scheme & Programming Abstractions',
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

test('core course pages use guide titles in metadata, WebPage data and related links without changing English or CS61C', async () => {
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
