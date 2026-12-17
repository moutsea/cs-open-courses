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
import { generateMetadata as courseMetadata } from '../src/app/[locale]/course/[...path]/page'
import { markdownToHTML } from '../src/lib/markdownProcessor'
import { absoluteUrl, localizedPath } from '../src/lib/seo'
import { loadCourse } from '../src/lib/coursePageData'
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

test('CS61B course page keeps its own title, FAQ and canonical', async () => {
  const path = '/course/data-structures-algorithms/CS61B'
  for (const locale of Object.keys(messages) as Locale[]) {
    const { faq } = await loadCourse(locale, path.slice('/course/'.length))
    assert.ok(faq.length > 0)
    const metadata = await courseMetadata({ params: Promise.resolve({ locale, path: ['data-structures-algorithms', 'CS61B'] }) })
    assert.match(String(metadata.title), /CS61B/)
    assert.equal(metadata.alternates?.canonical, absoluteUrl(localizedPath(locale, path)))
  }
})
