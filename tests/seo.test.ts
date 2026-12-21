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
import { markdownToHTML } from '../src/lib/markdownProcessor'
import { buildDynamicRoutePath } from '../src/lib/pathUtils'
import { absoluteUrl, localizedPath } from '../src/lib/seo'
import { buildCourseCatalog, buildSearchIndex } from '../src/lib/searchIndex'
import { generateMetadata } from '../src/app/[locale]/course/[...path]/page'
import { courseGuides } from '../src/data/course-guides'
import searchIndex from '../src/data/generated/course-search-index.json'
import revisions from '../src/data/generated/course-revisions.json'
import videos from '../src/data/course-videos.json'
import { GET as search } from '../src/app/api/search/route'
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
