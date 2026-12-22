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
      const checkDate = ['computer-networks/CS168', 'parallel-distributed-systems/MIT6.824'].includes(coursePath)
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
    assert.equal(guide.updatedAt, ['database-systems/15445', 'database-systems/CS186'].includes(coursePath) ? '2026-12-22' : '2026-12-21', `${coursePath}: guide check date`)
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
  assert.equal(cs144.facts.prerequisites, 'Computer System Fundamentals, CS106L')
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

checkReviewedCourseSections('database-systems/15799', [
  ['Spring 2025 Project #1', [
    /<code>EnumerableConvention<\/code>.*<code>RelRunner<\/code>/,
    /DuckDB.*rewritten SQL.*optimizer disabled/,
    /<code>foo\.sql<\/code>.*<code>foo\.txt<\/code>.*<code>foo_optimized\.txt<\/code>.*<code>foo_results\.csv<\/code>.*<code>foo_optimized\.sql<\/code>/,
    /<code>reflection\.md<\/code>.*<code>make submit<\/code>.*<code>submission\.zip<\/code>/,
    /CMU students.*Piazza.*non-CMU.*Gradescope.*<code>R7GNG2<\/code>.*current availability.*unverified/
  ], [
    /<code>EnumerableConvention<\/code>.*<code>RelRunner<\/code>/,
    /DuckDB.*关闭自身优化器.*改写后的 SQL/,
    /<code>foo\.sql<\/code>.*<code>foo\.txt<\/code>.*<code>foo_optimized\.txt<\/code>.*<code>foo_results\.csv<\/code>.*<code>foo_optimized\.sql<\/code>/,
    /<code>reflection\.md<\/code>.*<code>make submit<\/code>.*<code>submission\.zip<\/code>/,
    /校内.*Piazza.*校外.*Gradescope.*<code>R7GNG2<\/code>.*未核实.*可用/
  ]],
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
  ['Lab 5', [/5A.*move shards between groups.*5B.*recover.*controller.*5C.*concurrent controllers.*5D.*extension/],
    [/5A.*在组间迁移分片.*5B.*控制器故障恢复.*5C.*并发控制器.*5D.*自选扩展/]]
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
  ['Checkpoint 1', [/<code>Reassembler::insert<\/code>/, /<code>count_bytes_pending<\/code>/],
    [/<code>Reassembler::insert<\/code>/, /<code>count_bytes_pending<\/code>/]],
  ['Checkpoint 3', [/double the RTO only on a timeout retransmission with a nonzero advertised window/,
    /keep partially acknowledged segments intact/, /When the timer expires, retransmit the earliest outstanding segment in full/,
    /remove a segment only after it is fully acknowledged/],
    [/仅在通告窗口非零时才为超时重传将 RTO 翻倍/,
      /部分确认的报文段仍须整段保留/, /超时时重传最早未获完整确认的整段/, /完整确认后才移除该报文段/],
    [/must not retransmit already acknowledged bytes|不能重传已确认字节/]],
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
  ['(?:Overview|概述)', [/Fall 2026 enrolled-student project schedule.*2026-09-10.*These dates have passed/i, /independent learners/i],
    [/Fall 2026.*在校生.*2026-09-10.*这些日期都已过去/, /自学者/]]
])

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

checkReviewedCourseSections('database-systems/15445', [
  ['Project 3', [/From the build directory/, /<code>make -j\$\(\s*nproc\s*\) sqllogictest<\/code>/,
    /<code>\.\/bin\/bustub-sqllogictest \.\.\/test\/sql\/p3\.00-primer\.slt --verbose<\/code>/, /each <code>\.\.\/test\/sql\/p3\.\*\.slt<\/code> file/, /<code>EXPLAIN<\/code>/],
    [/在构建目录中/, /<code>make -j\$\(\s*nproc\s*\) sqllogictest<\/code>/,
      /<code>\.\/bin\/bustub-sqllogictest \.\.\/test\/sql\/p3\.00-primer\.slt --verbose<\/code>/, /逐个运行 <code>\.\.\/test\/sql\/p3\.\*\.slt<\/code> 文件/, /<code>EXPLAIN<\/code>/], [/GTest/i]]
])

checkReviewedCourseSections('computer-networks/topdown', [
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
    [/本页核对的公开课次为 Fall 2026/, /2026-12-18/, /fa26\.cs168\.io/], [/current offering|当前学期/i]]
])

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
