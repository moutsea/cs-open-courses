import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { NextRequest } from 'next/server'
import { unified } from 'unified'
import rehypeParse from 'rehype-parse'
import type { Root, RootContent } from 'hast'
import { allowsAdminHost, canonicalRedirect } from '../src/lib/canonicalRedirect'
import { legacyCatalogRedirect } from '../src/lib/catalogRedirect'
import { getAllCourses } from '../src/lib/getServerData'
import { courseSchema, courseListSchema, faqSchema, getCourseSeo } from '../src/lib/courseSeo'
import { factSheetRows } from '../src/lib/courseFacts'
import { loadCourse } from '../src/lib/coursePageData'
import { getUniversityCatalog } from '../src/lib/catalog'
import { markdownToHTML } from '../src/lib/markdownProcessor'
import { buildDynamicRoutePath } from '../src/lib/pathUtils'
import { absoluteUrl, localizedPath } from '../src/lib/seo'
import { buildCourseCatalog, buildSearchIndex } from '../src/lib/searchIndex'
import { generateMetadata } from '../src/app/[locale]/course/[...path]/page'
import { categoryFaqs, categoryGuides } from '../src/data/category-guides'
import { courseGuides } from '../src/data/course-guides'
import searchIndex from '../src/data/generated/course-search-index.json'
import catalogRoutes from '../src/data/generated/catalog-routes.json'
import revisions from '../src/data/generated/course-revisions.json'
import videos from '../src/data/course-videos.json'
import { GET as search } from '../src/app/api/search/route'
import { GET as courseCatalog } from '../src/app/api/[locale]/courses/route'
import sitemap from '../src/app/sitemap'

for (const locale of ['en', 'zh'] as const) {
  test('MacKay Week 4 integrates the continuous coin-bias prior (' + locale + ')', async () => {
    const { course } = await loadCourse(locale, 'advanced-mathematics/The_Information_Theory_Pattern_Recognition_and_Neural_Networks')
    const week = course.content.split('\n### ').find(section => section.startsWith(locale === 'en' ? 'Week 4:' : '第 4 周：')) ?? ''
    assert.match(week, /Beta\(1, 1\)/)
    assert.match(week, locale === 'en' ? /heads followed by tails/ : /先正面后反面/)
    assert.match(week, /Beta\(2, 2\)/)
    const evidence = week.match(/∫₀¹ p\(1−p\) dp = 1\/(\d+)/)
    assert.ok(evidence, week)
    assert.ok(Math.abs(1 / Number(evidence[1]) - (1 / 2 - 1 / 3)) < 1e-12)
    assert.doesNotMatch(week, /exact summation|精确求和/)
  })

  test('MIT 6.046 uses separate checks for exact algorithms and vertex cover approximation (' + locale + ')', async () => {
    const { course } = await loadCourse(locale, 'data-structures-algorithms/6.046')
    const completion = course.content.split('\n').find(line => line.startsWith(locale === 'en'
      ? '- **Completion check:**' : '- **检查方法：**')) ?? ''
    const week = course.content.split('\n### ').find(section => section.startsWith(locale === 'en' ? 'Week 7:' : '第 7 周：')) ?? ''
    assert.match(completion, locale === 'en' ? /exact algorithms agree with brute force/ : /精确算法的结果与暴力解一致/)
    assert.doesNotMatch(completion, /all randomized implementation checks match brute force|所有随机对照测试与暴力解一致/)
    for (const check of [completion, week]) {
      assert.match(check, locale === 'en' ? /covers every edge.*at most 2 × OPT/ : /覆盖每条边.*不超过 2 × OPT/)
    }

    const edges = Array.from({ length: 12 }, (_, i) => [i, (i + 1) % 12])
    const matching = edges.filter((_, i) => i % 2 === 0)
    const cover = new Set(matching.flat())
    const optimalCover = new Set(matching.map(([first]) => first))
    assert.ok(edges.every(edge => edge.some(vertex => cover.has(vertex))))
    assert.ok(edges.every(edge => edge.some(vertex => optimalCover.has(vertex))))
    assert.equal(optimalCover.size, matching.length) // Disjoint matching edges give a lower bound on OPT.
    assert.equal(cover.size, 2 * optimalCover.size)
  })

  test('MIT 6.046 includes both prerequisites in the FAQ, schema and search index (' + locale + ')', async () => {
    const path = 'data-structures-algorithms/6.046'
    const { course, facts, faq } = await loadCourse(locale, path)
    const prerequisites = facts.prerequisites ?? ''
    const subjects = /6\.006.*6\.042J\/18\.062J/
    assert.match(prerequisites, subjects)
    assert.match(prerequisites, locale === 'en' ? /Strongly recommended.*equivalent preparation/ : /强烈建议.*同等基础/)
    const preparation = course.content.split('\n## ').find(section => section.startsWith(locale === 'en'
      ? 'Prerequisites and Preparation\n' : '先修要求与准备\n')) ?? ''
    assert.match(preparation.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1'), locale === 'en' ? /syllabus strongly recommends.*6\.006.*6\.042J\/18\.062J.*request a waiver/ : /大纲强烈建议.*6\.006.*6\.042J\/18\.062J.*申请豁免/)
    assert.ok(faq.some(item => item.a.includes(prerequisites)))
    assert.equal(courseSchema(course, locale, facts).coursePrerequisites, prerequisites)
    const entry = (await buildSearchIndex()).find(item => item.path === path)
    const generated = searchIndex.find(item => item.path === path)
    assert.ok(entry && generated)
    const description = locale === 'en' ? 'descriptionEn' : 'description'
    assert.match(entry[description], subjects)
    assert.equal(generated[description], entry[description])
  })

  test('MIT 18.330 proposal checklist matches the archive (' + locale + ')', async () => {
    const { course } = await loadCourse(locale, 'advanced-mathematics/numerical')
    const proposal = course.content.split('\n').find(line => line.startsWith(locale === 'en'
      ? '- **Stage 1: Proposal.**' : '- **阶段一：提案。**')) ?? ''
    assert.match(proposal, locale === 'en'
      ? /one-page proposal explaining the topic.*outline and planned references are optional.*no minimum number of references/
      : /一页提案说明选题.*提纲和拟用文献均可选.*文献没有最低篇数/)
    assert.doesNotMatch(proposal, /at least three references|至少三篇/)
  })

  test('MIT 18.330 distinguishes the syllabus from the issued problem sets (' + locale + ')', async () => {
    const { course } = await loadCourse(locale, 'advanced-mathematics/numerical')
    const assignments = course.content.split('\n## ').find(section => section.startsWith(locale === 'en'
      ? 'Assignments and Assessment\n' : '作业、考试与评分\n')) ?? ''
    assert.match(assignments, locale === 'en'
      ? /syllabus announced.*six problems per set.*issued.*p1\.pdf.*p4\.pdf.*eight problems each.*p5\.pdf.*p7\.pdf.*seven each.*any four problems per set/
      : /大纲预告.*每套 6 题.*实发.*p1\.pdf.*p4\.pdf.*每套 8 题.*p5\.pdf.*p7\.pdf.*每套 7 题.*每套中任选 4 题/)
  })

  test('MIT 6.050J density-matrix check accepts a pure state (' + locale + ')', async () => {
    const { course } = await loadCourse(locale, 'mathematics-basics/information')
    const week = course.content.split('\n### ').find(section => section.startsWith(locale === 'en' ? 'Week 7:' : '第 7 周：')) ?? ''
    const output = week.split('\n').find(line => line.startsWith(locale === 'en'
      ? '- **Checkable output:**' : '- **可检查产出：**')) ?? ''
    assert.match(output, locale === 'en' ? /trace 1.*positive semidefinite.*nonnegative eigenvalues/ : /迹为 1.*半正定.*特征值均非负/)
    assert.match(output, /diag\(1, 0\)/)
  })

  test(`MIT 18.330 checks induced matrix norms with Julia opnorm (${locale})`, async () => {
    const { course } = await loadCourse(locale, 'advanced-mathematics/numerical')
    const week = course.content.split('\n### ').find(section => section.startsWith(locale === 'en' ? 'Week 1:' : '第 1 周：')) ?? ''
    assert.match(week, locale === 'en' ? /induced matrix norms/ : /诱导矩阵范数/)
    assert.match(week, /\[1 2; 3 4\]/)
    assert.match(week, /`LinearAlgebra\.opnorm\(A, p\)`.*`1`.*`2`.*`Inf`/)
    const infinityNorm = week.match(locale === 'en' ? /maximum absolute row sum of (\d+)/ : /最大绝对行和，结果为 (\d+)/)
    assert.ok(infinityNorm, week)
    assert.equal(Number(infinityNorm[1]), Math.max(Math.abs(1) + Math.abs(2), Math.abs(3) + Math.abs(4)))
    assert.doesNotMatch(week, /`LinearAlgebra\.norm/)
  })

  test(`Berkeley CS 126 simulates a fully specified two-state continuous-time chain (${locale})`, async () => {
    const { course } = await loadCourse(locale, 'advanced-mathematics/CS126')
    const week = course.content.split('\n### ').find(section => section.startsWith(locale === 'en' ? 'Week 6:' : '第 6 周：')) ?? ''
    const practice = week.split('\n').find(line => line.startsWith(locale === 'en' ? '- **Practice:**' : '- **练习：**')) ?? ''
    assert.match(practice, locale === 'en'
      ? /two-state continuous-time Markov chain starting in state 0.*exponential holding times/
      : /从状态 0 出发的两状态连续时间马尔可夫链.*指数分布.*停留时间/)
    assert.match(practice, /`q01 = 1`.*`q10 = 2`/)
    assert.match(week, /`exp\(tQ\)`/)
    assert.match(week, /`t = 0\.5, 1, 2`/)
    assert.doesNotMatch(practice, /two-state Poisson process|两状态泊松过程/)
  })

  test(`Princeton WordNet uses two multi-source searches per query (${locale})`, async () => {
    const { course } = await loadCourse(locale, 'data-structures-algorithms/Algo')
    const outline = course.content.split('\n').find(line => line.startsWith(locale === 'en'
      ? '- **WordNet (Part II).**' : '- **WordNet（Part II）。**')) ?? ''
    assert.match(outline, locale === 'en'
      ? /index each noun to all its synset IDs.*For each query, run one multi-source BFS from each noun's set of synset vertices.*smallest sum of distances/
      : /索引每个名词的全部同义词集 ID.*查询时从两个名词的词义顶点集合各做一次多源 BFS.*距离和最小/)
    assert.match(outline, locale === 'en' ? /a noun in multiple synsets/ : /属于多个同义词集的名词/)
    assert.doesNotMatch(outline, /from each synset|从每个同义词集做 BFS/)
  })

  test(`CS 70 gives the correct polynomial degree for each practice exercise (${locale})`, async () => {
    const { course } = await loadCourse(locale, 'advanced-mathematics/CS70')
    const exercise = course.content.split('\n').find(line => line.includes('2-of-3 Shamir')) ?? ''
    assert.match(exercise, locale === 'en' ? /polynomial of degree at most one/ : /次数至多为 1 的多项式/)
    assert.match(exercise, locale === 'en' ? /every pair of shares reconstructs the same constant term/ : /任意两份份额恢复出的常数项相同/)
    const week = course.content.split('\n### ').find(section => section.startsWith(locale === 'en' ? 'Week 3:' : '第 3 周：')) ?? ''
    assert.match(week, locale === 'en' ? /degree-2 polynomial from three points/ : /用三个点插值二次多项式/)
  })

  test(`MIT 6.042J explains when the union bound applies (${locale})`, async () => {
    const { course } = await loadCourse(locale, 'advanced-mathematics/6.042J')
    const pitfalls = course.content.split('\n').find(line => line.startsWith(locale === 'en' ? '- **Common pitfalls:**' : '- **易错点：**')) ?? ''
    assert.match(pitfalls, locale === 'en'
      ? /treating the union bound as an equality.*applies to arbitrary events/
      : /把联合界当成等式.*适用于任意事件/)
  })

  test(`MIT 6.042J weekly readings match the Spring 2015 textbook (${locale})`, async () => {
    const { course } = await loadCourse(locale, 'advanced-mathematics/6.042J')
    const references = locale === 'en'
      ? ['chapters 1–3 and sections 5.1–5.3', 'chapter 4 and section 14.8', 'chapter 8',
        'section 5.4 and chapters 9 and 11', 'chapters 13–14 and section 15.1', 'chapters 16–18',
        'chapters 18–19', 'sections 13.7 and 19.4 and chapter 21']
      : ['第 1–3 章与第 5.1–5.3 节', '第 4 章与第 14.8 节', '第 8 章',
        '第 5.4 节与第 9、11 章', '第 13–14 章与第 15.1 节', '第 16–18 章',
        '第 18–19 章', '第 13.7、19.4 节与第 21 章']
    for (const number of [6, 7, 1, 2, 3, 4, 5, 8]) {
      const reference = references[number - 1]
      const heading = locale === 'en' ? `Week ${number}:` : `第 ${number} 周：`
      const week = course.content.split('\n### ').find(section => section.startsWith(heading)) ?? ''
      const topic = week.split('\n').find(line => line.startsWith(locale === 'en' ? '- **Topic:**' : '- **主题：**')) ?? ''
      const suffix = locale === 'en' ? `(${reference}).` : `（${reference}）。`
      assert.ok(topic.endsWith(suffix), `${heading} expected ${suffix}, got ${topic}`)
    }
  })

  test(`MIT linear algebra draws the solutions of one equation as a line (${locale})`, async () => {
    const { course } = await loadCourse(locale, 'mathematics-basics/MITLA')
    const prerequisites = course.content.split('\n## ').find(section =>
      section.startsWith(locale === 'en' ? 'Prerequisites and Preparation\n' : '先修要求与准备\n')) ?? ''
    assert.match(prerequisites, locale === 'en'
      ? /Graph the solution set of a single linear equation in two variables, such as x \+ y = 2, as a line/
      : /画出一个二元一次方程（例如 x \+ y = 2）的解集，得到一条直线/)
  })

  test(`MIT calculus Taylor exercise can meet its stated accuracy (${locale})`, async () => {
    const { course } = await loadCourse(locale, 'mathematics-basics/MITmaths')
    const exercise = course.content.match(locale === 'en' ? /^- \*\*Step 3: Series and convergence.*$/m : /^- \*\*步骤三：级数与收敛.*$/m)?.[0] ?? ''
    const assignedDegree = exercise.match(locale === 'en' ? /to degree (\d+)/ : /至 (\d+) 次/)
    const checkedDegree = exercise.match(locale === 'en' ? /degree-(\d+) polynomial/ : /(\d+) 次多项式/)
    const tolerance = exercise.match(/(?:below |小于 )(1e-\d+)/)
    assert.ok(assignedDegree && checkedDegree && tolerance, exercise)
    assert.equal(assignedDegree[1], checkedDegree[1])

    const degree = Number(assignedDegree[1])
    let term = 1
    let approximation = term
    for (let power = 3; power <= degree; power += 2) {
      term /= -power * (power - 1)
      approximation += term
    }
    assert.ok(Math.abs(approximation - Math.sin(1)) < Number(tolerance[1]))
    const nextPower = (degree % 2 === 0 ? degree - 1 : degree) + 2
    const remainderBound = Math.abs(term) / (nextPower * (nextPower - 1))
    assert.ok(remainderBound < Number(tolerance[1]))
  })

  test(`MIT numerical analysis gives the observed composite Simpson order (${locale})`, async () => {
    const { course } = await loadCourse(locale, 'advanced-mathematics/numerical')
    const week = course.content.split('\n### ').find(section => section.startsWith(locale === 'en' ? 'Week 6:' : '第 6 周：')) ?? ''
    const claimedOrder = week.match(locale === 'en'
      ? /expected (\d+) for central differences and Simpson|(\d+) for composite Simpson/
      : /中心差分与 Simpson 约为 (\d+)|复合 Simpson 约为 (\d+)/)
    assert.ok(claimedOrder, week)

    const errors = [8, 16, 32].map(intervals => {
      let sum = 1
      for (let i = 1; i < intervals; i++) {
        sum += (i % 2 === 0 ? 2 : 4) * (i / intervals) ** 4
      }
      return Math.abs(sum / (3 * intervals) - 1 / 5)
    })
    for (let i = 1; i < errors.length; i++) {
      const observedOrder = Math.log2(errors[i - 1] / errors[i])
      assert.ok(Math.abs(observedOrder - Number(claimedOrder[1] ?? claimedOrder[2])) < 1e-6,
        `Composite Simpson order from ${8 * 2 ** (i - 1)} to ${8 * 2 ** i} intervals: ${observedOrder}`)
    }
  })

  test(`Princeton Algorithms gives each assignment a practice outline and one week (${locale})`, async () => {
    const { course } = await loadCourse(locale, 'data-structures-algorithms/Algo')
    const section = (heading: string) => course.content.split('\n## ').find(part => part.startsWith(`${heading}\n`)) ?? ''
    const projects = section(locale === 'en' ? 'Projects and Practice' : '项目与练习')
    const plan = section(locale === 'en' ? 'Weekly Self-Study Plan' : '每周自学计划')
    const weeks = plan.split('\n### ').slice(1)
    const assignments = [
      'Percolation', 'Deques and Randomized Queues', 'Collinear Points', '8 Puzzle', 'Kd-Trees',
      'WordNet', 'Seam Carving', 'Baseball Elimination', 'Boggle', 'Burrows–Wheeler'
    ]
    assert.equal(weeks.length, assignments.length)

    for (const [index, assignment] of assignments.entries()) {
      const part = index < 5 ? 'I' : 'II'
      const title = locale === 'en' ? `**${assignment} (Part ${part}).**` : `**${assignment}（Part ${part}）。**`
      const outline = projects.split('\n').find(line => line.startsWith(`- ${title}`))
      assert.ok(outline, `Missing assignment outline: ${assignment}`)
      assert.match(outline, locale === 'en'
        ? /\*\*Step:\*\* .+ \*\*Completion check:\*\* .+ \*\*Common pitfalls:\*\* .+/
        : /\*\*步骤：\*\* .+\*\*完成判据：\*\* .+\*\*易错点：\*\* .+/)

      const label = locale === 'en' ? '- **Assignment:** ' : '- **作业：** '
      const assignmentLines = weeks[index].split('\n').filter(line => line.startsWith(label))
      assert.deepEqual(assignmentLines, [`${label}${assignment}`], `Week ${index + 1}`)
    }
    const html = await markdownToHTML(course.content, { locale, coursePath: course.path }, { removeFirstHeading: true })
    assert.equal([...html.matchAll(locale === 'en' ? /<strong>Assignment:<\/strong>/g : /<strong>作业：<\/strong>/g)].length, 10)
    assert.doesNotMatch(weeks[9], /remaining Part II assignments|剩余 Part II 作业/)
  })
}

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
    'programming-introduction/c/Duke-Coursera-Intro-C': ['Valgrind', 'Coursera'],
    'programming-introduction/cpp/AUT1400': ['AP1400-2-HW7', 'GoogleTest'],
    'programming-introduction/cpp/CS106B_CS106X': ['Huffman', '2026', '2019'],
    'programming-introduction/cpp/CS106L': ['Ispell', 'Becoming a Librarian', 'SFML 3'],
    'programming-introduction/functional/CS3110': ['QCheck', 'textbook-solutions'],
    'programming-introduction/functional/Haskell-MOOC': ['QuickCheck', 'Stack'],
    'programming-introduction/java/COS126': ['Percolation', 'N-Body'],
    'programming-introduction/java/MIT 6.092': ['GravityCalculator', 'Magic squares'],
    'programming-introduction/python/CS50P': ['project.py', 'test_project.py', '2027-06-30'],
    'programming-introduction/python/CS61A': ['Gleam', 'Animator', 'Hog'],
    'programming-introduction/python/MIT6.100L': ['Python', 'Big O'],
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

for (const locale of ['en', 'zh'] as const) {
  test(`COS126 ${locale} renders the Booksite Percolation API`, async () => {
    const coursePath = 'programming-introduction/java/COS126'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    assert.equal(contentLocale, locale)
    const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath }, { removeFirstHeading: true })
    for (const method of ['open', 'isOpen', 'isFull', 'percolates']) {
      assert.ok(html.includes(`<code>${method}</code>`), `Missing Booksite method ${method}`)
    }
    assert.ok(!html.includes('numberOfOpenSites'), 'Booksite does not expose numberOfOpenSites')
  })
}

for (const locale of ['en', 'zh'] as const) {
  test(`COS126 ${locale} renders public downloads and enrollment boundaries`, async () => {
    const coursePath = 'programming-introduction/java/COS126'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    assert.equal(contentLocale, locale)
    const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath }, { removeFirstHeading: true })
    const overview = html.match(/<p>(?:Access checked|2026-12-21 核对访问条件)[^<]*(?:<a [^>]+>[^<]+<\/a>[^<]*)*<\/p>/)?.[0] ?? ''
    const access = html.match(/<h2[^>]*>(?:Access|开放情况)<\/h2>\s*(<p>[^\n]+<\/p>)/)?.[1] ?? ''
    for (const [section, paragraph] of [['overview', overview], ['access', access]]) {
      assert.match(paragraph, locale === 'zh' ? /作业包、试卷和答案可公开下载/ : /assignment packages, exams, and solutions are publicly downloadable/, section)
      assert.match(paragraph, locale === 'zh' ? /提交作业与查看成绩需要选课身份/ : /submission and grade access require enrollment/, section)
      assert.match(paragraph, locale === 'zh' ? /两门 Coursera 课程均不发放证书/ : /Neither Coursera course offers a certificate/, section)
      assert.match(paragraph, locale === 'zh' ? /CUbits 是另一条证书途径/ : /CUbits is a separate certificate option/, section)
    }
  })

  test(`CS106B ${locale} renders the individual NameHash assignment and its deliverables`, async () => {
    const coursePath = 'programming-introduction/cpp/CS106B_CS106X'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    assert.equal(contentLocale, locale)
    const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath }, { removeFirstHeading: true })
    const assignment = html.match(/<h3[^>]*>Assignment 0[\s\S]+?(?=<h3)/)?.[0] ?? ''
    assert.match(assignment, locale === 'zh' ? /独立[\s\S]+?<code>NameHash\.pro<\/code>/ : /individually[\s\S]+?<code>NameHash\.pro<\/code>/)
    assert.match(assignment, locale === 'zh' ? /第 4、5 步[^<]*数字/ : /name hash from step 4[^<]*number[^<]*step 5/)
    assert.match(assignment, locale === 'zh' ? /选课者[^<]*表单[^<]*第 3–5 步/ : /Enrolled students[^<]*form[^<]*steps 3–5/)
    assert.doesNotMatch(assignment, /blank project|空白工程/)
    const week = html.match(/<h3[^>]*>(?:Week 1:|第 1 周：)[\s\S]+?(?=<h3)/)?.[0] ?? ''
    assert.match(week, locale === 'zh' ? /可检查产出：<\/strong>[^<]*第 4、5 步[^<]*数字/ : /Checkable output:<\/strong>[^<]*numbers[^<]*steps 4 and 5/)
    assert.match(html, locale === 'zh' ? /允许结对的作业/ : /assignments that allow partners/)
  })
}

test('CS50x Chinese PS7 renders WHERE row filtering before grouping and HAVING group filtering after', async () => {
  const coursePath = 'programming-introduction/c/CS50'
  const { content, contentLocale } = await loadCourse('zh', coursePath)
  assert.equal(contentLocale, 'zh')
  const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath }, { removeFirstHeading: true })
  const sql = html.match(/<h3[^>]*>Problem Set 7[\s\S]+?(?=<h3)/)?.[0] ?? ''
  assert.match(sql, /<code>WHERE<\/code> 在 <code>GROUP BY<\/code> 前筛选行，<code>HAVING<\/code> 在分组后筛选组/)
  assert.doesNotMatch(sql, /先过滤后分组顺序错误/)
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

test('machine learning, AI and data science rewrites keep complete metadata, facts and weekly study content', async () => {
  const paths = [
    'machine-learning/CS189', 'machine-learning/CS229', 'machine-learning/ML',
    'advanced-machine-learning/CMU10-708', 'advanced-machine-learning/CS229M', 'advanced-machine-learning/STA4273', 'advanced-machine-learning/STAT8201',
    'artificial-intelligence/CS188', 'artificial-intelligence/CS50', 'artificial-intelligence/Neural Networks：Zero to Hero',
    'data-science/Data100'
  ]
  const oldSelfNarration = /I did not take|I took the version|没有系统上过|重装系统|白嫖|微信号|liangtangjhz|加微信/i
  for (const locale of ['en', 'zh'] as const) {
    for (const path of paths) {
      const { course, facts, faq } = await loadCourse(locale, path)
      const seo = getCourseSeo(course, locale, facts)
      assert.ok(seo.title.trim().length > 0, `${locale}/${path} title`)
      assert.ok([...seo.description].length <= 158, `${locale}/${path} description too long`)
      assert.match(seo.description, /[.!?。！？]$/, `${locale}/${path} incomplete description`)
      assert.doesNotMatch(seo.description, /\.\.\.|…/, `${locale}/${path} truncated description`)
      assert.doesNotMatch(seo.description, locale === 'zh' ? /我|咱|笔者|本人|亲测/ : /\b(?:I|me|my|mine|we|us|our|ours)\b/, `${locale}/${path} first person in description`)
      assert.doesNotMatch(seo.description, oldSelfNarration, `${locale}/${path} old self-narration`)
      const schema = courseSchema(course, locale, facts)
      assert.equal(schema.name, course.title, `${locale}/${path} schema name`)
      assert.equal(schema.description, seo.description, `${locale}/${path} schema description`)
      assert.ok(schema.sameAs, `${locale}/${path} sameAs`)
      assert.equal(faqSchema(faq, locale).mainEntity.length, faq.length, `${locale}/${path} FAQ schema`)
      assert.ok(faq.length > 0, `${locale}/${path} FAQ`)
      assert.ok(facts.resources.some(resource => resource.kind === 'website' && resource.url), `${locale}/${path} website`)
      const content = course.content
      assert.doesNotMatch(content, oldSelfNarration, `${locale}/${path} old self-narration in body`)
      const weeks = locale === 'zh' ? content.match(/^### 第 \d+ 周/gm) || [] : content.match(/^### Week \d+:/gm) || []
      assert.ok(weeks.length >= 7, `${locale}/${path} weekly plan count`)
      const markers = locale === 'zh' ? ['**主题：**', '**练习：**', '**可检查产出：**'] : ['**Topic:**', '**Practice:**', '**Checkable output:**']
      for (const marker of markers) {
        const count = content.split(marker).length - 1
        assert.equal(count, weeks.length, `${locale}/${path} ${marker}`)
      }
      const expectedDate = path === 'machine-learning/CS189' && locale === 'en' ? '2026-12-17' : '2026-12-21'
      assert.ok(content.includes(expectedDate), `${locale}/${path} check date ${expectedDate}`)
      const entry = searchIndex.find(item => item.path === path)
      assert.ok(entry, `${locale}/${path} generated search entry`)
      const summary = locale === 'zh' ? entry.summary : entry.summaryEn
      assert.ok(summary, `${locale}/${path} generated summary`)
      assert.doesNotMatch(summary!, /\.\.\.|…/, `${locale}/${path} generated summary truncated`)
      assert.doesNotMatch(summary!, locale === 'zh' ? /我|咱|笔者|本人|亲测/ : /\b(?:I|me|my|mine|we|us|our|ours)\b/, `${locale}/${path} generated summary first person`)
      assert.doesNotMatch(summary!, oldSelfNarration, `${locale}/${path} generated summary old wording`)
      assert.equal(summary, locale === 'zh' ? course.summary : course.summaryEn, `${locale}/${path} generated summary parity`)
    }
  }
})

for (const locale of ['en', 'zh'] as const) {
  for (const q of ['STA4273', 'STA 4273']) {
    test(`search API finds STA4273 for "${q}" (${locale})`, async () => {
      const params = new URLSearchParams({ q, locale })
      const response = await search(new NextRequest(`http://localhost/api/search?${params}`))
      assert.equal(response.status, 200)
      const { results, total }: { results: { course: { path: string } }[]; total: number } = await response.json()
      assert.ok(results.some(({ course }) => course.path === 'advanced-machine-learning/STA4273'), `Expected STA4273 in search results (total=${total})`)
    })
  }

  test(`CS188 Week 1 includes the local search lecture (${locale})`, async () => {
    const { course } = await loadCourse(locale, 'artificial-intelligence/CS188')
    const week = course.content.split(/(?=^#{2,3} )/m).find(section => /^### (?:Week 1:|第 1 周：)/.test(section)) ?? ''
    assert.match(week, locale === 'zh'
      ? /主题[^\n]*局部搜索[^\n]*第 1–5 讲/
      : /Topic[^\n]*local search[^\n]*Lectures 1–5/)
  })

  test(`CMU 10-708 Week 3 includes the undirected maximum-likelihood lecture (${locale})`, async () => {
    const { course } = await loadCourse(locale, 'advanced-machine-learning/CMU10-708')
    const sections = course.content.split(/(?=^#{2,3} )/m)
    const week = sections.find(section => /^### (?:Week 3:|第 3 周：)/.test(section)) ?? ''
    assert.match(week, locale === 'zh'
      ? /主题[^\n]*马尔可夫网络的最大似然[^\n]*第 7–10 讲/
      : /Topic[^\n]*Maximum-likelihood learning of Markov networks[^\n]*Lectures 7–10/)
    const previousWeek = sections.find(section => /^### (?:Week 2:|第 2 周：)/.test(section)) ?? ''
    assert.match(previousWeek, locale === 'zh' ? /第 5–6 讲/ : /Lectures 5–6/)
  })

  test(`CS188 Project 1 applies optimality checks by algorithm (${locale})`, async () => {
    const { course } = await loadCourse(locale, 'artificial-intelligence/CS188')
    const project = course.content.split(/(?=^#{2,3} )/m).find(section => /^### Project 1[:：]/.test(section)) ?? ''
    const check = project.match(/(?:Check:|检查方法：)\*\*([\s\S]*?)(?=\n- \*\*|$)/)?.[1] ?? ''
    for (const pattern of locale === 'zh' ? [
      /DFS[^。]*合法[^。]*到达目标[^。]*代价/,
      /BFS[^。]*每步代价相同[^。]*步数最少/,
      /UCS[^。]*非负[^。]*最低总代价/,
      /A\*[^。]*一致启发式[^。]*最低总代价/,
      /mediumMaze[^。]*默认后继顺序[^。]*DFS[^。]*130 步[^。]*BFS[^。]*68 步/,
      /Q8[^。]*吃完所有豆子[^。]*允许次优/
    ] : [
      /DFS[^.]*legal[^.]*reach the goal[^.]*path cost/,
      /BFS[^.]*equal step costs[^.]*fewest steps/,
      /UCS[^.]*nonnegative[^.]*minimum total cost/,
      /A\*[^.]*consistent heuristic[^.]*minimum total cost/,
      /mediumMaze[^.]*default successor order[^.]*DFS[^.]*130 steps[^.]*BFS[^.]*68 steps/,
      /Q8[^\n]*clears all dots[^\n]*allows suboptimal/
    ]) assert.match(check, pattern)
    assert.doesNotMatch(check, /verify path legality and optimality|验证路径合法性与最优性/)
  })

  test(`CS188 Project 5 covers all graded work and separates self-study outputs (${locale})`, async () => {
    const { course } = await loadCourse(locale, 'artificial-intelligence/CS188')
    const sections = course.content.split(/(?=^#{2,3} )/m)
    const project = sections.find(section => /^### Project 5[:：]/.test(section)) ?? ''
    const week = sections.find(section => /^### (?:Week 7:|第 7 周：)/.test(section)) ?? ''
    const tasks = locale === 'zh'
      ? [/Q2[^\n]*非线性回归/, /Q5[^\n]*卷积/, /Q6[^\n]*因果掩码/]
      : [/Q2[^\n]*nonlinear regression/i, /Q5[^\n]*convolution/i, /Q6[^\n]*causal mask/i]
    const steps = project.match(/(?:Steps and output:|步骤与产出：)[^\n]*/)?.[0] ?? ''
    const practice = week.match(/(?:Practice:|练习：)[^\n]*/)?.[0] ?? ''
    assert.deepEqual(tasks.flatMap(task => [
      ...(!task.test(steps) ? [`Project steps missing ${task}`] : []),
      ...(!task.test(practice) ? [`Week 7 practice missing ${task}`] : [])
    ]), [])
    for (const line of [
      project.match(/(?:Check:|检查方法：)[^\n]*/)?.[0] ?? '',
      week.match(/(?:Checkable output:|可检查产出：)[^\n]*/)?.[0] ?? ''
    ]) {
      assert.match(line, /`python autograder\.py --no-graphics`/)
    }
    const submission = project.match(/(?:Official submission:|正式提交：)[^\n]*/)?.[0] ?? ''
    assert.match(submission, /`models\.py`[^\n]*`train\.py`[^\n]*`losses\.py`/)
    assert.match(submission, locale === 'zh' ? /Gradescope[^\n]*个人[^\n]*Q8/ : /Gradescope[^\n]*Q8[^\n]*individually/)
    assert.match(week, locale === 'zh' ? /可检查产出[^\n]*Q8/ : /Checkable output[^\n]*Q8/)
    for (const section of [project, week]) {
      assert.match(section, locale === 'zh' ? /自学补充[^\n]*准确率报告/ : /Optional self-study[^\n]*accuracy report/)
    }
  })

  test(`CS50 Project 0 distinguishes local checks from optional official checks (${locale})`, async () => {
    const { course } = await loadCourse(locale, 'artificial-intelligence/CS50')
    const sections = course.content.split(/(?=^#{2,3} )/m)
    const projects = sections.find(section => /^## (?:Projects and Assessments|编程项目与考核)/.test(section)) ?? ''
    const project = sections.find(section => /^### Project 0[:：]/.test(section)) ?? ''
    const week = sections.find(section => /^### (?:Week 0:|第 0 周：)/.test(section)) ?? ''
    const steps = project.match(/(?:Steps and output:|步骤与产出：)[^\n]*/)?.[0] ?? ''
    const check = project.match(/(?:Check:|检查方法：)[^\n]*/)?.[0] ?? ''
    const output = week.match(/(?:Checkable output:|可检查产出：)[^\n]*/)?.[0] ?? ''
    assert.match(steps, /Degrees[^\n]*`python degrees\.py large`/)
    assert.match(steps, /Tic-Tac-Toe[^\n]*`tictactoe\.py`[^\n]*(?:minimax|极小极大)/)
    assert.match(check, locale === 'zh'
      ? /本地[^\n]*`python degrees\.py small`[^\n]*最短路径[^\n]*`python runner\.py`[^\n]*自带的图形界面[^\n]*对弈/
      : /Locally[^\n]*`python degrees\.py small`[^\n]*shortest paths[^\n]*`python runner\.py`[^\n]*provided graphical interface[^\n]*play/)
    assert.match(check, locale === 'zh'
      ? /可选的官方检查[^\n]*另行安装 check50[^\n]*`check50 ai50\/projects\/2024\/x\/degrees`[^\n]*`check50 ai50\/projects\/2024\/x\/tictactoe`/
      : /optional official checks[^\n]*install check50 separately[^\n]*`check50 ai50\/projects\/2024\/x\/degrees`[^\n]*`check50 ai50\/projects\/2024\/x\/tictactoe`/)
    assert.match(output, locale === 'zh' ? /演员路径[^\n]*记录[^\n]*Tic-Tac-Toe[^\n]*对弈记录/ : /actor path[^\n]*record[^\n]*Tic-Tac-Toe/)
    assert.doesNotMatch(project, /two working programs with command-line interfaces|两个可运行的命令行程序/)
    assert.doesNotMatch(projects + check + output, /Each project includes[^\n]*and tests|每个项目都提供[^\n]*与测试|provided tests|pass(?:ing)? project tests|自带测试|项目测试/)
  })

  test(`CS50 Crossword distinguishes the local run from optional check50 (${locale})`, async () => {
    const { course } = await loadCourse(locale, 'artificial-intelligence/CS50')
    const project = course.content.split(/(?=^#{2,3} )/m).find(section => /^### Project 3[:：]/.test(section)) ?? ''
    const check = project.match(/(?:Check:|检查方法：)[^\n]*/)?.[0] ?? ''
    assert.match(check, /\x60python generate\.py data\/structure1\.txt data\/words1\.txt\x60/)
    assert.match(check, locale === 'zh'
      ? /另行安装[^\n]*\x60check50 ai50\/projects\/2024\/x\/crossword\x60/
      : /\x60check50 ai50\/projects\/2024\/x\/crossword\x60[^\n]*after installing check50 separately/)
    assert.doesNotMatch(check, /the provided tests|自带测试/)
  })

  test(`CS50 Traffic lists the official experiment record in the project and weekly plan (${locale})`, async () => {
    const { course } = await loadCourse(locale, 'artificial-intelligence/CS50')
    const sections = course.content.split(/(?=^#{2,3} )/m)
    const project = sections.find(section => /^### Project 5[:：]/.test(section)) || ''
    const week = sections.find(section => /^### (?:Week 5:|第 5 周：)/.test(section)) || ''
    assert.match(project, locale === 'zh' ? /步骤与产出[^\n]*`README\.md`[^\n]*尝试[^\n]*效果[^\n]*观察/ : /Steps and output[^\n]*`README\.md`[^\n]*tried[^\n]*worked[^\n]*observations/)
    assert.match(project, /(?:Check:|检查方法：)[^\n]*`README\.md`/)
    assert.match(week, /(?:Checkable output:|可检查产出：)[^\n]*`README\.md`/)
    assert.match(project, locale === 'zh' ? /自学补充[^\n]*曲线/ : /Optional self-study[^\n]*curves/)
  })

  test(`CS50 Attention lists diagrams and the required analysis in the project and weekly plan (${locale})`, async () => {
    const { course } = await loadCourse(locale, 'artificial-intelligence/CS50')
    const sections = course.content.split(/(?=^#{2,3} )/m)
    const project = sections.find(section => /^### Project 6[:：]/.test(section)) || ''
    const week = sections.find(section => /^### (?:Week 6:|第 6 周：)/.test(section)) || ''
    assert.match(project, locale === 'zh' ? /步骤与产出[^\n]*每层[^\n]*注意力图[^\n]*`analysis\.md`/ : /Steps and output[^\n]*attention diagrams?[^\n]*every head[^\n]*every layer[^\n]*`analysis\.md`/)
    for (const line of [project.match(/(?:Check:|检查方法：)[^\n]*/)?.[0], week.match(/(?:Checkable output:|可检查产出：)[^\n]*/)?.[0]]) {
      assert.ok(line)
      assert.match(line, /`analysis\.md`/)
      assert.match(line, locale === 'zh' ? /至少两个注意力头[^\n]*每(?:个注意力)?头至少两个例句/ : /at least two attention heads[^\n]*at least two example sentences per head/)
    }
  })
}

for (const locale of ['en', 'zh'] as const) {
  test(`Data 200 grading accounts for ungraded discussions and totals 100% (${locale})`, async () => {
    const { course } = await loadCourse(locale, 'data-science/Data100')
    const grading = course.content.match(/^-.+\bData 200[^\n]*/m)?.[0].split('Data 200')[1] ?? ''
    if (locale === 'zh') {
      assert.match(grading, /讨论不计分/)
      assert.match(grading, /Quizterm 各占 10%/)
      assert.match(grading, /期末项目占 20%/)
      assert.match(grading, /期末考试仍占 30%/)
      assert.match(grading, /合计 100%/)
    } else {
      assert.match(grading, /discussions do not count/)
      assert.match(grading, /each Quizterm counts 10%/)
      assert.match(grading, /Graduate Final Project counts 20%/)
      assert.match(grading, /final exam still counts 30%/)
      assert.match(grading, /total of 100%/)
    }
  })
}

test('Chinese CS229M uses the multi-armed bandit term in the syllabus and Week 7', async () => {
  const { course } = await loadCourse('zh', 'advanced-machine-learning/CS229M')
  const topic = course.content.match(/^- [^\n]+\/在线学习（时间允许时）。$/m)?.[0]
  const week = course.content.match(/^### 第 7 周：[^\n]+$/m)?.[0]
  assert.deepEqual([topic, week], ['- 多臂老虎机/在线学习（时间允许时）。', '### 第 7 周：多臂老虎机与在线学习'])
})

for (const locale of ['en', 'zh'] as const) {
  test(`CS229M distinguishes the official coursework from self-study (${locale})`, async () => {
    const { course } = await loadCourse(locale, 'advanced-machine-learning/CS229M')
    const sections = course.content.split(/(?=^#{2,3} )/m)
    const assignments = sections.find(section => /^## (?:Assignments and Practice Work|作业与练习)/.test(section)) ?? ''
    const week = sections.find(section => /^### (?:Week 8:|第 8 周：)/.test(section)) ?? ''
    const isZh = locale === 'zh'
    assert.match(assignments, isZh ? /作业占总评 50%[^\n]*论文评阅或项目占 50%/ : /Homework counts for 50%[^\n]*paper review or project counts for 50%/)
    for (const section of [assignments, week]) {
      assert.match(section, isZh ? /两篇同主题论文[^\n]*最多 8 页/ : /two papers on the same topic[^\n]*at most 8 pages/)
      assert.match(section, isZh ? /一篇论文[^\n]*同主题小项目[^\n]*一份 8 页报告/ : /one paper[^\n]*mini-project on the same topic[^\n]*single 8-page report/)
    }
    assert.match(assignments, isZh
      ? /完成判据[^\n]*主要结果[^\n]*例子[^\n]*意义[^\n]*后续方向/
      : /Completion check[^\n]*main results[^\n]*examples[^\n]*significance[^\n]*future work/)
    assert.match(assignments, isZh ? /易错点[^\n]*只复述/ : /Pitfalls[^\n]*only summarizing/)
    assert.match(assignments, isZh ? /选课学生[^\n]*Ed[^\n]*Gradescope/ : /enrolled students[^\n]*Ed[^\n]*Gradescope/)
    assert.match(course.content, /https:\/\/docs\.google\.com\/document\/d\/1fQZOsMzsIjdFOmq34Yv2w1Feq0HkNJP3JKx7f4vQgHE\/export\?format=txt/)
    assert.match(course.content, isZh ? /### 自拟理论项目（非官方作业）/ : /### Suggested Self-Study Theory Project \(Not an Official Assignment\)/)
  })
}

test('Chinese Data 100 Project B warns against LLM use outside explicitly permitted sections', async () => {
  const { course } = await loadCourse('zh', 'data-science/Data100')
  const project = course.content.split(/(?=^#{2,3} )/m).find(section => /^### Project B：/.test(section)) ?? ''
  assert.match(project, /易错点[^\n]*在未明确允许的章节使用 LLM/)
  assert.doesNotMatch(project, /在禁止章节外使用 LLM/)
})

for (const locale of ['en', 'zh'] as const) {
  test(`Data 100 A1 separates the plot sketch from notebook submission (${locale})`, async () => {
    const { course } = await loadCourse(locale, 'data-science/Data100')
    const sections = course.content.split(/(?=^#{2,3} )/m)
    const workflow = sections.find(section => /^## (?:Projects and Assignments|项目与作业)/.test(section)) ?? ''
    const project = sections.find(section => /^### Project A1[:：]/.test(section)) ?? ''
    assert.match(workflow, /ZIP[^\n]*Pensive[^\n]*Coding/)
    assert.match(workflow, locale === 'zh' ? /Pensive 自动提交的书面答案 PDF/ : /Pensive also submitted the written-answer PDF/)
    assert.match(project, /`q1bii`[^\n]*`q1cii`[^\n]*PDF[^\n]*Project A1 Plot Sketch/)
  })
  test(`Data 100 A2 sends the q5f CSV to Pensive for test RMSE (${locale})`, async () => {
    const { course } = await loadCourse(locale, 'data-science/Data100')
    const project = course.content.split(/(?=^#{2,3} )/m).find(section => /^### Project A2[:：]/.test(section)) ?? ''
    assert.match(project, /`q5f`[^\n]*CSV[^\n]*Project A2 Test Set Predictions/)
    assert.match(project, locale === 'zh' ? /本地[^\n]*交叉验证[^\n]*测试集 RMSE 只能[^\n]*Pensive/ : /locally[^\n]*cross-validation[^\n]*test-set RMSE is available only through Pensive/)
  })
  test(`Data 100 B submits q8b separately and lists it in Week 12 (${locale})`, async () => {
    const { course } = await loadCourse(locale, 'data-science/Data100')
    const sections = course.content.split(/(?=^#{2,3} )/m)
    const project = sections.find(section => /^### Project B[:：]/.test(section)) ?? ''
    const week = sections.find(section => /^### (?:Week 12:|第 12 周：)/.test(section)) ?? ''
    for (const section of [project, week]) {
      assert.match(section, /`q8b`[^\n]*CSV[^\n]*Project B Test Set Predictions/)
    }
    assert.match(project, locale === 'zh' ? /本地[^\n]*交叉验证[^\n]*测试集准确率只能[^\n]*Pensive/ : /locally[^\n]*cross-validation[^\n]*test-set accuracy is available only through Pensive/)
  })
  test(`Data 100 B trains only logistic regression (${locale})`, async () => {
    const { course } = await loadCourse(locale, 'data-science/Data100')
    const project = course.content.split(/(?=^#{2,3} )/m).find(section => /^### Project B[:：]/.test(section)) ?? ''
    assert.match(project, locale === 'zh' ? /步骤与产出[^\n]*只允许训练逻辑回归/ : /Steps and output[^\n]*train only logistic regression/i)
  })
  test(`CS229 Weeks 1 and 6 have outputs that can be completed with the public notes (${locale})`, async () => {
    const { course } = await loadCourse(locale, 'machine-learning/CS229')
    const sections = course.content.split(/(?=^#{2,3} )/m)
    for (const [week, evidence] of [[1, /(?:agree within tolerance[^\n]*learning-curve plot|容差[^\n]*学习曲线)/], [6, /(?:underfitting-to-overfitting[^\n]*proof sketch|欠拟合[^\n]*证明提纲)/]] as const) {
      const section = sections.find(section => section.startsWith(locale === 'zh' ? `### 第 ${week} 周：` : `### Week ${week}:`)) ?? ''
      const output = section.match(/(?:Checkable output:|可检查产出：)[^\n]*/)?.[0] ?? ''
      assert.match(output, evidence)
      assert.doesNotMatch(output, /chapter(?:'s)?[^\n]*exercises?|该章[^\n]*(?:概念题|习题)/)
    }
  })
  test(`STAT8201 scope explains questions grounded in the archived readings (${locale})`, async () => {
    const { course } = await loadCourse(locale, 'advanced-machine-learning/STAT8201')
    const scope = course.content.split(/(?=^## )/m).find(section => /^## (?:Course Scope and Format|课程范围与形式)/.test(section)) ?? ''
    const opening = scope.trim().split('\n\n')[1] ?? ''
    assert.doesNotMatch(opening, /interpretable representations and quantified uncertainty|可解释表示与不确定性量化/)
    assert.match(opening, locale === 'zh' ? /Johnson[^\n]*Gulrajani/ : /Kingma and Welling[^\n]*Goodfellow/)
    assert.match(opening, locale === 'zh' ? /隐变量[^\n]*不确定性[？?][^\n]*梯度惩罚[^\n]*[？?]/ : /uncertainty[^\n]*latent variables[^\n]*judge a GAN[^\n]*\?/)
    assert.match(course.content, /web\.archive\.org\/web\/20250116194940\//)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test(`advanced machine learning roadmap points to AoS Chapter 9 for parametric inference (${locale})`, async () => {
    const { course } = await loadCourse(locale, 'advanced-machine-learning/roadmap')
    const chapter = locale === 'zh' ? /AoS 第 (\d+) 章（Parametric Inference）/ : /AoS Chapter (\d+) \(Parametric Inference\)/
    assert.equal(course.content.match(chapter)?.[1], '9')
  })
}

for (const sentenceFragment of [
  'Models, Statistical Inference, and Learning as a basic introduction.',
  'Chapter 11 (Bayesian Inference) can also serve as references.',
]) {
  test(`English advanced machine learning roadmap rephrases the upstream passage containing “${sentenceFragment}”`, async () => {
    const { course } = await loadCourse('en', 'advanced-machine-learning/roadmap')
    assert.ok(!course.content.includes(sentenceFragment))
  })
}

test('advanced machine learning roadmap keeps author attribution, check date and reading order', async () => {
  for (const locale of ['en', 'zh'] as const) {
    const { course } = await loadCourse(locale, 'advanced-machine-learning/roadmap')
    const seo = getCourseSeo(course, locale)
    assert.ok([...seo.description].length <= 158)
    assert.match(seo.description, /[.!?。！？]$/)
    assert.doesNotMatch(seo.description, /\.\.\.|…/)
    assert.match(course.content, /\[Yao Fu\]\(https:\/\/franxyao\.github\.io\/\)/)
    assert.match(course.content, /2026-12-21/)
    assert.doesNotMatch(course.content, locale === 'zh' ? /我|咱|笔者|本人|亲测/ : /\b(?:I|me|my|mine|we|us|our|ours)\b/)
    const markers = locale === 'zh'
      ? ['AoS 第 6 章', 'PRML 第 10、11 章', 'AoS 第 24 章', 'PRML 第 13 章', 'PRML 第 8 章', 'CMU 10-708']
      : ['AoS Chapter 6', 'PRML Chapters 10 and 11', 'AoS Chapter 24', 'PRML Chapter 13', 'PRML Chapter 8', 'CMU 10-708']
    let position = -1
    for (const marker of markers) {
      const next = course.content.indexOf(marker, position + 1)
      assert.ok(next > position, `${locale} reading order marker: ${marker}`)
      position = next
    }
  }
})

test('English-only guide dates do not bump the Chinese sitemap entry', async () => {
  const entries = new Map(sitemap().map(entry => [entry.url, entry]))
  const zhRevision = revisions['zh/machine-learning/CS189.md']?.lastModified
  const zhEntry = entries.get('https://www.cs61bbeyond.com/zh/course/machine-learning/CS189')
  assert.equal(zhEntry?.lastModified, zhRevision ? new Date(zhRevision).toISOString() : undefined)
  const enEntry = entries.get('https://www.cs61bbeyond.com/course/machine-learning/CS189')
  assert.ok(Date.parse(String(enEntry?.lastModified)) >= Date.parse('2026-12-17'))
})

test('Berkeley LLM Agents and CMU 11-664 expose both language revision dates in the sitemap', () => {
  const entries = new Map(sitemap().map(entry => [entry.url, entry]))
  for (const course of ['Berkeley-LLM-Agents', 'CMU11-664'] as const) {
    const coursePath = `large-language-models/${course}`
    for (const locale of ['en', 'zh'] as const) {
      const file = `${locale}/${coursePath}.md` as keyof typeof revisions
      const revision: { lastModified?: string } = revisions[file]
      const url = absoluteUrl(localizedPath(locale, `/course/${coursePath}`))
      const date = revision.lastModified
      assert.ok(date && Date.parse(date) > 0, `Missing revision date for ${file}`)
      assert.equal(entries.get(url)?.lastModified, date, url)
    }
  }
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
      assert.deepEqual(metadata.title, { absolute: seo.title }, `${label}: page title`)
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
      assert.deepEqual(metadata.title, { absolute: seo.title }, `${label}: page title`)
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

const sjtuCoursePath = 'compilers/SJTU-Compilers'
const sjtuLanguageFacts = {
  en: 'C (textbook examples), with no restriction on the 2026 lab implementation language',
  zh: 'C（教材示例），2026 年实验实现语言不限'
}

for (const locale of ['en', 'zh'] as const) {
  test(`SJTU distinguishes the textbook's C examples from the 2026 lab language choice (${locale})`, async () => {
    const { course, facts } = await loadCourse(locale, sjtuCoursePath)
    const language = sjtuLanguageFacts[locale]
    assert.equal(course.programmingLanguage, language)
    assert.equal(factSheetRows(course, facts, locale).find(row => row.label === (locale === 'zh' ? '编程语言' : 'Language'))?.value, language)
    const html = await markdownToHTML(course.content, { locale, coursePath: sjtuCoursePath }, { removeFirstHeading: true })
    assert.ok(html.includes(`<li>${locale === 'zh' ? '编程语言：' : 'Programming Language: '}${language}</li>`))
  })
}

test('SJTU search index preserves the textbook and lab language distinction', () => {
  assert.equal(searchIndex.find(entry => entry.path === sjtuCoursePath)?.programmingLanguage, sjtuLanguageFacts.en)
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
  test(`CS143 distinguishes restricted course tools from account-free self-tests (${locale})`, async () => {
    const coursePath = 'compilers/CS143'
    const { course } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(course.content, { locale, coursePath }, { removeFirstHeading: true })
    const pa1 = html.split('\n').find(line => line.startsWith('<li><strong>PA1 ')) || ''
    const pa4 = html.split('\n').find(line => line.startsWith('<li><strong>PA4 ')) || ''
    const week1 = html.split(/<h4[^>]*>(?:Week 1|第 1 周)[^<]*<\/h4>/)[1]?.split('<h4')[0] || ''
    const week8 = html.split(/<h4[^>]*>(?:Week 8|第 8 周)[^<]*<\/h4>/)[1]?.split('<h4')[0] || ''
    const guide = courseGuides[coursePath][locale]
    assert.ok(guide, `${locale}: CS143 study guide exists`)

    assert.match(pa1, locale === 'zh'
      ? /有课程权限[^。]*<code>myth<\/code>[^。]*<code>pa_fetch<\/code>[^。]*<code>make lexer<\/code>[^。]*课程参考 lexer/
      : /with course access[^.]*<code>myth<\/code>[^.]*<code>pa_fetch<\/code>[^.]*<code>make lexer<\/code>[^.]*course reference lexer/i)
    assert.match(pa4, locale === 'zh'
      ? /<code>mycoolc<\/code> 默认接入课程参考前端[^。]*有课程权限/
      : /official <code>mycoolc<\/code> uses the course reference front end by default[^.]*course access/)
    assert.match(week1, locale === 'zh'
      ? /无账号时[^。]*按公开规范手列期望 token[^。]*对照自写扫描器输出[^。]*记录为自测/
      : /without an account[^.]*list expected tokens and error classes[^.]*compare a self-written scanner[^.]*record the result as a self-test/i)
    assert.match(week8, locale === 'zh'
      ? /无课程账号时[^。]*自写前端[和与]代码生成器[^。]*生成汇编[^。]*本地 SPIM[^。]*预期输出[^。]*记录为自测/
      : /without an account[^.]*implement your own front end and code generator[^.]*generate assembly[^.]*local SPIM[^.]*expected results[^.]*recording the work as self-tests/i)

    assert.match(guide.steps[0], locale === 'zh'
      ? /有课程权限[^。]*myth[^。]*pa_fetch[^。]*make lexer[^。]*课程参考 lexer/
      : /with course access[^.]*myth[^.]*pa_fetch[^.]*make lexer[^.]*course reference lexer/i)
    assert.match(guide.steps[0], locale === 'zh'
      ? /无权限[^。]*期望 token[^。]*自写扫描器[^。]*自测/
      : /without access[^.]*expected tokens[^.]*self-written scanner[^.]*self-test/i)
    assert.match(guide.steps[3], locale === 'zh'
      ? /有课程权限[^。]*myth[^。]*pa_fetch[^。]*mycoolc[^。]*课程参考前端/
      : /with course access[^.]*myth[^.]*pa_fetch[^.]*mycoolc[^.]*course reference front end/i)
    assert.match(guide.steps[3], locale === 'zh'
      ? /无权限[^。]*自写前端[^。]*代码生成器[^。]*独立汇编[^。]*本地 SPIM/ : /without access[^.]*self-contained front end[^.]*code generator[^.]*standalone assembly[^.]*local SPIM/i)
    assert.match(guide.steps[3], /out_int\(1 \+ 2\).*3/)
    assert.match(guide.steps[3], /(?:self-test|自测)/i)
  })
}

test('CS143 separates lecture entries from downloadable handouts', async () => {
  const coursePath = 'compilers/CS143'
  const { course } = await loadCourse('zh', coursePath)
  const html = await markdownToHTML(course.content, { locale: 'zh', coursePath }, { removeFirstHeading: true })
  const overview = html.split('\n').find(line => line.includes('公开课程主页列出')) || ''
  assert.match(overview, /18 个讲次，其中 17 个链接到课件 PDF/)
  assert.match(overview, /第 18 讲 JIT Compilers and Fast Compilation 仅列标题，没有可下载课件/)
})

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
  test(`NJU Compilers explains which labs require reports (${locale})`, async () => {
    const coursePath = 'compilers/NJU-Compilers'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath }, { removeFirstHeading: true })
    const assessment = html.split('\n').find(line => /^(?:<p>2024 评分构成|<p>Assessment in the 2024 edition)/.test(line)) || ''
    const git = html.split('\n').find(line => /<strong>(?:Skipping Git and Makefile|忽略 Git 与 Makefile)/.test(line)) || ''

    assert.doesNotMatch(assessment, /部分实验包含实验报告分数|Lab reports may account for part of an experiment's score/)
    assert.match(assessment, locale === 'zh'
      ? /L0 不计入总分，选做时按手册提交 PDF 实验报告。L1–L8 均无需提交实验报告/
      : /L0 does not count toward the overall grade\. If you attempt it, submit the PDF report specified in the manual\. L1–L8 require no lab reports/)
    assert.match(git, /Makefile/)
    assert.doesNotMatch(git, /报告|reports?/i)
  })

  test(`NJU Compilers documents archive submission and the L0 stdout check (${locale})`, async () => {
    const coursePath = 'compilers/NJU-Compilers'
    const { course } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(course.content, { locale, coursePath }, { removeFirstHeading: true })
    const git = html.split('\n').find(line => /<strong>(?:Git and submission|Git discipline|Git 规范)/.test(line)) || ''
    const lab0 = html.split('\n').find(line => line.startsWith('<li><strong>L0')) || ''
    assert.doesNotMatch(git, /pulls the repository|拉取仓库/)
    assert.match(git, /<code>lab0<\/code>.*<code>lab1<\/code>/)
    assert.match(git, locale === 'zh' ? /保留编译时自动生成的 Git 提交记录/ : /preserve the Git commits created automatically during compilation/)
    assert.match(git, locale === 'zh'
      ? /<code>make submit<\/code>.*打包并自动上传.*手动上传 <code>submit\.zip<\/code>/
      : /<code>make submit<\/code>.*package and automatically upload.*manually upload <code>submit\.zip<\/code>/)
    assert.match(lab0, locale === 'zh'
      ? /<code>src\/Main\.java<\/code>.*从命令行参数读取文件路径.*原样输出到.*<code>stdout<\/code>/
      : /<code>src\/Main\.java<\/code>.*file path from the command line.*unchanged to <code>stdout<\/code>/)
    assert.match(lab0, /<code>make run FILEPATH=hello\.txt<\/code>.*<code>cat hello\.txt<\/code>/)
    assert.match(lab0, locale === 'zh' ? /多余的换行/ : /extra newline/)
  })

  test(`NJU Compilers separates graded submissions from post-deadline practice (${locale})`, async () => {
    const coursePath = 'compilers/NJU-Compilers'
    const { course } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(course.content, { locale, coursePath }, { removeFirstHeading: true })
    const lines = html.split('\n')
    const git = lines.find(line => /<strong>(?:Git and submission|Git 规范)/.test(line)) || ''
    const extension = lines.find(line => /<strong>(?:Graded extensions|延期计分)/.test(line)) || ''
    const practice = lines.find(line => /<strong>(?:Self-testing after the deadline|截止后自测)/.test(line)) || ''
    const lab0 = lines.find(line => line.startsWith('<li><strong>L0')) || ''
    const week10 = html.split(/<h4[^>]*>(?:Week 10:|第 10 周：)/)[1]?.split('</ul>')[0] || ''

    assert.match(git, locale === 'zh' ? /正常提交在截止前.*常规作业/ : /Before the deadline.*regular assignment/)
    assert.match(extension, locale === 'zh' ? /申请延期.*72 小时.*70%/ : /request an extension.*72 hours.*70%/)
    assert.match(practice, locale === 'zh'
      ? /有 OJ 账号.*<code>lab2-copy<\/code> 分支.*同名作业/
      : /OJ account.*assignment of the same name.*<code>lab2-copy<\/code> branch.*<code>lab2-copy<\/code> assignment/)
    assert.match(lab0, locale === 'zh' ? /按上文分流.*截止后自测.*本地/ : /submission routes above.*after the deadline.*local/)
    assert.match(week10, locale === 'zh' ? /切到对应的 <code>copy<\/code> 分支.*同名作业/ : /switch to the corresponding <code>copy<\/code> branch.*matching assignment/)
    assert.match(week10, locale === 'zh' ? /无账号时记录本地自测结果/ : /local test results if no OJ account is available/)
  })

  test(`NJU Compilers L4 covers both IR checks (${locale})`, async () => {
    const coursePath = 'compilers/NJU-Compilers'
    const { course } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(course.content, { locale, coursePath }, { removeFirstHeading: true })
    const lab4 = html.split('\n').find(line => line.startsWith('<li><strong>L4')) || ''
    const week5 = html.split(/<h4[^>]*>(?:Week 5:|第 5 周：)/)[1]?.split('</ul>')[0] || ''
    assert.match(lab4, /Part 1.*mainEntry.*ModuleID.*source_filename/)
    assert.match(lab4, locale === 'zh'
      ? /Part 1.*匹配样例.*第三行空行.*Part 2.*局部与全局变量.*<code>const int<\/code>.*声明.*使用.*赋值/
      : /Part 1.*[Mm]atch the sample.*blank third line.*Part 2.*local and global variables.*<code>const int<\/code>.*declarations.*uses.*assignments/)
    assert.match(lab4, /<code>return a \+ g_var<\/code>/)
    assert.match(week5, locale === 'zh' ? /局部与全局变量.*常量/ : /local and global variables.*constants/)
    assert.match(week5, locale === 'zh'
      ? /Part 1.*格式匹配样例.*Part 2.*return a \+ g_var.*返回 3/
      : /Part 1.*format matches the sample.*Part 2.*including 3 for the.*return a \+ g_var/)
  })

  test(`NJU Compilers L6 uses the L4 subset and requires linear scan (${locale})`, async () => {
    const coursePath = 'compilers/NJU-Compilers'
    const { course } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(course.content, { locale, coursePath }, { removeFirstHeading: true })
    const lab6 = html.split('\n').find(line => line.startsWith('<li><strong>L6')) || ''
    const week7 = html.split(/<h4[^>]*>(?:Week 7:|第 7 周：)/)[1]?.split('</ul>')[0] || ''
    const week8 = html.split(/<h4[^>]*>(?:Week 8:|第 8 周：)/)[1]?.split('</ul>')[0] || ''
    assert.match(lab6, locale === 'zh'
      ? /输入限于 L4.*Part 1.*main.*表达式.*Part 2.*局部与全局变量.*Part 3.*必须实现线性扫描/
      : /inputs are limited to the L4 subset.*Part 1.*main.*expressions.*Part 2.*local and global variables.*Part 3 requires linear scan/)
    assert.match(week7, locale === 'zh'
      ? /Part 1.*main.*表达式.*Part 2.*局部与全局变量/
      : /main.*expressions.*Part 1.*local and global variables.*Part 2/)
    assert.match(week7, /RARS.*(?:Part 1 和 Part 2|Parts 1 and 2)/)
    assert.match(week8, locale === 'zh' ? /Part 3.*线性扫描/ : /Part 3.*linear scan/)
    assert.match(week8, /RARS.*load\/store|load\/store.*RARS/)
  })

  test(`NJU Compilers specifies L7 checker output in the lab and Week 9 (${locale})`, async () => {
    const coursePath = 'compilers/NJU-Compilers'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath }, { removeFirstHeading: true })
    const lab7 = html.split('\n').find(line => line.startsWith('<li><strong>L7')) || ''
    const week9 = html.split(/<h4[^>]*>(?:Week 9:|第 9 周：)/)[1]?.split('</ul>')[0] || ''
    const output = week9.split('\n').find(line => /<strong>(?:Checkable output|可检查产出)/.test(line)) || ''

    for (const section of [lab7, output]) {
      assert.match(section, locale === 'zh' ? /无语义错误的.*无任何输出/ : /inputs? without semantic errors.*no output/i)
      assert.match(section, /<code>stderr<\/code>/)
      assert.match(section, locale === 'zh'
        ? /<code>Error type 12 at Line 20<\/code> 一次.*<code>Error type 16 at Line 43<\/code> 三次/
        : /one <code>Error type 12 at Line 20<\/code>.*three <code>Error type 16 at Line 43<\/code>/)
      assert.doesNotMatch(section, /No semantic errors in the program!/)
    }
  })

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
  test(`CS420 AST printing produces C that parses to an equivalent AST (${locale})`, async () => {
    const coursePath = 'compilers/CS420'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath }, { removeFirstHeading: true })
    const stage = html.match(/<li><strong>(?:AST printing:|AST 打印：)<\/strong>[^\n]*/)?.[0] || ''
    const week = html.split(/<h4[^>]*>(?:Week 1:|第 1 周：)/)[1]?.split('</ul>')[0] || ''

    assert.match(stage, locale === 'zh' ? /已有 AST.*合法 C 源码/ : /valid C source code from the existing AST/)
    assert.match(stage, /<code>-p<\/code>\/<code>--print<\/code>/)
    assert.match(stage, /<code>temp\.c<\/code>/)
    assert.match(week, /<code>fibonacci\.c<\/code>/)
    for (const section of [stage, week]) {
      assert.match(section, locale === 'zh' ? /重新解析[^。.]*等价的 AST/ : /repars\w*[^.]*equivalent AST/)
      assert.match(section, /<code>test_examples_write_c<\/code>/)
    }
    assert.match(week, locale === 'zh' ? /可检查产出：[\s\S]*两个示例程序的 C 源码/ : /Checkable output:[\s\S]*C source code for two example programs/)
  })

  test(`CS420 checks IR optimization before full backend validation (${locale})`, async () => {
    const coursePath = 'compilers/CS420'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath }, { removeFirstHeading: true })
    const optimization = html.match(/<li><strong>(?:IR optimization — GVN and dead-code elimination:|GVN 与死代码消除：)<\/strong>[^\n]*/)?.[0] || ''
    const backend = html.match(/<li><strong>(?:RISC-V assembly generation:|RISC-V 汇编生成：)<\/strong>[^\n]*/)?.[0] || ''
    const week9 = html.split(/<h4[^>]*>(?:Week 9:|第 9 周：)/)[1]?.split('</ul>')[0] || ''

    assert.match(optimization, /<code>-O<\/code>/)
    assert.doesNotMatch(optimization, /end.to.end|端到端|Csmith/i)
    for (const suite of ['gvn', 'deadcode', 'optimize']) {
      assert.ok(optimization.includes(`<code>test_examples_${suite}</code>`), `Missing ${suite} test in the optimization step`)
    }
    assert.match(backend, /QEMU/)
    assert.match(backend, /<code>test_examples_end_to_end<\/code>/)
    assert.match(week9, /<code>test_examples_end_to_end<\/code>/)
    assert.match(week9, locale === 'zh' ? /端到端测试通过.*递归与内存访问/ : /End-to-end tests pass.*recursion and memory operations/)
  })

  test(`CS242 distinguishes public Fall 2026 lecture PDFs from restricted coursework (${locale})`, async () => {
    const coursePath = 'programming-languages-design/CS242'
    const { course } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(course.content, { locale, coursePath }, { removeFirstHeading: true })
    const overview = html.split(/<h3[^>]*>(?:Overview|课程概况)<\/h3>/)[1]?.split('<h3')[0] || ''

    assert.match(overview, /href="https:\/\/web\.stanford\.edu\/class\/cs242\/materials\.html"/)
    assert.match(overview, locale === 'zh'
      ? /18 份讲义和 1 份 Haskell 笔记.*无需登录/
      : /18 lecture PDFs and one Haskell notes PDF without signing in/)
    assert.match(overview, /href="https:\/\/web\.stanford\.edu\/class\/cs242\/materials\/lectures\/lecture08\.pdf"[^>]*>[^<]*Continuations/)
    assert.match(overview, locale === 'zh'
      ? /2026 秋季作业说明和课堂录像通过 Canvas 提供.*需要课程权限/
      : /Fall 2026 assignment handouts and lecture recordings are available through Canvas with course access/)
    assert.match(html, /href="https:\/\/stanford-cs242\.github\.io\/f19\/assignments\/"[^>]*>/)
    assert.match(html, locale === 'zh' ? /2019 秋季的八次作业和期末项目均公开/ : /Fall 2019 sequence is public and can still be used as a complete study path/)
  })

  test(`CS242 Week 10 follows the four Fall 2019 final options (${locale})`, async () => {
    const coursePath = 'programming-languages-design/CS242'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath }, { removeFirstHeading: true })
    const week10 = html.split(/<h4[^>]*>(?:Week 10:|第 10 周：)/)[1]?.split('</ul>')[0] || ''
    const topic = week10.split('\n').find(line => /<strong>(?:Topic|主题)/.test(line)) || ''
    const output = week10.split('\n').find(line => /<strong>(?:Checkable output|可检查产出)/.test(line)) || ''

    assert.doesNotMatch(week10, /\bAgda\b/)
    assert.match(topic, locale === 'zh' ? /2019 秋季.*四.*方向/ : /four Fall 2019 final projects/)
    assert.deepEqual(topic.match(/\b(?:Lean|RLU|NFStar|DLang)\b/g)?.sort(), ['DLang', 'Lean', 'NFStar', 'RLU'])
    assert.match(output, locale === 'zh'
      ? /按上文项目清单.*所选期末方向的交付物.*可复现的检查结果/
      : /selected final option's deliverables from the checklist above and reproducible checks/)
  })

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

const deepLearningAndSystemsPaths = [
  'deep-learning/CS224n', 'deep-learning/CS224w', 'deep-learning/CS230', 'deep-learning/CS231', 'deep-learning/CS285',
  'deep-learning/EECS498-007', 'deep-learning/LHY', 'deep-learning/MIT6.S191', 'deep-learning/fastai',
  'machine-learning-systems/AICS', 'machine-learning-systems/CMU10-414', 'machine-learning-systems/CMU15-442',
  'machine-learning-systems/EML', 'machine-learning-systems/MLC'
] as const

test('LHY Homework 8 separates the NTU COOL quiz from self-study experiments', async t => {
  const coursePath = 'deep-learning/LHY'
  for (const locale of ['en', 'zh'] as const) {
    await t.test(locale, async () => {
      const { course } = await loadCourse(locale, coursePath)
      const html = await markdownToHTML(course.content, { locale, coursePath })
      const homework = html.match(/<h3[^>]*>(?:Homework 8:|作业 8：)[^<]*<\/h3>([\s\S]*?)(?=<h3\b)/)?.[1] ?? ''
      assert.match(homework, locale === 'zh'
        ? /只需在 NTU COOL 完成并提交测验，含 18 道论文阅读题和 2 道编程题/
        : /only submission is the NTU COOL quiz, which contains 18 paper-reading questions and 2 coding questions/)
      assert.match(homework, locale === 'zh' ? /自学练习[^\n]*计算开销/ : /Self-study exercise[^\n]*compute cost/)
      assert.doesNotMatch(homework, /提交[^。<]*预测|公开榜单|submit predictions|public leaderboard/i)
    })
  }
})

test('LHY Homework 4 requires both the JudgeBoi file and reproducible source code', async t => {
  const coursePath = 'deep-learning/LHY'
  for (const locale of ['en', 'zh'] as const) {
    await t.test(locale, async () => {
      const { course } = await loadCourse(locale, coursePath)
      const html = await markdownToHTML(course.content, { locale, coursePath })
      const homework = html.match(/<h3[^>]*>(?:Homework 4:|作业 4：)[^<]*<\/h3>([\s\S]*?)(?=<h3\b)/)?.[1] ?? ''
      assert.match(homework, locale === 'zh'
        ? /向 JudgeBoi 提交一个 <code>\.txt<\/code> 文件，恰好 80 行，每行 400 个数/
        : /Submit one <code>\.txt<\/code> file to JudgeBoi with exactly 80 lines and 400 numbers per line/)
      assert.match(homework, locale === 'zh' ? /另向 NTU COOL 提交可复现的源码/ : /Submit reproducible source code separately to NTU COOL/)
      assert.match(homework, locale === 'zh' ? /代码无法复现时，作业记零分/ : /The homework receives zero points if the code cannot be reproduced/)
    })
  }
})

test('LHY Homework 1 submits defense prompts and separates the local study output', async t => {
  const coursePath = 'deep-learning/LHY'
  for (const locale of ['en', 'zh'] as const) {
    await t.test(locale, async () => {
      const { course } = await loadCourse(locale, coursePath)
      const html = await markdownToHTML(course.content, { locale, coursePath })
      const homework = html.match(/<h3[^>]*>(?:Homework 1:|作业 1：)[^<]*<\/h3>([\s\S]*?)(?=<h3\b)/)?.[1] ?? ''
      assert.match(homework, locale === 'zh'
        ? /设计少于 1000 tokens 的防御提示词，在 JudgeBoi 提交，并选定两次提交计分/
        : /Design a defense prompt under 1000 tokens, submit it on JudgeBoi, and select two submissions for scoring/)
      assert.match(homework, locale === 'zh' ? /自学练习[^<]*<\/strong> 本地保留提示词版本/ : /Self-study exercise[^<]*<\/strong> Keep a local copy of each prompt version/)
      const week = html.match(/<h3[^>]*>(?:Week 1:|第 1 周：)[^<]*<\/h3>([\s\S]*?)(?=<h3\b)/)?.[1] ?? ''
      assert.match(week, locale === 'zh' ? /提示词版本、token 数和本地验证记录/ : /Prompt versions, token counts, and local validation notes/)
      assert.doesNotMatch(homework + week, /生成预测|检查[^。<]*行数|提交文件|row count|submission file|produced the predictions/i)
    })
  }
})

test('LHY Homework 9 submits only the NTU COOL quiz', async t => {
  const coursePath = 'deep-learning/LHY'
  for (const locale of ['en', 'zh'] as const) {
    await t.test(locale, async () => {
      const { course } = await loadCourse(locale, coursePath)
      const html = await markdownToHTML(course.content, { locale, coursePath })
      const homework = html.match(/<h3[^>]*>(?:Homework 9:|作业 9：)[^<]*<\/h3>([\s\S]*?)(?=<h3\b)/)?.[1] ?? ''
      assert.match(homework, locale === 'zh'
        ? /只需在 NTU COOL 完成并提交 19 题测验，含 16 道论文阅读题和 3 道编程题，无需提交代码/
        : /The only submission is the 19-question NTU COOL quiz, which contains 16 paper-reading questions and 3 coding questions\. No code submission is required/)
      assert.match(homework, locale === 'zh'
        ? /运行 Colab 教程[^。]*训练[^。]*评估[^。]*。[^。]*用于回答测验中的编程题/
        : /Run the Colab tutorial[^.]*train[^.]*evaluate[^.]*\. [^.]*inform your answers to the coding questions/)
    })
  }
})

test('Stanford CS230 caps each eligible late submission regardless of the late-day balance', async t => {
  const coursePath = 'deep-learning/CS230'
  for (const locale of ['en', 'zh'] as const) {
    await t.test(locale, async () => {
      const { course } = await loadCourse(locale, coursePath)
      const html = await markdownToHTML(course.content, { locale, coursePath })
      const assessment = html.match(/<h2[^>]*>(?:Course Format, Assessment, and Access|课程形式、考核与访问)<\/h2>([\s\S]*?)(?=<h2\b)/)?.[1] ?? ''
      assert.match(assessment, locale === 'zh'
        ? /全学期共有 6 个免罚迟交日/
        : /6 penalty-free late days for the entire term/)
      assert.match(assessment, locale === 'zh'
        ? /无论还剩多少免罚迟交日，允许迟交的单份作业最多晚 3 天/
        : /Each assignment that allows late work can be submitted at most 3 days late, regardless of how many penalty-free days remain/)
      assert.match(assessment, locale === 'zh'
        ? /超出免罚额度后，每迟交一天扣课程总评的 2%/
        : /Each late day beyond the allowance deducts 2% from the final course grade/)
      assert.match(assessment, locale === 'zh'
        ? /最终报告、海报与考试不接受迟交/
        : /The final report, poster, and exam accept no late work/)
    })
  }
})

test('MIT EML official Lab 0 deadline is September 24, 2026 in both languages', async t => {
  const coursePath = 'machine-learning-systems/EML'
  for (const locale of ['en', 'zh'] as const) {
    await t.test(locale, async () => {
      const { course } = await loadCourse(locale, coursePath)
      const html = await markdownToHTML(course.content, { locale, coursePath })
      const requirements = html.match(/<h2[^>]*>(?:Labs and Course Requirements|实验与课程要求)<\/h2>([\s\S]*?)(?=<h2\b)/)?.[1] ?? ''
      const lab = requirements.match(/<li>(?:Lab 0:|实验 0：)[^<]*<\/li>/)?.[0] ?? ''
      assert.match(lab, locale === 'zh' ? /2026 年 9 月 24 日截止/ : /due on September 24, 2026/)
      assert.doesNotMatch(lab, /Week 2|第 2 周/)
    })
  }
})

test('MIT EML Week 3 quantization refers to Lab 4 in both languages', async t => {
  const coursePath = 'machine-learning-systems/EML'
  for (const locale of ['en', 'zh'] as const) {
    await t.test(locale, async () => {
      const { course } = await loadCourse(locale, coursePath)
      const html = await markdownToHTML(course.content, { locale, coursePath })
      const week = html.match(/<h3[^>]*>(?:Week 3: Quantization|第 3 周：量化)<\/h3>([\s\S]*?)(?=<h[23]\b)/)?.[1] ?? ''
      assert.match(week, locale === 'zh' ? /实验 4 在后续日程发布/ : /Lab 4 is released later in the schedule/)
      assert.doesNotMatch(week, /实验 3|Lab 3/)
    })
  }
})

test('Stanford CS230 project proposal requires both Gradescope and Ed submissions', async t => {
  const coursePath = 'deep-learning/CS230'
  for (const locale of ['en', 'zh'] as const) {
    await t.test(locale, async () => {
      const { course } = await loadCourse(locale, coursePath)
      const html = await markdownToHTML(course.content, { locale, coursePath })
      const project = html.match(/<h2[^>]*>(?:Final Project|期末项目)<\/h2>([\s\S]*?)(?=<h3\b)/)?.[1] ?? ''
      assert.match(project, locale === 'zh'
        ? /在 Gradescope 提交提案 PDF[^。]*在 Ed 填写用于匹配导师的项目选题表/
        : /submit the proposal PDF on Gradescope[^.]*complete the project topic form on Ed for mentor matching/)
    })
  }
})

test('Stanford CS224n links each current project guide and labels past reports separately', async t => {
  const coursePath = 'deep-learning/CS224n'
  const base = 'https://web.stanford.edu/class/cs224n/'
  const resources = [
    ['project/Project_Proposal_Instructions.pdf', 'Project Proposal (PDF)', '项目提案（PDF）'],
    ['project/DFP_Instructions.pdf', 'Default Final Project (PDF)', '默认期末项目（PDF）'],
    ['project/Project_Milestone_Instructions.pdf', 'Project Milestone (PDF)', '项目里程碑（PDF）'],
    ['project/Project_Report_Instructions.pdf', 'Final Report (PDF)', '最终报告（PDF）'],
    ['project.html', 'Past Project Reports', '历年项目报告集']
  ]
  for (const locale of ['en', 'zh'] as const) {
    await t.test(locale, async () => {
      const { course } = await loadCourse(locale, coursePath)
      const html = await markdownToHTML(course.content, { locale, coursePath })
      const links = Array.from(html.matchAll(/<a\b[^>]*\bhref="([^"]+)"[^>]*>([^<]+)<\/a>/g), ([, href, label]) => [href, label])
      assert.deepEqual(links.filter(([href]) => resources.some(([path]) => href === base + path)),
        resources.map(([path, en, zh]) => [base + path, locale === 'zh' ? zh : en]))
    })
  }
})

test('CMU 15-442 project requires the poster, code and MLSys 2025 PDF on Autolab', async t => {
  const coursePath = 'machine-learning-systems/CMU15-442'
  for (const locale of ['en', 'zh'] as const) {
    await t.test(locale, async () => {
      const { course } = await loadCourse(locale, coursePath)
      const html = await markdownToHTML(course.content, { locale, coursePath })
      const project = html.match(/<h2[^>]*>(?:Course Project|课程项目)<\/h2>([\s\S]*?)(?=<h3\b)/)?.[1] ?? ''
      assert.match(project, locale === 'zh'
        ? /参加海报展示[^。]*将海报文件上传到 Autolab/
        : /Present the poster[^<]*upload the poster file to Autolab by the presentation deadline/)
      assert.match(project, locale === 'zh'
        ? /向 Autolab 提交项目源码与按 MLSys 2025 格式排版的 PDF 报告/
        : /submit the project source code and an MLSys 2025-format PDF report[^.]*to Autolab/)
      assert.match(project, locale === 'zh'
        ? /在 Autolab 将组员标为协作者，并在报告中列出所有组员姓名/
        : /Mark teammates as collaborators on Autolab and list every group member in the report/)
    })
  }
})

test('CMU 10-414 project check-in requires a graded Gradescope submission after the meeting', async t => {
  const coursePath = 'machine-learning-systems/CMU10-414'
  for (const locale of ['en', 'zh'] as const) {
    await t.test(locale, async () => {
      const { course } = await loadCourse(locale, coursePath)
      const html = await markdownToHTML(course.content, { locale, coursePath })
      const project = html.match(/<h2[^>]*>(?:Final Project|期末项目)<\/h2>([\s\S]*?)(?=<h3\b)/)?.[1] ?? ''
      assert.match(project, locale === 'zh'
        ? /10 分钟讨论。会后，由一名组员在 2026 年 11 月 16 日 23:59 前将助教反馈 PDF 上传到 Gradescope 的 Project Check-in 作业，并在提交中添加全体组员/
        : /10-minute discussion with the mentor TA\. After the meeting, one group member must upload the TA feedback PDF to the Project Check-in assignment on Gradescope by 11:59 p\.m\. on November 16, 2026, and add all group members to the submission/)
      assert.match(project, locale === 'zh' ? /中期检查按完成情况计分/ : /The check-in is graded for completion/)
    })
  }
})

test('CMU 10-414 final project allows teams of two or three and only a solo exception', async t => {
  const coursePath = 'machine-learning-systems/CMU10-414'
  for (const locale of ['en', 'zh'] as const) {
    await t.test(locale, async () => {
      const { course } = await loadCourse(locale, coursePath)
      const html = await markdownToHTML(course.content, { locale, coursePath })
      const project = html.match(/<h2[^>]*>(?:Final Project|期末项目)<\/h2>([\s\S]*?)(?=<h3\b)/)?.[1] ?? ''
      assert.match(project, locale === 'zh' ? /2 至 3 人小组/ : /groups of two to three students/)
      assert.match(project, locale === 'zh' ? /4 人及以上的小组不会获批/ : /Groups of four or more will not be approved/)
      assert.match(project, locale === 'zh' ? /提出充分理由，单人项目才有可能破例获批/ : /solo project may be approved in rare cases.*well-founded reason/)
      assert.doesNotMatch(project, /4 人及以上小组需要特别批准|groups of four or more require special approval/i)
    })
  }
})

test('MIT 6.S191 separates the 2026 project proposal and presentation from self-study evaluation', async t => {
  const coursePath = 'deep-learning/MIT6.S191'
  for (const locale of ['en', 'zh'] as const) {
    await t.test(locale, async () => {
      const { course } = await loadCourse(locale, coursePath)
      const html = await markdownToHTML(course.content, { locale, coursePath })
      const project = html.match(/<h2[^>]*>(?:Labs and Final Project|实验与期末项目)<\/h2>([\s\S]*?)(?=<h3\b)/)?.[1] ?? ''
      const selfStudy = html.match(/<h3[^>]*>(?:Self-Study Adaptation|自学者适配)<\/h3>([\s\S]*?)(?=<h2\b)/)?.[1] ?? ''
      const evaluation = locale === 'zh' ? /基线|留出集|算力需求|独立评测/ : /baseline|held-out|compute requirements|own evaluation/i
      assert.doesNotMatch(project, evaluation)
      assert.match(project, locale === 'zh' ? /2026 年[^<]*提案竞赛[^<]*项目展示/ : /2026[^<]*project proposal competition[^<]*project presentations/)
      assert.match(html, locale === 'zh' ? /按项目提案完成情况给予 P\/D\/F/ : /graded P\/D\/F based on completing a project proposal assignment/)
      assert.match(selfStudy, locale === 'zh'
        ? /基线[^<]*改进[^<]*留出集[^<]*算力需求/
        : /baseline[^<]*improvement[^<]*held-out[^<]*compute requirements/)
    })
  }
})

test('CS224w bilingual study plans put Fall 2026 Colab deadlines in their official weeks', async t => {
  for (const locale of ['en', 'zh'] as const) {
    await t.test(locale, async () => {
      const coursePath = 'deep-learning/CS224w'
      const { course } = await loadCourse(locale, coursePath)
      const html = await markdownToHTML(course.content, { locale, coursePath })
      const weeks = new Map([...html.matchAll(/<h3[^>]*>(?:Week (\d+)|第 (\d+) 周)[^<]*<\/h3>([\s\S]*?)(?=<h[23]\b)/g)]
        .map(([, enWeek, zhWeek, body]) => [Number(enWeek || zhWeek), body]))
      assert.equal(weeks.size, 10)
      for (const [colab, week, enDate, zhDate] of [
        [3, 7, 'November 5', '11 月 5 日'],
        [4, 10, 'December 1', '12 月 1 日'],
        [5, 10, 'December 3', '12 月 3 日'],
        [1, 3, 'October 8', '10 月 8 日'],
        [2, 5, 'October 22', '10 月 22 日']
      ] as const) {
        const deadline = new RegExp(locale === 'zh'
          ? `Colab ${colab} (?:于 \\d+ 月 \\d+ 日)?截止`
          : `Colab ${colab} (?:is )?due\\b`)
        assert.deepEqual([...weeks].filter(([, body]) => deadline.test(body)).map(([number]) => number), [week], `Colab ${colab}`)
        const date = locale === 'zh' ? zhDate : enDate
        assert.match(weeks.get(week)!, new RegExp(locale === 'zh'
          ? `Colab ${colab} 于 ${date}截止`
          : `Colab ${colab} is due ${date}\\b`))
      }
      assert.match(weeks.get(6)!, locale === 'zh' ? /自学目标[^<]*Colab 3/ : /self-study goal[^<]*Colab 3/i)
      assert.match(weeks.get(8)!, locale === 'zh' ? /自学目标[^<]*Colab 5/ : /self-study goal[^<]*Colab 5/i)
    })
  }
})

test('deep learning and machine learning systems rewrites keep complete metadata, visible content and derived indexes', async () => {
  const firstPerson = /\b(?:I|I'm|I've|I'd|I'll|me|my|mine|myself|we|we're|we've|we'd|we'll|us|our|ours|ourselves)\b/i
  const chineseFirstPerson = /我|咱|笔者|本人|亲测/
  const oldWording = /I took the version|I did not take|没有系统上过|重装系统|白嫖|圣经级|巨佬|网红|个人感觉|我当时|我的理解|我推荐|我选择|大家|朋友们|I recommend|I personally|I haven't taken|I have taken|very young and handsome|handsome/i
  const contactOrPromotion = /liangtangjhz|微信号|加微信|WeChat ID/i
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
    for (const path of deepLearningAndSystemsPaths) {
      const label = `${locale}/${path}`
      const markdown = await readFile(`course-content/${locale}/${path}.md`, 'utf8')
      assert.ok(markdown.includes('2026-12-21'), `${label}: visible check date`)
      assert.doesNotMatch(markdown, contactOrPromotion, `${label}: source contact residue`)

      const { course, facts, faq } = await loadCourse(locale, path)
      const seo = getCourseSeo(course, locale, facts)
      assert.ok(seo.title.trim().length > 0, `${label}: SEO title`)
      assert.ok([...seo.description].length <= 158, `${label}: description limit`)
      assert.match(seo.description, /[.!?。！？]$/, `${label}: complete description`)
      assert.doesNotMatch(seo.description, /\.\.\.|…/, `${label}: truncated description`)
      assertClean(seo.description, `${label}: SEO description`)

      const schema = courseSchema(course, locale, facts)
      assert.equal(schema.name, course.title, `${label}: Course schema name`)
      assert.equal(schema.description, seo.description, `${label}: Course schema description`)
      assert.ok(schema.sameAs, `${label}: Course schema sameAs`)
      assert.equal(faqSchema(faq, locale).mainEntity.length, faq.length, `${label}: FAQ schema count`)
      assert.ok(facts.resources.some(resource => resource.kind === 'website' && resource.url), `${label}: website resource`)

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

      const metadata = await generateMetadata({ params: Promise.resolve({ locale, path: path.split('/') }) })
      assert.deepEqual(metadata.title, { absolute: seo.title }, `${label}: page title`)
      assert.equal(metadata.description, seo.description, `${label}: page description`)
      assert.equal(metadata.openGraph?.description, seo.description, `${label}: OG description`)
      assert.equal(metadata.twitter?.description, seo.description, `${label}: Twitter description`)
      assert.equal(metadata.alternates?.canonical, absoluteUrl(localizedPath(locale, `/course/${path}`)), `${label}: canonical`)
      assert.deepEqual(metadata.alternates?.languages, {
        en: absoluteUrl(localizedPath('en', `/course/${path}`)),
        zh: absoluteUrl(localizedPath('zh', `/course/${path}`)),
        'x-default': absoluteUrl(localizedPath('en', `/course/${path}`))
      }, `${label}: language alternates`)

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

    for (const [slug, count] of [['deep-learning', 9], ['machine-learning-systems', 5]] as const) {
      const category = buildCourseCatalog(locale).find(item => item.slug === slug)
      assert.ok(category, `${locale}: ${slug} catalog category`)
      assert.equal(category.courses.length, count, `${locale}: ${slug} catalog entries`)
      for (const entry of category.courses) {
        assert.ok((deepLearningAndSystemsPaths as readonly string[]).includes(entry.path), `${locale}: unexpected catalog path ${entry.path}`)
        assert.ok(entry.description && entry.summary, `${locale} ${entry.path}: catalog description and summary`)
        assertClean(entry.description, `${locale} ${entry.path}: catalog description`)
        assertClean(entry.summary!, `${locale} ${entry.path}: catalog summary`)
      }
    }
  }
})

test('deep learning and machine learning systems pages document verified projects, versions and access limits', async () => {
  const required: Record<string, { en: RegExp[]; zh: RegExp[]; excluded?: RegExp[] }> = {
    'deep-learning/CS224n': {
      en: [/GPT-2/, /Winter 2026/, /four assignments/i, /proposal 8%/, /Gradescope/],
      zh: [/GPT-2/, /2026 年冬季学期/, /4 次作业/, /提案 8%/, /Gradescope/],
      excluded: [/SQuAD/, /five programming assignments|五个作业/i]
    },
    'deep-learning/CS224w': {
      en: [/Fall 2026/, /three written homeworks/, /five Colabs/, /in-person exam/, /Course Project/i],
      zh: [/2026 年秋季学期/, /3 次书面作业/, /5 次 Colab/, /线下考试/, /课程项目/]
    },
    'deep-learning/CS230': {
      en: [/Stanford CS230/, /DeepLearning\.AI/, /Coursera/, /45% for the final project/, /Fall 2026/],
      zh: [/斯坦福 CS230/, /DeepLearning\.AI/, /Coursera/, /翻转课堂/, /2026 年秋季学期/],
      excluded: [/圣经级|网红|吴恩达在 Coursera 开设的另一门/]
    },
    'deep-learning/CS231': {
      en: [/Spring 2026/, /three assignments/, /Milestone 1/, /in-class midterm/],
      zh: [/2026 年春季学期/, /3 次作业/, /里程碑/, /期中考试/]
    },
    'deep-learning/CS285': {
      en: [/five programming homeworks/i, /Offline RL/, /LLM RL/, /Spring 2026/, /project_assignment\.pdf.*404/],
      zh: [/5 次编程作业|5 次作业/, /离线强化学习/, /大模型强化学习/, /Spring 2026/, /project_assignment\.pdf.*404/]
    },
    'deep-learning/EECS498-007': {
      en: [/HTTP 404/, /20260824025045/, /six programming assignments|six assignments/i, /Mini-Project/, /PyTorch/],
      zh: [/HTTP 404/, /Internet Archive/, /6 次作业/, /Mini-Project/, /PyTorch/],
      excluded: [/notes I have taken|本人所做的/]
    },
    'deep-learning/LHY': {
      en: [/Spring 2026/, /ten homeworks/i, /LLM malicious instruction defense/i, /flow matching/i],
      zh: [/2026 年春季学期/, /10 次作业/, /恶意指令防御/, /流匹配/]
    },
    'deep-learning/MIT6.S191': {
      en: [/2027/, /January 4–8, 2027/, /32-123/, /mitdeeplearning/, /Colab/],
      zh: [/2027 年 1 月 4 日至 8 日/, /32-123/, /mitdeeplearning/, /Colab/]
    },
    'deep-learning/fastai': {
      en: [/2022/, /nine lessons/i, /Part 2/, /Stable Diffusion/, /Kaggle/, /Paperspace/],
      zh: [/2022/, /9 课/, /Part 2/, /Stable Diffusion/, /Kaggle/, /Paperspace/]
    },
    'machine-learning-systems/AICS': {
      en: [/2026-07-26/, /MLU370/, /2024/, /PyTorch/, /Internet Archive/],
      zh: [/2026-07-26/, /MLU370/, /2024/, /PyTorch/, /思元 370/]
    },
    'machine-learning-systems/CMU10-414': {
      en: [/Fall 2026/, /Needle/, /mugrade/, /Homework 0/, /Homework 4/, /proposal/],
      zh: [/Fall 2026/, /Needle/, /mugrade/, /作业 0/, /作业 4/, /提案/]
    },
    'machine-learning-systems/CMU15-442': {
      en: [/Spring 2026/, /automatic differentiation/i, /MPI/, /Blackwell/, /Modal/, /Autolab/],
      zh: [/2026 年春季学期/, /自动微分/, /MPI/, /Blackwell/, /Modal/, /Autolab/]
    },
    'machine-learning-systems/EML': {
      en: [/Fall 2026/, /Lab 1: GPU Basics/, /Lab 2: Pruning/, /Lab 3: Neural architecture search/, /Lab 4: Quantization/, /Lab 5: LLM deployment/, /Canvas/, /at least four/i],
      zh: [/2026 年秋季学期/, /GPU 基础/, /剪枝/, /神经网络架构搜索/, /量化/, /笔记本/, /Canvas/, /至少需要提交/]
    },
    'machine-learning-systems/MLC': {
      en: [/summer of 2022/i, /ten episodes/, /TensorIR/, /Relax/, /Assignment 1/, /no verified official final project/i],
      zh: [/2022 年暑期/, /10 讲/, /TensorIR/, /Relax/, /作业 1/, /未核实到官方期末项目/]
    }
  }
  for (const [path, rules] of Object.entries(required)) {
    for (const locale of ['en', 'zh'] as const) {
      const { course } = await loadCourse(locale, path)
      for (const pattern of rules[locale]) assert.match(course.content, pattern, `${locale}/${path}: ${pattern}`)
      for (const pattern of rules.excluded || []) assert.doesNotMatch(course.content, pattern, `${locale}/${path}: excluded ${pattern}`)
    }
  }
  const cs230En = await loadCourse('en', 'deep-learning/CS230')
  assert.equal(cs230En.course.title, 'CS230')
  assert.equal(cs230En.course.summaryEn, "Stanford CS230 is a flipped deep learning course pairing weekly in-person lectures with DeepLearning.AI's Deep Learning Specialization on Coursera.")
  assert.equal(getCourseSeo(cs230En.course, 'en', cs230En.facts).title, 'CS230 Study Guide: Prerequisites & Videos')
  assert.equal(courseGuides['deep-learning/CS230'], undefined)
  const cs230Zh = await loadCourse('zh', 'deep-learning/CS230')
  assert.equal(cs230Zh.course.title, 'CS230')
  assert.ok(cs230Zh.facts.resources.some(resource => resource.kind === 'website' && resource.url === 'https://cs230.stanford.edu/'))
  assert.ok(cs230Zh.facts.resources.some(resource => resource.kind === 'video' && resource.url === 'https://www.coursera.org/specializations/deep-learning'))
  assert.ok(cs230Zh.facts.resources.some(resource => resource.kind === 'assignment' && resource.url === 'https://www.coursera.org/specializations/deep-learning'))
  assert.ok(cs230Zh.facts.resources.some(resource => resource.kind === 'assignment' && resource.url === 'https://cs230.stanford.edu/project/'))

  assert.equal(courseGuides['deep-learning/CS224n'].updatedAt, '2026-12-21')
  assert.match(courseGuides['deep-learning/CS224n'].en.title, /GPT-2/)
  assert.doesNotMatch(JSON.stringify(courseGuides['deep-learning/CS224n']), /SQuAD/)
  assert.equal(courseGuides['deep-learning/CS231'].updatedAt, '2026-12-21')
  assert.equal(courseGuides['machine-learning-systems/MLC'].updatedAt, '2026-12-21')
  for (const [path, guide] of Object.entries(courseGuides)) {
    if (!['deep-learning/CS231', 'deep-learning/CS224n', 'machine-learning-systems/MLC'].includes(path)) continue
    for (const locale of ['en', 'zh'] as const) {
      const description = guide[locale as 'en' | 'zh']!.description
      assert.ok([...description].length <= 158, `${path} ${locale}: guide description length`)
      assert.doesNotMatch(description, /\.\.\.|…/, `${path} ${locale}: guide description truncation`)
    }
  }
})

const networkCoursePaths = [
  'computer-networks/CS144', 'computer-networks/CS168', 'computer-networks/topdown', 'computer-networks/topdown_ustc',
  'parallel-distributed-systems/CS149', 'parallel-distributed-systems/MIT6.824',
  'database-systems/15445', 'database-systems/15799', 'database-systems/CS122', 'database-systems/CS186', 'database-systems/CS346'
] as const

const networkGuidePaths = [
  'parallel-distributed-systems/MIT6.824', 'computer-networks/CS144', 'database-systems/15445',
  'database-systems/CS186', 'parallel-distributed-systems/CS149', 'computer-networks/topdown', 'computer-networks/topdown_ustc'
] as const

function scanNetworkTextForWording(markdown: string): { body: string; oldNarration: RegExp[] } {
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
  return { body, oldNarration }
}

test('network, distributed and database rewrites keep complete metadata, weekly plans, clean wording and derived indexes', async () => {
  const englishFirstPerson = /\b(?:I|I'm|I've|I'd|I'll|me|my|mine|myself|we|we're|we've|we'd|we'll|us|our|ours|ourselves)\b/i
  const chineseFirstPerson = /我|咱|笔者|本人|亲测/
  const searchIndex = await buildSearchIndex()
  const assertClean = (value: string, label: string) => {
    const { body, oldNarration } = scanNetworkTextForWording(value)
    assert.doesNotMatch(body, englishFirstPerson, `${label}: English first-person wording`)
    assert.doesNotMatch(body, chineseFirstPerson, `${label}: Chinese first-person wording`)
    for (const pattern of oldNarration) assert.doesNotMatch(value, pattern, `${label}: old wording ${pattern}`)
  }
  for (const locale of ['en', 'zh'] as const) {
    for (const coursePath of networkCoursePaths) {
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
      assert.deepEqual(metadata.title, { absolute: seo.title }, `${label}: page title`)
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
      const checkDate = ['computer-networks/CS144', 'computer-networks/CS168', 'parallel-distributed-systems/MIT6.824', 'database-systems/15799'].includes(coursePath)
        ? '2026-12-23'
        : ['database-systems/15445', 'database-systems/CS186'].includes(coursePath) ? '2026-12-22' : '2026-12-21'
      assert.ok(content.includes(checkDate), `${label}: visible check date`)
      assert.doesNotMatch(content, /liangtangjhz|微信号|加微信|WeChat ID|公众号/i, `${label}: contact or promotion residue`)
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

  for (const coursePath of networkCoursePaths) {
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
    for (const categorySlug of ['computer-networks', 'parallel-distributed-systems', 'database-systems']) {
      const category = catalog.find(item => item.slug === categorySlug)
      assert.ok(category, `${locale}: missing category ${categorySlug}`)
      const expected = networkCoursePaths.filter(path => path.startsWith(`${categorySlug}/`))
      assert.equal(category.courses.length, expected.length, `${locale}/${categorySlug}: catalog size`)
      for (const coursePath of expected) {
        const entry = category.courses.find(course => course.path === coursePath)
        assert.ok(entry, `${locale}/${coursePath}: catalog entry`)
        assert.ok(entry.summary && entry.summaryEn, `${locale}/${coursePath}: catalog summaries`)
        assert.ok(entry.description, `${locale}/${coursePath}: catalog description`)
      }
    }
  }

  for (const coursePath of networkGuidePaths) {
    const guide = courseGuides[coursePath]
    const expectedUpdatedAt = coursePath === 'computer-networks/CS144'
      ? '2026-12-23'
      : ['database-systems/15445', 'database-systems/CS186'].includes(coursePath) ? '2026-12-22' : '2026-12-21'
    assert.equal(guide.updatedAt, expectedUpdatedAt, `${coursePath}: guide check date`)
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

test('network, distributed and database rewrites document verified versions, access limits and preserved facts', async () => {
  const cases: Array<[string, RegExp[], RegExp[]]> = [
    ['computer-networks/CS144', [/Fall 2026/, /Keith Winstein/, /eight-part lab|eight checkpoints/i, /cs144\/imp/, /check1-startercode/, /check3-startercode/, /check5-startercode/, /Ubuntu 26\.04/, /g\+\+ 15\.2\.0/, /Checkpoint 4/, /check7-startercode/, /NetworkInterface/, /Gradescope/],
      [/Fall 2026/, /Keith Winstein/, /八个 Lab/, /cs144\/imp/, /check1-startercode/, /check3-startercode/, /check5-startercode/, /Ubuntu 26\.04/, /g\+\+ 15\.2\.0/, /Checkpoint 4/, /check7-startercode/, /NetworkInterface/, /Gradescope/]],
    ['computer-networks/CS168', [/Fall 2026/, /fa26\.cs168\.io/, /su26\.cs168\.io/, /sp25\.cs168\.io/, /CS 61B/, /CS 61C/, /Traceroute/, /Distance-Vector Routing/, /Transport It Your Way/, /ns-3/, /50%/, /Gradescope/, /Summer 2026 archive/],
      [/Fall 2026/, /fa26\.cs168\.io/, /su26\.cs168\.io/, /sp25\.cs168\.io/, /CS 61B/, /CS 61C/, /Traceroute/, /距离向量路由/, /Transport It Your Way/, /ns-3/, /50%/, /Gradescope/, /Summer 2026 归档/]],
    ['computer-networks/topdown', [/9th edition/, /2025/, /8th edition/, /Wireshark/, /9\.0/, /Kurose/, /Ross/, /CS144/],
      [/第 9 版/, /2025/, /第 8 版/, /Wireshark/, /9\.0/, /Kurose/, /Ross/, /CS144/]],
    ['computer-networks/topdown_ustc', [/7th edition/, /2016/, /69/, /autumn 2020/, /Bilibili/, /Zheng/, /Yang/, /self-designed/],
      [/第 7 版|第7版/, /2016/, /69/, /2020/, /B 站|Bilibili/, /郑烇/, /杨坚/, /自拟/]],
    ['parallel-distributed-systems/CS149', [/Fall 2025/, /Kayvon Fatahalian/, /Kunle Olukotun/, /CS111/, /asst1/, /asst4-trainium2/, /asst5-kernels/, /Trainium2/, /H100/, /myth/, /Fall 2021 archive/, /Spring 2018 archive/, /56%/],
      [/Fall 2025/, /Kayvon Fatahalian/, /Kunle Olukotun/, /CS111/, /asst1/, /asst4-trainium2/, /asst5-kernels/, /Trainium2/, /H100/, /myth/, /Fall 2021 归档/, /Spring 2018 归档/, /56%/]],
    ['parallel-distributed-systems/MIT6.824', [/6\.5840/, /Spring 2026/, /6\.5840-golabs-2026/, /MapReduce/, /Raft/, /Sharded Key\/Value/, /Go/, /Gradescope/, /raft1/, /shardkv1/, /72 late hours/],
      [/6\.5840/, /Spring 2026/, /6\.5840-golabs-2026/, /MapReduce/, /Raft/, /分片 Key\/Value/, /Go/, /Gradescope/, /raft1/, /shardkv1/, /72 小时/]],
    ['database-systems/15445', [/Fall 2026/, /40% projects \(30% project submissions and 10%[^\n]*Debugging & Reasoning Checks/i, /15%[^\n]*homework/i, /20%[^\n]*midterm/i, /25%[^\n]*final/i, /C\+\+ Primer/, /2026-09-06/, /ARC/, /B\+ Tree/, /Query Execution/, /Optimistic MVCC/, /primary-key index/, /SERIALIZABLE/, /fall2026\/assignments\.html/, /BusTub/],
      [/Fall 2026/, /Project 占 40%[^\n]*提交占 30%[^\n]*Debugging & Reasoning Check[^\n]*合计占 10%/, /作业占 15%/, /期中占 20%/, /期末占 25%/, /C\+\+ Primer/, /2026-09-06/, /ARC/, /B\+ 树/, /查询执行/, /乐观 MVCC/, /主键索引维护/, /可串行化隔离/, /fall2026\/assignments\.html/, /BusTub/]],
    ['database-systems/15799', [/Spring 2025/, /Query Optimization/, /Spring 2022/, /Self-Driving/, /PostgreSQL Auto Tuner/, /NoisePage Pilot/, /Fall 2013/, /YouTube/],
      [/Spring 2025/, /Query Optimization/, /Spring 2022/, /Self-Driving/, /PostgreSQL Auto Tuner/, /NoisePage Pilot/, /Fall 2013/, /YouTube/]],
    ['database-systems/CS122', [/Winter 2018-2019/, /NanoDB/, /Java 11/, /Maven 3\.6\.0/, /TestNG/, /7 Assignments \+ 2 Challenges/, /Write-Ahead Logging/, /B\+ tree/i, /TPC-H/],
      [/Winter 2018-2019/, /NanoDB/, /Java 11/, /Maven 3\.6\.0/, /TestNG/, /7 个 Assignment \+ 2 个 Challenge/, /预写日志/, /B\+ 树/, /TPC-H/]],
    ['database-systems/CS186', [/Fall 2026/, /Alvin Cheung/, /RookieDB/, /fa26-rookiedb/, /Project 0/, /B\+ Trees/, /Joins and Query Optimization/, /Recovery/, /NoSQL/, /Gradescope/, /Classroom 50/, /10080/],
      [/Fall 2026/, /Alvin Cheung/, /RookieDB/, /fa26-rookiedb/, /Project 0/, /B\+ 树/, /查询优化/, /恢复/, /NoSQL/, /Gradescope/, /Classroom 50/, /10080/]],
    ['database-systems/CS346', [/Spring 2015/, /RedBase/, /Paged File/, /Record Management/, /Indexing/, /System Management/, /Query Language/, /Personal Extension/, /CS145/, /CS245/, /404/, /Internet Archive/],
      [/Spring 2015/, /RedBase/, /分页文件/, /记录管理/, /索引/, /系统管理/, /查询语言/, /个人扩展/, /CS145/, /CS245/, /404/, /Internet Archive/]]
  ]
  for (const [coursePath, enPatterns, zhPatterns] of cases) {
    for (const [locale, patterns] of [['en', enPatterns], ['zh', zhPatterns]] as const) {
      const { course } = await loadCourse(locale, coursePath)
      for (const pattern of patterns) assert.match(course.content, pattern, `${locale}/${coursePath}: ${pattern}`)
      if (coursePath === 'database-systems/15445') {
        assert.doesNotMatch(course.content, /Spring 2026|spring2026|count-min sketch|count_min_sketch|2026-01-25|2026-02-15|2026-03-15|2026-04-05|2026-04-26/)
        const guide = courseGuides[coursePath]?.[locale]
        assert.ok(guide, `${locale}/${coursePath}: study guide`)
        assert.match(guide.version, /Fall 2026/)
        assert.doesNotMatch(`${guide.steps.join('\n')}\n${guide.pitfalls}\n${guide.version}`, /Spring 2026|spring2026|count-min sketch|count_min_sketch/)
        assert.match(`${guide.steps.join('\n')}\n${guide.pitfalls}\n${guide.version}`, locale === 'en' ? /serializable/i : /可串行化/)
      }
    }
  }

  for (const locale of ['en', 'zh'] as const) {
    const cs168 = await loadCourse(locale, 'computer-networks/CS168')
    assert.equal(courseSchema(cs168.course, locale, cs168.facts).sameAs, 'https://fa26.cs168.io/', `${locale}: CS168 current site`)
    for (const url of ['https://fa26.cs168.io/', 'https://su26.cs168.io/', 'https://sp25.cs168.io/']) {
      assert.ok(cs168.facts.resources.some(resource => resource.kind === 'website' && resource.url === url), `${locale}: ${url}`)
    }
    assert.ok(cs168.facts.resources.some(resource => resource.kind === 'textbook' && resource.url === 'https://textbook.cs168.io/'), `${locale}: CS168 textbook`)

    const topics = await loadCourse(locale, 'database-systems/15799')
    const websites = topics.facts.resources.filter(resource => resource.kind === 'website' && resource.url)
    assert.deepEqual(websites.map(resource => resource.url), [
      'https://15799.courses.cs.cmu.edu/fall2013',
      'https://15799.courses.cs.cmu.edu/spring2022/',
      'https://15799.courses.cs.cmu.edu/spring2025/'
    ], `${locale}: CMU 15-799 homepages`)
    assert.equal(courseSchema(topics.course, locale, topics.facts).sameAs, websites[0].url)

    const topdown = await loadCourse(locale, 'computer-networks/topdown')
    const html = await markdownToHTML(topdown.course.content, { locale, coursePath: 'computer-networks/topdown' }, { removeFirstHeading: true })
    const cs144Href = localizedPath(locale, '/course/computer-networks/CS144')
    assert.match(html, new RegExp(`<a[^>]*href="${cs144Href.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[^>]*>CS144</a>`), `${locale}: topdown to CS144 link`)
  }

  const cs144 = await loadCourse('en', 'computer-networks/CS144')
  assert.equal(cs144.facts.prerequisites, 'CS111')
  assert.equal(cs144.facts.language, 'C++')
  assert.equal(cs144.facts.hours, '100 hours')

  for (const locale of ['en', 'zh'] as const) {
    const unspecified = locale === 'zh' ? '无' : 'None'
    const topdown = await loadCourse(locale, 'computer-networks/topdown')
    assert.equal(topdown.facts.language, unspecified, `${locale}: topdown has no programming language`)
    const ustc = await loadCourse(locale, 'computer-networks/topdown_ustc')
    assert.equal(ustc.facts.language, unspecified, `${locale}: USTC topdown has no programming language`)
  }
})

function checkReviewedCourseSections(
  coursePath: string,
  sections: Array<[heading: string, en: RegExp[], zh: RegExp[], forbidden?: RegExp[]]>
) {
  for (const [heading, en, zh, forbidden = []] of sections) {
    for (const [locale, patterns] of [['en', en], ['zh', zh]] as const) {
      test(`reviewed course wording: ${locale}/${coursePath} ${heading}`, async () => {
        const { content, contentLocale } = await loadCourse(locale, coursePath)
        const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath }, { removeFirstHeading: true })
        const headingPattern = heading.startsWith('Week ') && locale === 'zh'
          ? new RegExp(`^第 ${heading.slice(5)} 周[：:]`)
          : heading === 'Checkpoint 3' ? /^Checkpoints? 2 (?:and|与) 3[：:]/ : new RegExp(`^${heading}(?:[：:]|</h3>)`)
        const section = html.split(/<h[23][^>]*>/).find(part => headingPattern.test(part))
        assert.ok(section, `missing section: ${heading}`)
        for (const pattern of patterns) assert.match(section, pattern)
        for (const pattern of forbidden) assert.doesNotMatch(section, pattern)
      })
    }
  }
}

test('reviewed course wording: zh/database-systems/15445 credits the homework resource and states its scope', async () => {
  const coursePath = 'database-systems/15445'
  const { content, contentLocale } = await loadCourse('zh', coursePath)
  const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath }, { removeFirstHeading: true })
  const resources = html.split(/<h2[^>]*>/).find(part => part.startsWith('资源汇总</h2>'))
  assert.ok(resources)
  const homeworkResource = resources.split('</p>').find(part => part.includes('https://github.com/ysj1173886760/Learning/tree/master/db'))
  assert.ok(homeworkResource)
  assert.match(homeworkResource, /@ysj1173886760/)
  assert.match(homeworkResource, /Homework 解答/)
  assert.match(homeworkResource, /Homework 1.*Shell 脚本.*<code>autograde\.sh<\/code>.*判分/)
  assert.match(homeworkResource, /不含课程项目的实现/)
})

test('CMU 15-445 guide gives self-learners a local Project 0 check without the expired course deadline', () => {
  for (const locale of ['en', 'zh'] as const) {
    const guide = courseGuides['database-systems/15445'][locale]
    assert.ok(guide, `${locale} guide exists`)
    assert.match(guide.steps[0], /cmake --build build --target robin_hood_hash_set_test --parallel/)
    assert.match(guide.steps[0], /build\/test\/robin_hood_hash_set_test/)
    assert.match(guide.steps[0], locale === 'en'
      ? /make check-tests also runs later Project 3 SQLLogicTests/
      : /make check-tests 还会运行后续 Project 3 SQLLogicTest/)
    assert.doesNotMatch(guide.steps[0], /2026-09-06/)
  }
})

test('CS186 guide separates local self-study checks from the ended Fall 2026 schedule', () => {
  for (const locale of ['en', 'zh'] as const) {
    const guide = courseGuides['database-systems/CS186'][locale]
    assert.ok(guide, `${locale} guide exists`)
    assert.match(guide.steps[0], locale === 'en' ? /run Project 0 setup checks locally/i : /本地通过 Project 0 环境检查/)
    assert.match(guide.steps[0], locale === 'en' ? /local test report/ : /本地测试记录/)
    assert.match(guide.steps[0], locale === 'en' ? /enrolled-student Gradescope activity/ : /在校生的 Gradescope 课程活动/)
    assert.match(guide.version, locale === 'en' ? /Fall 2026, which has ended/ : /已结束的 Fall 2026/)
    assert.match(guide.steps[1], locale === 'en' ? /public tests locally.*before-and-after plans and costs.*query results/i : /本地运行公开测试.*优化前后的查询计划与代价.*核对查询结果/)
    assert.match(guide.steps[2], locale === 'en' ? /local tests.*lock requests, waits, grants, upgrades, and releases/i : /运行本地测试.*锁请求、等待、授予、升级和释放轨迹/)
    assert.doesNotMatch(guide.steps[1], /part deadlines|分阶段截止日期/)
  }
})

test('CS144 guide lets self-learners measure authorized endpoints and verify a local topology', () => {
  for (const locale of ['en', 'zh'] as const) {
    const guide = courseGuides['computer-networks/CS144'][locale]
    assert.ok(guide, `${locale} guide exists`)
    assert.match(guide.steps[2], locale === 'en' ? /endpoints you own or are authorized to probe/i : /自有或获准探测的端点/)
    assert.match(guide.steps[3], locale === 'en' ? /local two-host topology.*routing table/i : /本地双主机拓扑.*路由表/)
    assert.doesNotMatch(guide.steps[2] + guide.steps[3], /private-network peer|私网同学/)
  }
})

checkReviewedCourseSections('computer-networks/CS144', [
  ['(?:Overview|概述)', [/formal prerequisite.*CS111.*<a[^>]*href="https:\/\/cs144\.github\.io\/logistics\.pdf"[^>]*>Stanford logistics handout<\/a>.*C\+\+.*debugging tools/i],
    [/正式先修.*CS111.*<a[^>]*href="https:\/\/cs144\.github\.io\/logistics\.pdf"[^>]*>斯坦福课程说明<\/a>.*C\+\+.*调试工具/], [/CS106L/]]
])

test('CS144 guide separates the formal prerequisite from lab preparation', () => {
  for (const locale of ['en', 'zh'] as const) {
    const guide = courseGuides['computer-networks/CS144'][locale]
    assert.ok(guide)
    assert.match(guide.prerequisites, locale === 'en'
      ? /formal prerequisite.*CS111.*suggested preparation.*C\+\+.*debugging tools/i
      : /正式先修.*CS111.*建议.*C\+\+.*调试工具/)
    assert.doesNotMatch(guide.prerequisites, /CS106L/)
  }
})

checkReviewedCourseSections('database-systems/15799', [
  ['Spring 2025 Project #1', [
    /Java starter code.*<code>setup\.sh<\/code>.*OpenJDK 17.*<code>workload\.tgz<\/code>.*Gradle/,
    /<code>\.\/optimize\.sh workload\.tgz output_dir<\/code>/,
    /<code>EnumerableConvention<\/code>.*<code>RelRunner<\/code>/,
    /DuckDB.*rewritten SQL.*optimizer disabled/,
    /<code>foo\.sql<\/code>.*<code>foo\.txt<\/code>.*<code>foo_optimized\.txt<\/code>.*<code>foo_results\.csv<\/code>.*<code>foo_optimized\.sql<\/code>/,
    /<code>reflection\.md<\/code>.*<code>make submit<\/code>.*<code>submission\.zip<\/code>/,
    /CMU students.*Piazza.*non-CMU.*Gradescope.*<code>R7GNG2<\/code>.*current availability.*unverified/
  ], [
    /Java 起始代码.*<code>setup\.sh<\/code>.*OpenJDK 17.*<code>workload\.tgz<\/code>.*Gradle/,
    /<code>\.\/optimize\.sh workload\.tgz output_dir<\/code>/,
    /<code>EnumerableConvention<\/code>.*<code>RelRunner<\/code>/,
    /DuckDB.*关闭自身优化器.*改写后的 SQL/,
    /<code>foo\.sql<\/code>.*<code>foo\.txt<\/code>.*<code>foo_optimized\.txt<\/code>.*<code>foo_results\.csv<\/code>.*<code>foo_optimized\.sql<\/code>/,
    /<code>reflection\.md<\/code>.*<code>make submit<\/code>.*<code>submission\.zip<\/code>/,
    /校内.*Piazza.*校外.*Gradescope.*<code>R7GNG2<\/code>.*未核实.*可用/
  ], [/input_workload\.tgz/]],
  ['Week 5', [/five.*output files/, /<code>reflection\.md<\/code>/], [/五类输出文件/, /<code>reflection\.md<\/code>/]],
  ['(?:Self-designed practice|自拟练习)', [/archived Project #1 submission instructions/], [/Project #1 的归档提交说明/],
    [/official projects, grading, and Piazza are limited|官方项目、评分与 Piazza 仅限/]]
])

checkReviewedCourseSections('parallel-distributed-systems/MIT6.824', [
  ['Week 2', [/retransmitted <code>Put<\/code>.*<code>ErrVersion<\/code>.*<code>ErrMaybe<\/code>/],
    [/重发 <code>Put<\/code>.*<code>ErrVersion<\/code>.*<code>ErrMaybe<\/code>/]],
  ['Lab 2', [/<code>Get<\/code>.*versioned <code>Put<\/code>/, /retransmitted <code>Put<\/code>.*<code>ErrVersion<\/code>.*<code>ErrMaybe<\/code>/],
    [/<code>Get<\/code>.*带版本的 <code>Put<\/code>/, /重发 <code>Put<\/code>.*<code>ErrVersion<\/code>.*<code>ErrMaybe<\/code>/]],
  ['Week 5', [/4B.*without snapshots.*4C.*adds snapshots/], [/4B.*无快照.*4C.*加入快照/]],
  ['Lab 4', [/4B.*without snapshots.*4C.*adds snapshots/], [/4B.*无快照.*4C.*加入快照/]],
  ['Week 6', [/5A.*move shards between groups/], [/5A.*在组间迁移分片/]],
  ['Week 7', [/5B.*recover.*controller.*5C.*concurrent controllers.*5D.*extension/],
    [/5B.*控制器故障恢复.*5C.*并发控制器.*5D.*自选扩展/]],
  ['Lab 5', [
    /5A.*move shards between groups.*5B.*recover.*controller.*5C.*concurrent controllers.*5D.*extension/,
    /<code>TestStaticOneShardGroup5A<\/code>.*read and write operations.*single shard group.*fixed configuration.*reliable network/
  ], [
    /5A.*在组间迁移分片.*5B.*控制器故障恢复.*5C.*并发控制器.*5D.*自选扩展/,
    /<code>TestStaticOneShardGroup5A<\/code>.*固定配置.*可靠网络.*单个分片组.*读写/
  ], [/check(?:s)? structure|检查代码结构/]]
])

checkReviewedCourseSections('parallel-distributed-systems/MIT6.824', ([
  ['Week 1', /make mr/],
  ['Week 2', /make kvsrv1/, /make lock1/],
  ['Week 3', /make RUN="-run 3A" raft1/, /make RUN="-run 3B" raft1/],
  ['Week 4', /make raft1/],
  ['Week 5', /make RUN="-run 4A" rsm1/, /make kvraft1/],
  ['Week 6', /make RUN="-run 5A" shardkv/],
  ['Week 7', /make shardkv/],
  ['Lab 1', /make mr/],
  ['Lab 2', /make kvsrv1/, /make lock1/, /make RUN="-run Reliable" kvsrv1/],
  ['Lab 3', /make raft1/, /make RUN="-run 3A" raft1/],
  ['Lab 4', /make RUN="-run 4A" rsm1/, /make kvraft1/],
  ['Lab 5', /make RUN="-run 5A" shardkv/, /make shardkv/, /make RUN="-run TestInitQuery5A" shardkv/]
] satisfies Array<[string, ...RegExp[]]>).map(([heading, ...commands]) => {
  const patterns = [/<code>src<\/code>/, ...commands]
  return [heading, patterns, patterns, [/go test/]]
}))

checkReviewedCourseSections('database-systems/CS346', [
  ['Week 2', [/fixed-length records/, /reuse of deleted slots/], [/定长记录/, /复用已删除记录的槽位/]],
  ['Part 1', [/records in the same file have the same length/, /string attributes occupy a fixed <code>n<\/code> bytes/, /reuse of deleted slots/],
    [/同一文件内的记录等长/, /字符串属性固定占 <code>n<\/code> 字节/, /复用已删除记录的槽位/], [/variable-length fields|变长字段/]],
  ['Week 3', [/insertion with split/, /lazy deletion/, /retaining underfull nodes and removing empty leaves/],
    [/带分裂的插入/, /惰性删除/, /保留欠满节点并移除空叶/], [/split\/merge|分裂\/合并/]],
  ['Part 2', [/insert with node splits/, /underfull nodes may remain/, /remove empty leaves/i, /full rebalancing is extra credit/i],
    [/带节点分裂的插入/, /欠满节点可以保留/, /移除空叶/, /完整再平衡是加分项/], [/delete with merge\/redistribution|带合并\/重分配的删除/]],
  ['Week 6', [/For self-study.*local proposal/i, /Spring 2015 enrolled-student submission deadline was 2015-05-17/],
    [/自学时.*本地提案/, /Spring 2015 在校生提交截止日期为 2015-05-17/], [/submitted by 2015-05-17|2015-05-17 前提交/]],
  ['Week 8', [/For self-study.*local demonstration/i, /recorded or live demonstration/, /Spring 2015 enrolled-student final demo date was 2015-06-05/],
    [/自学时.*本地演示/, /录制或现场演示/, /Spring 2015 在校生最终展示日期为 2015-06-05/], [/final demo on 2015-06-05|2015-06-05 最终展示/]]
])

checkReviewedCourseSections('computer-networks/CS144', [
  ['Week 3', [/<code>origin\/check2-startercode<\/code>.*receiver message tests/],
    [/<code>origin\/check2-startercode<\/code>.*接收端消息测试/], [/handshake|握手|真实 TCP 对端|tcp_ipv4|tcp_native/]],
  ['Week 4', [/<code>origin\/check3-startercode<\/code>.*§4\.1\.2.*<code>tcp_ipv4<\/code>.*<code>tcp_native<\/code>.*handshake/],
    [/<code>origin\/check3-startercode<\/code>.*§4\.1\.2.*<code>tcp_ipv4<\/code>.*<code>tcp_native<\/code>.*握手/]],
  ['Checkpoint 0', [
    /SMTP exercise.*SUNet ID.*<code>cardinal\.stanford\.edu<\/code>.*your own Stanford email address/i,
    /without.*skip.*SMTP.*<code>netcat<\/code>.*<code>webget<\/code>.*<code>ByteStream<\/code>.*<code>check0<\/code> locally/i
  ], [
    /SMTP 发信练习.*SUNet ID 登录 <code>cardinal\.stanford\.edu<\/code>.*自己的斯坦福邮箱收信/,
    /没有.*可跳过 SMTP.*<code>netcat<\/code>.*<code>webget<\/code>.*<code>ByteStream<\/code>.*本地运行 <code>check0<\/code>/
  ]],
  ['Checkpoint 1', [/<code>Reassembler::insert<\/code>/, /<code>count_bytes_pending<\/code>/],
    [/<code>Reassembler::insert<\/code>/, /<code>count_bytes_pending<\/code>/]],
  ['Checkpoint 3', [/double the RTO only on a timeout retransmission with a nonzero advertised window/,
    /keep partially acknowledged segments intact/, /When the timer expires, retransmit the earliest outstanding segment in full/,
    /remove a segment only after it is fully acknowledged/,
    /window reopens or grows.*send.*unsent data.*available window/i],
    [/仅在通告窗口非零时才为超时重传将 RTO 翻倍/,
      /部分确认的报文段仍须整段保留/, /超时时重传最早未获完整确认的整段/, /完整确认后才移除该报文段/,
      /窗口重新打开时要及时补发此前因窗口为零而无法发送的数据/],
    [/must not retransmit already acknowledged bytes|不能重传已确认字节/, /drain previously sent segments/]],
  ['Week 6', [/reuse the starter code.*Ethernet and IPv4 parsing and serialization/],
    [/复用起始代码.*以太网帧与 IPv4 数据报的编解码/]],
  ['Checkpoint 5', [
    /reuse.*<code>util\/ethernet_frame\.hh<\/code>.*<code>util\/ipv4_datagram\.hh<\/code>/,
    /<code>send_datagram<\/code>.*queue.*five seconds/,
    /<code>recv_frame<\/code>.*learn.*requests and replies.*queued/,
    /<code>tick<\/code>.*30 seconds/
  ], [
    /复用.*<code>util\/ethernet_frame\.hh<\/code>.*<code>util\/ipv4_datagram\.hh<\/code>/,
    /<code>send_datagram<\/code>.*排队.*5 秒/,
    /<code>recv_frame<\/code>.*请求和应答.*学习.*排队/,
    /<code>tick<\/code>.*30 秒/
  ], [/implement Ethernet frame parsing\/serialization|实现以太网帧编解码/]],
  ['Week 7', [/dropping datagrams with no matching route or an expired TTL/],
    [/丢弃没有匹配路由或 TTL 耗尽的数据报/], [/ICMP/i]],
  ['Week 5', [/two endpoints.*own or are authorized to probe/i, /local measurement report/i],
    [/两个.*自有或获准探测的端点/, /本地测量报告/], [/CS144 private-network peer|submitted through Gradescope/i, /CS144 私网同学|提交到 Gradescope/]],
  ['Week 8', [/built-in two-host topology locally/i, /local route tests.*address blocks.*routing tables/i],
    [/内置双主机拓扑.*本地/, /本地路由测试.*地址块.*路由表/], [/three-person internet|class internet|Gradescope/i, /三人互联网|班级互联网|Gradescope/]],
  ['Checkpoint 6', [/drop datagrams with no matching route or an expired TTL/],
    [/丢弃没有匹配路由或 TTL 耗尽的数据报/], [/ICMP/i]],
  ['Checkpoint 4', [/endpoints.*own or are authorized to probe/i, /local PDF report/i],
    [/自有或获准探测的端点/, /本地 PDF 报告/], [/private-network student|Gradescope/i, /私网同学|Gradescope/]],
  ['Checkpoint 7', [/built-in two-host topology locally/i, /local route tests.*traffic report/i],
    [/内置双主机拓扑.*本地/, /本地路由测试.*流量报告/], [/three-person internet|class internet|Gradescope/i, /三人互联网|班级互联网|Gradescope/]]
])

checkReviewedCourseSections('computer-networks/CS168', [
  ['Project 2', [/Run <code>python3 dv_unit_tests\.py &#x3C;stage><\/code> for each stage.*Fall 2026 grade depended only on these supplied unit tests/i],
    [/逐阶段运行 <code>python3 dv_unit_tests\.py &#x3C;stage><\/code>.*Fall 2026 的成绩仅依据这些公开单元测试/]],
  ['Week 1', [/<code>sendsock\.sendto<\/code>.*<code>recvsock\.recv_select<\/code>/,
    /Implement probes with increasing TTLs.*then run <code>sudo python3 traceroute\.py cmu\.edu<\/code> to check the replies/],
    [/<code>sendsock\.sendto<\/code>.*<code>recvsock\.recv_select<\/code>/,
      /先实现 TTL 递增的探测逻辑，再运行 <code>sudo python3 traceroute\.py cmu\.edu<\/code> 验证回包/], [/send_packet/]],
  ['Week 2', [/For self-study, record reachable traceroute replies and timeouts locally/i,
    /Project 2 Stages 1–2.*local unit tests/i],
    [/自学时.*本地记录可达 traceroute 回包与超时/, /Project 2 第 1–2 阶段.*本地单元测试/],
    [/Project 1B submitted to Gradescope|submit Project 1B to Gradescope/i, /Project 1B.*提交到 Gradescope|向 Gradescope 提交 Project 1B/]],
  ['Week 6', [/For self-study, write an independent design note/i, /self-review.*state machine or timing diagram/i],
    [/自学时.*独立设计说明/, /复核时.*状态机或时序图/],
    [/form the Project 3 team|five-minute design review|Stage 0 submitted/i,
      /组建 Project 3 团队|五分钟设计答辩|Stage 0 提交/]],
  ['Week 8', [/local runs.*several seeds and harsher workloads/i, /local report.*throughput.*wire overhead.*latency/i],
    [/本地运行.*多个随机种子.*更苛刻的负载/, /本地报告.*吞吐.*线缆开销.*延迟/],
    [/submissions on Gradescope|submit.*Gradescope/i, /在 Gradescope 提交|提交.*Gradescope/]]
])

checkReviewedCourseSections('parallel-distributed-systems/CS149', [
  ['Week 5', [/Assignment 4.*official tests require.*course-authorized.*Trainium2/i,
    /CPU reference.*small tensor/i, /tiled calculations/i],
    [/Assignment 4.*需要.*Trainium2/, /CPU 参考.*小张量/, /分块/],
    [/scaled inputs.*run Assignment 4|缩小输入.*运行 Assignment 4/i]],
  ['Week 6', [/Assignment 5.*H100 queue.*SUNet ID/i, /local device.*reference comparison/i],
    [/Assignment 5.*H100 队列.*SUNet ID/, /实际使用的设备.*参考结果对比/],
    [/small inputs.*access.*queue|小输入.*访问.*队列/i]],
  ['Week 7', [/eligible H100 queue account or course-approved Trainium2 access for a team with leftover Assignment 4 credits/i,
    /correctness.*basic workload.*profiler evidence/i],
    [/符合条件的 H100 队列账号.*获准.*Assignment 4 剩余额度中的 Trainium2/, /基础负载正确性.*profiler 证据/]],
  ['Week 8', [/eligible H100 queue account or course-approved Trainium2 access.*Otherwise, finish the independent kernel exercise/i,
    /CPU-reference comparison.*local measurements/i, /H100 queue submission or Trainium run record/i],
    [/符合条件的 H100 队列账号.*获准.*Assignment 4 剩余额度中的 Trainium2.*没有这些权限时完成自拟内核练习/, /CPU 参考对比.*本地测量/, /H100 队列提交或 Trainium 运行记录/]],
  ['Assignment 4', [/cloud_readme.*start a course-authorized AWS Trainium2 instance/i,
    /CPU simulation can help debug kernels.*official device tests/i],
    [/cloud_readme.*启动课程授权的 AWS Trainium2 实例/, /CPU 模拟可辅助调试内核.*正式设备测试/]],
  ['Assignment 5', [/H100 queue.*eligible SUNet ID/i, /Local runs do not replace these checks/i, /CUDA-capable NVIDIA GPU.*eval\.py.*correctness/i],
    [/H100 队列.*符合条件的 SUNet ID/, /本地运行不能替代这些检查/, /支持 CUDA 的 NVIDIA GPU.*eval\.py.*正确性/]],
])

checkReviewedCourseSections('database-systems/CS122', [
  ...(['Week 2', 'Assignment ?2'] as const).map(heading => [
    heading,
    [/<code>prepare<\/code>.*<code>initialize<\/code>.*<code>getNextTuple\(\)<\/code>/,
      /older handout.*<code>getTuple<\/code>/],
    [/<code>prepare<\/code>.*<code>initialize<\/code>.*<code>getNextTuple\(\)<\/code>/,
      /旧讲义.*<code>getTuple<\/code>/]
  ] satisfies [string, RegExp[], RegExp[]]),
  ['Assignment ?7', [
    /Before evicting a dirty page, force the WAL through its in-memory <code>pageLSN<\/code>/,
    /At restart, the old <code>pageLSN<\/code> is unavailable from the disk page/,
    /redo so it scans forward from <code>firstLSN<\/code> up to but excluding <code>nextLSN<\/code>.*updates <code>RecoveryInfo<\/code>.*replays page updates/,
    /Undo processes log records in reverse order/
  ], [
    /换出脏页前，按内存中的 <code>pageLSN<\/code> 强制刷 WAL/,
    /重启时无法从磁盘页读到旧的 <code>pageLSN<\/code>/,
    /redo 时，从 <code>firstLSN<\/code> 正向扫描到 <code>nextLSN<\/code>（不含）.*更新 <code>RecoveryInfo<\/code>.*重演页更新/,
    /undo 按逆序处理日志记录/
  ]],
  ['Week 7', [/<strong>Checkable output:<\/strong>.*the corresponding WAL record is durable before the dirty page is written back/],
    [/<strong>可检查产出：<\/strong>.*脏页在其日志记录强制落盘之前不会被换出/]],
  ['(?:Overview|概述)', [/CS122 emphasizes cost estimation and join-order optimization/],
    [/CS122 侧重代价估计与连接顺序优化/], [/15-445 does not cover|15-445 未覆盖/]]
])

checkReviewedCourseSections('database-systems/15445', [
  ['Week 1', [/<code>cmake -S \. -B build -DCMAKE_BUILD_TYPE=Debug<\/code>/, /<code>cmake --build build --parallel<\/code>/,
    /<code>cmake --build build --target robin_hood_hash_set_test --parallel<\/code>/, /<code>\.\/build\/test\/robin_hood_hash_set_test<\/code>/,
    /Project 3 SQLLogicTests.*sequential-scan test/i],
    [/<code>cmake -S \. -B build -DCMAKE_BUILD_TYPE=Debug<\/code>/, /<code>cmake --build build --parallel<\/code>/,
      /<code>cmake --build build --target robin_hood_hash_set_test --parallel<\/code>/, /<code>\.\/build\/test\/robin_hood_hash_set_test<\/code>/,
      /Project 3 的 SQLLogicTest.*顺序扫描测试/],
    [/run <code>make check-tests<\/code> after implementing the primer|在 <code>build<\/code> 目录运行 <code>make check-tests<\/code>/]],
  ['Project 0', [/enrolled CMU students.*perfect Project 0 score by 2026-09-06/i, /independent learners/i,
    /cmake --build build --target robin_hood_hash_set_test --parallel/, /\.\/build\/test\/robin_hood_hash_set_test/, /Gradescope after CMU's deadline.*official assessment opens/i],
    [/CMU 在校学生于 2026-09-06 前取得满分/, /校外自学者/, /cmake --build build --target robin_hood_hash_set_test --parallel/, /\.\/build\/test\/robin_hood_hash_set_test/, /课程官方评分开放后用 Gradescope 核对/],
    [/run .*make check-tests.*all enabled public tests|在 .*make check-tests.*所有启用的公开测试/]],
  ['Project 4', [/primary-key index maintenance/i, /SERIALIZABLE/],
    [/主键索引维护/, /可串行化隔离/]]
])

checkReviewedCourseSections('computer-networks/CS144', [
  ['Checkpoint 3', [/<code>tcp_ipv4<\/code>.*<code>tcp_native<\/code>/],
    [/<code>tcp_ipv4<\/code>.*<code>tcp_native<\/code>/], [/tcp_echo/]]
])

checkReviewedCourseSections('database-systems/CS186', [
  ['Week 1', [/SQL queries.*compare their results with SQLite/i, /local.*test report/i], [/SQL 查询.*SQLite/, /本地.*测试记录/], [/submit.*Vitamin|Vitamin.*submitted/i]],
  ['Week 2', [/Project 2.*public tests/i, /query.*comparison.*report/i], [/Project 2.*公开测试/, /查询.*对比.*记录/], [/Project 1.*2026-09-10.*submit|Project 1.*2026-09-10.*提交/]],
  ['Week 3', [/public Project 2 tests locally/i, /local Project 3 Part 1 join tests/i],
    [/本地.*Project 2 公开测试/, /本地 Project 3 Part 1 连接测试/], [/Project 2 submitted|Project 2 已提交/]],
  ['Week 4', [/before-and-after plans.*costs/i, /matching query results/i],
    [/优化前后.*计划.*代价/, /一致的查询结果/], [/submit.*2026-10-15|2026-10-15.*提交/]],
  ['Week 6', [/local Project 4 tests/i, /trace.*lock requests.*waits.*upgrades.*releases/i],
    [/本地运行 Project 4 测试/, /保存.*锁请求.*等待.*升级.*释放/], [/submit.*2026-11-09|2026-11-09.*提交/]],
  ['Week 7', [/public Project 5 Recovery tests locally.*abort.*crash.*restart/i],
    [/本地运行 Project 5 Recovery 公开测试.*中止.*崩溃.*重启/], [/2026-11-23/]],
  ['Project 1', [/public tests locally.*compare query results/i], [/本地运行公开测试.*查询结果与预期输出对比/], [/submit to Gradescope by 2026-09-10|2026-09-10 前提交到 Gradescope/]],
  ['Project 2', [/split nodes on insertion/i, /remove only the key and its record ID/i, /without rebalancing/i, /Empty leaves may remain/],
    [/插入时分裂节点/, /删除时只移除键及其记录 ID/, /不做再平衡/, /允许保留空叶节点/]],
  ['Project 5', [
    /Analysis rebuilds the transaction table and dirty page table/,
    /Redo uses the log, dirty page table, and <code>pageLSN<\/code>.*including writes from uncommitted transactions/,
    /Undo then rolls back unfinished transactions/
  ], [
    /analysis 重建事务表和脏页表/,
    /redo 根据日志、脏页表和 <code>pageLSN<\/code>.*包括未提交事务的写入/,
    /undo 再回滚未完成且需要中止的事务/
  ], [/redo winners|analysis tables|分析表|winner.*redo/i]],
  ['(?:Overview|概述)', [/Fall 2026 enrolled-student project schedule.*2026-09-10.*These dates have passed/i, /independent learners/i],
    [/Fall 2026.*在校生.*2026-09-10.*这些日期都已过去/, /自学者/]]
])

checkReviewedCourseSections('database-systems/CS186', [
  ['(?:Overview|概述)', [
    /Projects 2–5.*Java.*fa26-rookiedb/,
    /Project 1.*SQL.*Project 6.*MongoDB/
  ], [
    /Project 2–5.*Java.*fa26-rookiedb/,
    /Project 1.*SQL.*Project 6.*MongoDB/
  ]],
  ['Project 1', [
    /href="https:\/\/github\.com\/berkeley-cs186\/fa26-proj1\/?"/,
    /prepare.*SQLite database.*handout/,
    /<code>python3 test\.py<\/code>/
  ], [
    /href="https:\/\/github\.com\/berkeley-cs186\/fa26-proj1\/?"/,
    /按<a[^>]*>讲义<\/a>准备 SQLite 数据库/,
    /<code>python3 test\.py<\/code>/
  ]],
  ['Project 6', [
    /href="https:\/\/github\.com\/berkeley-cs186\/fa26-proj6\/?"/,
    /load.*MongoDB.*handout/,
    /<code>python3 test\.py<\/code>/,
    /autograder.*entirely.*public tests/
  ], [
    /href="https:\/\/github\.com\/berkeley-cs186\/fa26-proj6\/?"/,
    /按<a[^>]*>讲义<\/a>.*导入.*MongoDB/,
    /<code>python3 test\.py<\/code>/,
    /自动评分.*全部.*公开测试/
  ], [/assume hidden tests|假定隐藏测试/]]
])

for (const locale of ['en', 'zh'] as const) {
  test(`CS186 ${locale} guide distinguishes the Java projects and standalone test suites`, () => {
    const guide = courseGuides['database-systems/CS186'][locale]
    assert.ok(guide)
    assert.match(guide.description, locale === 'en'
      ? /Projects 2–5.*Java.*RookieDB.*Project 1.*SQL.*Project 6.*MongoDB/
      : /Project 2–5.*Java.*RookieDB.*Project 1.*SQL.*Project 6.*MongoDB/)
    assert.match(guide.steps[0], /fa26-rookiedb.*fa26-proj1.*SQLite.*python3 test\.py/)
    assert.match(guide.steps[3], /fa26-proj6.*MongoDB.*python3 test\.py/)
    assert.match(guide.pitfalls, locale === 'en'
      ? /Project 6.*autograder.*entirely.*public tests/
      : /Project 6.*自动评分.*全部.*公开测试/)
  })
}

test('CS149 guide separates course hardware access from the independent CPU exercise', async () => {
  for (const locale of ['en', 'zh'] as const) {
    const guide = courseGuides['parallel-distributed-systems/CS149'][locale]
    assert.ok(guide, `${locale} guide exists`)
    assert.match(guide.steps[2], locale === 'en' ? /course-authorized Trainium2.*small tiled calculation with a CPU reference/i : /Trainium2.*Assignment 4.*CPU 参考.*小张量分块计算/)
    assert.match(guide.steps[3], locale === 'en'
      ? /H100 queue access and an eligible SUNet ID.*approved to use Trainium2 with leftover Assignment 4 credits.*local kernel exercise/i
      : /SUNet ID 和 H100 队列权限.*获准且有 Assignment 4 剩余额度.*Trainium2.*本地内核练习/)

    const { course } = await loadCourse(locale, 'parallel-distributed-systems/CS149')
    assert.match(course.content, locale === 'en'
      ? /Independent CPU kernel exercise[\s\S]*untiled CPU reference and a tiled implementation[\s\S]*Compare outputs[\s\S]*record tile sizes, the device, timings, and a short performance analysis/
      : /CPU 内核自拟练习[\s\S]*未分块 CPU 参考实现和分块版本[\s\S]*小张量对比输出[\s\S]*记录分块尺寸、设备、耗时和简短性能分析/)
    assert.doesNotMatch(course.content, locale === 'en'
      ? /scaled-down inputs.*run Assignment 4/i
      : /缩小输入.*运行 Assignment 4/i)
  }
})

checkReviewedCourseSections('database-systems/15799', [
  ['(?:Overview|概述)', [
    /Project #1 \(20%, individual\).*Java/,
    /Spring 2022 edition.*Project #2.*NoisePage Pilot.*includes C\+\+ components/,
    /Project #1 \(20%, individual\)/, /Project #2 \(40%, groups of three\)/,
    /in-class written final exam counted for 15%/, /reading assignments and reviews counted for 15%/i,
    /synopsis of each required paper/i, /lecture notes counted for 10%/i, /take notes for one class/i
  ], [
    /Project #1（占 20%，个人完成）.*Java/,
    /Spring 2022 专题.*Project #2.*NoisePage Pilot.*包含 C\+\+ 组件/,
    /Project #1（占 20%，个人完成）/, /Project #2（占 40%，三人一组）/,
    /随堂期末笔试占 15%/, /阅读作业与论文摘要占 15%/, /每篇必读论文摘要/,
    /课堂记录占 10%/, /每位学生负责一次课堂记录/
  ], [/remaining 15%|剩余 15%|projects use C\+\+|项目使用 C\+\+/i]],
  ['Week 8', [/For self-study.*local or recorded demonstration/i, /final project report.*runnable code.*evaluation results/i,
    /Spring 2025 enrolled-student submission deadline was 2025-05-01/],
    [/自学时.*本地或录制的演示/, /期末项目报告.*可运行代码.*评测结果/, /Spring 2025 在校生提交截止日期为 2025-05-01/],
    [/submitted by 2025-05-01|2025-05-01.*提交/]]
])

checkReviewedCourseSections('computer-networks/topdown_ustc', [
  ['(?:Self-designed packet capture exercise|自拟抓包练习)', [/state whether.*retransmissions or duplicate ACKs appear/i,
    /If neither appears.*neither was observed/i, /packet number.*sequence\/ACK values/i, /http-wireshark-trace4-1\.pcapng.*port 55027.*10 packets.*no overlapping sequence ranges.*no repeated pure ACKs/i],
    [/说明.*是否出现重传或重复 ACK/, /没有出现时.*未观察到/, /包号.*序号与 ACK 值/,
      /http-wireshark-trace4-1\.pcapng.*端口 55027.*10 个包.*没有重叠.*没有重复的纯 ACK/],
    [/A written explanation of one retransmission or duplicate ACK|对一次重传或重复 ACK 的书面解释/]]
])

test('reviewed congestion exercise: zh/topdown_ustc Week 4 treats Reno loss events separately', async () => {
  const coursePath = 'computer-networks/topdown_ustc'
  const { course, contentLocale } = await loadCourse('zh', coursePath)
  const html = await markdownToHTML(course.content, { locale: contentLocale, coursePath }, { removeFirstHeading: true })
  const week = html.split(/<h[23][^>]*>/).find(section => /^第 4 周[：:]/.test(section))
  assert.ok(week)
  assert.match(week, /<strong>练习：<\/strong>.*分别手算.*超时.*三次冗余 ACK.*下一轮.*cwnd/)
  assert.doesNotMatch(week, /同时发生/)
})

checkReviewedCourseSections('database-systems/15445', [
  ['Project 3', [/From the build directory/, /<code>make -j\$\(\s*nproc\s*\) sqllogictest<\/code>/,
    /<code>\.\/bin\/bustub-sqllogictest \.\.\/test\/sql\/p3\.00-primer\.slt --verbose<\/code>/, /each <code>\.\.\/test\/sql\/p3\.\*\.slt<\/code> file/, /<code>EXPLAIN<\/code>/],
    [/在构建目录中/, /<code>make -j\$\(\s*nproc\s*\) sqllogictest<\/code>/,
      /<code>\.\/bin\/bustub-sqllogictest \.\.\/test\/sql\/p3\.00-primer\.slt --verbose<\/code>/, /逐个运行 <code>\.\.\/test\/sql\/p3\.\*\.slt<\/code> 文件/, /<code>EXPLAIN<\/code>/], [/GTest/i]]
])

checkReviewedCourseSections('computer-networks/topdown', [
  ['(?:Overview|概述)', [/by Jim Kurose and Keith Ross/], [/Jim Kurose 与 Keith Ross/],
    [/Keith Ross\s*[（(]\s*(?:University of Massachusetts Amherst|马萨诸塞大学阿默斯特分校)/]],
  ['Week 2', [
    /<strong>Practice:<\/strong>.*Separately sketch.*root.*TLD.*authoritative.*cache miss/,
    /<strong>Checkable output:<\/strong>.*DNS.*between the client and its local resolver.*separate.*upstream/
  ], [
    /<strong>练习：<\/strong>.*另行推演.*缓存未命中.*根.*顶级域.*权威/,
    /<strong>可检查产出：<\/strong>.*标注客户端与本地解析器之间的 DNS 查询和响应.*另附.*上游/
  ], [/resolver chain labeled|标出.*逐级解析器链路/]],
  ['Week 3', [
    /<strong>Practice:<\/strong>.*three-way handshake.*receiver window update.*whether.*retransmission/,
    /<strong>Checkable output:<\/strong>.*sequence numbers.*acknowledgment numbers.*window values.*no retransmission observed.*overlap/
  ], [
    /<strong>练习：<\/strong>.*三次握手.*接收窗口更新.*判断是否.*重传/,
    /<strong>可检查产出：<\/strong>.*序号.*确认号.*窗口值.*序号区间.*作为依据.*重叠.*未观察到重传/
  ], [/locate.*one retransmission|找出.*一次重传/]]
])

checkReviewedCourseSections('computer-networks/topdown_ustc', [
  ['Week 2', [/<code>nslookup<\/code>.*local DNS resolver/, /client.s DNS query and the resolver.s response/, /upstream iterative queries.*outside this capture/],
    [/<code>nslookup<\/code>.*本地 DNS 解析器/, /客户端 DNS 查询及解析器的响应/, /抓包范围不包括.*上游迭代查询/],
    [/trace showing iterative and recursive queries|显示迭代查询与递归查询的 DNS 解析记录/]],
  ['(?:Self-designed packet capture exercise|自拟抓包练习)', [/label the actual link-layer header/, /SLL or SLL2 for Linux <code>any<\/code>/],
    [/按实际的链路层头标注/, /Linux <code>any<\/code> 接口对应 SLL 或 SLL2/], [/label the Ethernet,|标注以太网、/]],
  ['(?:Self-designed routing calculation|自拟路由计算练习)', [/Set a finite infinity metric/, /16 hops in RIP/, /mark the destination unreachable when its metric reaches that limit/],
    [/设置有限的无穷大度量值/, /RIP 中的 16 跳/, /度量值达到上限时将目的地标为不可达/], [/exceeds infinity|超过无穷大/]]
])

for (const locale of ['en', 'zh'] as const) {
  test(`reviewed lab commands: ${locale}/MIT6.824 overview and self-study instructions`, async () => {
    const path = 'parallel-distributed-systems/MIT6.824'
    const { course } = await loadCourse(locale, path)
    const overview = course.content.split(/^### (?:Overview|概述)$/m)[1]?.split(/^## /m)[0]
    assert.ok(overview)
    assert.match(overview, /`src`/)
    assert.match(overview, /`RUN="-run Wc"`/)
    assert.doesNotMatch(course.content, /go test/)
  })

  test(`reviewed lab commands: ${locale}/MIT6.824 study guide`, () => {
    const guide = courseGuides['parallel-distributed-systems/MIT6.824']?.[locale]
    assert.ok(guide)
    const steps = guide.steps.join('\n')
    assert.match(steps, /src[^\n]*make mr/)
    assert.deepEqual(steps.match(/\bmake \w+/g),
      ['make mr', 'make kvsrv1', 'make lock1', 'make raft1', 'make rsm1', 'make kvraft1', 'make shardkv'])
    assert.doesNotMatch(steps, /go test/)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('second review: ' + locale + '/15445 distinguishes Gradescope access after the CMU deadline', async () => {
    const { course } = await loadCourse(locale, 'database-systems/15445')
    assert.match(course.content, locale === 'en'
      ? /Fall 2026 lecture recordings are available only to CMU students/
      : /Fall 2026 课程录像仅限 CMU 学生/)
    assert.match(course.content, locale === 'en'
      ? /opens to non-CMU learners after the CMU deadline/
      : /自动评分会在 CMU 截止日期后向非 CMU 学习者开放/)
    assert.doesNotMatch(course.content, /gradescope_sign\.py|Spring 2026 lecture recordings require CMU access|Spring 2026 录像仅限 CMU/)
  })

  test('second review: ' + locale + '/CS144 lists existing starter branches and test targets', async () => {
    const { course } = await loadCourse(locale, 'computer-networks/CS144')
    const overview = course.content.split(/^### (?:Overview|概述)$/m)[1]?.split(/^## /m)[0]
    assert.ok(overview)
    assert.deepEqual(overview.match(/\x60(?:main|check\d-startercode)\x60/g),
      ['main', 'check1-startercode', 'check2-startercode', 'check3-startercode', 'check5-startercode', 'check6-startercode', 'check7-startercode'].map(name => '\x60' + name + '\x60'))
    assert.deepEqual(overview.match(/\x60check\d\x60/g),
      ['check0', 'check1', 'check2', 'check3', 'check5', 'check6'].map(name => '\x60' + name + '\x60'))
    assert.match(overview, locale === 'en'
      ? /Checkpoint 4 has no starter branch or test target[^\n]*Checkpoint 7 uses the full test suite/
      : /Checkpoint 4 没有起始分支和测试目标[^\n]*Checkpoint 7 运行全量测试/)
    assert.doesNotMatch(course.content, /check[04]-startercode|\x60check[47]\x60/)
  })

  test('second review: ' + locale + '/topdown lists the public programming exercises', async () => {
    const { course } = await loadCourse(locale, 'computer-networks/topdown')
    assert.match(course.content, /programming\.php[^\n]*Webserver[^\n]*UDP Pinger[^\n]*RDT[^\n]*Distance Vector/)
    assert.match(course.content, locale === 'en' ? /no centralized grading/ : /没有统一评分/)
    assert.doesNotMatch(course.content, /no implementation projects|no hardcore programming assignments|没有实现项目|没有硬核编程作业/)
  })

  test('second review: ' + locale + '/topdown describes public coding exercises across metadata', async () => {
    const path = 'computer-networks/topdown'
    const { course, facts } = await loadCourse(locale, path)
    const metadata = await generateMetadata({ params: Promise.resolve({ locale, path: path.split('/') }) })
    for (const description of [metadata.description, metadata.openGraph?.description, metadata.twitter?.description, courseSchema(course, locale, facts).description]) {
      assert.ok(description)
      assert.match(description, locale === 'en' ? /public coding exercises/ : /公开编程练习/)
      assert.doesNotMatch(description, /no coding projects|没有编程项目/)
    }
  })

  test('second review: ' + locale + '/MIT6.824 distinguishes the schedule from earlier videos', async () => {
    const { course } = await loadCourse(locale, 'parallel-distributed-systems/MIT6.824')
    assert.match(course.content, locale === 'en'
      ? /Spring 2026 schedule[^\n]*lists lecture notes, readings, and labs/
      : /Spring 2026 日程[^\n]*列出讲义、阅读材料和实验/)
    assert.match(course.content, locale === 'en'
      ? /earlier lecture videos[^\n]*mit-public-courses-cn-translatio\.gitbook\.io/
      : /较早课程的[^\n]*中文翻译视频[^\n]*mit-public-courses-cn-translatio\.gitbook\.io/)
    assert.doesNotMatch(course.content, /links are provided from each lecture|每讲链接见/)
  })
}

test('second review: en/CS144 separates successive RTTs from the autocorrelation lags', async () => {
  const { course } = await loadCourse('en', 'computer-networks/CS144')
  assert.match(course.content, /scatter plot of RTTs for pings N and N\+1, packet-loss autocorrelation bars for ±10 lags/)
  assert.doesNotMatch(course.content, /lag-10 scatter plot/)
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
        if (locale === 'en') assert.doesNotMatch(renderedBody, /\blabel\w*\b[^.!?]*\bself-study rather than\b/i, `${label}: repeated self-study sign-off`)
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
      assert.deepEqual(metadata.title, { absolute: seo.title }, `${label}: page title`)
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

test('CMU 11-664 lists all four HW2 components separately from HW3 and the final API', async t => {
  const path = 'large-language-models/CMU11-664'
  for (const [locale, sharedTasks, homeworkPackaging, hw2Label, hw3Label, finalLabel, hw2Rule, hw2Wrong, hw3Rule, hw3Wrong, finalRule] of [
    ['en', /shares three tasks across model scales.*mathematical reasoning.*multiple-choice question answering.*open-ended generation/i,
      /the three homework assignments are individual and submitted through Canvas as a zip containing `code\/` and `report\.pdf`/i,
      'Homework 2', 'Homework 3', 'The final shared task', [
        /Best-of-n and MBR \(30 points\)/i, /Self-Refine \(30 points\)/i,
        /MCP and agentic APIs \(30 points\)[^.]*ReAct[^.]*deep-research agent/i, /shared tasks \(10 points\)/i
      ],
      /Python code execution/i, /hardware benchmark(?:ing|s).*KV-cache.*batching pseudocode.*speculative decoding.*prohibits using existing inference services/i,
      /API-based inference service/i, /API-based inference service.*fixed latency budget.*four-to-eight-page COLM-format report.*original diagram or visualization.*poster-session participation/i],
    ['zh', /三类任务.*数学推理.*多项选择问答.*开放式生成/,
      /三次作业均为个人作业.*通过 Canvas 提交包含 `code\/` 与 `report\.pdf` 的压缩包/,
      '作业 2', '作业 3', '最终共享任务', [
        /Best-of-n 与 MBR（30 分）/i, /Self-Refine（30 分）/i,
        /MCP 与 Agent API（30 分[^）]*ReAct[^）]*深度研究 Agent/, /共享任务（10 分）/
      ],
      /Python.*代码执行/, /硬件基准.*KV cache.*批处理伪代码.*投机解码.*不得使用.*现成推理服务/,
      /API 推理服务/, /API 推理服务.*固定延迟预算.*4–8 页.*海报/]
  ] as const) {
    await t.test(locale, async () => {
      const { course } = await loadCourse(locale, path)
      const content = course.content
      const assignmentStart = content.indexOf(locale === 'en' ? '### Assignments and Projects' : '### 作业与项目')
      const assignmentEnd = content.indexOf(locale === 'en' ? '### Weekly Self-Study Plan' : '### 每周自学计划', assignmentStart)
      assert.ok(assignmentStart >= 0 && assignmentEnd > assignmentStart, `${locale}: assignment section`)
      const section = content.slice(assignmentStart, assignmentEnd)
      const summaryStart = section.indexOf('\n\n') + 2
      const summaryEnd = section.indexOf('\n\n', summaryStart)
      const summary = section.slice(summaryStart, summaryEnd)
      const homeworkEnd = section.indexOf('\n\n', summaryEnd + 2)
      const homeworkParagraph = section.slice(summaryEnd + 2, homeworkEnd)
      const hw2Start = homeworkParagraph.indexOf(hw2Label)
      const hw3Start = homeworkParagraph.indexOf(hw3Label)
      const finalStart = homeworkParagraph.indexOf(finalLabel)
      assert.ok(hw2Start >= 0 && hw3Start > hw2Start && finalStart > hw3Start, `${locale}: ordered assignment stages`)
      const hw2 = homeworkParagraph.slice(hw2Start, hw3Start)
      const hw3 = homeworkParagraph.slice(hw3Start, finalStart)
      const final = homeworkParagraph.slice(finalStart)

      assert.match(summary, sharedTasks, `${locale}: shared task definition`)
      assert.match(summary, homeworkPackaging, `${locale}: homework package`)
      for (const component of hw2Rule) assert.match(hw2, component, `${locale}: HW2 component and points`)
      assert.doesNotMatch(hw2, hw2Wrong, `${locale}: no Python execution substitution in HW2`)
      assert.match(hw3, hw3Rule, `${locale}: HW3 systems deliverables`)
      assert.doesNotMatch(hw3, hw3Wrong, `${locale}: final API is not assigned to HW3`)
      assert.doesNotMatch(section, locale === 'en'
        ? /build an inference server from scratch for Homework 3/i
        : /为作业 3 从零构建推理服务器/,
      `${locale}: final server is not stated as a HW3 deliverable`)
      assert.match(final, finalRule, `${locale}: final API, report, and poster`)
      assert.match(hw3, /vLLM.*SGLang/, `${locale}: retain the restriction on off-the-shelf inference servers`)
    })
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

checkReviewedCourseSections('parallel-distributed-systems/CS149', [
  ['Week 1', [/compatible local.*ISPC/i, /CPU model.*correctness.*scalar.*SIMD.*threaded/i],
    [/兼容本机.*ISPC/, /CPU 型号.*正确性.*标量.*SIMD.*多线程/]],
  ['Week 2', [/Program 5.*SAXPY.*Program 6.*K-Means.*authorized access.*data\.dat/i, /without the dataset.*report.*Programs 1–5.*Program 6.*skipped/i, /bulk-launch.*runtasks/i],
    [/Program 5.*SAXPY.*data\.dat.*Program 6.*K-Means/, /无数据.*Program 1–5.*报告.*Program 6.*跳过/, /批量启动.*runtasks/],
    [/report submitted|提交 Assignment 1 报告|Finish Assignment 1|完成 Assignment 1 并/i]],
  ['Week 3', [/course grading.*c7g\.4xlarge/i, /locally.*run_test_harness\.py/i],
    [/校内评分.*c7g\.4xlarge/, /本机.*run_test_harness\.py/]],
  ['Week 4', [/compatible NVIDIA GPU.*CUDA/i, /Without a compatible GPU.*CPU.*expected/i],
    [/兼容的 NVIDIA GPU.*CUDA/, /没有兼容 GPU.*CPU.*预期/]],
  ['Assignment 1', [/Program 5.*SAXPY.*with and without.*tasks/i, /Program 6.*does not include.*data\.dat.*AFS.*myth.*SUNet ID/i, /\.\/data\.dat.*make.*\.\/kmeans/i, /converges.*compare.*clustering.*plot\.py.*starter.*before\/after/i, /official grading.*myth/i, /self-study.*CPU model.*correctness/i, /without.*dataset.*Programs 1–5.*Program 6.*skipped/i],
    [/Program 5.*SAXPY.*有无.*任务/, /Program 6.*未附.*data\.dat.*AFS.*SUNet ID.*myth/, /\.\/data\.dat.*make.*\.\/kmeans/, /对照.*起始代码.*聚类.*优化前后/, /校内评分.*myth/, /自学.*CPU 型号.*正确性/, /无数据.*Program 1–5.*Program 6.*跳过/]],
  ['Assignment 2', [/course grading.*c7g\.4xlarge/i, /local.*simple_test_sync/i],
    [/校内评分.*c7g\.4xlarge/, /本机.*simple_test_sync/]],
  ['Assignment 3', [/course benchmark.*T4/i, /compatible NVIDIA GPU.*CUDA/i, /CPU reference/i],
    [/课程基准.*T4/, /兼容的 NVIDIA GPU.*CUDA/, /CPU 参考/]]
])

for (const locale of ['en', 'zh'] as const) {
  test('course access: ' + locale + '/CS149 guide describes independent work for Assignments 1–3', () => {
    const guide = courseGuides['parallel-distributed-systems/CS149'][locale]
    assert.ok(guide)
    assert.match(guide.steps[0], locale === 'en'
      ? /compatible local.*correctness.*scalar.*SIMD.*threaded.*local report.*myth/i
      : /兼容本机.*正确性.*标量.*SIMD.*多线程.*本地报告.*myth/)
    assert.match(guide.steps[0], locale === 'en'
      ? /Programs 1–4.*Program 5.*SAXPY.*Program 6.*K-Means.*data\.dat.*AFS.*SUNet ID.*without.*data.*Programs 1–5.*Program 6.*skipped/i
      : /Program 1–4.*Program 5.*SAXPY.*AFS.*data\.dat.*SUNet ID.*Program 6.*K-Means.*无数据.*Program 1–5.*Program 6.*跳过/)
    assert.match(guide.steps[1], locale === 'en'
      ? /local.*runtasks.*c7g\.4xlarge.*compatible NVIDIA GPU.*CPU reference/i
      : /本机.*runtasks.*c7g\.4xlarge.*兼容的 NVIDIA GPU.*CPU 参考/)
  })
}

checkReviewedCourseSections('parallel-distributed-systems/MIT6.824', [
  ['Week 6', [/choose between Lab 5 and the final project before starting Lab 5/i, /project proposal/i],
    [/开始 Lab 5 前.*选择 Lab 5 或期末项目/, /项目提案/]],
  ['Week 7', [/make shardkv.*supplied 5A–C tests/i, /5D.*own tests.*extension\.md/i],
    [/make shardkv.*随附的 5A–C 测试/, /5D.*自编测试.*extension\.md/], [/and challenge tests|与挑战测试/i]],
  ['Week 8', [/5A–C.*5D.*extension\.md.*project report/i],
    [/5A–C.*5D.*extension\.md.*项目报告/]],
  ['Lab 5', [/make shardkv.*supplied 5A–C tests/i, /5D.*own tests.*extension\.md/i],
    [/make shardkv.*随附的 5A–C 测试/, /5D.*自编测试.*extension\.md/]]
])

for (const locale of ['en', 'zh'] as const) {
  test('lab acceptance: ' + locale + '/MIT6.824 guide separates supplied tests and the extension', () => {
    const guide = courseGuides['parallel-distributed-systems/MIT6.824'][locale]
    assert.ok(guide)
    assert.match(guide.steps[2], locale === 'en'
      ? /choose.*before starting Lab 5.*make shardkv.*5A–C.*5D.*own tests.*extension\.md/i
      : /开始 Lab 5 前.*选择.*make shardkv.*5A–C.*5D.*自编测试.*extension\.md/)
  })
}

checkReviewedCourseSections('parallel-distributed-systems/MIT6.824', [
  ['(?:Overview|概述)', [/public offering covered here is Spring 2026/i, /2026-05-15/],
    [/本页核对的公开课次为 Spring 2026/, /2026-05-15/], [/current offering|当前学期|当前为 Spring/i]]
])

checkReviewedCourseSections('computer-networks/CS168', [
  ['(?:Overview|概述)', [/public offering covered here is Fall 2026/i, /2026-12-18/, /fa26\.cs168\.io/],
    [/本页核对的公开课次为 Fall 2026/, /2026-12-18/, /fa26\.cs168\.io/], [/current offering|当前学期/i]],
  ['Week 7', [/<code>make run SCENARIO=leo<\/code>/], [/<code>make run SCENARIO=leo<\/code>/],
    [/SCENARIO=&lt;scenario&gt;/]],
  ['Project 3',
    [/<code>make run SCENARIO=leo<\/code>/, /replace <code>leo<\/code> with <code>datacenter<\/code> or <code>sensor<\/code>/],
    [/<code>make run SCENARIO=leo<\/code>/, /将 <code>leo<\/code> 分别替换为 <code>datacenter<\/code> 或 <code>sensor<\/code>/],
    [/make run SCENARIO=leo\|datacenter\|sensor/]]
])

for (const locale of ['en', 'zh'] as const) {
  const coursePath = 'computer-networks/CS168'
  for (const [heading, publicMaterials, restrictedVideos] of (locale === 'en' ? [
    ['Overview', /public materials include.*course calendar.*lecture slides/i, /lecture recordings are restricted/i],
    ['Course Materials', /calendar and lecture slides are public/i, /lecture recordings are restricted/i]
  ] : [
    ['概述', /公开资料包括.*课程日历.*课堂幻灯片/, /讲课录像访问受限/],
    ['课程资源', /课程日历和课堂幻灯片公开/, /讲课录像访问受限/]
  ]) as Array<[string, RegExp, RegExp]>) {
    test('CS168 recording access: ' + locale + ' ' + heading, async () => {
      const { content, contentLocale } = await loadCourse(locale, coursePath)
      const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath }, { removeFirstHeading: true })
      const section = html.split(/<h[23][^>]*>/).find(part => part.startsWith(heading + '</h'))
      assert.ok(section, 'missing section ' + heading)
      assert.match(section, publicMaterials)
      assert.match(section, restrictedVideos)
      assert.match(section, locale === 'en' ? /no videos playable without signing in/i : /未登录时没有可播放的录像/)
    })
  }

  test('CS168 recording access: ' + locale + ' resource facts', async () => {
    const { facts, faq } = await loadCourse(locale, coursePath)
    const videos = facts.resources.filter(resource => resource.kind === 'video')
    assert.ok(videos.length > 0, 'video availability is declared')
    assert.ok(videos.every(resource => resource.available === false), 'recordings are marked unavailable')
    assert.ok(!faq.some(item => /video lectures|有视频吗/i.test(item.q)), 'FAQ does not offer recordings')
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('course offering: ' + locale + ' labels the reviewed public materials', async () => {
    const { course } = await loadCourse(locale, 'computer-networks/CS168')
    assert.match(course.content, locale === 'en'
      ? /\[Fall 2026 public course site\]\(https:\/\/fa26\.cs168\.io\/\)/
      : /\[Fall 2026 公开课程站\]\(https:\/\/fa26\.cs168\.io\/\)/)
    const guide = courseGuides['parallel-distributed-systems/MIT6.824'][locale]
    assert.ok(guide)
    assert.match(guide.version, locale === 'en'
      ? /public offering covered here is Spring 2026.*2021 archive/i
      : /本指南核对的公开课次为 Spring 2026.*2021 归档/)
  })
}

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
    const docker = html.split('\n').find(line => line.startsWith('<li><strong>Docker')) || ''
    assert.match(docker, locale === 'zh'
      ? /<code>grader\/<\/code> 和 <code>public-tests\/<\/code>.+登录.+<code>course\/materials<\/code>.+预构建镜像.+挂载/
      : /<code>grader\/<\/code> and <code>public-tests\/<\/code>.+<code>course\/materials<\/code>.+course login.+prebuilt image.+mount/)
    assert.match(week8, locale === 'zh'
      ? /有课程权限时，在课程 Docker 镜像内用 grader 验证配置与必做功能点/
      : /With course access, use the grader in the course Docker image to check the configuration and required language features/)
    assert.match(week8, locale === 'zh'
      ? /<code>compilerlab\.yaml<\/code> 校验无误，必做功能点测试通过/
      : /<code>compilerlab\.yaml<\/code> validates and the required feature tests pass/)
    assert.doesNotMatch(week8, /算法题|algorithm tests|public suite/i)
    assert.match(week8, locale === 'zh'
      ? /无课程账号时，按公开功能点表自建正反例，检查合法程序的运行结果和非法程序的诊断/
      : /Without a course account, write positive and negative cases from the public feature list and check the run output for valid programs and diagnostics for invalid programs/)
    assert.match(week10, locale === 'zh'
      ? /用自设计语言实现两道算法题，将源码登记到 <code>compilerlab\.yaml<\/code> 的 <code>algorithms<\/code> 列表/
      : /Implement both algorithms in the designed language and register the source files under <code>algorithms<\/code> in <code>compilerlab\.yaml<\/code>/)
    assert.match(week10, locale === 'zh'
      ? /有课程权限时，完整公开套件通过，包括功能点和两道算法题/
      : /With course access, the full public suite passes, including the feature tests and both algorithm tasks/)
    assert.match(week10, locale === 'zh'
      ? /无课程账号时，运行两道算法题的公开样例，逐项比对实际输出和预期输出/
      : /Without a course account, run the public samples for both algorithms and compare actual and expected outputs/)
    assert.match(week10, locale === 'zh'
      ? /把功能正反例和算法样例的结果记为自测/
      : /record the feature case and algorithm sample results as self-tests/i)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test(`PKU Software Analysis distinguishes local and Docker grader prerequisites (${locale})`, async () => {
    const coursePath = 'programming-languages-design/PKU-SoftwareAnalysis'
    const { course } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(course.content, { locale, coursePath }, { removeFirstHeading: true })
    const lines = html.split('\n')
    const local = lines.find(line => /<li><strong>(?:Java and build tools|Java 与构建)/.test(line)) || ''
    const grader = lines.find(line => /<li><strong>Docker grader/.test(line)) || ''

    assert.match(local, locale === 'zh'
      ? /需要 JDK 17\+、Python 3\.8\+ 和 Make/
      : /requires JDK 17\+, Python 3\.8\+, and Make/)
    assert.match(local, locale === 'zh'
      ? /Make 调用仓库自带的 Gradle Wrapper（<code>\.\/gradlew<\/code>）/
      : /Make invokes the bundled Gradle Wrapper \(<code>\.\/gradlew<\/code>\)/)
    assert.match(grader, locale === 'zh'
      ? /仅运行 Docker grader 时，本机只需 Python 和 Docker/
      : /Running only the Docker grader requires just Python and Docker on the host/)
  })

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
  test(`CS242 A2 includes the dynamic scoping and typed extensions write-ups (${locale})`, async t => {
    const coursePath = 'programming-languages-design/CS242'
    const { course } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(course.content, { locale, coursePath }, { removeFirstHeading: true })
    const lines = html.split('\n')
    const assignment = lines.find(line => line.startsWith('<li><strong>Lambda Theory')) || ''
    const week = html.match(/<h4[^>]*>(?:Week 2|第 2 周)[\s\S]*?(?=<h4)/)?.[0] || ''
    const output = week.split('\n').find(line => /<strong>(?:Checkable output|可检查产出)/.test(line)) || ''

    for (const [label, section] of [['assignment', assignment], ['week 2 output', output]] as const) {
      await t.test(label, () => {
        assert.match(section, locale === 'zh' ? /第 3 题[^。]*40%/ : /Problem 3[^.]*40%/)
        assert.match(section, /40%[^.。\n]*<code>let<\/code>[^.。\n]*<code>rec<\/code>/)
        assert.match(section, locale === 'zh'
          ? /不安全[^。]*反例[^。]*说明[^。]*违反/
          : /counterexample[^.]*unsafe[^.]*explain[^.]*violates/)
        assert.match(section, locale === 'zh'
          ? /证明另一套[^。]*进展性与保持性/
          : /prove (?:both )?progress and preservation for the other/i)
        assert.match(section, locale === 'zh'
          ? /第 2\.2 题[^。]*15%[^。]*书面解答第 2 部分[^。]*保持动态作用域[^。]*<code>let<\/code>[^。]*操作语义/
          : /Problem 2\.2[^\n]*?15%[^.]*operational semantics for <code>let<\/code> that preserve dynamic scoping in Part 2 of the written solution/i)
        assert.match(section, locale === 'zh'
          ? /第 2\.1 题[^。]*求值证明[^。]*书面解答第 2 部分/
          : /Problem 2\.1[^.]*evaluation proof in Part 2 of the written solution/i)
      })
    }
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
  test(`CS242 A6 includes the Problem 1 write-up and linear type checker (${locale})`, async (t) => {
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

    const section13 = locale === 'zh' ? /第 1\.3 节[^。]*占作业 20%/ : /Section 1\.3[^.]*20% of the assignment/
    const linearTypeChecker = locale === 'zh'
      ? /改造 <code>assign6\/program\/ocaml\/src\/slang\.ml<\/code> 的类型检查器，要求每个绑定变量恰好使用一次，函数调用次数不受限制/
      : /update the type checker in <code>assign6\/program\/ocaml\/src\/slang\.ml<\/code> so each bound variable is used exactly once and functions may be called any number of times/i
    const rejectsBothCases = locale === 'zh'
      ? /拒绝重复使用变量的 <code>p_overused_var<\/code> 和未使用变量的 <code>p_unused_var<\/code>/
      : /reject <code>p_overused_var<\/code> for repeated use and <code>p_unused_var<\/code> for an unused binding/i

    await t.test('assignment checklist', () => {
      assert.match(assignment, section13)
      assert.match(assignment, linearTypeChecker)
      assert.match(assignment, rejectsBothCases)
    })
    await t.test('week 6 practice and output', () => {
      const practice = week.split('\n').find(line => /<strong>(?:Practice:|练习：)<\/strong>/.test(line)) || ''
      const output = week.split('\n').find(line => /<strong>(?:Checkable output:|可检查产出：)<\/strong>/.test(line)) || ''
      assert.match(practice, section13)
      assert.match(practice, linearTypeChecker)
      assert.match(output, rejectsBothCases)
    })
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
  test(`PKU Compilers links the original GitHub profile in the attribution (${locale})`, async () => {
    const coursePath = 'compilers/PKU-Compilers'
    const { course } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(course.content, { locale, coursePath }, { removeFirstHeading: true })
    const attribution = html.split('\n').find(line => line.startsWith('<p>') && line.includes('@PKUFlyingPig')) || ''
    assert.match(attribution, /<a href="https:\/\/github\.com\/MaxXSoft"(?:\s[^>]*)?>@MaxXing<\/a>/)
    assert.match(html, /href="https:\/\/blog\.maxxsoft\.net\/index\.php\/archives\/145\/"/)
  })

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

const computerGraphicsPaths = [
  'computer-graphics/15462',
  'computer-graphics/CS148',
  'computer-graphics/GAMES101',
  'computer-graphics/GAMES103',
  'computer-graphics/GAMES202',
  'computer-graphics/USTC ComputerGraphics'
] as const

test('computer graphics rewrites keep complete metadata, visible content and derived indexes', async () => {
  const firstPerson = /\b(?:I|I'm|I've|I'd|I'll|me|my|mine|myself|we|we're|we've|we'd|we'll|us|our|ours|ourselves)\b/i
  const chineseFirstPerson = /我|咱|笔者|本人|亲测/
  const oldWording = /I took the version|I did not take|没有系统上过|重装系统|白嫖|圣经级|巨佬|网红|个人感觉|我当时|我的理解|我推荐|我选择|大家|朋友们|I recommend|I personally|I haven't taken|I have taken|very young and handsome|handsome|epidemic|Unoffical|个人觉得|国内相当有名|well-known graphics course in China|less in-depth compared to GAMES101|比起 GAMES101 浅|excellent resource for learning about physical simulation|很棒的学习资源|it's manageable|相信完成了 GAMES101 的同学都有能力|I personally feel|Mr\. Liu Ligang|看起来更加数学化|The latest public offering is Spring 2026|最新公开学期为 Spring 2026/i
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

  for (const locale of ['en', 'zh'] as const) {
    for (const path of computerGraphicsPaths) {
      const label = `${locale}/${path}`
      const markdown = await readFile(`course-content/${locale}/${path}.md`, 'utf8')
      assert.ok(markdown.includes('2026-12-21'), `${label}: visible check date`)
      assert.doesNotMatch(markdown, contactOrPromotion, `${label}: source contact residue`)

      const { course, facts, faq } = await loadCourse(locale, path)
      const seo = getCourseSeo(course, locale, facts)
      assert.ok(seo.title.trim().length > 0, `${label}: SEO title`)
      assert.ok([...seo.description].length <= 158, `${label}: description limit`)
      assert.match(seo.description, /[.!?。！？]$/, `${label}: complete description`)
      assert.doesNotMatch(seo.description, /\.\.\.|…/, `${label}: truncated description`)
      assertClean(seo.description, `${label}: SEO description`)

      const schema = courseSchema(course, locale, facts)
      assert.equal(schema.name, course.title, `${label}: Course schema name`)
      assert.equal(schema.description, seo.description, `${label}: Course schema description`)
      assert.ok(schema.sameAs, `${label}: Course schema sameAs`)
      assert.equal(faqSchema(faq, locale).mainEntity.length, faq.length, `${label}: FAQ schema count`)
      assert.ok(facts.resources.some(resource => resource.kind === 'website' && resource.url), `${label}: website resource`)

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

      const metadata = await generateMetadata({ params: Promise.resolve({ locale, path: path.split('/') }) })
      assert.deepEqual(metadata.title, { absolute: seo.title }, `${label}: page title`)
      assert.equal(metadata.description, seo.description, `${label}: page description`)
      assert.equal(metadata.openGraph?.title, seo.title, `${label}: OG title`)
      assert.equal(metadata.openGraph?.description, seo.description, `${label}: OG description`)
      assert.equal(metadata.twitter?.title, seo.title, `${label}: Twitter title`)
      assert.equal(metadata.twitter?.description, seo.description, `${label}: Twitter description`)
      assert.equal(metadata.alternates?.canonical, absoluteUrl(localizedPath(locale, `/course/${path}`)), `${label}: canonical`)
      assert.deepEqual(metadata.alternates?.languages, {
        en: absoluteUrl(localizedPath('en', `/course/${path}`)),
        zh: absoluteUrl(localizedPath('zh', `/course/${path}`)),
        'x-default': absoluteUrl(localizedPath('en', `/course/${path}`))
      }, `${label}: language alternates`)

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

    const category = buildCourseCatalog(locale).find(item => item.slug === 'computer-graphics')
    assert.ok(category, `${locale}: computer-graphics catalog category`)
    assert.deepEqual(category.courses.map(item => item.path).sort(), [...computerGraphicsPaths].sort(), `${locale}: catalog paths`)
    for (const entry of category.courses) {
      assert.ok(entry.description && entry.summary, `${locale} ${entry.path}: catalog description and summary`)
      assertClean(entry.description, `${locale} ${entry.path}: catalog description`)
      assertClean(entry.summary!, `${locale} ${entry.path}: catalog summary`)
    }

    const response = await courseCatalog(new Request(`http://localhost/api/${locale}/courses`), { params: Promise.resolve({ locale }) })
    assert.equal(response.status, 200, `${locale}: course catalog API status`)
    const categories = await response.json() as Array<{ slug: string; courses: Array<{ path: string; description: string; summary?: string; summaryEn?: string }> }>
    const apiCategory = categories.find(item => item.slug === 'computer-graphics')
    assert.ok(apiCategory, `${locale}: course catalog API category`)
    assert.deepEqual(apiCategory.courses.map(item => item.path).sort(), [...computerGraphicsPaths].sort(), `${locale}: course catalog API paths`)
    for (const entry of apiCategory.courses) {
      assertClean(entry.description, `${locale} ${entry.path}: API description`)
      if (entry.summary) assertClean(entry.summary, `${locale} ${entry.path}: API summary`)
      if (entry.summaryEn) assertClean(entry.summaryEn, `${locale} ${entry.path}: API summaryEn`)
    }

    for (const [query, expectedPath] of [
      ['15-362', 'computer-graphics/15462'],
      ['CS148', 'computer-graphics/CS148'],
      ['GAMES101', 'computer-graphics/GAMES101'],
      ['GAMES103', 'computer-graphics/GAMES103'],
      ['GAMES202', 'computer-graphics/GAMES202'],
      ['00106501', 'computer-graphics/USTC ComputerGraphics']
    ] as const) {
      const searchResponse = await search(new NextRequest(`http://localhost/api/search?q=${encodeURIComponent(query)}&locale=${locale}`))
      assert.equal(searchResponse.status, 200, `${locale}: search API status for ${query}`)
      const data = await searchResponse.json() as { results: Array<{ course: { path: string } }> }
      assert.ok(data.results.some(result => result.course.path === expectedPath), `${locale}: search ${query} returns ${expectedPath}`)
    }
  }

  const guide = courseGuides['computer-graphics/GAMES101']
  assert.equal(guide.updatedAt, '2026-12-21')
  for (const locale of ['en', 'zh'] as const) {
    const text = guide[locale]!
    assert.ok([...text.description].length <= 158, `GAMES101 guide ${locale}: description length`)
    assert.match(text.description, /[.!?。！？]$/, `GAMES101 guide ${locale}: complete description`)
    assert.doesNotMatch(text.description, /\.\.\.|…/, `GAMES101 guide ${locale}: truncated description`)
    for (const value of [text.title, text.description, text.prerequisites, text.pitfalls, text.version, ...text.steps]) {
      assertClean(value, `GAMES101 guide ${locale}`)
    }
  }
})

test('computer graphics pages document verified versions, projects, environments and access limits', async () => {
  const expectedH1: Record<string, string> = {
    'computer-graphics/15462': 'CMU 15-462 : COMPUTER GRAPHICS',
    'computer-graphics/CS148': 'Stanford CS148',
    'computer-graphics/GAMES101': 'GAMES101',
    'computer-graphics/GAMES103': 'GAMES103',
    'computer-graphics/GAMES202': 'GAMES202',
    'computer-graphics/USTC ComputerGraphics': 'USTC Computer Graphics'
  }
  const required: Record<string, { en: RegExp[]; zh: RegExp[]; excluded?: RegExp[] }> = {
    'computer-graphics/15462': {
      en: [/Fall 2026/, /15-362\/662/, /Oscar Dadfar/, /A1.*Rasterizer/i, /A2.*MeshEdit/i, /A3.*Path Tracing/i, /A4.*Animation/i, /A5.*Sandbox/i, /Scotty3D/, /--run-tests/, /Gradescope/, /Piazza/, /YouTube/, /writeup-A1\.html/, /render\.png/, /model\.js3d/, /animation\.mp4/, /2026-12-21/],
      zh: [/2026 年秋季/, /15-362\/662/, /Oscar Dadfar/, /A1 光栅化/, /A2 网格编辑/, /A3 路径追踪/, /A4 动画/, /A5 沙盒/, /Scotty3D/, /--run-tests/, /Gradescope/, /Piazza/, /YouTube/, /writeup-A1\.html/, /render\.png/, /model\.js3d/, /animation\.mp4/, /2026-12-21/],
      excluded: [/The latest public offering is Spring 2026/i, /最新公开学期为 Spring 2026/]
    },
    'computer-graphics/CS148': {
      en: [/Fall 2026/, /Ron Fedkiw/, /NVIDIA Auditorium/, /CS 107/, /MATH 51/, /Blender/, /Python/, /50% homework and 50% final project/, /Mastery Points/, /Zoom/, /Canvas/, /Panopto/, /project proposal is due November 9/i, /HW1 Blender Setup/, /HW8 Texturing/, /Fundamentals of Computer Graphics/, /2026-12-21/],
      zh: [/2026 年秋季/, /Ron Fedkiw/, /NVIDIA Auditorium/, /CS 107/, /MATH 51/, /Blender/, /Python/, /作业 50% 与期末项目 50%/, /Mastery Points/, /Zoom/, /Canvas/, /Panopto/, /11 月 9 日/, /HW1 配置 Blender/, /HW8 纹理/, /Fundamentals of Computer Graphics/, /2026-12-21/],
      excluded: [/less in-depth compared to GAMES101/i, /比起 GAMES101 浅/]
    },
    'computer-graphics/GAMES101': {
      en: [/Spring 2020/, /Lingqi Yan/, /UCSB/, /22 lectures|22-lecture/, /SmartChair/, /Bilibili/, /OpenCV/, /Eigen/, /de Casteljau/, /Möller–Trumbore/, /BVH/, /Russian roulette/i, /Cornell box/i, /mass-spring/i, /Verlet/, /ysj1173886760/, /Final_Project\.pdf/, /2026-12-21/, /eight programming assignments|eight C\+\+ assignments|eight C\+\+ projects/i],
      zh: [/2020 年春季/, /闫令琪/, /UCSB/, /22 讲/, /SmartChair/, /B 站/, /OpenCV/, /Eigen/, /de Casteljau/, /Möller–Trumbore/, /BVH/, /俄罗斯轮盘/, /Cornell Box/, /质点弹簧/, /Verlet/, /ysj1173886760/, /Final_Project\.pdf/, /2026-12-21/, /8 次编程作业/],
      excluded: [/well-known graphics course in China/i, /国内相当有名/, /just as I did/i, /相信你会和我一样/]
    },
    'computer-graphics/GAMES103': {
      en: [/2021/, /Huamin Wang/, /Ohio State University/, /Style3D/, /Unity/, /C#/, /Leapfrog/, /Angry Bunny/, /Cloth Simulation/, /Bouncy House/, /Pool Ripples/, /PBD/, /St\. Venant–Kirchhoff/, /Laplacian/, /conjugate-gradient/, /@indevn/, /SmartChair|CES-Alpha/, /closed/, /2026-12-21/],
      zh: [/2021/, /王华民/, /俄亥俄州立大学/, /Style3D/, /Unity/, /C#/, /Leapfrog/, /Angry Bunny/, /Cloth Simulation/, /Bouncy House/, /Pool Ripples/, /PBD/, /有限元/, /Laplacian/, /共轭梯度/, /@indevn/, /SmartChair|CES-Alpha/, /关闭/, /2026-12-21/],
      excluded: [/excellent resource for learning about physical simulation/i, /很棒的学习资源/]
    },
    'computer-graphics/GAMES202': {
      en: [/Spring 2021/, /Lingqi Yan/, /UCSB/, /15 lectures/, /WebGL/, /GLSL/, /shadow map/i, /PCF/, /PCSS/, /Precomputed Radiance Transfer/, /Screen Space Ray Tracing/, /Kulla-Conty/, /Reprojection/, /TemporalAccumulation/, /OpenEXR/, /SmartChair/, /Bilibili/, /2026-12-21/],
      zh: [/2021 年春季/, /闫令琪/, /UCSB/, /15 讲/, /WebGL/, /GLSL/, /Shadow Map/, /PCF/, /PCSS/, /预计算辐射传输/, /屏幕空间光线追踪/, /Kulla-Conty/, /Reprojection/, /TemporalAccumulation/, /OpenEXR/, /SmartChair/, /B 站/, /2026-12-21/],
      excluded: [/it's manageable/i, /相信完成了 GAMES101 的同学都有能力/]
    },
    'computer-graphics/USTC ComputerGraphics': {
      en: [/Spring 2020/, /Liu Ligang/, /School of Mathematical Sciences/, /00106501/, /50% homework, 20% final project, and 30%/, /MiniDraw/, /Image Warping/, /Poisson Image Editing/, /ARAP/, /mass-spring/i, /Taichi/, /Shader/, /path tracing/i, /Ubpa\/USTC_CG/, /UEngine/, /GAMES102|Utopia/, /SmartChair/, /2026-12-21/],
      zh: [/2020 年春夏学期/, /刘利刚/, /数学科学学院/, /00106501/, /平时作业 50%、期末大作业 20%、闭卷期末考试 30%/, /MiniDraw/, /图像变形/, /泊松图像编辑/, /ARAP/, /质点弹簧/, /Taichi/, /着色器/, /路径追踪/, /Ubpa\/USTC_CG/, /UEngine/, /Utopia/, /SmartChair/, /2026-12-21/],
      excluded: [/I personally feel/i, /个人感觉/, /Mr\. Liu Ligang/i, /看起来更加数学化/]
    }
  }
  const prerequisiteChecks: Record<string, { en: RegExp[]; zh: RegExp[] }> = {
    'computer-graphics/15462': { en: [/15-213/, /C\/C\+\+/], zh: [/15-213/, /C\/C\+\+/] },
    'computer-graphics/CS148': { en: [/CS 107/, /MATH 51/], zh: [/CS 107/, /MATH 51/] },
    'computer-graphics/GAMES101': { en: [/algorithms and data structures/, /C\+\+/], zh: [/算法与数据结构/, /C\+\+/] },
    'computer-graphics/GAMES103': { en: [/programming \(C\/C\+\+\/C#\/JavaScript\)/, /basic graphics knowledge/], zh: [/编程能力（C\/C\+\+\/C#\/JavaScript）/, /基础图形学知识/] },
    'computer-graphics/GAMES202': { en: [/GAMES101/, /calculus/], zh: [/GAMES101/, /微积分/] },
    'computer-graphics/USTC ComputerGraphics': { en: [/Data Structures/], zh: [/数据结构/] }
  }

  for (const [path, rules] of Object.entries(required)) {
    for (const locale of ['en', 'zh'] as const) {
      const { course, facts } = await loadCourse(locale, path)
      assert.equal(course.title, expectedH1[path], `${locale}/${path}: H1`)
      for (const pattern of rules[locale]) assert.match(course.content, pattern, `${locale}/${path}: ${pattern}`)
      for (const pattern of rules.excluded || []) assert.doesNotMatch(course.content, pattern, `${locale}/${path}: excluded ${pattern}`)
      for (const pattern of prerequisiteChecks[path][locale]) assert.match(facts.prerequisites || '', pattern, `${locale}/${path}: prerequisites ${pattern}`)

      const weeks = course.content.split(/^### (?=(?:Week \d+|第 \d+ 周))/m).slice(1)
      assert.ok(weeks.length >= 8, `${locale}/${path}: weekly plan length`)
      for (const week of weeks) {
        for (const marker of locale === 'zh' ? ['主题：', '练习：', '可检查产出：'] : ['Topic:', 'Practice:', 'Checkable output:']) {
          assert.ok(week.includes(marker), `${locale}/${path}: week missing ${marker}`)
        }
      }
    }
  }

  for (const locale of ['en', 'zh'] as const) {
    const cmu = await loadCourse(locale, 'computer-graphics/15462')
    const books = cmu.facts.resources.filter(resource => resource.kind === 'textbook' && resource.url)
    assert.equal(books.length, 3, `${locale}/15462: three supplementary textbooks`)
    assert.ok(books.every(book => book.available !== false), `${locale}/15462: textbooks available`)
    assert.ok(cmu.facts.resources.some(resource => resource.kind === 'video' && resource.url.startsWith('https://www.youtube.com/')), `${locale}/15462: YouTube video`)
    assert.ok(cmu.facts.resources.some(resource => resource.kind === 'website' && resource.url === 'https://15362.courses.cs.cmu.edu/fall2026/'), `${locale}/15462: Fall 2026 site`)
    assert.equal(courseSchema(cmu.course, locale, cmu.facts).sameAs, 'https://15362.courses.cs.cmu.edu/fall2026/', `${locale}/15462: sameAs`)

    const cs148 = await loadCourse(locale, 'computer-graphics/CS148')
    assert.equal(cs148.facts.resources.some(resource => resource.kind === 'video' && resource.available !== false && resource.url), false, `${locale}/CS148: no public video`)
    assert.ok(cs148.facts.resources.some(resource => resource.kind === 'website' && resource.url === 'https://web.stanford.edu/class/cs148/index.html'), `${locale}/CS148: website`)
    assert.ok(cs148.facts.resources.some(resource => resource.kind === 'assignment' && resource.url === 'https://web.stanford.edu/class/cs148/assignments.html'), `${locale}/CS148: assignments`)

    const games101 = await loadCourse(locale, 'computer-graphics/GAMES101')
    assert.ok(games101.facts.resources.some(resource => resource.kind === 'video' && resource.url.startsWith('https://www.bilibili.com/video/BV1X7411F744')), `${locale}/GAMES101: Bilibili`)
    assert.ok(games101.facts.resources.some(resource => resource.kind === 'assignment' && resource.url === 'http://games-cn.org/forums/topic/allhw/'), `${locale}/GAMES101: assignments`)

    const games103 = await loadCourse(locale, 'computer-graphics/GAMES103')
    assert.ok(games103.facts.resources.some(resource => resource.kind === 'video' && resource.url === 'https://www.bilibili.com/video/BV12Q4y1S73g'), `${locale}/GAMES103: Bilibili`)
    assert.ok(games103.facts.resources.some(resource => resource.kind === 'assignment' && resource.url === 'https://github.com/indevn/GAMES103/tree/main/HW'), `${locale}/GAMES103: assignments`)

    const games202 = await loadCourse(locale, 'computer-graphics/GAMES202')
    assert.ok(games202.facts.resources.some(resource => resource.kind === 'video' && resource.url === 'https://www.bilibili.com/video/BV1YK4y1T7yY'), `${locale}/GAMES202: Bilibili`)
    assert.ok(games202.facts.resources.some(resource => resource.kind === 'assignment' && resource.url === 'http://games-cn.org/forums/topic/games202zuoyehuizong/'), `${locale}/GAMES202: assignments`)

    const ustc = await loadCourse(locale, 'computer-graphics/USTC ComputerGraphics')
    const ustcWebsite = 'http://staff.ustc.edu.cn/~lgliu/Courses/ComputerGraphics_2020_spring-summer/default.htm'
    assert.ok(ustc.facts.resources.some(resource => resource.kind === 'website' && resource.url === ustcWebsite), `${locale}/USTC: website`)
    assert.ok(ustc.facts.resources.some(resource => resource.kind === 'video' && resource.url.startsWith('https://www.bilibili.com/video/BV1iT4y1o7oM/')), `${locale}/USTC: Bilibili`)
    assert.ok(ustc.facts.resources.some(resource => resource.kind === 'assignment' && resource.url === ustcWebsite), `${locale}/USTC: assignment website`)
    assert.equal(courseSchema(ustc.course, locale, ustc.facts).sameAs, ustcWebsite, `${locale}/USTC: sameAs`)
  }

  assert.equal(courseGuides['computer-graphics/GAMES101'].updatedAt, '2026-12-21')
})

test('CMU MeshEdit checks required and selected A2 operations in both locales', async t => {
  for (const locale of ['en', 'zh'] as const) {
    await t.test(locale, async () => {
      const { course } = await loadCourse(locale, 'computer-graphics/15462')
      const en = locale === 'en'
      const assignment = course.content.split('\n').find(line => line.startsWith('- **A2 ')) || ''
      const selfStudy = course.content.split(en ? '### Self-Study Adaptation' : '### 自学者适配')[1]?.split('\n## ')[0] || ''
      const week5 = course.content.split(en ? '### Week 5:' : '### 第 5 周：')[1]?.split('\n### ')[0] || ''

      for (const text of [assignment, selfStudy, week5]) {
        assert.match(text, en ? /required[^.!?\n]*selected/i : /必做[^。\n]*实际选做/)
      }
      assert.match(assignment, en ? /--run-tests a2\.[^!\n]*includes unselected options/i : /--run-tests a2\.[^。\n]*包含未选项/)
      assert.doesNotMatch(selfStudy, /every available .*suite passes|所有可用的 .*全部通过/)
      assert.doesNotMatch(week5, /Passing `a2\.` tests|`a2\.` 测试通过/)
    })
  }
})

test('CS148 requires original focal geometry and at least half the overall geometry from scratch', async t => {
  for (const locale of ['en', 'zh'] as const) {
    await t.test(locale, async () => {
      const { course } = await loadCourse(locale, 'computer-graphics/CS148')
      const en = locale === 'en'
      const project = course.content.split('\n').find(line => line.startsWith(en ? '- **Final Project:' : '- **期末项目：')) || ''
      const finalWeek = course.content.split(en ? '### Week 10:' : '### 第 10 周：')[1]?.split('\n## ')[0] || ''
      for (const text of [project, finalWeek]) {
        assert.match(text, en
          ? /main geometry[^.]*from scratch[^.]*at least half[^.]*scene geometry/i
          : /从零制作主体几何[^。]*至少一半[^。]*场景几何/)
      }
    })
  }
})

test('CS148 lists the Fall 2026 HW8 dates as an exception to the usual schedule', async t => {
  for (const locale of ['en', 'zh'] as const) {
    await t.test(locale, async () => {
      const { course } = await loadCourse(locale, 'computer-graphics/CS148')
      const en = locale === 'en'
      const schedule = course.content.split('\n').find(line => line.startsWith(en ? 'Fall 2026 grades' : '2026 年秋季学期不设考试')) || ''
      assert.match(schedule, en ? /usually.*Tuesdays.*following Monday/i : /通常.*周二发布.*下周一截止/)
      assert.match(schedule, en
        ? /HW8.*released on November 17, 2026.*due on November 30, 2026/i
        : /HW8.*2026 年 11 月 17 日发布.*11 月 30 日截止/)
    })
  }
})

test('CS148 distinguishes Cycles project deliverables from ray tracer exercises', async () => {
  for (const locale of ['en', 'zh'] as const) {
    const { course } = await loadCourse(locale, 'computer-graphics/CS148')
    const line = (label: string) => course.content.split('\n').find(text => text.startsWith(label)) || ''
    const en = locale === 'en'
    assert.match(line(en ? '- **HW6' : '- **HW6'), en
      ? /nine render passes.*motion blur.*depth of field.*volume rendering/i
      : /9 个渲染通道.*运动模糊.*景深.*体渲染/)
    assert.match(line('- **HW7'), en ? /sketch.*from scratch.*materials.*lighting.*advanced/i : /草图.*从零.*材质.*灯光.*高级/)
    assert.match(line('- **HW8'), en ? /UV unwrap.*two.*reference.*prototype/i : /UV 展开.*参考.*原型/)
    const project = line(en ? '- **Final Project:' : '- **期末项目：')
    assert.match(project, en
      ? /Blender Cycles.*main.*report.*different camera angle.*without textures.*packed.*\.blend/
      : /Blender Cycles.*主图.*报告.*另一视角.*无纹理.*打包.*\.blend/)
    assert.doesNotMatch(project, /implement a ray tracer|实现光线追踪器/)
    const finalWeek = course.content.split(en ? '### Week 10:' : '### 第 10 周：')[1]?.split('\n## ')[0] || ''
    assert.match(finalWeek, en ? /Main.*report.*different camera angle.*without textures.*\.blend/ : /主图.*报告.*另一视角.*无纹理.*\.blend/)
  }
})

test('CS148 HW1 separates the Stanford-only sample demo from local self-study', async t => {
  for (const locale of ['en', 'zh'] as const) {
    await t.test(locale, async () => {
      const { course } = await loadCourse(locale, 'computer-graphics/CS148')
      const en = locale === 'en'
      const access = course.content.split(en ? '## Scope, Version, and Access' : '## 课程范围、版本与访问')[1]?.split('\n## ')[0] || ''
      const hw1 = course.content.split('\n').find(line => /^- \*\*\[?HW1\b/.test(line)) || ''
      const selfStudy = course.content.split(en ? '### Self-Study Adaptation' : '### 自学者适配')[1]?.split('\n## ')[0] || ''
      const week1 = course.content.split(en ? '### Week 1:' : '### 第 1 周：')[1]?.split('\n### ')[0] || ''

      assert.match(access, en ? /HW1.*sample.*Stanford email/i : /HW1.*样例.*Stanford 邮箱/)
      assert.match(hw1, en ? /Stanford email.*DemoFinished\.blend.*without lag/i : /Stanford 邮箱.*DemoFinished\.blend.*流畅/)
      for (const text of [hw1, week1]) {
        assert.match(text, en ? /replace.*default cube.*UV sphere/i : /(?:UV 球.*替换默认立方体|删除默认立方体.*添加 UV 球)/)
        assert.match(text, en ? /Workbench.*render|render.*Workbench/i : /Workbench.*渲染/)
        assert.match(text, en ? /run.*script.*Scripting/i : /Scripting.*运行.*脚本/)
      }
      for (const text of [selfStudy, week1]) {
        assert.match(text, en ? /self-designed substitute.*scene/i : /自拟替代.*场景/)
      }
      assert.doesNotMatch(selfStudy, en ? /public.*work through the eight assignments/i : /公开.*完成八次作业/)
    })
  }
})

test('CS148 HW2 and week 2 describe the three Blender deliverables', async t => {
  for (const locale of ['en', 'zh'] as const) {
    await t.test(locale, async () => {
      const { course } = await loadCourse(locale, 'computer-graphics/CS148')
      const en = locale === 'en'
      const hw2 = course.content.split('\n').find(line => /^- \*\*\[?HW2\b/.test(line)) || ''
      const week2 = course.content.split(en ? '### Week 2:' : '### 第 2 周：')[1]?.split('\n### ')[0] || ''
      for (const text of [hw2, week2]) {
        assert.match(text, en ? /write.*cube OBJ.*import/i : /编写.*立方体.*OBJ.*导入/)
        assert.match(text, en ? /four.*cone.*script.*Blender GUI/i : /脚本.*Blender GUI.*四组圆锥变换/)
        assert.match(text, en ? /compare|match/i : /比对|一致/)
        assert.match(text, en ? /reference image.*model/i : /参考图.*自建模型/)
        assert.doesNotMatch(text, en ? /verify camera views|camera\/projection behavior|rendered triangle scene|projection pipeline/i : /验证不同相机视角|相机与投影行为正确|三角形场景渲染图|投影管线说明/)
      }
    })
  }
})

test('CS148 HW3-HW5 and the weekly plan match the Blender exercises in both locales', async () => {
  for (const locale of ['en', 'zh'] as const) {
    const { course } = await loadCourse(locale, 'computer-graphics/CS148')
    const en = locale === 'en'
    const assignment = (label: string, nextLabel: string) => course.content.split(label)[1]?.split(nextLabel)[0] || ''
    const week = (label: string) => course.content.split(label)[1]?.split(/\n### /)[0] || ''

    const hw3 = assignment(en ? '- **HW3 — Ray Tracing:**' : '- **HW3 光线追踪：**', en ? '- **HW4 —' : '- **HW4 光照')
    assert.match(hw3, /scene\.ray_cast/)
    assert.match(hw3, en ? /complete.*SimpleRT.*Python/i : /补全.*SimpleRT.*Python/)
    assert.match(hw3, en ? /six checkpoints/i : /六个检查点/)
    for (const effect of en ? [/shadow/i, /BRDF/i, /reflection/i, /Fresnel/i, /transmission/i] : [/阴影/, /BRDF/, /反射/, /Fresnel/, /透射/]) {
      assert.match(hw3, effect)
    }
    assert.doesNotMatch(hw3, en ? /^(?:Implement camera rays|Implement a basic ray tracer)/im : /^(?:生成相机光线并实现.*求交|实现基础光线追踪器)/m)

    const hw4 = assignment(en ? '- **HW4 — Lighting and Shading:**' : '- **HW4 光照与着色：**', en ? '- **HW5 —' : '- **HW5')
    assert.match(hw4, en ? /Cycles.*materials.*lighting.*compose/i : /Cycles.*材质.*灯光.*构图/)
    assert.doesNotMatch(hw4, en ? /implement local illumination/i : /实现局部光照/)

    const hw5 = assignment(en ? '- **HW5 — Global Illumination:**' : '- **HW5 全局光照：**', en ? '- **HW6 —' : '- **HW6')
    assert.match(hw5, en ? /area lights.*low-discrepancy sampling.*indirect diffuse/i : /面光源.*低差异采样.*间接漫反射/)
    assert.match(hw5, /SimpleRT/)
    assert.match(hw5, en ? /three.*480 × 480.*renders.*sampling code/i : /三张.*480 × 480.*渲染图.*采样代码/)
    assert.doesNotMatch(hw5, en ? /Cycles|path tracing|photon mapping/i : /Cycles|路径追踪|光子映射/)

    const week3 = week(en ? '### Week 3:' : '### 第 3 周：')
    assert.match(week3, /scene\.ray_cast/)
    assert.match(week3, en ? /six checkpoints/i : /六个检查点/)
    assert.doesNotMatch(week3, en ? /Implement a basic ray tracer/i : /实现基础光线追踪器/)

    const week4 = week(en ? '### Week 4:' : '### 第 4 周：')
    assert.match(week4, en ? /Cycles.*materials.*lighting.*composition/i : /Cycles.*材质.*灯光.*构图/)

    const week5 = week(en ? '### Week 5:' : '### 第 5 周：')
    assert.match(week5, en ? /area lights.*low-discrepancy sampling.*indirect diffuse/i : /面光源.*低差异采样.*间接漫反射/)
    assert.match(week5, /SimpleRT/)
    assert.match(week5, en ? /sampling code/i : /采样代码/)
    assert.doesNotMatch(week5, /Cycles/)
  }
})

test('CMU 15-462 keeps A1 and A4 writeups beside their asset directories', async t => {
  for (const locale of ['en', 'zh'] as const) {
    await t.test(locale, async () => {
      const { course } = await loadCourse(locale, 'computer-graphics/15462')
      for (const [assignment, assets] of [['A1', ['render.png', 'render.js3d']], ['A4', ['animation.js3d', 'animation.mp4']]] as const) {
        const row = course.content.split('\n').find(line => line.startsWith(`- **${assignment} `)) || ''
        assert.ok(row.includes(`\`assignments/writeup-${assignment}.html\``), `${assignment} template must stay in assignments/`)
        const assetText = row.split(`\`assignments/${assignment}-writeup/\``)[1]?.split(locale === 'en' ? 'Pitfall:' : '易错点：')[0] || ''
        for (const asset of assets) assert.ok(assetText.includes(`\`${asset}\``), `${assignment} asset directory must contain ${asset}`)
        assert.doesNotMatch(assetText, /writeup-A[14]\.html/)
        assert.match(row, locale === 'en' ? /relative path/i : /相对路径/)
      }
    })
  }
})

test('GAMES202 Assignment 2 separates offline PRT, WebGL rotation, and required screenshots', async t => {
  for (const locale of ['en', 'zh'] as const) {
    await t.test(locale, async () => {
      const { course } = await loadCourse(locale, 'computer-graphics/GAMES202')
      const en = locale === 'en'
      const assignment = course.content.split('\n').find(line => line.startsWith(en ? '- **Assignment 2 —' : '- **作业 2：')) || ''
      const week4 = course.content.split(en ? '### Week 4:' : '### 第 4 周：')[1]?.split('\n### ')[0] || ''
      assert.match(assignment, en
        ? /Offline in C\+\+[^.]*ProjEnv::PrecomputeCubemapSH[^.]*unshadowed and shadowed[^.]*\./
        : /离线 C\+\+[^。]*ProjEnv::PrecomputeCubemapSH[^。]*无阴影与有阴影[^。]*。/)
      assert.match(assignment, /WebGL[^。\n]*`light\.txt`[^。\n]*`transport\.txt`[^。\n]*`precomputeL`[^。\n]*`precomputeLT`/)
      assert.match(assignment, en
        ? /`WebGLRenderer\.js`[^.]*rotated `precomputeL`[^.]*shader/
        : /`WebGLRenderer\.js`[^。]*旋转后的 `precomputeL`[^。]*着色器/)
      for (const section of [assignment, week4]) {
        assert.match(section, en
          ? /Required screenshots[^.\n]*`PRT_Unshadowed_\*\.png`[^\n]*`PRT_Shadowed_\*\.png`/
          : /必交截图[^。\n]*`PRT_Unshadowed_\*\.png`[^。\n]*`PRT_Shadowed_\*\.png`/)
        assert.match(section, en
          ? /Optional outputs[^\n]*`PRT_InterRef_\*\.png`[^\n]*`PRT_Rotation_\*\.gif`/
          : /提高项[^。\n]*`PRT_InterRef_\*\.png`[^。\n]*`PRT_Rotation_\*\.gif`/)
      }
    })
  }
})

test('GAMES202 scopes WebGL to Assignments 0-4 and describes Assignment 5 as C++/CMake', async () => {
  for (const locale of ['en', 'zh'] as const) {
    const { course } = await loadCourse(locale, 'computer-graphics/GAMES202')
    const en = locale === 'en'
    const environment = course.content.split(en ? '## Assignments, Environment, and Checks' : '## 作业、环境与检查方法')[1]?.split(en ? '\n- **Assignment 0' : '\n- **作业 0')[0] || ''
    assert.match(course.content, en
      ? /WebGL starter packages.*Assignment 0.*Assignments 1–4/
      : /WebGL.*作业 0.*作业 1–4/)
    assert.doesNotMatch(course.content, en
      ? /WebGL starter packages.*Assignments 1–5/
      : /WebGL 框架.*作业 1–5/)

    const assignment5 = course.content.split(en ? '- **Assignment 5 —' : '- **作业 5：')[1]?.split(en ? '\n- **Final' : '\n- **期末大作业')[0] || ''
    assert.match(environment, /CMake\/C\+\+17/)
    assert.match(environment, /src\/main\.cpp/)
    assert.match(environment, en ? /reads and writes EXR/i : /读取 EXR.*写入 EXR/)
    assert.match(assignment5, /src\/denoiser\.cpp/)
    assert.doesNotMatch(assignment5, /WebGL|browser|浏览器/)
  }
})

test('GAMES103 shows Ohio State on both course pages and search API responses', async () => {
  const path = 'computer-graphics/GAMES103'
  for (const locale of ['en', 'zh'] as const) {
    assert.equal((await getUniversityCatalog(locale)).some(university => university.slug === 'oregon-state'), false, `${locale}: obsolete Oregon State route`)
    assert.equal(catalogRoutes[locale].universities.includes('oregon-state'), false, `${locale}: obsolete generated Oregon State route`)
    const response = await search(new NextRequest(
      'http://localhost/api/search?q=GAMES103%20Ohio&locale=' + locale
    ))
    assert.equal(response.status, 200)
    const { results } = await response.json() as { results: Array<{ course: { path: string; university: string } }> }
    assert.match(results.find(result => result.course.path === path)?.course.university || '', /Ohio State University/)
    const { course } = await loadCourse(locale, path)
    const university = locale === 'en' ? /Ohio State University/ : /俄亥俄州立大学/
    assert.match(course.university || '', university)
    assert.match(course.content, university)
    assert.doesNotMatch(course.content, /Oregon State University/)
  }
})

for (const locale of ['en', 'zh'] as const) {
  const path = 'parallel-distributed-systems/CS149'
  const assignments = locale === 'en'
    ? /^Stanford CS149 Fall 2025[^.]*Trainium2[^.]*H100[^.]*\./
    : /^斯坦福 CS149 Fall 2025[^。]*Trainium2[^。]*H100[^。]*。/
  const archive = locale === 'en'
    ? /\. [^.]*CMU 15-418 Spring 2018 archive\.$/
    : /。[^。]*CMU 15-418 Spring 2018 归档。$/

  test(`CS149 search for 15-418 distinguishes Stanford projects from the CMU archive (${locale})`, async () => {
    const response = await search(new NextRequest(`http://localhost/api/search?q=15-418&locale=${locale}`))
    assert.equal(response.status, 200)
    const { results } = await response.json() as {
      results: Array<{ course: { path: string; summary?: string; summaryEn?: string } }>
    }
    const result = results.find(({ course }) => course.path === path)
    assert.ok(result)
    const { summary, summaryEn } = result.course
    const description = locale === 'en' ? summaryEn : summary
    assert.ok(description)
    assert.match(description, assignments)
    assert.match(description, archive)
  })

  test(`CS149 guide and share descriptions name the Stanford term and CMU archive (${locale})`, async () => {
    const metadata = await generateMetadata({ params: Promise.resolve({ locale, path: path.split('/') }) })
    for (const description of [courseGuides[path][locale]?.description, metadata.description,
      metadata.openGraph?.description, metadata.twitter?.description]) {
      assert.ok(description)
      assert.match(description, assignments)
      assert.match(description, archive)
    }
  })
}

test('Chinese GAMES103 credits indevn and explains how to use the resource archive', async () => {
  const path = 'computer-graphics/GAMES103'
  const { content, contentLocale } = await loadCourse('zh', path)
  const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath: path }, { removeFirstHeading: true })
  const summary = html.split('资源汇总</h2>')[1]?.split('<h2')[0] || ''

  assert.match(summary, /@indevn/)
  assert.match(summary, /href="https:\/\/github\.com\/indevn\/GAMES103"/)
  assert.doesNotMatch(summary, /在学习这门课中用到的所有资源和作业要求都汇总在.*GAMES103 Unoff?icial.*中。/)
  assert.match(summary, /按讲次查阅课件和课后阅读材料/)
  assert.match(summary, /完成实验后.*参考实现/)
})

test('GAMES103 Lab 4 scales virtual pressure and applies its discrete Laplacian in both locales', async t => {
  for (const locale of ['en', 'zh'] as const) {
    await t.test(locale, async () => {
      const { course } = await loadCourse(locale, 'computer-graphics/GAMES103')
      const lab = course.content.split('\n').find(line => line.startsWith('- **Lab 4')) || ''
      assert.match(lab, locale === 'en'
        ? /scale the (?:resulting )?virtual pressure .*use its discrete Laplacian to correct (?:the )?water surface heights/
        : /缩放.*虚拟压力.*用其离散拉普拉斯修正水面高度/)
      assert.match(lab, /`Av = b`/)
      assert.doesNotMatch(lab, /scale the resulting velocities|缩放得到的速度/)
    })
  }
})

test('GAMES103 Lab 1 recommends temporary state and consistent quaternion integration in both locales', async t => {
  for (const locale of ['en', 'zh'] as const) {
    await t.test(locale, async () => {
      const { course } = await loadCourse(locale, 'computer-graphics/GAMES103')
      const lab = course.content.split('\n').find(line => line.startsWith('- **Lab 1')) || ''
      assert.match(lab, locale === 'en'
        ? /Avoid frequent direct writes to `transform`[.] Use temporary state variables and keep quaternion integration consistent/
        : /避免直接频繁改写 `transform` 而使用临时状态；四元数积分需保持一致/)
    })
  }
})

test('GAMES101 assignments 5–7 use the archive executable name in both locales', async t => {
  for (const locale of ['en', 'zh'] as const) {
    await t.test(locale, async () => {
      const { course } = await loadCourse(locale, 'computer-graphics/GAMES101')
      for (const number of [5, 6, 7]) {
        const label = locale === 'en' ? `Assignment ${number}` : `作业 ${number}`
        const assignment = course.content.split('\n').find(line => line.startsWith(`- **${label} `)) || ''
        assert.match(assignment, /`\.\/RayTracing`/, label)
        assert.doesNotMatch(assignment, /`\.\/Raytracing`/, label)
      }
    })
  }
})

test('GAMES101 distinguishes the Assignment 0 transformation from the Assignment 1 rasterizer', async t => {
  for (const locale of ['en', 'zh'] as const) {
    await t.test(locale, async () => {
      const { course } = await loadCourse(locale, 'computer-graphics/GAMES101')
      const en = locale === 'en'
      const assignment0 = course.content.split('\n').find(line => line.startsWith(en ? '- **Assignment 0 ' : '- **作业 0 ')) || ''
      const assignment1 = course.content.split('\n').find(line => line.startsWith(en ? '- **Assignment 1 ' : '- **作业 1 ')) || ''
      const week1 = course.content.split(en ? '### Week 1:' : '### 第 1 周：')[1]?.split('\n### ')[0] || ''
      const week2 = course.content.split(en ? '### Week 2:' : '### 第 2 周：')[1]?.split('\n### ')[0] || ''

      for (const section of [assignment0, week1]) {
        assert.match(section, /`\.\/Transformation`/)
        assert.match(section, en ? /homogeneous coordinates.*\(2, ?1\).*45° counterclockwise.*then translate.*\(1, ?2\)/ : /齐次坐标.*\(2, ?1\).*逆时针旋转 45°.*再平移.*\(1, ?2\)/)
        assert.match(section, /\(1\.70711, ?4\.12132\)/)
        assert.doesNotMatch(section, /\.\/Rasterizer/)
      }
      for (const section of [assignment1, week2]) {
        assert.match(section, /`\.\/Rasterizer -r 20 image\.png`/)
      }
    })
  }
})

test('GAMES101 explains the unavailable Assignment 3 starter in both locales', async () => {
  const path = 'computer-graphics/GAMES101'
  const archive = 'http://games-cn.org/forums/topic/allhw/'
  for (const locale of ['en', 'zh'] as const) {
    const { course, facts, faq } = await loadCourse(locale, path)
    const en = locale === 'en'
    const access = course.content.split(en ? '## Scope, Version, and Access' : '## 课程范围、版本与访问')[1]?.split('\n## ')[0] || ''
    const adaptation = course.content.split(en ? '### Self-Study Adaptation' : '### 自学者适配')[1]?.split('\n## ')[0] || ''
    const limitation = en ? /Assignment 3 starter unavailable/i : /作业 3 起始包不可下载/
    assert.match(access, en ? /UCSB.*PDF.*Tsinghua.*404.*SmartChair.*500/ : /UCSB.*PDF.*清华云盘.*404.*SmartChair.*500/)
    assert.match(adaptation, en ? /Assignment 3.*own rasterizer/i : /作业 3.*自行.*光栅化器/)
    const assignment = facts.resources.find(resource => resource.kind === 'assignment' && resource.url === archive)
    assert.match(assignment?.label || '', limitation)
    const assignmentFaq = faq.find(item => item.a.includes(archive))
    assert.match(assignmentFaq?.a || '', limitation)
    const guide = courseGuides[path][locale]
    assert.match(guide?.version || '', en ? /Assignment 3 starter was unavailable/i : limitation)
    assert.match(guide?.steps[1] || '', en ? /Assignment 3.*own rasterizer/i : /作业 3.*自行.*光栅化器/)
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
      assert.deepEqual(metadata.title, { absolute: seo.title }, `${label}: page title`)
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
    ['system-security/SEEDLabs', [/1,180 institutes/, /40\+ labs/, /46 lab pages/, /Software Security \(9\)/, /Networking \(17, including 5 DNS labs\)/, /Blockchain \(3\)/, /Mobile \(2\)/, /SEED Labs 2\.0/, /Ubuntu 20\.04/, /Ubuntu 22\.04/, /VMware Fusion/, /third edition/i, /50 hours/, /seed-labs\/seed-labs/, /LaPhilosophie\/seedlab/],
      [/1180 家机构/, /40 多个实验/, /46 个实验页面/, /软件安全 9 个/, /网络安全 17 个/, /区块链 3 个/, /移动安全 2 个/, /SEED Labs 2\.0/, /Ubuntu 20\.04/, /Ubuntu 22\.04/, /VMware Fusion/, /第 3 版/, /50 小时/, /seed-labs\/seed-labs/, /LaPhilosophie\/seedlab/]]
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

for (const locale of ['en', 'zh'] as const) {
  test(`MIT 6.1600 renders neutral textbook guidance (${locale})`, async () => {
    const coursePath = 'system-security/MIT6.1600'
    const { content, contentLocale, facts, faq } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath }, { removeFirstHeading: true })
    const guidance = locale === 'zh'
      ? '课程教材：无指定教材。各讲的课件可在课程日历中查看。'
      : 'Textbooks: No required textbook. Find the lecture materials in the course calendar.'
    assert.ok(html.includes(guidance), 'Missing textbook guidance')
    assert.equal(facts.resources.find(resource => resource.kind === 'textbook')?.available, false)
    assert.ok(!faq.some(item => /textbook|教材/i.test(item.q)))
  })

  for (const [slug, author, repo] of [
    ['MIT6.1600', 'PKUFlyingPig', 'MIT6.1600'],
    ['SEEDLabs', 'LaPhilosophie', 'seedlab']
  ]) {
    test(`${slug} renders a personal resource credit with its repository (${locale})`, async () => {
      const coursePath = `system-security/${slug}`
      const { content, contentLocale } = await loadCourse(locale, coursePath)
      const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath }, { removeFirstHeading: true })
      const credit = locale === 'zh' ? `@${author} 的自学资料` : `Study materials from @${author}`
      assert.ok(html.includes(credit), 'Missing personal resource credit')
      assert.ok(html.includes(`href="https://github.com/${author}/${repo}"`))
    })
  }
}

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
      const labs = slug === 'MIT6.1600' ? [0, 1, 2, 3, 4] : [1, 4]
      for (const number of labs) {
        const entry = official.match(new RegExp('<li><strong>Lab ' + number + '[：:][^<]*</strong>(.*?)</li>'))?.[1] || ''
        assert.match(entry, locale === 'en' ? /For site practice/ : /本站自拟产出/, label + '/Lab ' + number)
      }
    }
  }
})

for (const locale of ['en', 'zh'] as const) {
  test(`ASU CSE365 renders the Spring 2026 answer-sharing policy (${locale})`, async () => {
    const coursePath = 'system-security/CSE365'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath }, { removeFirstHeading: true })
    const policy = html.match(/<p>[^\n]*(?:academic-integrity|学术诚信)[^\n]*<\/p>/)?.[0] || ''
    assert.doesNotMatch(policy, /exceptions? for the first two|stricter rule|前两题例外|更严格的规定/)
    assert.match(policy, /href="https:\/\/pwn\.college\/dojo\/cse365-s2026\/course\/syllabus"/)
    assert.match(policy, locale === 'en'
      ? /prohibit(?:s)? sharing answer code or posting solutions online/
      : /禁止分享答案代码或在网上发布解答/)
  })

  test(`ASU CSE466 renders the Fall 2026 checkpoint and Module 3 exception (${locale})`, async () => {
    const coursePath = 'system-security/CSE466'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath }, { removeFirstHeading: true })
    assert.match(html, locale === 'en' ? /half of the challenges, rounded down/ : /题目总数的一半，向下取整/)
    assert.match(html, locale === 'en'
      ? /Module 3 \(Reverse Engineering\) reduces that threshold by two, so 16 of its 36 challenges meet the checkpoint/
      : /第 3 模块（Reverse Engineering）在此基础上再减两题，36 题中完成 16 题即达到检查点/)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test(`MIT 6.1600 Week 2 renders a site-designed proof verification exercise (${locale})`, async () => {
    const coursePath = 'system-security/MIT6.1600'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath }, { removeFirstHeading: true })
    const week = html.match(/<h3[^>]*>(?:Week 2:|第 2 周：)[^<]*<\/h3>([\s\S]*?)(?=<h[23])/i)?.[1] || ''
    assert.match(week, locale === 'en'
      ? /Practice:<\/strong>[^<]*site-designed exercise[^<]*verify inclusion proofs/
      : /练习：<\/strong>[^<]*本站自拟练习[^<]*验证包含证明/)
    assert.match(week, locale === 'en'
      ? /Checkable output:<\/strong>[^<]*verification record[^<]*valid proofs are accepted[^<]*invalid proofs are rejected/
      : /可检查产出：<\/strong>[^<]*验证记录[^<]*有效证明通过[^<]*无效证明被拒绝/)
    assert.doesNotMatch(week, /complete Lab 1|Lab 1 code|passing local checks|make check|完成 Lab 1|Lab 1 代码|通过本地检查/i)
  })
}

test('MIT 6.1600 Lab 5 states the official submissions and limits self-study to defensive review', async () => {
  const coursePath = 'system-security/MIT6.1600'
  for (const locale of ['en', 'zh'] as const) {
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath }, { removeFirstHeading: true })
    const lab = html.match(/<li><strong>Lab 5[：:][^<]*<\/strong>(.*?)<\/li>/)?.[1] || ''
    assert.match(lab, /<code>msgpacker\.py<\/code>.*<code>codec\.py<\/code>/, locale)
    assert.match(lab, locale === 'en' ? /fuzzing code and test cases used/ : /用过的模糊测试代码与用例/, locale)
    assert.match(lab, locale === 'en' ? /does not provide test cases/ : /不提供测试用例/, locale)
    assert.doesNotMatch(lab, /starter repository tests|written answers|起始仓库测试|书面答案/, locale)

    const week = html.match(/<h3[^>]*>(?:Week 7:|第 7 周：)[^<]*<\/h3>([\s\S]*?)(?=<h3)/)?.[1] || ''
    const exercise = html.match(/<li><strong>(?:Patch verification report:|补丁验证报告：)<\/strong>(.*?)<\/li>/)?.[1] || ''
    assert.match(week, locale === 'en' ? /reading report/ : /阅读报告/, locale)
    assert.match(exercise, locale === 'en' ? /known fix/ : /已知修复/, locale)
    assert.doesNotMatch(week + exercise, /complete Lab 5|rerun the fuzzer|crashing input|failing input|完成 Lab 5|重跑模糊测试|触发(?:缺陷的)?输入/i, locale)
  }
})

for (const locale of ['en', 'zh'] as const) {
  test('CSE365 renders the official Discord channel for each term (' + locale + ')', async () => {
    const coursePath = 'system-security/CSE365'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath }, { removeFirstHeading: true })
    const channels = [...html.matchAll(/<li>Chat on Discord\s*[（(]((?:Fall|Spring) \d{4})[^<]*<a href="https:\/\/discord\.com\/channels\/750635557666816031\/(\d+)"/g)]
      .map(([, term, channel]) => [term, channel])
    assert.deepEqual(channels, [
      ['Fall 2026', '1539080464084762675'],
      ['Spring 2026', '1460029930757951620'],
      ['Spring 2025', '1328463339528913058']
    ])
  })

  test('MIT 6.858 Lab 2 distinguishes the interim and final deadlines (' + locale + ')', async () => {
    const coursePath = 'system-security/MIT6.858'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath }, { removeFirstHeading: true })
    const lab = html.match(/<li><strong>Lab 2[：:][^<]*<\/strong>(.*?)<\/li>/)?.[1] || ''
    assert.match(lab, locale === 'en' ? /March 10[^.]*Parts 2 and 3/ : /3 月 10 日[^。]*第 2、3 部分/)
    assert.match(lab, locale === 'en'
      ? /March 17[^.]*all four parts[^.]*Part 4[^.]*Exercises 10–12/
      : /3 月 17 日[^。]*全部四部分[^。]*第 4 部分[^。]*练习 10–12/)
    assert.match(lab, /<code>make check-lab2<\/code>/)
  })

  test('MIT 6.858 Lab 3 renders a separate self-study reading report (' + locale + ')', async () => {
    const coursePath = 'system-security/MIT6.858'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath }, { removeFirstHeading: true })
    const lab = html.match(/<li><strong>Lab 3[：:][^<]*<\/strong>.*?<\/li>/)?.[0] || ''
    assert.match(lab, locale === 'en' ? /Lab 3: Symbolic execution/ : /Lab 3：符号执行/)
    assert.match(lab, locale === 'en' ? /For site practice, write a reading report/ : /本站自拟产出为一份阅读报告/)
    assert.doesNotMatch(lab, /build the symbolic execution tool|final grading scripts|构建符号执行工具|最终评测脚本/i)
  })

  test('SEED Labs includes DNS lab pages in both rendered counts (' + locale + ')', async () => {
    const coursePath = 'system-security/SEEDLabs'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath }, { removeFirstHeading: true })
    const counts = html.match(locale === 'en'
      ? /<p>[^<]*(?:Networking \(\d+[^)]*\)|\d+ lab pages)[^<]*/g
      : /<p>[^<]*(?:网络安全 \d+ 个|\d+ 个实验页面)[^<]*/g) || []
    assert.equal(counts.length, 2)
    for (const paragraph of counts) {
      assert.match(paragraph, locale === 'en' ? /Networking \(17, including 5 DNS labs\)/ : /网络安全 17 个/)
      assert.match(paragraph, locale === 'en' ? /46 (?:listed labs|lab pages)/ : /46 个实验页面/)
    }
  })
}


for (const locale of ['en', 'zh'] as const) {
  test('CS161 Project 2 renders the checkpoints in order (' + locale + ')', async () => {
    const coursePath = 'system-security/CS161'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath }, { removeFirstHeading: true })
    const project = html.match(/<li><strong>Project 2[：:][^<]*<\/strong>(.*?)<\/li>/)?.[1] || ''
    assert.match(project, locale === 'en'
      ? /spec quiz.*design document.*then implement the eight required functions in Go.*testing checkpoint/
      : /规格测验.*设计文档.*再用 Go 实现八个函数.*测试检查点/)
    assert.match(project, locale === 'en'
      ? /final design document.*test coverage.*code/
      : /最终设计文档.*测试覆盖率.*代码/)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('CS161 Project 3 renders individual scoring and the Gradescope deliverable (' + locale + ')', async () => {
    const coursePath = 'system-security/CS161'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath }, { removeFirstHeading: true })
    const project = html.match(/<li><strong>Project 3[：:][^<]*<\/strong>(.*?)<\/li>/)?.[1] || ''
    assert.match(project, locale === 'en'
      ? /Each student.*their own course instance.*working in pairs/
      : /每位学生.*各自的课程实例.*结对/)
    assert.match(project, locale === 'en'
      ? /timestamps for all eight flags.*automatically.*70 points/
      : /八个 flag 的时间戳.*自动.*70 分/)
    assert.match(project, locale === 'en'
      ? /Only the write-up for flags 3–8.*Gradescope.*30 points/
      : /仅将第 3–8 个 flag 的报告提交到 Gradescope.*30 分/)
    assert.doesNotMatch(html, /submissions go through Gradescope|提交通过 Gradescope 进行/)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('Bitcoin self-study uses videos and assignments from the course (' + locale + ')', async () => {
    const coursePath = 'system-security/Bitcoin-Cryptocurrency'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath }, { removeFirstHeading: true })
    const week2 = html.match(/<h3[^>]*>(?:Week 2:|第 2 周：)[^<]*<\/h3>([\s\S]*?)(?=<h3)/)?.[1] || ''
    const week8 = html.match(/<h3[^>]*>(?:Week 8:|第 8 周：)[^<]*<\/h3>([\s\S]*?)(?=<h2)/)?.[1] || ''
    assert.match(week2, locale === 'en' ? /Module 2 videos.*textbook/ : /模块 2 的视频.*教材/)
    assert.match(week8, locale === 'en'
      ? /Checkable output:<\/strong>[^<]*review notes from the three programming assignments/
      : /可检查产出：<\/strong>[^<]*三个编程作业的复盘笔记/)
    assert.doesNotMatch(week2 + week8, /Module 2 notes|module quiz notes|模块 2 讲义|模块测验笔记/i)
  })
}

for (const locale of ['en', 'zh'] as const) {
  const cases = [
    ['CSE466', 'Week 6:', '第 6 周：'],
    ['CSE466', 'Race fix verification', '竞态修复验证'],
    ['CS161', 'Week 6:', '第 6 周：'],
    ['CS161', 'Patch and test report', '补丁与回归报告'],
    ['CSE365', 'Week 3:', '第 3 周：'],
    ['CSE365', 'Web fix verification', 'Web 修复验证'],
  ] as const

  for (const [slug, enLabel, zhLabel] of cases) {
    const label = locale === 'en' ? enLabel : zhLabel
    test(`${slug} renders existing evidence for ${label} (${locale})`, async () => {
      const coursePath = `system-security/${slug}`
      const { content, contentLocale } = await loadCourse(locale, coursePath)
      const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath }, { removeFirstHeading: true })
      const startTag = label.endsWith(':') || label.endsWith('：') ? 'h3' : 'strong'
      const section = html.match(new RegExp(`<${startTag}[^>]*>${label}[^<]*</${startTag}>([\\s\\S]*?)${startTag === 'h3' ? '(?=<h[23])' : '</li>'}`))?.[1] || ''
      assert.match(section, locale === 'en' ? /published fix|documented fix|known fix/i : /已发布的修复|已记录的修复|已知修复/)
      assert.match(section, locale === 'en' ? /existing regression results/i : /现有回归结果/)
      assert.match(section, locale === 'en' ? /verification report/i : /验证报告/)
      assert.doesNotMatch(section, /apply (?:a |the )?fix|add (?:new |deterministic )?regression tests|完成修复|补充回归测试|添加重复压力测试/i)
    })
  }
}

const securityEditorialCases = [
  ['Bitcoin-Cryptocurrency', /11 modules/, /11 个模块/, /Tamper-evident log:.*entire chain/, /防篡改日志：.*整条链/],
  ['CS161', /CS61B, CS70, and CS61C/, /CS61B、CS70 与 CS61C/, /Configuration audit:.*Content-Security-Policy/, /配置审计：.*Content-Security-Policy/],
  ['CSE365', /584 challenges/, /584 道 challenge/, /Permission audit:.*least-privilege/, /权限审计：.*最小权限/],
  ['CSE466', /263 challenges/, /263 道 challenge/, /Sandbox audit:.*namespace/, /沙箱审计：.*命名空间/],
  ['MIT6.1600', /23 lectures/, /23 讲/, /Certificate validation checklist:.*hostname/, /证书校验清单：.*主机名/],
  ['MIT6.858', /Spring 2023/, /Spring 2023/, /Threat-model review:.*trust boundar/, /威胁模型复核：.*信任边界/],
  ['SEEDLabs', /46 (?:listed labs|lab pages)/, /46 个实验页面/, /Configuration audit:.*observed/, /配置审计：.*实际值/],
] as const

for (const [slug, enFact, zhFact, enOutput, zhOutput] of securityEditorialCases) {
  test(`${slug} renders a readable overview and preserves both study guides`, async () => {
    const coursePath = `system-security/${slug}`
    let englishOverview = ''
    for (const [locale, fact, output] of [['en', enFact, enOutput], ['zh', zhFact, zhOutput]] as const) {
      const { content, contentLocale } = await loadCourse(locale, coursePath)
      const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath }, { removeFirstHeading: true })
      const overview = html.match(/<h3[^>]*>(?:Overview|概述)<\/h3>([\s\S]*?)(?=<h2)/)?.[1] || ''
      assert.match(overview, fact, locale)
      assert.match(overview, /2026-12-21/, locale)
      assert.match(html, locale === 'en' ? /<h2>Projects and Practice<\/h2>/ : /<h2>项目与练习<\/h2>/)
      assert.match(html.replace(/<[^>]+>/g, ''), output, locale)
      if (locale === 'en') englishOverview = overview
    }
    assert.match(englishOverview, /<\/p>\s*<p>/, 'English overview groups related facts in separate paragraphs')
  })
}

for (const [slug, checks] of [
  ['Bitcoin-Cryptocurrency', [/Tamper-evident log:.*earlier record.*entire chain/, /Custody threat model:.*owner.*backup.*recovery path/, /Consensus assumption audit:.*failure mode.*safety and liveness/]],
  ['CSE466', [/Hardening checklist:.*command output/, /Sandbox audit:.*namespace.*capabilities.*filesystem access/, /Kernel configuration review:.*enabled, disabled, or not applicable/, /Race fix verification:.*existing regression results.*verification report/]],
] as const) {
  test(`${slug} renders the revised English practice briefs with their evidence requirements`, async () => {
    const coursePath = `system-security/${slug}`
    const { content, contentLocale } = await loadCourse('en', coursePath)
    const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath }, { removeFirstHeading: true })
    const practice = html.match(/<h3>Self-designed defensive exercises<\/h3>\s*<ul>([\s\S]*?)<\/ul>/)?.[1] || ''
    assert.doesNotMatch(practice, /\b(?:Steps|Check|Pitfall):/)
    const visiblePractice = practice.replace(/<[^>]+>/g, '')
    for (const check of checks) assert.match(visiblePractice, check)
  })
}

const algorithmAndMathPaths = [
  'data-structures-algorithms/6.006', 'data-structures-algorithms/6.046', 'data-structures-algorithms/Algo',
  'data-structures-algorithms/CS170', 'data-structures-algorithms/CS61B',
  'mathematics-basics/MITLA', 'mathematics-basics/MITmaths', 'mathematics-basics/information',
  'advanced-mathematics/6.042J', 'advanced-mathematics/CS126', 'advanced-mathematics/CS70',
  'advanced-mathematics/The_Information_Theory_Pattern_Recognition_and_Neural_Networks',
  'advanced-mathematics/convex', 'advanced-mathematics/numerical'
] as const

const algorithmAndMathTitles: Record<(typeof algorithmAndMathPaths)[number], string> = {
  'data-structures-algorithms/6.006': 'MIT 6.006: Introduction to Algorithms',
  'data-structures-algorithms/6.046': 'MIT 6.046: Design and Analysis of Algorithms',
  'data-structures-algorithms/Algo': 'Coursera: Algorithms I & II',
  'data-structures-algorithms/CS170': 'CS170: Efficient Algorithms and Intractable Problems',
  'data-structures-algorithms/CS61B': 'CS61B: Data Structures and Algorithms',
  'mathematics-basics/MITLA': 'MIT18.06: Linear Algebra',
  'mathematics-basics/MITmaths': 'MIT Calculus Course',
  'mathematics-basics/information': 'MIT6.050J: Information theory and Entropy',
  'advanced-mathematics/6.042J': 'MIT 6.042J: Mathematics for Computer Science',
  'advanced-mathematics/CS126': 'UCB CS126 : Probability theory',
  'advanced-mathematics/CS70': 'UCB CS70 : discrete Math and probability theory',
  'advanced-mathematics/The_Information_Theory_Pattern_Recognition_and_Neural_Networks': 'The Information Theory, Pattern Recognition, and Neural Networks',
  'advanced-mathematics/convex': 'Stanford EE364A: Convex Optimization',
  'advanced-mathematics/numerical': 'MIT18.330 : Introduction to numerical analysis'
}

const algorithmAndMathHeadings: Record<(typeof algorithmAndMathPaths)[number], { en: string[]; zh: string[] }> = {
  'data-structures-algorithms/6.006': { en: ['## Descriptions', '## Course Resources'], zh: ['## 课程简介', '## 课程资源'] },
  'data-structures-algorithms/6.046': { en: ['## Descriptions', '## Course Resources'], zh: ['## 课程简介', '## 课程资源'] },
  'data-structures-algorithms/Algo': { en: ['## Descriptions', '## Course Resources', '## Personal Resources'], zh: ['## 课程简介', '## 课程资源', '## 资源汇总'] },
  'data-structures-algorithms/CS170': { en: ['## Descriptions', '## Course Resources', '## Personal Resources'], zh: ['## 课程简介', '## 课程资源', '## 资源汇总'] },
  'data-structures-algorithms/CS61B': { en: ['## Descriptions', '## Course Resources', '## Personal resources'], zh: ['## 课程简介', '## 课程资源', '## 资源汇总'] },
  'mathematics-basics/MITLA': { en: ['## Descriptions', '## Resources'], zh: ['## 课程简介', '## 课程资源'] },
  'mathematics-basics/MITmaths': { en: ['## Descriptions', '## Course Resources', '## Latest Course Updates'], zh: ['## 课程简介', '## 课程资源', '## 最新课程动态'] },
  'mathematics-basics/information': { en: ['## Descriptions', '## Course Resources'], zh: ['## 课程简介', '## 课程资源'] },
  'advanced-mathematics/6.042J': { en: ['## Descriptions', '## Course Resources'], zh: ['## 课程简介', '## 课程资源'] },
  'advanced-mathematics/CS126': { en: ['## Descriptions', '## Course Resources', '## Personal Resources'], zh: ['## 课程简介', '## 课程资源', '## 资源汇总'] },
  'advanced-mathematics/CS70': { en: ['## Descriptions', '## Course Resources', '## Personal Resources'], zh: ['## 课程简介', '## 课程资源', '## 资源汇总'] },
  'advanced-mathematics/The_Information_Theory_Pattern_Recognition_and_Neural_Networks': {
    en: ['## Descriptions', '## Course Resources', '## R.I.P Prof. David MacKay'],
    zh: ['## 课程简介', '## 课程资源', '## R.I.P Prof. David MacKay']
  },
  'advanced-mathematics/convex': { en: ['## Descriptions', '## Course Resources', '## Personal Resources'], zh: ['## 课程简介', '## 课程资源', '## 资源汇总'] },
  'advanced-mathematics/numerical': { en: ['## Descriptions', '## Course Resources', '## Personal Resources'], zh: ['## 课程简介', '## 课程资源', '## 资源汇总'] }
}

test('algorithms and math rewrites keep metadata, weekly plans, clean wording and derived indexes', async () => {
  const englishFirstPerson = /\b(?:I|I'm|I've|I'd|I'll|me|my|mine|myself|we|we're|we've|we'd|we'll|us|our|ours|ourselves)\b/i
  const chineseFirstPerson = /我|咱|笔者|本人|亲测/
  const oldWording = /I took the version|我上的是 2018|个人感觉|我当时|数学大牛|天妒英才|保姆级|绝绝子|盗版|女神|圣经级|大牛|网红|大家|朋友们|I recommend|in my opinion|as I understand/i
  const contactOrPromotion = /liangtangjhz|微信号|加微信|WeChat ID/i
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
  const stripRomanNumerals = (value: string) => value
    .replace(/Algorithms I & II|Algorithms I and II|Algorithms, Part II|Algorithms, Part I|Algorithm II\b|Algorithm I\b|Parts I and II|Part II\b|Part I\b|asymptotics I–III|渐近分析 I–III|Unit I\b|Physics I\b|物理 I|凸优化 I|R\.I\.P|Convex Optimization I\b/g, ' ')
  const assertCleanBody = (value: string, label: string) => {
    const scan = stripRomanNumerals(value)
    assert.doesNotMatch(scan, englishFirstPerson, `${label}: English first-person wording`)
    assert.doesNotMatch(scan, chineseFirstPerson, `${label}: Chinese first-person wording`)
    assert.doesNotMatch(scan, oldWording, `${label}: old wording`)
  }
  const assertCleanMetadata = (value: string, label: string) => {
    assertCleanBody(value, label)
    assert.doesNotMatch(value, contactOrPromotion, `${label}: contact or promotion residue`)
  }
  const searchEntries = await buildSearchIndex()

  for (const locale of ['en', 'zh'] as const) {
    for (const path of algorithmAndMathPaths) {
      const label = `${locale}/${path}`
      const markdown = await readFile(`course-content/${locale}/${path}.md`, 'utf8')
      assert.ok(markdown.includes('2026-12-22'), `${label}: visible check date`)
      assert.doesNotMatch(markdown, contactOrPromotion, `${label}: source contact residue`)
      assert.doesNotMatch(markdown, /I took the version|我上的是 2018 年春季学期/, `${label}: old self-narration`)
      for (const heading of algorithmAndMathHeadings[path][locale]) assert.ok(markdown.includes(heading), `${label}: missing heading ${heading}`)

      const { course, facts, faq } = await loadCourse(locale, path)
      const expectedTitle = path === 'advanced-mathematics/CS70'
        ? locale === 'zh' ? 'UCB CS70 : discrete Math and probability theory' : 'UCB CS70: Discrete Math and Probability Theory'
        : algorithmAndMathTitles[path]
      assert.equal(course.title, expectedTitle, `${label}: H1 title`)
      const summary = locale === 'zh' ? course.summary : course.summaryEn
      assert.ok(summary && [...summary].length <= 150, `${label}: complete description summary`)
      assert.match(summary!, /[.!?。！？]$/, `${label}: summary punctuation`)
      assert.doesNotMatch(summary!, /\.\.\.|…/, `${label}: truncated summary`)
      assertCleanMetadata(summary!, `${label}: summary`)

      const seo = getCourseSeo(course, locale, facts)
      assert.ok(seo.title.trim().length > 0, `${label}: SEO title`)
      assert.ok([...seo.description].length <= 158, `${label}: SEO description limit`)
      assert.match(seo.description, /[.!?。！？]$/, `${label}: SEO description punctuation`)
      assert.doesNotMatch(seo.description, /\.\.\.|…/, `${label}: truncated SEO description`)
      assertCleanMetadata(seo.description, `${label}: SEO description`)

      const schema = courseSchema(course, locale, facts)
      assert.equal(schema.name, course.title, `${label}: Course schema name`)
      assert.equal(schema.description, seo.description, `${label}: Course schema description`)
      assert.equal(schema.url, absoluteUrl(localizedPath(locale, `/course/${path}`)), `${label}: Course schema URL`)
      assert.ok(schema.sameAs, `${label}: Course schema sameAs`)
      assert.equal(faqSchema(faq, locale).mainEntity.length, faq.length, `${label}: FAQ schema count`)
      assert.ok(facts.resources.some(resource => resource.kind === 'website' && resource.url), `${label}: website resource`)

      const metadata = await generateMetadata({ params: Promise.resolve({ locale, path: path.split('/') }) })
      assert.deepEqual(metadata.title, path === 'data-structures-algorithms/CS61B' ? seo.title : { absolute: seo.title },
        `${label}: page title`)
      assert.equal(metadata.description, seo.description, `${label}: page description`)
      assert.equal(metadata.openGraph?.title, seo.title, `${label}: OG title`)
      assert.equal(metadata.openGraph?.description, seo.description, `${label}: OG description`)
      assert.equal(metadata.twitter?.title, seo.title, `${label}: Twitter title`)
      assert.equal(metadata.twitter?.description, seo.description, `${label}: Twitter description`)
      assert.equal(metadata.alternates?.canonical, absoluteUrl(localizedPath(locale, `/course/${path}`)), `${label}: canonical`)
      assert.deepEqual(metadata.alternates?.languages, {
        en: absoluteUrl(localizedPath('en', `/course/${path}`)),
        zh: absoluteUrl(localizedPath('zh', `/course/${path}`)),
        'x-default': absoluteUrl(localizedPath('en', `/course/${path}`))
      }, `${label}: language alternates`)

      const html = await markdownToHTML(course.content, { locale, coursePath: path }, { removeFirstHeading: true })
      assertCleanBody(visibleText(htmlParser.parse(html)), `${label}: rendered body`)
      assert.match(html, locale === 'zh' ? /<h2>项目与练习<\/h2>/ : /<h2>Projects and Practice<\/h2>/, `${label}: project heading`)
      const content = course.content
      const weeks = locale === 'zh' ? content.match(/^### 第 \d+ 周：/gm) || [] : content.match(/^### Week \d+:/gm) || []
      assert.ok(weeks.length >= 7, `${label}: weekly plan count`)
      const markers = locale === 'zh' ? ['**主题：**', '**练习：**', '**可检查产出：**'] : ['**Topic:**', '**Practice:**', '**Checkable output:**']
      for (const marker of markers) assert.equal(content.split(marker).length - 1, weeks.length, `${label}: ${marker} count`)
      assert.match(content, locale === 'zh' ? /\*\*(?:检查方法|检查|完成判据)：\*\*/ : /\*\*(?:Completion check|Check):\*\*/, `${label}: completion check`)
      assert.match(content, locale === 'zh' ? /\*\*易错点：\*\*/ : /\*\*Common pitfalls:\*\*/, `${label}: course pitfalls`)
      assert.match(content, locale === 'zh' ? /自拟/ : /self-designed/i, `${label}: self-designed label`)

      const entry = searchEntries.find(item => item.path === path)
      assert.ok(entry, `${label}: generated search entry`)
      assert.equal(entry.summary, (await loadCourse('zh', path)).course.summary, `${label}: search Chinese summary`)
      assert.equal(entry.summaryEn, (await loadCourse('en', path)).course.summaryEn, `${label}: search English summary`)
      for (const value of [entry.title, entry.titleEn, entry.description, entry.descriptionEn, entry.summary || '', entry.summaryEn || '']) {
        assertCleanMetadata(value, `${label}: search index`)
      }
    }

    for (const [slug, count] of [['data-structures-algorithms', 5], ['mathematics-basics', 3], ['advanced-mathematics', 6]] as const) {
      const category = buildCourseCatalog(locale).find(item => item.slug === slug)
      assert.ok(category, `${locale}: ${slug} catalog category`)
      assert.equal(category.courses.length, count, `${locale}: ${slug} catalog entries`)
      for (const entry of category.courses) {
        assert.ok((algorithmAndMathPaths as readonly string[]).includes(entry.path), `${locale}: unexpected catalog path ${entry.path}`)
        assert.ok(entry.description && entry.summary, `${locale} ${entry.path}: catalog description and summary`)
        assertCleanMetadata(entry.description, `${locale} ${entry.path}: catalog description`)
        assertCleanMetadata(entry.summary!, `${locale} ${entry.path}: catalog summary`)
      }
    }
  }

  for (const path of [
    'data-structures-algorithms/6.006', 'data-structures-algorithms/CS170', 'data-structures-algorithms/CS61B',
    'advanced-mathematics/The_Information_Theory_Pattern_Recognition_and_Neural_Networks'
  ] as const) {
    const guide = courseGuides[path]
    assert.equal(guide.updatedAt, '2026-12-22', `${path}: guide check date`)
    assert.ok(guide.related.length > 0, `${path}: guide related courses`)
    for (const locale of ['en', 'zh'] as const) {
      const text = guide[locale]
      assert.ok(text, `${path}/${locale}: guide text`)
      assert.ok([...text.description].length <= 158, `${path}/${locale}: guide description too long`)
      assert.match(text.description, /[.!?。！？]$/, `${path}/${locale}: guide description punctuation`)
      assert.doesNotMatch(text.description, /\.\.\.|…/, `${path}/${locale}: guide description truncated`)
      assertCleanMetadata(text.description, `${path}/${locale}: guide description`)
    }
  }
  assert.equal(courseGuides['data-structures-algorithms/CS61B'].zh!.title, 'CS61B 中文版自学指南（数据结构与 Java 项目）')
  assert.equal(courseGuides['data-structures-algorithms/CS61B'].en.title, 'CS61B: Java, Data Structures & Self-Study Guide')
  for (const related of ['programming-introduction/python/CS61A', 'computer-architecture/CS61C']) {
    assert.ok(courseGuides['data-structures-algorithms/CS61B'].related.includes(related), `CS61B related ${related}`)
  }
})

for (const locale of ['en', 'zh'] as const) {
  const accessHeading = locale === 'en' ? 'Course Materials and Access' : '课程资料与访问限制'

  test(`Algorithms Parts I and II offer free access without completion certificates (${locale})`, async () => {
    const { course } = await loadCourse(locale, 'data-structures-algorithms/Algo')
    const section = course.content.split('\n## ').find(section => section.startsWith(`${accessHeading}\n`))
    assert.ok(section, 'Missing course access section')
    assert.match(section, locale === 'en' ? /neither course offers a certificate upon completion/i : /两门课均不颁发结课证书/)
    assert.match(section, locale === 'en' ? /Access notes:.*Enroll.*free access to videos and autograder submissions/i : /访问限制：.*免费选课后.*观看视频.*提交作业接受自动评测/)
    assert.doesNotMatch(section, locale === 'en' ? /certificates? (?:depend on|follow)/i : /证书(?:受|取决于)/)
  })

  test(`Fall 2026 CS 170 lets waitlisted students submit homework on Gradescope (${locale})`, async () => {
    const { course } = await loadCourse(locale, 'data-structures-algorithms/CS170')
    const section = course.content.split('\n## ').find(section => section.startsWith(`${accessHeading}\n`))
    assert.ok(section, 'Missing course access section')
    assert.match(section, locale === 'en' ? /waitlisted students have access to all course materials and are expected to.*submit assignments/i : /候补学生可以访问全部课程资料.*应.*提交作业/)
    assert.match(section, locale === 'en' ? /Access notes:.*waitlisted students can submit homework through Gradescope/i : /访问限制：.*候补学生可通过 Gradescope 提交作业/)
    assert.match(section, locale === 'en' ? /quizzes take place in class and exams are in person/i : /测验在课堂上举行，考试须到场/)
    assert.match(section, locale === 'en' ? /no plans for alternate or remote quizzes or exams/i : /未计划为测验或考试安排补测、补考或远程参加方式/)
    const guide = courseGuides['data-structures-algorithms/CS170']
    const version = locale === 'en' ? guide.en.version : guide.zh!.version
    assert.match(version, locale === 'en' ? /waitlisted students can submit homework through Gradescope/i : /候补学生可通过 Gradescope 提交作业/)
  })
}

test('algorithms and math rewrites document verified versions, access limits and course facts', async () => {
  const cases: Array<[string, RegExp[], RegExp[], RegExp[]]> = [
    ['data-structures-algorithms/6.006',
      [/Fall 2011/, /Erik Demaine/, /Srini Devadas/, /seven problem sets/, /two quizzes/, /CLRS/, /Python/],
      [/Fall 2011/, /Erik Demaine/, /Srini Devadas/, /7 次习题/, /两次/, /CLRS/, /Python/],
      [/I took the version/, /我上的是 2018/]],
    ['data-structures-algorithms/6.046',
      [/Spring 2015/, /ten problem sets/, /two two-hour evening quizzes/, /Nancy Lynch/, /CLRS/, /LaTeX/],
      [/Spring 2015/, /10 次习题/, /两次各 2 小时/, /Nancy Lynch/, /CLRS/],
      []],
    ['data-structures-algorithms/Algo',
      [/Algorithms, Part I/, /Algorithms, Part II/, /Coursera/, /Robert Sedgewick/, /Java/, /Each part has five programming assignments/, /Percolation/, /Kd-Trees/, /WordNet/, /Burrows–Wheeler/, /autograder/],
      [/Algorithms, Part I/, /Algorithms, Part II/, /Coursera/, /Java/, /两部分各有 5 个编程作业/, /Percolation/, /Kd-Trees/, /WordNet/, /Burrows–Wheeler/, /自动评测/],
      []],
    ['data-structures-algorithms/CS170',
      [/Fall 2026/, /Nika Haghtalab/, /John Wright/, /CS 61B and CS 70/, /DPV/, /fourteen weekly homework/, /three in-class quizzes/, /two in-person midterms/, /in-person final/, /85%/, /Gradescope/, /LaTeX/],
      [/Fall 2026/, /Nika Haghtalab/, /John Wright/, /CS 61B 与 CS 70/, /DPV/, /14 次每周习题/, /3 次课堂测验/, /2 次线下期中/, /线下期末/, /85%/, /Gradescope/, /LaTeX/],
      []],
    ['data-structures-algorithms/CS61B',
      [/Spring 2026/, /CS61BL/, /Summer 2026/, /Josh Hug/, /Kay Ousterhout/, /Peyrin Kao/, /Sherdil Niyaz/, /Gradescope/, /Beacon/, /MB7ZPY/, /MNXYKX/, /ten homeworks/, /Mini-projects 0–3/, /design projects 4 and 5/, /21 lab pages/, /300 points/],
      [/Spring 2026/, /CS61BL/, /Summer 2026/, /Josh Hug/, /Kay Ousterhout/, /Peyrin Kao/, /Sherdil Niyaz/, /Gradescope/, /Beacon/, /MB7ZPY/, /MNXYKX/, /10 次作业/, /21 个实验页面/, /300/],
      [/I took the version/, /我上的是 2018 年春季学期/]],
    ['mathematics-basics/MITLA',
      [/Gilbert Strang/, /18\.06SC/, /Fall 2011/, /150 hours/, /5th edition/, /May 15, 2023/, /3Blue1Brown/],
      [/Gilbert Strang/, /18\.06SC/, /Fall 2011/, /150 学时/, /第 5 版/, /2023 年 5 月 15 日/, /3Blue1Brown/],
      []],
    ['mathematics-basics/MITmaths',
      [/18\.01SC/, /18\.02SC/, /David Jerison/, /Denis Auroux/, /Fall 2010/, /no textbook is required/, /3Blue1Brown/],
      [/18\.01SC/, /18\.02SC/, /David Jerison/, /Denis Auroux/, /Fall 2010/, /不要求教材/, /3Blue1Brown/],
      []],
    ['mathematics-basics/information',
      [/6\.050J/, /Spring 2008/, /Paul Penfield/, /Seth Lloyd/, /13 units/, /11 problem sets/, /mid-term quiz/, /final exam/, /MATLAB/, /Physics I/],
      [/6\.050J/, /Spring 2008/, /Paul Penfield/, /Seth Lloyd/, /13 个单元/, /11 套习题/, /期中测验/, /期末考试/, /MATLAB/, /物理 I/],
      []],
    ['advanced-mathematics/6.042J',
      [/Spring 2015/, /Albert R\. Meyer/, /Adam Chlipala/, /Fall 2010/, /Tom Leighton/, /Marten van Dijk/, /18\.01/, /three 80-minute midterm/, /25%/, /textbook/],
      [/Spring 2015/, /Albert R\. Meyer/, /Adam Chlipala/, /Fall 2010/, /Tom Leighton/, /Marten van Dijk/, /18\.01/, /三次 80 分钟期中/, /25%/, /教材/],
      []],
    ['advanced-mathematics/CS126',
      [/EE 126/, /EE 64/, /EE 66/, /Fall 2020/, /14 homeworks/, /Labs 0–10/, /Lab 10 optional/, /CalNet/, /Internet Archive/, /Jean Walrand/, /open access/, /Jupyter/],
      [/EE 126/, /EE 64/, /EE 66/, /Fall 2020/, /14 次作业/, /Lab 0–10/, /Lab 10 可选/, /CalNet/, /Internet Archive/, /Jean Walrand/, /开放获取/, /Jupyter/],
      []],
    ['advanced-mathematics/CS70',
      [/Fall 2026/, /Josh Hug/, /Manuel Sabin/, /specifications grading/, /14 discrete mathematics topics and 14 probability topics/, /28 topics/, /Friday quizzes/, /14 homeworks/, /engagement points/, /midterm/, /final/, /Gradescope/, /bCourses/],
      [/Fall 2026/, /Josh Hug/, /Manuel Sabin/, /规格化评分/, /14 个离散数学主题与 14 个概率主题/, /28 个主题/, /每周五/, /14 次作业/, /engagement points/, /期中/, /期末/, /Gradescope/, /bCourses/],
      []],
    ['advanced-mathematics/The_Information_Theory_Pattern_Recognition_and_Neural_Networks',
      [/David J\.C\. MacKay/, /Cambridge University Press/, /2003/, /fourth printing/, /16 lectures/, /LDPC/, /Bayesian/, /free PDF/, /last modified in 2014/, /third party/, /1967–2016/],
      [/David J\.C\. MacKay/, /Cambridge University Press/, /2003/, /第 4 次印刷/, /16 讲/, /LDPC/, /贝叶斯/, /免费 PDF/, /2014 年/, /第三方/, /1967–2016/],
      []],
    ['advanced-mathematics/convex',
      [/Winter quarter 2026–2027/, /Stephen Boyd/, /Babak Ayazifar/, /2027-01-05/, /CVXPY/, /Ed/, /Gradescope/, /CGOE/, /homework 10%/i, /Midterm 1 20%/, /Midterm 2 20%/, /final 50%/, /EE263/, /2027-01-28/, /2027-02-18/, /2027-03-18/],
      [/Winter quarter 2026–2027/, /Stephen Boyd/, /Babak Ayazifar/, /2027-01-05/, /CVXPY/, /Ed/, /Gradescope/, /CGOE/, /作业 10%/, /期中一 20%/, /期中二 20%/, /期末 50%/, /EE263/, /2027-01-28/, /2027-02-18/, /2027-03-18/],
      []],
    ['advanced-mathematics/numerical',
      [/Fall 2023/, /John Urschel/, /seven problem sets/, /final project/, /Calculus II/, /18\.03/, /18\.06/, /Julia/, /Fundamentals of Numerical Computation/, /proposal/, /report/, /5–10 pages/, /70%/, /30%/],
      [/Fall 2023/, /John Urschel/, /7 套习题/, /期末项目/, /微积分 II/, /18\.03/, /18\.06/, /Julia/, /Fundamentals of Numerical Computation/, /提案/, /报告/, /5–10 页/, /70%/, /30%/],
      []]
  ]
  for (const [coursePath, enPatterns, zhPatterns, excluded] of cases) {
    for (const [locale, patterns] of [['en', enPatterns], ['zh', zhPatterns]] as const) {
      const { course } = await loadCourse(locale, coursePath)
      for (const pattern of patterns) assert.match(course.content, pattern, `${locale}/${coursePath}: ${pattern}`)
      for (const pattern of excluded) assert.doesNotMatch(course.content, pattern, `${locale}/${coursePath}: excluded ${pattern}`)
    }
  }

  const preservedUrls: Record<string, string[]> = {
    'data-structures-algorithms/6.006': [
      'https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/',
      'https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/pages/assignments/',
      'https://www.bilibili.com/video/BV1b7411e7ZP'
    ],
    'data-structures-algorithms/6.046': [
      'https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/',
      'https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/pages/assignments/',
      'https://www.bilibili.com/video/BV1A7411E737'
    ],
    'data-structures-algorithms/Algo': [
      'https://www.coursera.org/learn/algorithms-part1', 'https://www.coursera.org/learn/algorithms-part2',
      'https://algs4.cs.princeton.edu/home/', 'https://algs4.cs.princeton.edu/code/',
      'https://github.com/PKUFlyingPig/Princeton-Algorithm'
    ],
    'data-structures-algorithms/CS170': [
      'https://cs170.org/', 'https://www.youtube.com/playlist?list=PLnocShPlK-Ft-o7NInBDw18be86dNaxlT',
      'https://www.bilibili.com/video/BV1BU4y1b7RK', 'https://github.com/PKUFlyingPig/UCB-CS170'
    ],
    'data-structures-algorithms/CS61B': [
      'https://cs61bl.org/', 'https://sp26.datastructur.es/', 'https://sp24.datastructur.es/', 'https://fa23.datastructur.es/',
      'https://sp18.datastructur.es/', 'https://sp26.datastructur.es/homeworks/', 'https://sp26.datastructur.es/projects/',
      'https://cs61b-2.gitbook.io/cs61b-textbook-spring-2026/',
      'https://www.youtube.com/playlist?list=PL8FaHk7qbOD44fDmItR1wrkor8XdfUXC6',
      'https://www.gradescope.com/', 'https://github.com/InsideEmpire/CS61B-PathwayToSuccess'
    ],
    'mathematics-basics/MITLA': [
      'https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/', 'https://math.mit.edu/~gs/linearalgebra/',
      'https://math.mit.edu/~gs/linearalgebra/ila5/linearalgebra5_Front.jpg',
      'https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/final-1806-lecture-2023/',
      'https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab'
    ],
    'mathematics-basics/MITmaths': [
      'https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/',
      'https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/',
      'https://github.com/PKUFlyingPig/cs-self-learning/commit/ffc70148d38a9cd3c81a198178357868a63cf7fa'
    ],
    'mathematics-basics/information': [
      'https://ocw.mit.edu/courses/6-050j-information-and-entropy-spring-2008/',
      'https://ocw.mit.edu/courses/6-050j-information-and-entropy-spring-2008/resources/mit6_050js08_textbook/'
    ],
    'advanced-mathematics/6.042J': [
      'https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/',
      'https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/',
      'https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2005/',
      'https://www.bilibili.com/video/BV1n64y1i777/?spm_id_from=333.337.search-card.all.click&vd_source=a4d76d1247665a7e7bec15d15fd12349'
    ],
    'advanced-mathematics/CS126': [
      'https://inst.eecs.berkeley.edu/~ee126/',
      'https://web.archive.org/web/20201219194241/https://inst.eecs.berkeley.edu/~ee126/fa20/content.html',
      'https://www2.eecs.berkeley.edu/Courses/EE126/',
      'https://link.springer.com/book/10.1007/978-3-030-49995-2',
      'https://link.springer.com/content/pdf/10.1007%2F978-3-030-49995-2.pdf',
      'https://link.springer.com/download/epub/10.1007%2F978-3-030-49995-2.epub',
      'https://jeanwalrand.github.io/PeecsJB/intro.html',
      'https://github.com/PKUFlyingPig/EECS126'
    ],
    'advanced-mathematics/CS70': [
      'http://www.eecs70.org/', 'https://github.com/PKUFlyingPig/UCB-CS70'
    ],
    'advanced-mathematics/The_Information_Theory_Pattern_Recognition_and_Neural_Networks': [
      'http://www.inference.org.uk/mackay/itila/', 'https://www.inference.org.uk/mackay/itila/book.html',
      'https://www.youtube.com/playlist?list=PLruBu5BI5n4aFpG32iMbdWoRVAA-Vcso6',
      'https://www.bilibili.com/video/BV1rs411T71e'
    ],
    'advanced-mathematics/convex': [
      'https://web.stanford.edu/class/ee364a/index.html', 'https://stanford.edu/~boyd/cvxbook/',
      'http://web.stanford.edu/~boyd', 'https://www.cvxpy.org/',
      'https://www.youtube.com/watch?v=VNON98dKjno&list=PLoCMsyE1cvdXeoqd1hGaMBsCAQQ6otUtO',
      'https://github.com/PKUFlyingPig/Standford_CVX101'
    ],
    'advanced-mathematics/numerical': [
      'https://github.com/mitmath/18330', 'https://fncbook.com',
      'https://github.com/mitmath/18330/blob/master/syllabus.pdf',
      'https://github.com/mitmath/18330/blob/master/final.pdf',
      'https://github.com/PKUFlyingPig/MIT18.330'
    ]
  }
  for (const [coursePath, urls] of Object.entries(preservedUrls)) {
    const en = await readFile(`course-content/en/${coursePath}.md`, 'utf8')
    const zh = await readFile(`course-content/zh/${coursePath}.md`, 'utf8')
    for (const url of urls) {
      if (!en.includes(url) && !zh.includes(url)) assert.fail(`${coursePath}: missing preserved URL ${url}`)
    }
  }
})

const softwareWebCoursePaths = [
  'software-engineering/17803', 'software-engineering/6031', 'software-engineering/CS169',
  'web-development/CS142', 'web-development/CS571', 'web-development/fullstackopen', 'web-development/mitweb'
] as const

const softwareWebTitles = {
  'software-engineering/17803': 'CMU 17-803: Empirical Methods',
  'software-engineering/6031': 'MIT 6.031 / 6.1020: Software Construction',
  'software-engineering/CS169': 'UCB CS169: software engineering',
  'web-development/CS142': 'Stanford CS142: Web Applications',
  'web-development/CS571': 'CS571 Building UI (React & React Native)',
  'web-development/fullstackopen': 'University of Helsinki: Full Stack open',
  'web-development/mitweb': 'MIT Web Development Crash Course'
} as const

function scanSoftwareWebText(markdown: string): { body: string; oldNarration: RegExp[] } {
  const oldNarration = [
    /I took the version/i, /I did not take/i, /as I understand/i, /in my opinion/i, /I recommend/i, /I chose/i,
    /I graduated/i, /my college/i, /my laptop/i, /why I wrote/i, /nothing to do with me/i, /I mainly did/i,
    /I personally/i, /coping with Node/i, /hand-holding/i, /Udemy/i, /保姆级/, /亲历/,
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

test('software engineering and web development rewrites keep metadata, weekly plans, clean wording and derived indexes', async () => {
  const englishFirstPerson = /\b(?:I|I'm|I've|I'd|I'll|me|my|mine|myself|we|we're|we've|we'd|we'll|us|our|ours|ourselves)\b/i
  const chineseFirstPerson = /我|咱|笔者|本人|亲测/
  const contactOrPromotion = /liangtangjhz|微信号|加微信|WeChat ID/i
  const assertClean = (value: string, label: string) => {
    const { body, oldNarration } = scanSoftwareWebText(value)
    assert.doesNotMatch(body, englishFirstPerson, `${label}: English first-person wording`)
    assert.doesNotMatch(body, chineseFirstPerson, `${label}: Chinese first-person wording`)
    for (const pattern of oldNarration) assert.doesNotMatch(value, pattern, `${label}: old wording ${pattern}`)
    assert.doesNotMatch(value, contactOrPromotion, `${label}: contact or promotion residue`)
  }
  const searchIndex = await buildSearchIndex()
  const noTextbookPaths: Record<string, true> = {
    'software-engineering/17803': true, 'software-engineering/6031': true, 'web-development/CS142': true,
    'web-development/CS571': true, 'web-development/fullstackopen': true, 'web-development/mitweb': true
  }
  for (const locale of ['en', 'zh'] as const) {
    for (const coursePath of softwareWebCoursePaths) {
      const label = `${locale}/${coursePath}`
      const markdown = await readFile(`course-content/${locale}/${coursePath}.md`, 'utf8')
      assert.ok(markdown.includes('2026-12-22'), `${label}: visible check date`)
      assert.doesNotMatch(markdown, contactOrPromotion, `${label}: source contact residue`)

      const { course, facts } = await loadCourse(locale, coursePath)
      assert.equal(course.title, softwareWebTitles[coursePath], `${label}: H1 title`)
      const seo = getCourseSeo(course, locale, facts)
      assert.ok(seo.title.trim().length > 0, `${label}: SEO title`)
      assert.ok([...seo.description].length <= 158, `${label}: SEO description too long`)
      assert.match(seo.description, /[.!?。！？]$/, `${label}: SEO description punctuation`)
      assert.doesNotMatch(seo.description, /\.\.\.|…/, `${label}: SEO description truncated`)
      assertClean(seo.description, `${label}: SEO description`)
      if (noTextbookPaths[coursePath]) assert.doesNotMatch(seo.title, /Textbook|教材/, `${label}: negative textbook label in title`)

      const summary = (locale === 'zh' ? course.summary : course.summaryEn) || ''
      assert.ok(summary && [...summary].length <= 150, `${label}: complete summary`)
      assert.match(summary, /[.!?。！？]$/, `${label}: summary punctuation`)
      assert.doesNotMatch(summary, /\.\.\.|…/, `${label}: summary truncated`)
      assertClean(summary, `${label}: summary`)

      const schema = courseSchema(course, locale, facts)
      assert.equal(schema.name, course.title, `${label}: Course schema name`)
      assert.equal(schema.description, seo.description, `${label}: Course schema description`)
      assert.equal(schema.url, absoluteUrl(localizedPath(locale, `/course/${coursePath}`)), `${label}: Course schema URL`)

      const metadata = await generateMetadata({ params: Promise.resolve({ locale, path: coursePath.split('/') }) })
      assert.deepEqual(metadata.title, { absolute: seo.title }, `${label}: page title`)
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
      assert.match(content, /^### (?:Overview|概述)$/m, `${label}: overview heading`)
      assert.doesNotMatch(content, /liangtangjhz|微信号|加微信|WeChat ID/i, `${label}: content contact residue`)
      assertClean(content, `${label}: body`)
      assert.ok(facts.resources.some(resource => resource.kind === 'website' && resource.url), `${label}: website resource`)
      if (noTextbookPaths[coursePath]) {
        assert.equal(facts.resources.find(resource => resource.kind === 'textbook')?.available, false, `${label}: textbook marked unavailable`)
      }
      const weeks = locale === 'zh' ? content.match(/^### 第 \d+ 周[：:]/gm) || [] : content.match(/^### Week \d+:/gm) || []
      const markers = locale === 'zh' ? ['**主题：**', '**练习：**', '**可检查产出：**'] : ['**Topic:**', '**Practice:**', '**Checkable output:**']
      assert.ok(weeks.length >= 8, `${label}: weekly plan count`)
      for (const marker of markers) {
        assert.equal(content.split(marker).length - 1, weeks.length, `${label}: ${marker} count`)
      }
      assert.match(content, locale === 'zh' ? /^## 项目与练习$/m : /^## Projects and Practice$/m, `${label}: project guidance`)
      assert.match(content, locale === 'zh' ? /自拟/ : /self-designed/i, `${label}: self-designed practice label`)
      assert.match(content, locale === 'zh' ? /易错点/ : /Pitfall/i, `${label}: course-specific pitfalls`)

      const html = await markdownToHTML(content, { locale, coursePath }, { removeFirstHeading: true })
      assert.match(html, locale === 'zh' ? /<h2>项目与练习<\/h2>/ : /<h2>Projects and Practice<\/h2>/, `${label}: rendered project section`)
      assert.ok(html.includes('2026-12-22'), `${label}: rendered check date`)

      const entry = searchIndex.find(item => item.path === coursePath)
      assert.ok(entry, `${label}: generated search entry`)
      const indexSummary = locale === 'zh' ? entry.summary : entry.summaryEn
      assert.equal(indexSummary, summary, `${label}: search summary parity`)
      assert.ok(indexSummary && [...indexSummary].length <= 150, `${label}: search summary length`)
      assert.match(indexSummary, /[.!?。！？]$/, `${label}: search summary complete`)
      for (const value of [entry.title, entry.titleEn, entry.description, entry.descriptionEn, entry.summary || '', entry.summaryEn || '']) {
        assertClean(value, `${label}: search index`)
      }
    }

    for (const [slug, count] of [['software-engineering', 3], ['web-development', 4]] as const) {
      const category = buildCourseCatalog(locale).find(item => item.slug === slug)
      assert.ok(category, `${locale}: ${slug} catalog category`)
      assert.equal(category.courses.length, count, `${locale}: ${slug} catalog entries`)
      for (const entry of category.courses) {
        assert.ok((softwareWebCoursePaths as readonly string[]).includes(entry.path), `${locale}: unexpected catalog path ${entry.path}`)
        assert.ok(entry.description && entry.summary && entry.summaryEn, `${locale} ${entry.path}: catalog description and summary`)
        assertClean(entry.description, `${locale} ${entry.path}: catalog description`)
        assertClean(entry.summary!, `${locale} ${entry.path}: catalog summary`)
      }
    }
  }

  const guide = courseGuides['web-development/mitweb']
  assert.equal(guide.updatedAt, '2026-12-22', 'mitweb guide check date')
  assert.equal(guide.source, 'https://site.weblab.is/', 'mitweb guide source')
  assert.ok(guide.related.length > 0, 'mitweb guide related courses')
  assert.equal(guide.en.title, 'MIT Web Development Crash Course: IAP Guide')
  assert.equal(guide.zh?.title, 'MIT Web 开发速成课：全栈建站四周')
  for (const locale of ['en', 'zh'] as const) {
    const text = guide[locale]
    assert.ok(text, `mitweb/${locale}: guide text`)
    assert.ok([...text.description].length <= 158, `mitweb/${locale}: guide description too long`)
    assert.match(text.description, /[.!?。！？]$/, `mitweb/${locale}: guide description punctuation`)
    assert.doesNotMatch(text.description, /\.\.\.|…|weblab\.is\/$/, `mitweb/${locale}: guide description stale`)
    assertClean(text.description, `mitweb/${locale}: guide description`)
  }
})

test('software engineering and web development rewrites document verified versions, access limits and preserved facts', async () => {
  const cases: Array<[string, RegExp[], RegExp[]]> = [
    ['software-engineering/17803',
      [/Spring 2026/, /Bogdan Vasilescu/, /Claudia Mamede/, /12 hours per week/, /40%/, /50%/, /Google Drive.*CMU login/, /Canvas/],
      [/2026 年春季/, /Bogdan Vasilescu/, /Claudia Mamede/, /约 12 小时/, /40%/, /50%/, /CMU 登录/, /Canvas/]],
    ['software-engineering/6031',
      [/Spring 2026/, /6\.1020/, /6\.101/, /TypeScript/, /PS0/, /PS4/, /Star Battle/, /34%/, /50%/, /2026-04-23/, /2026-05-08/, /300 words/, /Didit/, /Caesar/, /Piazza/],
      [/2026 年春季/, /6\.102/, /6\.101/, /TypeScript/, /PS0/, /PS4/, /Star Battle/, /34%/, /50%/, /2026-04-23/, /2026-05-08/, /300 词/, /Didit/, /Caesar/, /Piazza/]],
    ['software-engineering/CS169',
      [/four-unit/, /CS61B/, /CS61C/, /CS70/, /Ruby on Rails/, /saasbook\/courseware/, /CalNet/, /404/, /teach\.saasbook\.info/],
      [/4 学分/, /CS61B/, /CS61C/, /CS70/, /Ruby on Rails/, /saasbook\/courseware/, /CalNet/, /404/, /teach\.saasbook\.info/]],
    ['web-development/CS142',
      [/Spring 2023/, /Mendel Rosenblum/, /CS107 and CS108/, /eight/, /55%/, /15%/, /30%/, /three late days/, /Chrome/, /Panopto/],
      [/2023 年春季/, /Mendel Rosenblum/, /CS107 与 CS108/, /八个/, /55%/, /15%/, /30%/, /3 个迟交日/, /Chrome/, /Panopto/]],
    ['web-development/CS571',
      [/Summer 2026/, /2027/, /Cole Nelson/, /React Native/, /OpenAI/, /CS400/, /3 credits/, /75-minute/, /Fall 2025/, /CS571-S26/, /BadgerAuth/],
      [/2026 年暑期/, /2027/, /Cole Nelson/, /React Native/, /OpenAI/, /CS400/, /3 学分/, /75 分钟/, /2025 年秋季/, /CS571-S26/, /BadgerAuth/]],
    ['web-development/fullstackopen',
      [/Part 0–14/, /2026-04-25/, /5–14 credits/, /Open University/, /120-minute/, /certificate/, /BY-NC-SA 3\.0/, /Matti Luukkainen/],
      [/Part 0–14/, /4 月 25 日/, /5–14 学分/, /开放大学/, /120 分钟/, /证书/, /BY-NC-SA 3\.0/, /Matti Luukkainen/]],
    ['web-development/mitweb',
      [/6\.9620/, /site\.weblab\.is/, /January 5/, /January 30/, /Milestone 0/, /Milestone 3/, /\$4,000/, /six-unit/, /40 or more hours/, /GitHub/],
      [/6\.9620/, /site\.weblab\.is/, /1 月 5 日/, /1 月 30 日/, /Milestone 0/, /Milestone 3/, /4000/, /6 单元/, /40 小时/, /GitHub/]]
  ]
  for (const [coursePath, enPatterns, zhPatterns] of cases) {
    for (const [locale, patterns] of [['en', enPatterns], ['zh', zhPatterns]] as const) {
      const { course } = await loadCourse(locale, coursePath)
      for (const pattern of patterns) assert.match(course.content, pattern, `${locale}/${coursePath}: ${pattern}`)
    }
  }

  const preservedUrls: Record<string, string[]> = {
    'software-engineering/17803': [
      'https://bvasiles.github.io/empirical-methods/', 'https://bvasiles.github.io/empirical-methods/spring-2024/',
      'https://bvasiles.github.io/empirical-methods/fall-2022/', 'https://bvasiles.github.io/empirical-methods/spring-2021/',
      'https://bvasiles.github.io/empirical-methods/fall-2018/',
      'https://www.youtube.com/playlist?list=PLuPUOEODcOmsiOxD7LK5EcQcj34Y9NwYg',
      'https://www.youtube.com/watch?v=IDtePCle3Qc', 'https://github.com/bvasiles/empirical-methods'
    ],
    'software-engineering/6031': [
      'https://catalog.mit.edu/search/?search=6.1020', 'https://web.mit.edu/6.102/www/sp26/',
      'https://web.mit.edu/6.031/www/sp22/', 'https://web.mit.edu/6.031/www/sp21/',
      'https://ocw.mit.edu/courses/6-005-software-construction-spring-2016/',
      'https://www.bilibili.com/video/BV1nuht6fEv5/', 'https://github.com/PKUFlyingPig/MIT6.031-software-construction',
      'https://github.com/pengzhangzhi/self-taught-CS/tree/main/Software%20Construction'
    ],
    'software-engineering/CS169': [
      'https://saasbook.info/', 'https://github.com/PKUFlyingPig/CS169-Software-Engineering/blob/master/saasbook.pdf',
      'https://github.com/saasbook/courseware', 'https://github.com/PKUFlyingPig/CS169-Software-Engineering',
      'https://www.edx.org/'
    ],
    'web-development/CS142': [
      'https://web.stanford.edu/class/cs142/index.html', 'https://web.stanford.edu/class/cs142/lectures.html',
      'https://web.stanford.edu/class/cs142/projects.html'
    ],
    'web-development/CS571': [
      'https://cs571.org/', 'https://cs571api.cs.wisc.edu/ui/auth', 'https://react.dev/reference/react',
      'https://github.com/CS571-S25/lectures', 'https://github.com/CS571-F25/lectures'
    ],
    'web-development/fullstackopen': [
      'https://fullstackopen.com/en/', 'https://fullstackopen.com/zh/',
      'https://study.cs.helsinki.fi/discord/join/fullstack/', 'https://t.me/fullstackcourse/'
    ],
    'web-development/mitweb': [
      'https://site.weblab.is/', 'https://site.weblab.is/schedule', 'https://site.weblab.is/info',
      'https://site.weblab.is/competition_info_2026.pdf', 'https://elo.mit.edu/iap/',
      'https://www.youtube.com/@mitweblab', 'https://github.com/weblab-class'
    ]
  }
  for (const [coursePath, urls] of Object.entries(preservedUrls)) {
    for (const locale of ['en', 'zh'] as const) {
      const markdown = await readFile(`course-content/${locale}/${coursePath}.md`, 'utf8')
      for (const url of urls) assert.ok(markdown.includes(url), `${locale}/${coursePath}: missing ${url}`)
    }
  }
  for (const locale of ['en', 'zh'] as const) {
    const mitweb = await readFile(`course-content/${locale}/web-development/mitweb.md`, 'utf8')
    assert.doesNotMatch(mitweb, /\]\(https:\/\/weblab\.is\/\)/, `${locale}/mitweb: stale course homepage link`)
    const cs571 = await readFile(`course-content/${locale}/web-development/CS571.md`, 'utf8')
    assert.ok(!cs571.includes('https://cs571.org/auth'), `${locale}/CS571: broken deep link`)
  }

  const requiredHeadings: Record<string, { en: string[]; zh: string[] }> = {
    'software-engineering/17803': { en: ['## Descriptions', '## Course Resources', '## Personal Resources', '## Access'], zh: ['## 课程简介', '## 课程资源', '## 资源汇总', '## 开放情况'] },
    'software-engineering/6031': { en: ['## Descriptions', '## Course Resources', '## Personal Resources', '## Access'], zh: ['## 课程简介', '## 课程资源', '## 资源汇总', '## 开放情况'] },
    'software-engineering/CS169': { en: ['## Descriptions', '## Course Resources', '## Personal Resources', '## Access'], zh: ['## 课程简介', '## 课程资源', '## 资源汇总', '## 开放情况'] },
    'web-development/CS142': { en: ['## Descriptions', '## Course Resources', '## Access'], zh: ['## 课程简介', '## 课程资源', '## 开放情况'] },
    'web-development/CS571': { en: ['## Course Overview', '## Course Resources', '## Access'], zh: ['## 课程简介', '## 课程资源', '## 开放情况'] },
    'web-development/fullstackopen': { en: ['## Descriptions', '## Resources', '## Access'], zh: ['## 课程简介', '## 课程资源', '## 开放情况'] },
    'web-development/mitweb': { en: ['## Descriptions', '## Resources', '## Access'], zh: ['## 课程简介', '## 课程资源', '## 开放情况'] }
  }
  for (const [coursePath, headings] of Object.entries(requiredHeadings)) {
    for (const locale of ['en', 'zh'] as const) {
      const markdown = await readFile(`course-content/${locale}/${coursePath}.md`, 'utf8')
      for (const heading of headings[locale]) assert.ok(markdown.split('\n').includes(heading), `${locale}/${coursePath}: missing heading ${heading}`)
    }
  }

  const mitwebGuide = courseGuides['web-development/mitweb']
  assert.equal(mitwebGuide.en.title, 'MIT Web Development Crash Course: IAP Guide')
  assert.equal(mitwebGuide.source, 'https://site.weblab.is/')
  assert.equal(mitwebGuide.updatedAt, '2026-12-22')
  const cs142En = await loadCourse('en', 'web-development/CS142')
  assert.ok(cs142En.facts.resources.some(resource => resource.kind === 'website' && resource.url === 'https://web.stanford.edu/class/cs142/index.html'))
  assert.equal(cs142En.facts.resources.find(resource => resource.kind === 'textbook')?.available, false)
  const cs169En = await loadCourse('en', 'software-engineering/CS169')
  assert.ok(cs169En.facts.resources.some(resource => resource.kind === 'textbook' && resource.url.includes('saasbook.pdf')))
  assert.equal(cs169En.facts.prerequisites, 'CS61B, CS61C, and CS70 or Math 113')
  assert.equal(cs169En.facts.language, 'Ruby/JavaScript')
})

for (const locale of ['en', 'zh'] as const) {
  test('C05 Star Battle covers the iteration workload and April 28 check-in (' + locale + ')', async () => {
    const { course } = await loadCourse(locale, 'software-engineering/6031')
    const project = course.content.split(/(?=^#{2,3} )/m).find(section => /^### .*Star Battle$/m.test(section.split('\n')[0])) || ''
    const requirements = locale === 'en'
      ? [/iteration 0.*each member.*four/, /2026-04-28.*at least two.*remaining.*that day/, /two of the six components for iteration 1/, /both iteration 0.*committed/]
      : [/迭代 0.*每位成员.*四项/, /2026-04-28.*至少两项.*当天.*其余/, /迭代 1.*六个组件中的两个/, /两份迭代 0.*提交/]
    for (const requirement of requirements) assert.match(project, requirement)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C05 CS142 Project 3 checks both graded problems (' + locale + ')', async () => {
    const { course } = await loadCourse(locale, 'web-development/CS142')
    const project = course.content.split('\n').find(line => line.startsWith('- **Project 3:')) || ''
    const completion = project.split(locale === 'en' ? '**Completion check:**' : '**完成判据：**')[1] || ''
    assert.match(completion, /datepicker\.html.*DatePicker.*25/)
    assert.match(completion, /cs142-test-table\.html.*TableTemplate\.fillIn.*15/)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C05 CS142 Project 8 checks the sprint submission and demo (' + locale + ')', async () => {
    const { course } = await loadCourse(locale, 'web-development/CS142')
    const project = course.content.split('\n').find(line => line.startsWith('- **Project 8:')) || ''
    const completion = project.split(locale === 'en' ? '**Completion check:**' : '**完成判据：**')[1] || ''
    const requirements = locale === 'en'
      ? [/at least 12 story points/, /submission\.txt.*selected stories.*each.*total.*video.*link/]
      : [/至少 12 故事点/, /submission\.txt.*选做.*各项.*总故事点.*演示视频链接/]
    for (const requirement of requirements) assert.match(completion, requirement)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C05 Full Stack open distinguishes course parts, credit ranges and module enrollment (' + locale + ')', async () => {
    const path = 'web-development/fullstackopen'
    const { course } = await loadCourse(locale, path)
    const entry = (await buildSearchIndex()).find(item => item.path === path)
    assert.ok(entry)
    const summary = locale === 'en' ? course.summaryEn : course.summary
    assert.match(summary || '', /Part 0–14/)
    assert.equal(locale === 'en' ? entry.summaryEn : entry.summary, summary)
    assert.doesNotMatch(course.content, /14[- ]parts?\b|14 个部分/)
    assert.match(course.content, locale === 'en' ? /About.*5–14 credits/ : /About.*5–14 学分/)
    assert.match(course.content, locale === 'en' ? /Part 0.*same exam.*5–15 credits/ : /Part 0.*5–15 学分.*同一场.*考试/)
    const exercises = course.content.split(/(?=^#{2,3} )/m).find(section => /^### (?:Official course exercises|官方课程练习)\n/.test(section)) || ''
    assert.match(exercises, locale === 'en' ? /Parts 6–14.*separate course.*exercises, submissions, and credit/ : /Part 6–14.*独立课程.*练习、提交与学分/)
    const modules = [
      'state-management', 'extension', 'graphql', 'typescript', 'react-native',
      'continuous-integration', 'containers', 'relational-databases', 'nextjs'
    ]
    for (const [index, module] of modules.entries()) {
      assert.ok(exercises.split('\n').some(line => line.includes(`[Part ${index + 6} `) &&
        line.includes(`(https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-${module})`)),
      `Part ${index + 6} must link to its course`)
    }
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C05 re-review CS142 Project 6 checks both graded problems (' + locale + ')', async () => {
    const { course } = await loadCourse(locale, 'web-development/CS142')
    const project = course.content.split('\n').find(line => line.startsWith('- **Project 6:')) || ''
    const completion = project.split(locale === 'en' ? '**Completion check:**' : '**完成判据：**')[1]?.split('**')[0] || ''
    const requirements = locale === 'en'
      ? [/40 points.*GET.*\/user\/list.*\/user\/:id.*\/photosOfUser\/:id.*MongoDB/, /10 points.*axios\.get.*fetchModel.*Chrome/, /`test` directory.*npm test/]
      : [/40 分.*GET.*\/user\/list.*\/user\/:id.*\/photosOfUser\/:id.*MongoDB/, /10 分.*axios\.get.*fetchModel.*Chrome/, /`test` 目录.*npm test/]
    for (const requirement of requirements) assert.match(completion, requirement)
    assert.doesNotMatch(completion, /fetches and updates|读取和更新/)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C05 re-review CS142 Project 7 checks registration and password login (' + locale + ')', async () => {
    const { course } = await loadCourse(locale, 'web-development/CS142')
    const project = course.content.split('\n').find(line => line.startsWith('- **Project 7:')) || ''
    const completion = project.split(locale === 'en' ? '**Completion check:**' : '**完成判据：**')[1]?.split('**')[0] || ''
    const requirements = locale === 'en'
      ? [/Problem 4.*15 points.*register.*log in with the correct password/, /reject.*duplicate login names.*empty required fields.*mismatched password confirmation.*incorrect passwords/, /test\/sessionInputApiTest\.js/]
      : [/第 4 题.*15 分.*注册.*正确密码登录/, /拒绝.*重复登录名.*必填项为空.*两次密码不一致.*错误密码/, /test\/sessionInputApiTest\.js/]
    for (const requirement of requirements) assert.match(completion, requirement)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C05 re-review CS571 checks the Fall 2025 web project deliverables (' + locale + ')', async () => {
    const { course } = await loadCourse(locale, 'web-development/CS571')
    const project = course.content.split(/(?=^#{2,3} )/m).find(section => /^### (?:Official web project|官方 Web 项目)/.test(section)) || ''
    const completion = project.split(locale === 'en' ? '**Completion check:**' : '**完成判据：**')[1]?.split('\n')[0] || ''
    const milestones = locale === 'en'
      ? [/individually or in a team of up to three/, /200–300-word proposal.*initial.*GitHub Pages/, /check-in.*review another/]
      : [/个人.*最多 3 人/, /200–300 词.*提案.*首次.*GitHub Pages/, /进度检查.*互评/]
    const deliverables = locale === 'en'
      ? [/final website.*4–7-minute.*recording/, /three.*pages.*12.*components.*interactive.*accessib/, /peer review.*after submission/]
      : [/最终网站.*4–7 分钟.*演示录屏/, /3 个.*页面.*12 个.*组件.*交互.*无障碍/, /提交后.*互评/]
    for (const requirement of milestones) assert.match(project, requirement)
    for (const requirement of deliverables) assert.match(completion, requirement)
    assert.doesNotMatch(project, /implement front end and backend|完成前后端实现/)
    assert.doesNotMatch(completion, /Canvas/)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C05 re-review web.lab pairs 2026 events with their dates (' + locale + ')', async () => {
    const { course } = await loadCourse(locale, 'web-development/mitweb')
    const schedule = course.content.split('\n\n').find(paragraph => paragraph.includes('Milestone 0') && paragraph.includes('Milestone 3')) || ''
    const events = locale === 'en'
      ? [/semifinalists are announced by 20:00 on January 28/i, /judging on January 29/, /awards ceremony.*18:00–20:30 on January 29/, /semifinalist luncheon.*January 30/]
      : [/1 月 28 日.*20:00 前公布.*半决赛/, /1 月 29 日.*现场演示评审/, /1 月 29 日[^。]*18:00–20:30.*颁奖/, /1 月 30 日.*半决赛队伍午餐会/]
    for (const event of events) assert.match(schedule, event)
    assert.doesNotMatch(schedule, locale === 'en'
      ? /ceremony[^.]*January 30/
      : /1 月 30 日[^。]*颁奖|1 月 29 日[^。]*公布[^。]*半决赛/)
  })
}

const systemsRecheckedPaths = new Set([
  'computer-architecture/CS61C', 'computer-architecture/DDCA', 'operating-systems/COS318', 'operating-systems/NJUOS'
])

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
      assert.deepEqual(metadata.title, { absolute: seo.title }, `${label}: page title`)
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
      assert.ok(content.includes(systemsRecheckedPaths.has(coursePath) ? '2026-12-23' : '2026-12-21'), `${label}: visible check date`)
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
    assert.equal(guide.updatedAt, systemsRecheckedPaths.has(coursePath) ? '2026-12-23' : '2026-12-21', `${coursePath}: guide check date`)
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

test('C06 sitemap dates reflect the rechecked courses and retain the 6.042J revision', () => {
  const entries = new Map(sitemap().map(entry => [entry.url, entry.lastModified]))
  for (const locale of ['en', 'zh'] as const) {
    for (const coursePath of systemsRecheckedPaths) {
      const url = absoluteUrl(localizedPath(locale, `/course/${coursePath}`))
      assert.match(String(entries.get(url)), /^2026-12-23T/, url)
    }
    const mathUrl = absoluteUrl(localizedPath(locale, '/course/advanced-mathematics/6.042J'))
    assert.equal(entries.get(mathUrl), '2026-12-22T09:04:56.000Z')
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
    ['operating-systems/COS318', [/Fall 2020/, /Fall 2021/, /404/, /Bochs/, /createimage/, /pairs for Projects 1–3.*teams of three for Projects 4–6/i],
      [/Fall 2020/, /Fall 2021/, /404/, /Bochs/, /createimage/, /项目 1–3 由双人组完成.*重新组成三人组完成项目 4–6/]],
    ['operating-systems/CS162', [/Fall 2026/, /Project 0 Pregame/, /Project 1 User Programs/, /Project 2 Threads/, /Project 3 File Systems/, /Homework 0-6/],
      [/Fall 2026/, /Project 0 Pregame/, /Project 1 User Programs/, /Project 2 Threads/, /Project 3 File Systems/, /Homework 0–6/]],
    ['operating-systems/HITOS', [/41 lessons/, /12 accompanying experiments/, /Linux 0\.11/, /Bochs/, /nine browser-based Linux 0\.11 lab units/],
      [/41 讲/, /12 个配套实验/, /Linux 0\.11/, /Bochs/, /九个/]],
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

for (const locale of ['en', 'zh'] as const) {
  test('C06 CA uses semester-specific labs and archived recordings (' + locale + ')', async () => {
    const coursePath = 'computer-architecture/CA'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath })
    const resources = html.match(/<h2[^>]*>(?:Resource Summary|资源汇总)<\/h2>\s*<p>(.*?)<\/p>/)?.[1] ?? ''
    assert.match(resources, locale === 'zh'
      ? /做实验.*所选学期的讲义.*旧版录像.*复习.*核对实验要求/
      : /handouts and starter code.*semester.*older recordings.*datapaths and pipelining/i)
    assert.doesNotMatch(resources, /Some universities in China have introduced this course/)
  })

  test('C06 CA renders Fall 2026 lab implementations and report checks (' + locale + ')', async () => {
    const coursePath = 'computer-architecture/CA'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath })
    const labOne = html.match(/<li><strong>(?:Lab 1,|实验 1（).*?<\/li>/)?.[0] ?? ''
    assert.match(labOne, /(?:Implement|实现).*L2.*DRAM.*(?:dirty-block writebacks|脏块写回).*(?:DRAM refresh|DRAM 刷新)/)
    assert.match(labOne, /<code>make run<\/code>.*<code>report_writeback_refresh\.pdf<\/code>/)
    assert.match(labOne, /(?:hit and miss rates|命中率与缺失率).*(?:disabled|禁用)/)
    assert.match(labOne, /(?:exploration.*extra credit|配置探索仅为加分)/)
    assert.match(html, /(?:traces.*Moodle|轨迹.*Moodle)/)
    const labThree = html.match(/<li><strong>(?:Lab 3,|实验 3（).*?<\/li>/)?.[0] ?? ''
    const weekSix = html.match(/<h3[^>]*>(?:Week 6:|第 6 周：)[\s\S]*?(?=<h3)/)?.[0] ?? ''
    for (const section of [labThree, weekSix]) {
      assert.match(section, /Ramulator2/)
      assert.match(section, /(?:implement|实现) FCFS.*ATLAS.*BLISS/)
      assert.match(section, /FCFS.*FRFCFS/)
      assert.match(section, /instruction throughput.*maximum slowdown|指令吞吐量.*最大减速比/)
    }
    const labFour = html.match(/<li><strong>(?:Lab 4,|实验 4（).*?<\/li>/)?.[0] ?? ''
    const weekSeven = html.match(/<h3[^>]*>(?:Week 7:|第 7 周：)[\s\S]*?(?=<h3)/)?.[0] ?? ''
    for (const section of [labFour, weekSeven]) {
      assert.match(section, /page-size-aware L2 TLB replacement|区分页大小的 L2 TLB 替换/)
      assert.match(section, /LLC replacement.*page-table entries|页表项的 LLC 替换/)
      assert.match(section, /DRAM-aware allocation.*page-table and data pages|页表页和数据页的 DRAM 感知分配/)
      assert.match(section, /TLB hit rate.*cycles.*IPC|TLB 命中率.*执行周期.*IPC/)
      assert.match(section, /row-buffer hit rates.*page walks.*data requests|页表遍历.*普通数据请求.*行缓冲命中率/)
    }
  })

  test('C06 CA renders the Fall 2026 UPMEM Lab 2 deliverables (' + locale + ')', async () => {
    const coursePath = 'computer-architecture/CA'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath })
    const lab = html.match(/<li><strong>(?:Lab 2,|实验 2（).*?<\/li>/)?.[0] ?? ''
    assert.match(lab, /UPMEM SDK.*MRAM.*(?:serial, parallel, and broadcast|串行、并行和广播)/)
    assert.match(lab, /bandwidth.*type.*direction.*size.*DPU count.*peak.*1 and 64 DPUs|带宽.*类型.*方向.*大小.*DPU 数量.*1 和 64 个 DPU.*峰值/)
    assert.match(lab, /AXPY.*1–24.*(?:plot.*instructions per tasklet|绘制每个 tasklet 的执行指令数)/)
    assert.match(lab, /addition, subtraction, multiplication, and division.*data types|数据类型.*加、减、乘、除.*指令数/)
    assert.match(lab, /single tasklet, barrier tree, handshake tree, and mutex|单 tasklet、屏障树、握手树和互斥锁/)
    assert.match(lab, /16 KB.*1 MB.*16 MB.*(?:source files.*PDF report|源文件.*PDF 报告)/)
  })

  test('C06 CA renders the Fall 2026 bonus Lab 5 IPC report checks (' + locale + ')', async () => {
    const coursePath = 'computer-architecture/CA'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath })
    const lab = html.match(/<li><strong>(?:Bonus Lab 5,|加分实验 5（).*?<\/li>/)?.[0] ?? ''
    const weekSeven = html.match(/<h3[^>]*>(?:Week 7:|第 7 周：)[\s\S]*?(?=<h3)/)?.[0] ?? ''
    for (const section of [lab, weekSeven]) {
      assert.match(section, /ChampSim.*14 (?:traces|条轨迹)/)
      assert.match(section, /GHB.*(?:stride.*system-aware.*your own|步幅.*系统感知.*自设计)/)
      assert.match(section, /full and limited bandwidth.*no-prefetch baseline at the same bandwidth|全带宽和受限带宽.*同带宽的无预取基线/)
      assert.match(section, /per-trace IPC speedup.*geometric mean|逐轨迹 IPC 加速比.*几何均值/)
      assert.match(section, /prefetcher code.*report|预取器代码.*报告/)
      assert.doesNotMatch(section, /coverage, accuracy, and timeliness|覆盖率、准确率与及时性/)
    }
  })

  test('C06 DDCA renders Spring 2026 ALU and MIPS performance checks (' + locale + ')', async () => {
    const coursePath = 'computer-architecture/DDCA'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath })
    const labFive = html.match(/<li><strong>(?:Lab 5,|实验 5（).*?<\/li>/)?.[0] ?? ''
    const weekFour = html.match(/<h3[^>]*>(?:Week 4:|第 4 周：)[\s\S]*?(?=<h3)/)?.[0] ?? ''
    const weekFourLabFive = weekFour.match(/<li>[^\n]*(?:For Lab 5,|实验 5 实现)[^\n]*<\/li>/)?.[0] ?? ''
    for (const section of [labFive, weekFourLabFive]) {
      assert.deepEqual([...section.matchAll(/<code>(\w+)<\/code>/g)].map(([, term]) => term), [
        'add', 'sub', 'and', 'or', 'xor', 'nor', 'slt', 'Result', 'Zero',
      ])
    }
    for (const section of [labFive, weekFour]) {
      assert.match(section, /32-bit <code>Result<\/code>.*1-bit <code>Zero<\/code>|32 位 <code>Result<\/code>.*1 位 <code>Zero<\/code>/)
      assert.match(section, /Vivado.*(?:synthesis and implementation|综合与实现)/)
      assert.match(section, /LUT.*IOB.*(?:longest path|最长路径)/)
      assert.doesNotMatch(section, /overflow|shift operations|溢出|移位/)
    }
    const labNine = html.match(/<li><strong>(?:Lab 9,|实验 9（).*?<\/li>/)?.[0] ?? ''
    const weekEight = html.match(/<h3[^>]*>(?:Week 8:|第 8 周：)[\s\S]*?(?=<h2)/)?.[0] ?? ''
    for (const section of [labNine, weekEight]) {
      assert.match(section, /(?:sum of consecutive integers|连续整数求和).*(?:bottleneck|瓶颈)/)
      assert.match(section, /<code>srl<\/code>.*<code>multu<\/code>.*<code>mflo<\/code>/)
      assert.match(section, /(?:remeasure|复测).*(?:original instructions|原有指令)/i)
      assert.match(section, /(?:end loop|结束循环).*<code>\$t2<\/code>/)
    }
    const guide = courseGuides[coursePath]?.[locale]
    assert.ok(guide)
    assert.match(guide.steps[1], /Result.*Zero.*Vivado.*LUT.*IOB.*(?:longest path|最长路径)/)
    assert.match(guide.steps[2], /srl.*multu.*mflo.*(?:remeasure|复测).*(?:original instructions|原有指令)/)
  })

  test('C06 DDCA renders Lab 6 debugging and FSM deliverables (' + locale + ')', async () => {
    const coursePath = 'computer-architecture/DDCA'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath })
    const lab = html.match(/<li><strong>(?:Lab 6,|实验 6（).*?<\/li>/)?.[0] ?? ''
    const week = html.match(/<h3[^>]*>(?:Week 4:|第 4 周：)[\s\S]*?(?=<h3)/)?.[0] ?? ''
    for (const section of [lab, week]) {
      assert.match(section, /<code>bad_ALU\.v<\/code>.*12 .*?(?:at least 7 errors|至少报 7 个错误)/)
      assert.match(section, /(?:repair.*rerun.*demonstrate|修复后复测并演示)/i)
      assert.match(section, /(?:Lab 4 FSM testbench, FSM source, input file|实验 4 的 FSM 测试台、FSM 源码、输入文件)/)
      assert.match(section, /(?:current and next states.*<code>right=1<\/code>|<code>right=1<\/code>.*当前和下一状态)/)
      assert.doesNotMatch(section, /random(?:ized)?|随机测试/)
    }
    assert.match(lab, /(?:clock and initialization reset|时钟和初始化复位)/)
  })

  test('C06 DDCA renders Lab 7 MARS checks and six-argument report (' + locale + ')', async () => {
    const coursePath = 'computer-architecture/DDCA'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath })
    const lab = html.match(/<li><strong>(?:Lab 7,|实验 7（).*?<\/li>/)?.[0] ?? ''
    assert.match(lab, /MARS.*(?:sum of consecutive positive integers.*grayscale image SAD|连续正整数求和.*灰度图像 SAD)/)
    assert.match(lab, /(?:submit|提交) <code>abs_diff_color<\/code>.*(?:explain|说明)/i)
    assert.match(lab, /(?:first four|前四个).*<code>\$a0<\/code>.*<code>\$a3<\/code>.*(?:last two.*stack|后两个.*栈)/)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test(`MIT 6.S081 distinguishes the historical lab solutions from the Rust port (${locale})`, async () => {
    const coursePath = 'operating-systems/MIT6.S081'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { locale: contentLocale, coursePath })
    const paragraph = html.match(/<p>[^\n]*href="https:\/\/github\.com\/KuangjuX\/xv6-riscv-solution"[^\n]*<\/p>/)?.[0] ?? ''
    assert.match(paragraph, /KuangjuX/)
    assert.match(paragraph, /href="https:\/\/github\.com\/Ko-oK-OS\/xv6-rust"/)
    assert.match(paragraph, locale === 'zh' ? /历史实验.*核对自己的实现.*对照阅读.*Fall 2026/ : /historical labs.*check your implementation.*compare.*Fall 2026/)
  })
}

test('Chinese CSAPP retains eleven restored resources and omits the Attack Lab tutorial', async () => {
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
    ...['data', 'bomb', 'arch', 'cache', 'tsh', 'malloc', 'proxy'].map(lab => `https://arthals.ink/blog/${lab}-lab`)
  ]
  assert.equal(baselineLinks.length, 11)
  assert.doesNotMatch(html, /href="https:\/\/arthals\.ink\/blog\/attack-lab\/?"/)
  assert.deepEqual(baselineLinks.filter(url => !html.includes(`href="${url}"`)), [], 'Missing baseline links')
  assert.match(html, /href="https:\/\/space\.bilibili\.com\/354767108\/"[^>]*>九曲阑干<\/a>/)
  assert.match(html, /href="https:\/\/arthals\.ink\/about"[^>]*>Arthals<\/a>/)
  for (const url of [courseVideo, panopto]) {
    assert.ok(html.includes(`href="${url}"`), url)
    assert.ok(facts.resources.some(resource => resource.kind === 'video' && resource.url === url), url)
  }
})

test('NJU M8 lessons and guides require FAT32 BMP recovery with matched SHA-1 and filenames', async () => {
  const coursePath = 'operating-systems/NJUOS'
  for (const locale of ['en', 'zh'] as const) {
    const { course } = await loadCourse(locale, coursePath)
    const week = course.content.match(/^### (?:Week 7:|第 7 周：)[\s\S]*?(?=^### )/m)?.[0] ?? ''
    const project = course.content.split('\n').find(line => line.startsWith('- **M8 fsrecov')) ?? ''
    const guideText = courseGuides[coursePath]?.[locale]
    assert.ok(guideText, `${locale}: NJU OS must have a course guide`)
    const guide = guideText.steps.find(step => step.includes('M8 fsrecov')) ?? ''
    const quickFormat = /quick[- ]formatted|快速格式化/i
    const bothMatch = /both the SHA-1 and (?:the )?filename match|SHA-1 与文件名均须匹配/i
    for (const [section, copy] of [['week 7', week], ['M8 project', project], ['guide', guide]]) {
      const label = `${locale}: ${section}`
      for (const fact of [quickFormat, /FAT32/, /BMP/, bothMatch]) assert.match(copy, fact, label)
      assert.doesNotMatch(copy, /\breplay\b|崩溃重放|重放后/i, label)
    }
    assert.match(project, /sha1sum.*standard output.*one line per file|sha1sum.*标准输出.*逐行/, locale)
  }
})

test('HIT OS lists all nine Lanqiao experiments and labels the synthesis as self-designed', async () => {
  for (const locale of ['en', 'zh'] as const) {
    const { course } = await loadCourse(locale, 'operating-systems/HITOS')
    const experiments = course.content.match(/^- \*\*(?:Experiment \d|实验 \d).*$/gm) ?? []
    assert.deepEqual(experiments.map(line => Number(line.match(/\d+/)?.[0])), [1, 2, 3, 4, 5, 6, 7, 8, 9], locale)
    const titles = locale === 'en'
      ? [/Environment setup/, /OS boot/, /System calls/, /Process trace/, /Kernel-stack process switch/, /Semaphore implementation/, /Address mapping/, /Terminal control/, /proc file system/]
      : [/熟悉实验环境/, /操作系统的引导/, /系统调用/, /进程运行轨迹的跟踪与统计/, /基于内核栈切换的进程切换/, /信号量的实现和应用/, /地址映射与共享/, /终端设备的控制/, /proc文件系统的实现/]
    for (const [index, title] of titles.entries()) assert.match(experiments[index], title, locale)
    assert.match(course.content, /^- \*\*(?:Self-designed synthesis and review|自拟综合复习)/m, locale)
    assert.match(course.content, /nine browser-based Linux 0\.11 lab units|九个基于浏览器的 Linux 0\.11 实验单元/, locale)
  }
})

for (const locale of ['en', 'zh'] as const) {
  test(`HIT OS Week 2 and Experiment 3 verify both naming syscalls (${locale})`, async () => {
    const coursePath = 'operating-systems/HITOS'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const week = html.match(/<h3[^>]*>(?:Week 2:|第 2 周：)[\s\S]*?(?=<h3)/)?.[0] ?? ''
    const lab = html.match(/<li><strong>(?:Experiment 3,|实验 3（)[\s\S]*?<\/li>/)?.[0] ?? ''
    for (const section of [week, lab]) {
      assert.match(section, locale === 'en'
        ? /<code>iam\(\)<\/code> to store a name.*<code>whoami\(\)<\/code> to read it back/
        : /<code>iam\(\)<\/code> 保存名字.*<code>whoami\(\)<\/code> 读回/)
    }
    const output = week.match(/<li><strong>(?:Checkable output:|可检查产出：)[\s\S]*?<\/li>/)?.[0] ?? ''
    for (const section of [output, lab]) {
      assert.match(section, locale === 'en'
        ? /user program.*retrieved name matches.*both return values.*number of characters copied/
        : /用户程序.*读回的名字与输入一致.*两次调用.*返回.*复制的字符数/)
    }
  })

  test(`HIT OS Week 8 and Experiment 9 check process states through psinfo (${locale})`, async () => {
    const coursePath = 'operating-systems/HITOS'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const week = html.match(/<h3[^>]*>(?:Week 8:|第 8 周：)[\s\S]*?(?=<h2)/)?.[0] ?? ''
    const lab = html.match(/<li><strong>(?:Experiment 9,|实验 9（)[\s\S]*?<\/li>/)?.[0] ?? ''
    for (const section of [week, lab]) {
      assert.match(section, /(?:implement|实现) <code>\/proc\/psinfo<\/code>/i)
      assert.match(section, locale === 'en'
        ? /<code>cat \/proc\/psinfo<\/code>.*PID and state of every current process/
        : /<code>cat \/proc\/psinfo<\/code>.*当前全部进程的 PID 和状态/)
    }
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('EE120 Lab 3 distinguishes both FFT timing checks (' + locale + ')', async () => {
    const coursePath = 'electronics-basics/signal'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const lab = html.match(/<li><strong>(?:Lab 3, FFT|实验 3（FFT）).*?<\/li>/)?.[0] ?? ''
    assert.match(lab, locale === 'en'
      ? /Q3a.*without zero-padding.*FFT and naive DFT.*largely overlap.*dips.*powers of two/
      : /Q3a.*不补零.*FFT 与朴素 DFT.*大致重合.*2 的幂.*低谷/)
    assert.match(lab, locale === 'en'
      ? /Q3b.*zero-pad.*next power of two.*staircase/
      : /Q3b.*补零.*下一个 2 的幂.*阶梯/)
  })

  test(`EE120 Week 6 and Lab 5 follow the deconvolution checks (${locale})`, async () => {
    const coursePath = 'electronics-basics/signal'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const week = html.match(/<h3[^>]*>(?:Week 6:|第 6 周：)[\s\S]*?(?=<h3)/)?.[0] ?? ''
    const output = week.match(/<li><strong>(?:Checkable output:|可检查产出：).*?<\/li>/)?.[0] ?? ''
    const lab = html.match(/<li><strong>(?:Lab 5,|实验 5（).*?<\/li>/)?.[0] ?? ''
    assert.match(output, /heart-rate.*spectrum|心率.*频谱/)
    for (const section of [output, lab]) {
      assert.match(section, /Q1d.*(?:frequency bands.*noise.*amplifi|噪声放大的频段)/)
      assert.match(section, /Q2c.*σ.*(?:kernel size|核尺寸).*RMSE.*(?:reference image|参考图)|Q2c.*σ.*核尺寸.*参考图.*RMSE/)
      assert.match(section, /minimum RMSE|最小 RMSE/)
      assert.doesNotMatch(section, /regulariz|正则化|without blowing up noise|噪声未被放大/i)
    }
  })

  test('CSAPP Week 8 and projects distinguish Spring 2026 L7 from the textbook lab (' + locale + ')', async () => {
    const coursePath = 'computer-systems-basics/CSAPP'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const week = html.match(/<h3[^>]*>(?:Week 8:|第 8 周：)[\s\S]*?(?=<h2)/)?.[0] ?? ''
    const l7 = html.match(/<li><strong>Spring 2026 L7 Proxy[^<]*<\/strong>.*?<\/li>/)?.[0] ?? ''
    const textbook = html.match(/<li><strong>CS:APP 3e Proxy Lab[^<]*<\/strong>.*?<\/li>/)?.[0] ?? ''
    for (const section of [week, l7]) {
      assert.match(section, /Spring 2026 L7 Proxy/)
      assert.match(section, /(?:forward.*requests|转发.*请求)/)
      assert.match(section, /Part II.*POSIX.*(?:threads|线程)/)
      assert.match(section, /Caching is outside the L7 assessment|L7 不考核缓存/)
      assert.doesNotMatch(section, /event.driven|事件驱动/i)
    }
    assert.match(textbook, /Part III.*(?:in-memory cache|内存缓存)/)
  })

  test(`CSAPP Week 1 and project entries verify C Programming separately from Data Lab (${locale})`, async () => {
    const coursePath = 'computer-systems-basics/CSAPP'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const week = html.match(/<h3[^>]*>(?:Week 1:|第 1 周：)[\s\S]*?(?=<h3)/)?.[0] ?? ''
    const l0 = html.match(/<li><strong>L0 C Programming Lab[^<]*<\/strong>.*?<\/li>/)?.[0] ?? ''
    const l1 = html.match(/<li><strong>L1 Data Lab[^<]*<\/strong>.*?<\/li>/)?.[0] ?? ''
    for (const section of [week, l0]) {
      assert.match(section, /single-linked|singly linked|单链表/)
      assert.match(section, /<code>queue\.c<\/code>.*?<code>queue\.h<\/code>/)
      assert.match(section, /<code>make<\/code>/)
      assert.match(section, /<code>(?:\.\/)?qtest\b.*?<\/code>.*(?:trace|轨迹)/)
    }
    assert.doesNotMatch(l0, /dlc|bit-level|位运算/)
    for (const section of [week, l1]) {
      assert.match(section, /(?:bitwise|bit-level|位运算)/)
      assert.match(section, /(?:boundary|边界).*<code>dlc<\/code>/)
    }
  })

  test(`CSAPP exposes the public L0 downloads separately from Autolab submission (${locale})`, async () => {
    const coursePath = 'computer-systems-basics/CSAPP'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const projects = html.match(/<h3[^>]*>(?:Official 15-213 labs and public CS:APP skeletons|官方 15-213 实验与公开 CS:APP 骨架)<\/h3>\s*<p>.*?<\/p>/)?.[0] ?? ''
    assert.match(projects, /15-213/)
    assert.match(projects, /href="https:\/\/www\.cs\.cmu\.edu\/afs\/cs\/academic\/class\/15213-s26\/www\/schedule\.html"/)
    assert.match(projects, locale === 'en'
      ? /January 13.*publicly downloadable.*L0-writeup.*L0-tar-file.*Autolab submission requires a CMU account/
      : /1 月 13 日.*公开下载.*L0-writeup.*L0-tar-file.*Autolab 提交需要 CMU 账号/)
  })

  test(`HIT OS Week 7 and Experiment 8 verify both F12 toggles (${locale})`, async () => {
    const coursePath = 'operating-systems/HITOS'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const week = html.match(/<h3[^>]*>(?:Week 7:|第 7 周：)[\s\S]*?(?=<h3)/)?.[0] ?? ''
    const output = week.match(/<li><strong>(?:Checkable output:|可检查产出：).*?<\/li>/)?.[0] ?? ''
    const lab = html.match(/<li><strong>(?:Experiment 8,|实验 8（).*?<\/li>/)?.[0] ?? ''
    assert.match(week, /F12.*(?:toggle|切换)/)
    for (const section of [output, lab]) {
      assert.match(section, locale === 'en'
        ? /same directory.*same <code>ls<\/code>.*normal.*F12.*letters.*<code>\*<\/code>.*F12.*matches the first/
        : /同一目录.*同一条 <code>ls<\/code>.*正常.*F12.*字母.*<code>\*<\/code>.*F12.*与首次一致/)
    }
  })
}

test('MIT xv6 fs lists double indirection and symbolic links with the Fall 2026 checks', async () => {
  for (const locale of ['en', 'zh'] as const) {
    const { course } = await loadCourse(locale, 'operating-systems/MIT6.S081')
    const lab = course.content.split('\n').find(line => line.startsWith('- **Lab fs')) ?? ''
    for (const fact of [/doubly-indirect|二级间接块/, /symbolic links|符号链接/, /bigfile[^.。]*(?:65803 blocks|65803 个块)/, /symlinktest/, /usertests -q/]) {
      assert.match(lab, fact, locale)
    }
    assert.doesNotMatch(lab, /\bextent\b/i, locale)
  }
})

test('Nand2Tetris Projects 9 and 12 require a chosen Jack app and Pong integration', async () => {
  assert.doesNotMatch(categoryGuides['computer-architecture'].zh, /俄罗斯方块/)
  for (const locale of ['en', 'zh'] as const) {
    const { course } = await loadCourse(locale, 'computer-architecture/N2T')
    const weekSeven = course.content.match(/^### (?:Week 7:|第 7 周：)[\s\S]*?(?=^### )/m)?.[0] ?? ''
    const weekEight = course.content.match(/^### (?:Week 8:|第 8 周：)[\s\S]*?(?=^## )/m)?.[0] ?? ''
    assert.match(weekSeven, /Project 9[^\n]*Jack application of your choice|项目 9[^\n]*自选 Jack 应用/, locale)
    assert.match(weekSeven, /(?:VM Emulator|VM 模拟器)/, locale)
    assert.match(weekEight, /projects\/11\/Pong[^\n]*(?:compile|编译)[^\n]*(?:VM Emulator|VM 模拟器)/, locale)
    const practice = course.content.match(/^## (?:Projects and Practice|项目与练习)[\s\S]*?(?=^## )/m)?.[0] ?? ''
    assert.match(practice, /depend on the project|按各项目说明/, locale)
    assert.doesNotMatch(weekEight + practice, /\bTetris\b|俄罗斯方块|Each project folder|每个项目文件夹带有/, locale)
  }
})

for (const locale of ['en', 'zh'] as const) {
  test(`CS162 Week 1 and Project 0 cover the Pintos fix and required deliverables (${locale})`, async () => {
    const coursePath = 'operating-systems/CS162'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const week = html.match(/<h3[^>]*>(?:Week 1:|第 1 周：)[\s\S]*?(?=<h3)/)?.[0] ?? ''
    const project = html.match(/<li><strong>Project 0[^<]*<\/strong>.*?<\/li>/)?.[0] ?? ''
    for (const section of [week, project]) {
      assert.match(section, /fix the Pintos kernel|修复 Pintos 内核/i)
      for (const name of ['do-nothing', 'do-not-much', 'stack-align-v', 'practice-rc']) {
        assert.ok(section.includes(`<code>${name}</code>`), `missing rendered test ${name}`)
      }
      assert.match(section, /17 written questions|17 道书面题/)
    }
    assert.match(project, /stack alignment|栈对齐/)
    assert.match(project, /<code>i \+ 1<\/code>/)
    assert.match(project, /href="https:\/\/cs162\.org\/static\/proj\/proj-pregame\/docs\/deliverables\/"/)
  })

  test(`CS162 Project 3 supports extensible files with noncontiguous blocks (${locale})`, async () => {
    const coursePath = 'operating-systems/CS162'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const weekSeven = html.match(/<h3[^>]*>(?:Week 7:|第 7 周：)[\s\S]*?(?=<h3)/)?.[0] ?? ''
    const practice = weekSeven.match(/<li><strong>(?:Practice:|练习：).*?<\/li>/)?.[0] ?? ''
    for (const fact of [/extensible files|可扩展文件/, /external fragmentation|外部碎片/, /grow across noncontiguous blocks|跨不连续的块增长/, /other designs.*requirements|其他满足要求的方案/]) {
      assert.match(practice, fact)
    }
    assert.doesNotMatch(practice, /extent-based files/)
  })

  test(`EE120 Week 2 checks the impulse response separately from general convolution (${locale})`, async () => {
    const coursePath = 'electronics-basics/signal'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const weekTwo = html.match(/<h3[^>]*>(?:Week 2:|第 2 周：)[\s\S]*?(?=<h3)/)?.[0] ?? ''
    const output = weekTwo.match(/<li><strong>(?:Checkable output:|可检查产出：).*?<\/li>/)?.[0] ?? ''
    assert.match(output, /unit impulse.*analytical impulse response|单位冲激.*解析冲激响应/)
    assert.match(output, /other inputs.*hand calculations.*<code>scipy\.signal\.convolve<\/code>.*same.*mode|其他输入.*手算结果.*相同.*模式.*<code>scipy\.signal\.convolve<\/code>/)
  })

  test(`Nand2Tetris Project 6 compares against machine code generated by the supplied Assembler (${locale})`, async () => {
    const coursePath = 'computer-architecture/N2T'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const weekThree = html.match(/<h3[^>]*>(?:Week 3:|第 3 周：)[\s\S]*?(?=<h3)/)?.[0] ?? ''
    const output = weekThree.match(/<li><strong>(?:Checkable output:|可检查产出：).*?<\/li>/)?.[0] ?? ''
    assert.match(output, locale === 'zh'
      ? /配套 Assembler.*七个.*\.asm.*生成.*\.hack.*逐一比对/
      : /supplied Assembler.*generate.*\.hack.*seven.*\.asm.*compare/)
    assert.doesNotMatch(output, /supplied .*\.hack.*comparison file|给定 .*\.hack.*对比文件/i)
  })

  test(`Nand2Tetris Project 5 tests the implemented Computer in the Hardware Simulator (${locale})`, async () => {
    const { course } = await loadCourse(locale, 'computer-architecture/N2T')
    const weekFour = course.content.match(/^### (?:Week 4:|第 4 周：)[\s\S]*?(?=^### )/m)?.[0] ?? ''
    assert.match(weekFour, /(?:test `Memory\.hdl` and `CPU\.hdl` separately|分别测试 `Memory\.hdl` 和 `CPU\.hdl`)[^\n]*(?:Hardware Simulator|硬件模拟器)[^\n]*Computer\.hdl/, locale)
    const output = weekFour.split('\n').find(line => /Checkable output|可检查产出/.test(line)) ?? ''
    assert.match(output, /Add\.hack[^\n]*Max\.hack[^\n]*Rect\.hack[^\n]*\.cmp/, locale)
    assert.doesNotMatch(weekFour, /CPU (?:emulator|模拟器)/i, locale)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test(`NJU OS renders Spring 2026 as the latest public edition (${locale})`, async () => {
    const coursePath = 'operating-systems/NJUOS'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const overview = html.match(/<p>[^\n]*2026-07-02[^\n]*<\/p>/)?.[0] ?? ''
    const courseLink = html.match(/<a href="https:\/\/jyywiki\.cn\/OS\/2026\/"[^>]*>[^<]*<\/a>/)?.[0] ?? ''
    assert.match(overview, locale === 'en' ? /The latest publicly available edition is Spring 2026/ : /最新公开版本为 2026 年春季/)
    assert.match(overview, /2026-07-02.*2026-07-31/)
    assert.match(courseLink, locale === 'en' ? />Spring 2026 \(latest public edition\)<\/a>/ : />2026 年春季（最新公开版本）<\/a>/)
  })

  test(`DDCA distinguishes public edition and recommended preparation (${locale})`, async () => {
    const coursePath = 'computer-architecture/DDCA'
    const { content, contentLocale, facts } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const overview = html.match(/<p>[^\n]*227-0003-10V[^\n]*<\/p>/)?.[0] ?? ''
    const link = html.match(/<a href="https:\/\/safari\.ethz\.ch\/digitaltechnik\/spring2026\/"[^>]*>[^<]*<\/a>/)?.[0] ?? ''
    const guide = courseGuides[coursePath][locale]
    assert.ok(guide, 'DDCA must have a guide for this locale')
    const preparation = locale === 'en' ? /no formal prerequisites.*recommend.*CS50.*basic C/i : /无正式先修要求.*建议.*CS50.*C 语言基础/
    const edition = locale === 'en' ? /Spring 2026 public edition/i : /Spring 2026 公开版本/
    assert.match(facts.prerequisites ?? '', preparation)
    assert.match(overview, preparation)
    for (const copy of [overview, link, guide.version]) {
      assert.match(copy, edition)
      assert.doesNotMatch(copy, /current (?:offering|edition|version)|当前学期|当前版本/i)
    }
    assert.match(guide.prerequisites, preparation)
    const faq = categoryFaqs['computer-architecture'][locale].find(({ q }) => q.includes('DDCA'))
    assert.match(faq?.a ?? '', preparation)
  })

  test(`NJU OS M1 renders local CLI persistence and error checks (${locale})`, async () => {
    const coursePath = 'operating-systems/NJUOS'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const week = html.match(/<h3[^>]*>(?:Week 2:|第 2 周：)[\s\S]*?(?=<h3)/)?.[0] ?? ''
    const project = html.match(/<li><strong>M1 labyrinth[：:].*?<\/li>/)?.[0] ?? ''
    for (const section of [week, project]) {
      assert.match(section, /load and validate.*map|加载并校验(?:矩形)?地图/i)
      assert.match(section, /rerun.*(?:new|saved) position|重新运行.*(?:新|已保存的)位置/i)
      assert.match(section, /(?:wall.*(?:status|return) |撞墙.*返回 )<code>1<\/code>/i)
    }
    assert.match(project, /connected|连通/)
    assert.match(project, /<code>labyrinth -m map\.txt -p 0<\/code>/)
    assert.match(project, /<code>labyrinth -m map\.txt -p 0 --move right<\/code>/)
    assert.match(project, locale === 'en' ? /saves the updated map/ : /保存到地图文件/)
    assert.match(project, locale === 'en'
      ? /print a fresh map before player 0 is placed.*first .*call places player 0 in the first empty cell and does not move it right/
      : /打印尚未放置玩家 0 的新地图。首次运行 .*只把玩家 0 放进第一个空格，不会在这次调用中向右移动/)
    assert.match(project, /returns status <code>0<\/code>|返回 <code>0<\/code>/)
    assert.match(project, /leave the map unchanged|地图保持不变/)
  })

  test(`NJU OS M2 renders checks for tree relationships and options (${locale})`, async () => {
    const coursePath = 'operating-systems/NJUOS'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const week = html.match(/<h3[^>]*>(?:Week 2:|第 2 周：)[\s\S]*?(?=<h3)/)?.[0] ?? ''
    const project = html.match(/<li><strong>M2 pstree[：:].*?<\/li>/)?.[0] ?? ''
    for (const section of [week, project]) {
      assert.match(section, /parent-child relationships|父子关系/)
      assert.doesNotMatch(section, /required format|formatting differences|指定格式|格式差异/)
    }
    assert.match(project, /choose any tree layout|可自由排版/)
    assert.match(project, /slight differences in the process list|进程列表允许有轻微出入/)
    assert.match(project, /<code>-p<\/code> (?:shows each PID|显示每个进程的 PID)/)
    assert.match(project, /<code>-n<\/code> (?:sorts direct children by ascending PID|按 PID 升序排列直接子进程)/)
    assert.match(project, /<code>-V<\/code> (?:prints version information|输出版本信息)/)
  })

  test(`NJU OS lab guide distinguishes Git tracking from grading (${locale})`, async () => {
    const coursePath = 'operating-systems/NJUOS'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const policy = html.match(/<h3[^>]*>(?:Official Spring 2026 labs|官方 Spring 2026 实验)<\/h3>\s*(<p>.*?<\/p>)/)?.[1] ?? ''
    assert.match(policy, /keep Git tracking.*submission checks|保留 Git 追踪.*检查提交/)
    assert.match(policy, /Git history does not count toward the grade|Git 历史不计分/)
    assert.match(policy, /Grading uses the code that <code>make<\/code> saves in <code>\.shadow<\/code>|评分以 <code>make<\/code> 保存到 <code>\.shadow<\/code> 的代码为准/)
    assert.match(policy, /local test kits|本地测试套件/)
    assert.match(policy, /AIGC/)
  })

  test(`NJU OS M3 renders the judge's syscall timing output requirements (${locale})`, async () => {
    const coursePath = 'operating-systems/NJUOS'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const week = html.match(/<h3[^>]*>(?:Week 3:|第 3 周：)[\s\S]*?(?=<h3)/)?.[0] ?? ''
    const project = html.match(/<li><strong>M3 sperf[：:].*?<\/li>/)?.[0] ?? ''
    for (const [section, copy] of [['Week 3', week], ['M3 project', project]]) {
      assert.match(copy, /<code>sperf COMMAND \[ARG\]\.\.\.<\/code>/, section)
      assert.match(copy, /top five system calls by share of syscall time|按系统调用耗时占比输出前五项/i, section)
      assert.match(copy, /80 NUL bytes.*flush|80 个 NUL 字节.*刷新/i, section)
      assert.match(copy, /about 10 reports per second.*continuous system calls|系统调用持续发生时约每秒输出 10 次/i, section)
    }
    assert.match(project, /<code>name \(XX%\)<\/code>/)
    assert.ok(week.includes('href="https://jyywiki.cn/OS/2026/labs/M3.md"'), 'Week 3 handout')
  })

  test(`NJU OS M4 renders same-process evaluation and a cross-line check (${locale})`, async () => {
    const coursePath = 'operating-systems/NJUOS'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const week = html.match(/<h3[^>]*>(?:Week 3:|第 3 周：)[\s\S]*?(?=<h3)/)?.[0] ?? ''
    const project = html.match(/<li><strong>M4 crepl[：:].*?<\/li>/)?.[0] ?? ''
    for (const [section, copy] of [['Week 3', week], ['M4 project', project]]) {
      assert.match(copy, /load.*same process|载入同一个进程/i, section)
      assert.match(copy, /later functions and expressions.*earlier functions|后续函数和表达式.*先前定义的函数/i, section)
      assert.match(copy, /expression result immediately.*flush|立即输出表达式结果.*刷新/i, section)
      assert.match(copy, /reports? an error.*without crashing|报错.*不崩溃/i, section)
    }
    assert.match(project, /<code>int twice\(int x\) \{ return x \* 2; \}<\/code>.*<code>twice\(21\)<\/code>/)
    assert.match(project, /result <code>42<\/code> arrives before sending EOF|无需发送 EOF 即可看到结果 <code>42<\/code>/i)
    assert.match(project, /<code>1 \+<\/code>.*(?:can still evaluate|仍能计算) <code>twice\(21\)<\/code>/)
    assert.ok(week.includes('href="https://jyywiki.cn/OS/2026/labs/M4.md"'), 'Week 3 handout')
  })

  test(`NJU OS M6 renders the model setup and parallel inference checks (${locale})`, async () => {
    const coursePath = 'operating-systems/NJUOS'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const week = html.match(/<h3[^>]*>(?:Week 5:|第 5 周：)[\s\S]*?(?=<h3)/)?.[0] ?? ''
    const project = html.match(/<li><strong>M6 gpt\.c[：:].*?<\/li>/)?.[0] ?? ''
    for (const [section, copy] of [['Week 5', week], ['M6 project', project]]) {
      for (const fact of [
        /manually download <code>gpt2_124M\.bin<\/code> into the lab directory|手动下载 <code>gpt2_124M\.bin<\/code> 到实验目录/i,
        /parallelize the supplied serial GPT-2 inference|将给定的串行 GPT-2 推理并行化/i,
        /compare .*output tokens? .*one by one|逐个比对.*输出 token/i,
        /exclude model loading.*multiple inference rounds.*near-linear speedup|排除模型加载耗时.*多轮推理.*近线性加速/i,
      ]) assert.match(copy, fact, section)
    }
    assert.ok(week.includes('href="https://jyywiki.cn/OS/2026/labs/M6.md"'), 'Week 5 handout')
  })

  test(`NJU OS M7 renders CGI, concurrency, and log order checks (${locale})`, async () => {
    const coursePath = 'operating-systems/NJUOS'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const week = html.match(/<h3[^>]*>(?:Week 6:|第 6 周：)[\s\S]*?(?=<h3)/)?.[0] ?? ''
    const project = html.match(/<li><strong>M7 httpd[：:].*?<\/li>/)?.[0] ?? ''
    for (const [section, copy] of [['Week 6', week], ['M7 project', project]]) {
      for (const fact of [
        /<code>GET \/cgi-bin\/.*?<\/code>.*execut.*CGI|<code>GET \/cgi-bin\/.*?<\/code>.*执行 CGI/i,
        /CGI.*(?:response body|响应正文)/i,
        /(?:status codes?|状态码).*404.*500/i,
        /at most four requests at a time|最多同时执行 4 个请求/i,
        /(?:slow request first.*faster|慢请求先到.*快请求)/i,
        /(?:log.*arrival order.*flush each|日志.*到达顺序.*逐条刷新)/i,
      ]) assert.match(copy.replace(/\s+/g, ' '), fact, section)
    }
    for (const name of ['REQUEST_METHOD', 'QUERY_STRING', 'log_request', 'fflush']) assert.ok(project.includes(`<code>${name}</code>`), name)
    assert.ok(week.includes('href="https://jyywiki.cn/OS/2026/labs/M7.md"'), 'Week 6 handout')
  })

  test(`COS318 Project 3 renders Fall 2020 preemption and synchronization checks (${locale})`, async () => {
    const coursePath = 'operating-systems/COS318'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const week = html.match(/<h3[^>]*>(?:Week 3:|第 3 周：)[\s\S]*?(?=<h3)/)?.[0] ?? ''
    const project = html.match(/<li><strong>(?:Project 3,|项目 3（).*?<\/li>/)?.[0] ?? ''
    for (const [section, copy] of [['Week 3', week], ['Project 3', project]]) {
      assert.match(copy, /kernel threads.*<code>nested_count = 1<\/code>|内核线程.*<code>nested_count = 1<\/code>/i, section)
      assert.match(copy, /<code>test_preempt<\/code>.*two user processes.*never yield|<code>test_preempt<\/code>.*两个不主动让出的用户进程/i, section)
      assert.doesNotMatch(copy, /CPU-bound threads|CPU 密集型线程/i, section)
      for (const fact of [
        /blocking sleep|阻塞睡眠/i, /condition variables|条件变量/i, /semaphores|信号量/i, /barriers|屏障/i,
        /<code>test_blocksleep<\/code>/, /<code>test_barrier<\/code>/, /<code>test_all<\/code>/,
      ]) assert.match(copy, fact, section)
    }
    assert.ok(week.includes('href="https://www.cs.princeton.edu/courses/archive/fall20/cos318/projects/project3/p3.html"'), 'Week 3 handout')
  })

  test(`COS318 Project 4 renders the IRQ1 keyboard input checks (${locale})`, async () => {
    const coursePath = 'operating-systems/COS318'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const week = html.match(/<h3[^>]*>(?:Week 5:|第 5 周：)[\s\S]*?(?=<h3)/)?.[0] ?? ''
    const project = html.match(/<li><strong>(?:Project 4,|项目 4（).*?<\/li>/)?.[0] ?? ''
    assert.match(week, /IRQ1 keyboard input|IRQ1 键盘输入/)
    assert.match(project, /IRQ1 keyboard interrupt.*<code>putchar<\/code>|IRQ1 键盘中断.*<code>putchar<\/code>/)
    assert.match(project, /<code>putchar<\/code> drops new input when the buffer is full|缓冲区满时 <code>putchar<\/code> 丢弃新输入/)
    assert.match(project, /<code>get_char<\/code> blocks when the buffer is empty|缓冲区为空时 <code>get_char<\/code> 阻塞/)
    for (const [section, copy] of [['Week 5', week], ['Project 4', project]]) {
      const text = copy.replace(/\s+/g, ' ')
      assert.match(text, /Bochs.*waiting reader.*wakes.*returns the character|Bochs.*等待读取的进程.*被唤醒.*返回该字符/, section)
      assert.match(text, /fill the buffer.*extra key.*existing characters are read in order|填满缓冲区.*多按一个键.*原有字符按顺序读出/, section)
    }
  })

  test(`COS318 Project 5 requires disk paging and page replacement (${locale})`, async () => {
    const coursePath = 'operating-systems/COS318'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const week = html.match(/<h3[^>]*>(?:Week 6:|第 6 周：)[\s\S]*?(?=<h3)/)?.[0] ?? ''
    const project = html.match(/<li><strong>(?:Project 5,|项目 5（).*?<\/li>/)?.[0] ?? ''
    for (const [section, copy] of [['Week 6', week], ['Project 5', project]]) {
      const text = copy.replace(/\s+/g, ' ')
      assert.match(text, /demand paging|按需分页/i, section)
      assert.match(text, /page replacement|页替换/i, section)
      assert.match(text, /swap pages out to disk and back in|将页换出到磁盘并从磁盘换回/i, section)
      assert.match(text, /<code>PAGEABLE_PAGES<\/code>/, section)
      assert.match(text, /memory pressure.*original contents|内存压力.*原有内容/i, section)
      assert.match(text, /invalid access|非法访问/i, section)
      assert.doesNotMatch(text, /copy-on-write|写时复制/i, section)
    }
    for (const name of ['page_fault_handler', 'page_replacement_policy', 'page_swap_in', 'page_swap_out']) {
      assert.ok(project.includes(`<code>${name}</code>`), name)
    }
  })

  test(`COS217 Assignment 0 renders both surveys and the required submissions (${locale})`, async () => {
    const coursePath = 'computer-systems-basics/COS217'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const assignment = html.match(/<li><strong>(?:Assignment 0,|作业 0（).*?<\/li>/)?.[0] ?? ''
    assert.match(assignment, /LabTA survey.*COS 217 topics survey|LabTA 调查.*COS 217 主题调查/i)
    assert.match(assignment, /own GitHub repository|自己的 GitHub 仓库/)
    assert.match(assignment, /Bash exercise|Bash 练习/)
    assert.match(assignment, /<code>armlab<\/code>.*<code>submit<\/code>.*<code>survey<\/code>.*<code>readme<\/code>/)
    assert.match(assignment, /later submissions.*rejected until|否则.*后续作业.*拒收/i)
  })

  test(`COS217 Assignment 2 renders both string implementations and the supplied client checks (${locale})`, async () => {
    const coursePath = 'computer-systems-basics/COS217'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const week = html.match(/<h3[^>]*>(?:Week 2:|第 2 周：)[\s\S]*?(?=<h3)/)?.[0] ?? ''
    const assignment = html.match(/<li><strong>(?:Assignment 2,|作业 2（).*?<\/li>/)?.[0] ?? ''
    for (const section of [week, assignment]) {
      assert.match(section, /stateless|无状态/i)
      assert.match(section, /array(?: notation)?[\s\S]*?<code>stra\.c<\/code>|数组版 <code>stra\.c<\/code>/i)
      assert.match(section, /pointer(?: notation)?[\s\S]*?<code>strp\.c<\/code>|指针版 <code>strp\.c<\/code>/i)
      for (const file of ['str.h', 'teststr.c', 'replace.c', 'samplereplace', 'stdout', 'stderr']) {
        assert.ok(section.includes(`<code>${file}</code>`), file)
      }
      assert.doesNotMatch(section, /ADT|ownership|所有权/i)
    }
    assert.match(assignment, /submit <code>str\.h<\/code>|提交 <code>str\.h<\/code>/i)
  })

  test(`COS217 Assignment 3 renders both implementations and caller-owned values (${locale})`, async () => {
    const coursePath = 'computer-systems-basics/COS217'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const assignment = html.match(/<li><strong>(?:Assignment 3,|作业 3（).*?<\/li>/)?.[0] ?? ''
    assert.match(assignment, /linked list and (?:a )?hash table|链表和哈希表/)
    assert.match(assignment, /owns and frees its key copies|持有并释放键的副本/)
    assert.match(assignment, /<code>SymTable_replace<\/code> returns the old value.*caller manages.*value|<code>SymTable_replace<\/code> 返回旧值.*调用者管理.*值/)
    assert.doesNotMatch(assignment, /failing to free replaced values|替换后未释放旧值/)
  })

  test('C06 COS217 Assignment 4 distinguishes armlab from self-study (' + locale + ')', async () => {
    const coursePath = 'computer-systems-basics/COS217'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const week = html.match(/<h3[^>]*>(?:Week 5:|第 5 周：)[\s\S]*?(?=<h3)/)?.[0] ?? ''
    const assignment = html.match(/<li><strong>(?:Assignment 4,|作业 4（).*?<\/li>/)?.[0] ?? ''
    const access = html.match(/<p>(?:The seven assignment|7 个作业)[^\n]*<\/p>/)?.[0] ?? ''
    assert.match(access, /precompiled.*<code>armlab<\/code>|预编译.*<code>armlab<\/code>/)
    assert.match(access, /self-designed|自拟/)
    for (const section of [week, assignment]) {
      assert.match(section, /debug.*BDT|BDT.*排错/i)
      assert.match(section, /<code>checkerDT\.c<\/code>/)
      assert.match(section, /implement.*FT|实现.*FT/i)
      assert.match(section, /Makefile/)
      assert.match(section, /supplied <code>ft_client\.c<\/code>|给定的 <code>ft_client\.c<\/code>/)
      assert.match(section, /<code>armlab<\/code>/)
      assert.match(section, /self-designed.*client|自拟.*客户端/i)
    }
  })

  test(`COS318 Project 1 separates the CourseLab starter and self-study boot check (${locale})`, async () => {
    const coursePath = 'operating-systems/COS318'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const week = html.match(/<h3[^>]*>(?:Week 1:|第 1 周：)[\s\S]*?(?=<h3)/)?.[0] ?? ''
    const project = html.match(/<li><strong>(?:Project 1,|项目 1（).*?<\/li>/)?.[0] ?? ''
    const overview = html.match(/<p>[^\n]*Jaswinder P\. Singh[^\n]*<\/p>/)?.[0] ?? ''
    assert.match(overview, /public.*CourseLab|公开.*CourseLab/)
    for (const section of [week, project]) {
      assert.match(section, /CourseLab.*SSH|SSH.*CourseLab/)
      assert.match(section, /<code>\/u\/318\/code\/project1\/<\/code>/)
      assert.match(section, /<code>bootblock\.s<\/code>.*<code>createimage\.given<\/code>.*(?:supplied kernel|给定内核)/)
      assert.match(section, /(?:implement|实现|补全) <code>createimage\.c<\/code>/i)
      assert.match(section, /self-designed.*Bochs|自拟.*Bochs/i)
    }
    assert.match(project, /<code>createimage\.given<\/code>.*(?:your own|自编).*Bochs/)
  })

  test(`COS318 Project 6 replaces the design review with a PDF and requires student tests (${locale})`, async () => {
    const coursePath = 'operating-systems/COS318'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const overview = html.match(/<h3[^>]*>(?:Overview|概述)<\/h3>\s*(<p>.*?<\/p>)/)?.[1] ?? ''
    const practice = html.match(/<h3[^>]*>(?:Official Fall 2020\/2021 projects|官方 Fall 2020\/2021 项目)<\/h3>\s*(<p>.*?<\/p>)/)?.[1] ?? ''
    for (const paragraph of [overview, practice]) {
      assert.match(paragraph, /Projects 1–5.*design review.*Project 6.*PDF|项目 1–5.*设计评审.*项目 6.*PDF/)
    }
    const project = html.match(/<li><strong>(?:Project 6,|项目 6（).*?<\/li>/)?.[0] ?? ''
    assert.match(project, /PDF design document of at most five pages.*in place of the design review|五页以内的 PDF 设计文档.*替代设计评审/)
    assert.match(project, /(?:separate Python.*purpose|单独的 Python.*用途)/)
  })

  test(`COS318 Project 2 renders the Fall 2020 starter code, tasks and checks (${locale})`, async () => {
    const coursePath = 'operating-systems/COS318'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const project = html.match(/<li><strong>(?:Project 2,|项目 2（).*?<\/li>/)?.[0] ?? ''
    for (const fact of [
      /supplied <code>bootblock\.S<\/code>.*protected mode.*GDT and segment registers|给定的 <code>bootblock\.S<\/code>.*保护模式.*GDT 和段寄存器/,
      /non-preemptive round-robin scheduling|非抢占式轮转调度/,
      /x86 context switching for threads and processes|用 x86 汇编实现线程和进程的上下文切换/,
      /mutual exclusion.*FIFO|互斥.*FIFO/,
      /<code>do_yield<\/code> and <code>yield<\/code>.*<code>th3\.c<\/code>.*<code>process3\.c<\/code>|<code>th3\.c<\/code>.*<code>process3\.c<\/code>.*<code>do_yield<\/code>.*<code>yield<\/code>/,
      /a single task.*all supplied tasks.*save and restore|单个任务.*全部给定任务.*保存和恢复/,
    ]) assert.match(project, fact)
    assert.doesNotMatch(project, /\bIDT\b/)
    const week = html.match(/<h3[^>]*>(?:Week 2:|第 2 周：)[\s\S]*?(?=<h3)/)?.[0] ?? ''
    assert.match(week, /Start from the supplied bootblock|从给定的 bootblock 开始/)
  })

  test(`COS318 renders separate Fall 2020 team sizes for Projects 1–3 and 4–6 (${locale})`, async () => {
    const coursePath = 'operating-systems/COS318'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const phases = /(?:pairs for Projects 1–3|Projects 1–3 in pairs).*new teams of three.*Projects 4–6|项目 1–3.*双人组.*重新组成三人组.*项目 4–6/i
    const overview = html.match(/<h3[^>]*>(?:Overview|概述)<\/h3>\s*(<p>.*?<\/p>)/)?.[1] ?? ''
    const practice = html.match(/<h3[^>]*>(?:Official Fall 2020\/2021 projects|官方 Fall 2020\/2021 项目)<\/h3>\s*(<p>.*?<\/p>)/)?.[1] ?? ''
    for (const paragraph of [overview, practice]) assert.match(paragraph, phases)
    const project = html.match(/<li><strong>(?:Project 4,|项目 4（).*?<\/li>/)?.[0] ?? ''
    assert.match(project, /new team of three.*without your previous partner|重新组成三人组.*不得包含原搭档/)
  })

  test(`CS110 Winter 2020 Assignment 2 distinguishes Myth files from a local check (${locale})`, async () => {
    const coursePath = 'computer-systems-basics/CS110'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const overview = html.match(/<h3[^>]*>(?:Overview|概述)<\/h3>[\s\S]*?(?=<h2)/)?.[0] ?? ''
    const week = html.match(/<h3[^>]*>(?:Week 1:|第 1 周：)[\s\S]*?(?=<h3)/)?.[0] ?? ''
    const access = html.match(/<p>[^\n]*href="https:\/\/web\.stanford\.edu\/class\/archive\/cs\/cs110\/cs110\.1204\/assign2\/"[^\n]*<\/p>/)?.[0] ?? ''
    const exercise = html.match(/<p>(?:For off-campus practice|校外自拟练习).*?<\/p>/)?.[0] ?? ''
    assert.doesNotMatch(overview, /fully accessible|完整可访问/i)
    assert.match(overview, /assignment handouts.*public|作业讲义公开/i)
    for (const [section, copy] of [['Week 1', week], ['Assignment 2', exercise]]) {
      assert.match(copy, /(?:off-campus.*synthetic|校外.*自拟)/i, section)
      assert.match(copy, /<code>\/demo\/note<\/code>.*hello/, section)
      assert.match(copy, /<code>diff<\/code>.*<code>cmp<\/code>.*(?:missing path|不存在的路径)/, section)
    }
    assert.match(access, /is public.*requires access to Stanford's Myth cluster|公开.*需要访问斯坦福的 Myth 集群/)
    const fixtures = html.slice(html.indexOf(access), html.indexOf(exercise))
    assert.match(fixtures, /<code>\.gold<\/code>/)
    assert.deepEqual(Array.from(fixtures.matchAll(/<pre><code[^>]*>([^<]+)<\/code><\/pre>/g), match => match[1].trim()), [
      '/usr/class/cs110/repos/assign2/$USER',
      '/usr/class/cs110/samples/assign2/testdisks',
    ])
  })

  test('CS110 renders both textbooks and their editions by quarter (' + locale + ')', async () => {
    const coursePath = 'computer-systems-basics/CS110'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const overview = html.match(/<h3[^>]*>(?:Overview|概述)<\/h3>\s*([\s\S]*?)<h2/)?.[1] ?? ''
    const textbooks = html.match(/<li>(?:Textbooks:|课程教材：).*?<\/li>/)?.[0] ?? ''
    const winter2020 = locale === 'zh'
      ? /Winter 2020[^。]*必读[^。]*Computer Systems[^。]*第 2 或第 3 版[^。]*Principles of Computer System Design/
      : /Winter 2020[^.]*required[^.]*Computer Systems[^.]*2nd or 3rd edition[^.]*Principles of Computer System Design/
    const winter2022 = locale === 'zh'
      ? /Winter 2022[^。]*第一讲[^。]*同样[^。]*CS:APP[^。]*第 3 版/
      : /Winter 2022[^.]*first lecture[^.]*same two[^.]*CS:APP[^.]*3rd edition/
    for (const [label, section] of [['overview', overview], ['textbooks', textbooks]]) {
      const text = section.replace(/<[^>]+>/g, '')
      assert.match(text, winter2020, label)
      assert.match(text, winter2022, label)
      assert.doesNotMatch(section, /supplementary|补充参考/i, label)
    }
    assert.match(textbooks, /href="https:\/\/www\.sciencedirect\.com\/book\/9780123749574\/principles-of-computer-system-design"/)
    assert.match(textbooks, /href="https:\/\/www\.cs\.sfu\.ca\/~ashriram\/Courses\/CS295\/assets\/books\/CSAPP_2016\.pdf"[^>]*>(?:Unofficial PDF|非官方 PDF)/)
  })

  test('CS110 renders its Winter 2020 prerequisite (' + locale + ')', async () => {
    const coursePath = 'computer-systems-basics/CS110'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const overview = html.match(/<h3[^>]*>(?:Overview|概述)<\/h3>\s*([\s\S]*?)<h2/)?.[1] ?? ''
    assert.match(overview, locale === 'zh'
      ? /Winter 2020 的正式先修课为 <a[^>]*href="https:\/\/web\.stanford\.edu\/class\/archive\/cs\/cs107\/cs107\.1246\/calendar"[^>]*>CS107<\/a>/
      : /Winter 2020 formally required CS107/)
  })

  test('DDCA renders the original Vivado link in the overview and lab (' + locale + ')', async () => {
    const coursePath = 'computer-architecture/DDCA'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const overview = html.match(/<h3[^>]*>(?:Overview|概述)<\/h3>\s*([\s\S]*?)<h2/)?.[1] ?? ''
    const lab = html.match(/<li><strong>(?:Lab 2,|实验 2（).*?<\/li>/)?.[0] ?? ''
    for (const section of [overview, lab]) {
      assert.match(section, /href="https:\/\/www\.amd\.com\/en\/products\/software\/adaptive-socs-and-fpgas\/vivado\.html"[^>]*>Vivado<\/a>/)
    }
  })

  test(`CS110 Winter 2020 Lab 2 describes exargs and its binary exit status (${locale})`, async () => {
    const coursePath = 'computer-systems-basics/CS110'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const lab = html.match(/<li><strong>(?:Lab 2,|实验 2（).*?<\/li>/)?.[0] ?? ''
    assert.match(lab, /implement <code>exargs<\/code> on a whiteboard.*redirection.*short-answer questions|白板上实现 <code>exargs<\/code>.*重定向.*简答题/)
    assert.match(lab, /<code>0<\/code> only if the child exits normally with status <code>0<\/code>.*<code>1<\/code> otherwise|子命令正常退出且退出状态为 <code>0<\/code>.*返回 <code>0<\/code>.*否则返回 <code>1<\/code>/)
    assert.doesNotMatch(lab, /match reference utilities|和参考工具一致/)
  })

  test(`CS110 Winter 2020 Lab 4 covers the four official problem groups (${locale})`, async () => {
    const coursePath = 'computer-systems-basics/CS110'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const lab = html.match(/<li><strong>(?:Lab 4,|实验 4（).*?<\/li>/)?.[0] ?? ''
    assert.match(lab, locale === 'zh'
      ? /复习作业 3.*比较线程与进程.*互斥锁.*多线程快速排序/
      : /review Assignment 3.*compare threads and processes.*mutexes.*multithreaded quicksort/i)
    assert.doesNotMatch(lab, /\bpipes?\b|\bsignal\b|\bhandlers?\b|管道|信号/i)
  })

  test(`CS110 Winter 2020 Lab 7 is a ThreadPool and proxy discussion (${locale})`, async () => {
    const coursePath = 'computer-systems-basics/CS110'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const lab = html.match(/<li><strong>(?:Lab 7,|实验 7（).*?<\/li>/)?.[0] ?? ''
    assert.match(lab, locale === 'zh'
      ? /讨论两组问题.*线程池.*唤醒.*代理.*持久连接/
      : /discuss two groups.*thread pool.*notifications.*proxy.*persistent connections/i)
    assert.doesNotMatch(lab, /integrate|implement|concurrent client tests|接入|实现|并发客户端测试/i)
  })

  test(`CS110 Winter 2020 Lab 3 covers the three official problems (${locale})`, async () => {
    const { course } = await loadCourse(locale, 'computer-systems-basics/CS110')
    const lab = course.content.match(/^- \*\*(?:Lab 3,|实验 3（).*$/m)?.[0] ?? ''
    const subjects = locale === 'zh'
      ? /多进程 mergesort.*SIGSTOP.*SIGCONT.*内存映射.*进程调度/
      : /multiprocess mergesort.*SIGSTOP.*SIGCONT.*memory mapping.*process scheduling/
    assert.match(lab, subjects, locale)
    const evidence = locale === 'zh'
      ? /合并顺序.*页边界.*阻塞.*就绪/
      : /merge order.*page boundaries.*blocked.*ready/
    assert.match(lab, evidence, locale)
    assert.doesNotMatch(lab, /with threads|speedup|多线程|加速比/i, locale)
  })

  test(`CS110 Winter 2020 Lab 5 analyzes rwlock and completes EventBarrier (${locale})`, async () => {
    const coursePath = 'computer-systems-basics/CS110'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const labFive = html.match(/<li><strong>(?:Lab 5,|实验 5（).*?<\/li>/)?.[0] ?? ''
    assert.match(labFive, locale === 'zh'
      ? /分析给定的 <code>rwlock<\/code>.*唯一编码任务.*补全 <code>EventBarrier<\/code>.*<code>ebtest<\/code>/
      : /analyze the supplied <code>rwlock<\/code>.*only coding task.*complete <code>EventBarrier<\/code>.*<code>ebtest<\/code>/i)
  })

  test(`CS110 Winter 2020 Lab 6 analyzes the supplied networking examples (${locale})`, async () => {
    const coursePath = 'computer-systems-basics/CS110'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const labSix = html.match(/<li><strong>(?:Lab 6,|实验 6（).*?<\/li>/)?.[0] ?? ''
    assert.match(labSix, locale === 'zh'
      ? /<code>hello-server<\/code>.*网络问答.*分析给定的 <code>file-server<\/code>/
      : /<code>hello-server<\/code>.*networking questions.*analyze the supplied <code>file-server<\/code>/)
    assert.doesNotMatch(labSix, /write socket|write a client|编写.*客户端|编写.*服务器/i)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test(`MIT xv6 Fall 2026 lock uses per-CPU free lists and a writer-priority lock (${locale})`, async () => {
    const coursePath = 'operating-systems/MIT6.S081'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const weekSix = html.match(/<h3[^>]*>(?:Week 6:|第 6 周：)[\s\S]*?(?=<h3)/)?.[0] ?? ''
    const lab = html.match(/<li><strong>Lab lock\b.*?<\/li>/)?.[0] ?? ''
    for (const section of [weekSix, lab]) {
      assert.match(section, /per-CPU free lists|每 CPU 空闲链表/)
      assert.match(section, /writer-priority read-write spinlock|写者优先的读写自旋锁/)
      for (const command of ['kalloctest', 'rwlktest', 'usertests -q']) {
        assert.ok(section.includes(`<code>${command}</code>`), command)
      }
    }
    assert.match(html, /<p>[^<]*(?:Lab handouts|实验讲义).*?<code>make zipball<\/code>.*?Gradescope.*?<\/p>/)
    assert.doesNotMatch(html, /MIT handin|bcachetest|per-bucket|分桶锁/i)
  })

  test(`C06 CS61C Project 1 records graded work before editing (${locale})`, async () => {
    const coursePath = 'computer-architecture/CS61C'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const weekOne = html.match(/<h3[^>]*>(?:Week 1:|第 1 周：)[\s\S]*?(?=<h3)/)?.[0] ?? ''
    const project = html.match(/<li><strong>Project 1\b.*?<\/li>/)?.[0] ?? ''
    assert.match(weekOne, locale === 'zh' ? /正式提交.*编辑前.*Project 1.*录制/ : /graded submission.*Project 1.*recording.*before editing/)
    assert.match(project, locale === 'zh'
      ? /本地自学.*本机.*正式提交.*教学账号.*Hive.*VS Code Remote-SSH.*远端安装 Provenance Recorder.*首次编辑前.*<code>Provenance: recording<\/code>/
      : /Local self-study.*locally.*Graded submission.*instructional account.*Hive.*VS Code Remote-SSH.*install Provenance Recorder.*remote.*Before.*first edit.*<code>Provenance: recording<\/code>/)
    assert.match(project, /Gradescope.*<code>\.provenance\/<\/code>.*<code>\.provenance-manifest<\/code>.*100/)
    assert.match(project, /href="https:\/\/cs61c\.org\/fa26\/projects\/proj1\/"/)
    const guide = courseGuides[coursePath][locale]
    assert.ok(guide)
    assert.match(guide.steps[0], /Project 1.*(?:before editing|编辑前).*Provenance/)
    assert.match(guide.pitfalls, /Fall 2026 Project 1[^.。]*Provenance/)
  })

  test(`CS61C Fall 2026 uses discussion worksheets for caches and virtual memory (${locale})`, async () => {
    const coursePath = 'computer-architecture/CS61C'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const weekSix = html.match(/<h3[^>]*>(?:Week 6:|第 6 周：)[\s\S]*?(?=<h3)/)?.[0] ?? ''
    assert.match(weekSix, /href="https:\/\/cs61c\.org\/fa26\/discussions\/disc10\/"[^>]*>Discussion 10[^<]*(?:Caches|Cache)/)
    assert.match(weekSix, /href="https:\/\/cs61c\.org\/fa26\/discussions\/disc13\/"[^>]*>Discussion 13[^<]*(?:Virtual Memory|虚拟内存)/)
    assert.doesNotMatch(weekSix, /\bLab [67]\b/)
    assert.match(html, /Lab 6 (?:CPU\/pipelining|CPU\/流水线).*Lab 7 (?:parallelism|并行)/)
  })
}

for (const locale of ['en', 'zh'] as const) {
  test('C06 EECS 16A APS2 checks against the microphone ground truth (' + locale + ')', async () => {
    const coursePath = 'electronics-basics/EE16'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const lab = html.match(/<li><strong>(?:Lab 3,|实验 3（).*?<\/li>/)?.[0] ?? ''
    assert.match(lab, /microphone ground truth|麦克风真值/)
    assert.match(lab, /\(0, 0\.4\)/)
    assert.match(lab, /\(-0\.0011, 0\.4011\)/)
    assert.match(lab, /position error in meters|以米为单位.*误差/)
    assert.doesNotMatch(lab, /matches the supplied beacons|位置与给定信标一致/)
  })

  test('C06 Nand2Tetris separates Part I and II prerequisites (' + locale + ')', async () => {
    const coursePath = 'computer-architecture/N2T'
    const { course, facts, faq } = await loadCourse(locale, coursePath)
    const stages = locale === 'en'
      ? /Part I has no prerequisites.*Part II requires programming skills at the level of an introductory college computer science course/
      : /Part I 无先修要求.*Part II 要求具备大学计算机导论水平的编程能力/
    assert.match(facts.prerequisites ?? '', stages)
    const overview = course.content.split('\n').find(line => line.includes('nand2tetris.org') && line.includes('Part II')) ?? ''
    assert.match(overview, stages)
    assert.ok(faq.some(({ a }) => stages.test(a)))
    assert.equal(courseSchema(course, locale, facts).coursePrerequisites, facts.prerequisites)
    assert.match(categoryGuides['computer-architecture'][locale], stages)
    assert.match(categoryFaqs['computer-architecture'][locale][0].a, stages)
  })

  test('C06 EECS 16B Lab 6 checks separate wheel fits and the operating point (' + locale + ')', async () => {
    const coursePath = 'electronics-basics/EE16'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const lab = html.match(/<li><strong>(?:Lab 6,|实验 6：).*?<\/li>/)?.[0] ?? ''
    assert.match(lab, locale === 'zh'
      ? /宽 PWM.*粗采样.*左右轮轮速.*窄 PWM.*细采样/
      : /coarse.*wheel speeds.*wide PWM range.*fine.*narrower PWM range/)
    assert.match(lab, locale === 'zh' ? /最小二乘.*分别拟合左右轮.*θ 和 β/ : /least squares.*fit θ and β separately for each wheel/)
    assert.match(lab, locale === 'zh' ? /工作点图.*共同可达的速度区间/ : /operating point plot.*overlap.*speed ranges/)
    assert.doesNotMatch(lab, /held-out trace|model is stable|留出轨迹|模型稳定/)
  })

  test('C06 EECS 16B Labs 2–3 check converter waveforms and four encoder phases (' + locale + ')', async () => {
    const coursePath = 'electronics-basics/EE16'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const labs = html.match(/<li><strong>(?:Labs 2-3,|实验 2–3：).*?<\/li>/)?.[0] ?? ''
    assert.match(labs, locale === 'zh' ? /实验 2.*示波器.*三位和四位 DAC.*SAR ADC.*波形/ : /Lab 2.*oscilloscope.*3-bit and 4-bit DAC outputs.*SAR ADC.*waveform/)
    assert.match(labs, locale === 'zh' ? /实验 3.*电机驱动.*稳压.*编码器/ : /Lab 3.*motor drivers.*voltage regulator.*encoders/)
    assert.match(labs, locale === 'zh'
      ? /<code>encoder_test_0_ticks\.ino<\/code>.*双轮静止、仅左轮转动、仅右轮转动、双轮转动.*计数/
      : /<code>encoder_test_0_ticks\.ino<\/code>.*encoder counts.*both wheels at rest, left wheel only, right wheel only, and both wheels turning/)
  })

  test(`EECS 16B Labs 4–5 check sensing circuits and independently lit LEDs (${locale})`, async () => {
    const coursePath = 'electronics-basics/EE16'
    const { content, contentLocale } = await loadCourse(locale, coursePath)
    const html = await markdownToHTML(content.content, { coursePath, locale: contentLocale }, { removeFirstHeading: true })
    const labs = html.match(/<li><strong>(?:Labs 4-5,|实验 4–5：).*?<\/li>/)?.[0] ?? ''
    assert.match(labs, locale === 'zh'
      ? /麦克风偏置.*频率响应.*低通.*高通.*RLC 带通.*CR-RC 带通/
      : /microphone bias.*frequency response.*low-pass.*high-pass.*RLC band-pass.*CR-RC band-pass/)
    assert.match(labs, /different frequencies independently light.*LEDs|不同频率分别点亮.*LED/)
    assert.doesNotMatch(labs, /classif|分类/i)
  })

  test(`EECS 16B Labs 7–8 check straight driving and evaluate on held-out recordings (${locale})`, async () => {
    const { course } = await loadCourse(locale, 'electronics-basics/EE16')
    const labs = course.content.match(/^5\. \*\*(?:Labs 7-8,|实验 7–8：).*$/m)?.[0] ?? ''
    const control = locale === 'zh'
      ? /左右轮等速直行/
      : /drive straight with both wheels at the same speed/
    assert.match(labs, control, locale)
    const split = locale === 'zh'
      ? /仅用训练集.*PCA.*质心.*仅用留出集.*评估.*准确率/
      : /fit.*PCA.*centroids.*using only the training set.*evaluate.*accuracy.*using only the held-out test set/
    assert.match(labs, split, locale)
    assert.doesNotMatch(labs, /train and evaluate|训练与评估|balances\/stabilizes|稳定\/平衡/i, locale)
  })
}
