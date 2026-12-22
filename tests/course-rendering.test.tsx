import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import type { Element, Root, RootContent } from 'hast'
import rehypeParse from 'rehype-parse'
import { unified } from 'unified'
import { NextRequest } from 'next/server'
import { renderToStaticMarkup } from 'react-dom/server'
import { NextIntlClientProvider } from 'next-intl'
import { AppRouterContext } from 'next/dist/shared/lib/app-router-context.shared-runtime'
import MDXRenderer from '../src/components/MDXRenderer'
import middleware from '../src/middleware'
import { sanitizeMarkdownHTML } from '../src/lib/htmlSanitizer'
import { markdownToHTML } from '../src/lib/markdownProcessor'
import { getCourseContent } from '../src/lib/courseUtils'
import CoursePage, { generateMetadata } from '../src/app/[locale]/course/[...path]/page'

const parser = unified().use(rehypeParse, { fragment: true })
function elements(node: Root | RootContent, tag: string): Element[] {
  return [
    ...(node.type === 'element' && node.tagName === tag ? [node] : []),
    ...('children' in node ? node.children.flatMap(child => elements(child, tag)) : [])
  ]
}
function textContent(node: Root | RootContent): string {
  return node.type === 'text' ? node.value : 'children' in node ? node.children.map(textContent).join('') : ''
}

function renderCourseDocument(content: string, locale = 'en'): Root {
  const noop = () => {}
  const router = { back: noop, forward: noop, refresh: noop, push: noop, replace: noop, prefetch: noop }
  // Render the actual page component so transformations after sanitization are
  // included. Only the framework contexts are supplied by the test.
  return parser.parse(renderToStaticMarkup(
    <AppRouterContext.Provider value={router}>
      <NextIntlClientProvider locale={locale} messages={{}}>
        <MDXRenderer content={content} locale={locale} title="Course title" coursePath={['essential-tools', 'Scoop']} />
      </NextIntlClientProvider>
    </AppRouterContext.Provider>
  ))
}

async function renderCoursePage(locale: string, path: string[]): Promise<Root> {
  const noop = () => {}
  const router = { back: noop, forward: noop, refresh: noop, push: noop, replace: noop, prefetch: noop }
  const element = await CoursePage({ params: Promise.resolve({ locale, path }) })
  return parser.parse(renderToStaticMarkup(
    <AppRouterContext.Provider value={router}>
      <NextIntlClientProvider locale={locale} messages={{}}>{element}</NextIntlClientProvider>
    </AppRouterContext.Provider>
  ))
}

test('final course rendering cannot turn heading attribute text into executable HTML', async () => {
  for (const locale of ['en', 'zh']) {
    for (const closingTag of ['</h1>', '&lt;/h1&gt;']) {
      const markdown = `<h1><a title="${closingTag}<img src=/missing-probe.png onerror=this.dataset.probe=1>">Title</a></h1><p>Body</p>`
      const html = await markdownToHTML(markdown, { locale, coursePath: 'essential-tools/Scoop' }, { removeFirstHeading: true })
      const document = renderCourseDocument(html, locale)
      const article = elements(document, 'article')[0]
      assert.equal(elements(article, 'img').length, 0, 'attribute text must never become an image element')
      assert.equal(elements(article, 'script').length, 0)
      assert.equal(textContent(article).trim(), 'Body')
      assert.deepEqual(elements(document, 'h1').map(textContent), ['Course title'])
    }
  }
})

test('course title removal preserves later headings, surrounding content and code examples', async () => {
  const markdown = '<p>Before</p><div><h1 title="A > B">Title</h1><p>After</p></div>\n\n# Later heading\n\n`<h1>Example</h1>`'
  const html = await markdownToHTML(markdown, undefined, { removeFirstHeading: true })
  const article = elements(renderCourseDocument(html), 'article')[0]
  assert.deepEqual(elements(article, 'h1').map(textContent), ['Later heading'])
  assert.deepEqual(elements(article, 'p').map(textContent), ['Before', 'After', '<h1>Example</h1>'])
  assert.equal(textContent(elements(article, 'code')[0]), '<h1>Example</h1>')
})

test('the final renderer leaves safely quoted HTML in subsequent headings inert', async () => {
  const attribute = '</h1><img src=/missing-probe.png onerror=this.dataset.probe=1>'
  const markdown = `# Title\n\n<h1><a title="${attribute}">Later heading</a></h1><p>Body</p>`
  const html = await markdownToHTML(markdown, undefined, { removeFirstHeading: true })
  const article = elements(renderCourseDocument(html), 'article')[0]
  assert.equal(elements(article, 'img').length, 0)
  assert.equal(elements(article, 'a')[0].properties.title, attribute)
  assert.deepEqual(elements(article, 'h1').map(textContent), ['Later heading'])
  assert.equal(textContent(elements(article, 'p')[0]), 'Body')
})

test('title-only courses do not restore the duplicate heading and ordinary Markdown keeps its heading by default', async () => {
  const html = await markdownToHTML('# Title', undefined, { removeFirstHeading: true })
  const document = renderCourseDocument(html)
  assert.equal(textContent(elements(document, 'article')[0]).trim(), '')
  assert.deepEqual(elements(document, 'h1').map(textContent), ['Course title'])
  assert.deepEqual(elements(parser.parse(await markdownToHTML('# Title')), 'h1').map(textContent), ['Title'])
  const bodyOnly = await markdownToHTML('Body only', undefined, { removeFirstHeading: true })
  assert.equal(textContent(elements(renderCourseDocument(bodyOnly), 'article')[0]).trim(), 'Body only')
})

test('course resource headings use the shared renderer without promotion injection', async t => {
  const markdown = '# Title\n\n## 课程资源\n\n- 课程网站：[Course](https://example.org)'
  for (const locale of ['zh', 'en'] as const) {
    await t.test(`same input ${locale}`, async () => {
      const html = await markdownToHTML(markdown, { locale, coursePath: 'essential-tools/Scoop' }, { removeFirstHeading: true })
      assert.doesNotMatch(html, /liangtangjhz|添加微信|加微信|微信号|免费领取|互联网大厂面试资料/i)
      const document = parser.parse(html)
      const children = document.children.filter((node): node is Element => node.type === 'element')
      assert.deepEqual(children.map(element => element.tagName), ['h2', 'ul'])
      assert.equal(textContent(children[0]), '课程资源')
      assert.equal(elements(document, 'strong').length, 0)
      assert.deepEqual(elements(document, 'a').map(link => link.properties.href), ['https://example.org'])
      assert.match(textContent(children[1]), /课程网站：Course/)
    })
  }

  await t.test('real Chinese course page', async () => {
    const noop = () => {}
    const router = { back: noop, forward: noop, refresh: noop, push: noop, replace: noop, prefetch: noop }
    const element = await CoursePage({ params: Promise.resolve({ locale: 'zh', path: ['system-security', 'CS161'] }) })
    const html = renderToStaticMarkup(
      <AppRouterContext.Provider value={router}>
        <NextIntlClientProvider locale="zh" messages={{}}>{element}</NextIntlClientProvider>
      </AppRouterContext.Provider>
    )
    assert.doesNotMatch(html, /liangtangjhz|添加微信|加微信|微信号|免费领取|互联网大厂面试资料/i)
    const article = elements(parser.parse(html), 'article')[0]
    assert.ok(elements(article, 'h2').some(heading => textContent(heading) === '课程资源'), 'resource heading')
    const links = elements(article, 'a').map(link => link.properties.href)
    for (const href of ['https://fa26.cs161.org/', 'https://www.youtube.com/playlist?list=PLJTQO2r98KU8', 'https://textbook.cs161.org/']) {
      assert.ok(links.includes(href), `missing resource link ${href}`)
    }
    assert.equal(elements(article, 'strong').filter(node => textContent(node) === 'liangtangjhz').length, 0)
  })
})

test('Berkeley LLM Agents states the shared requirements and what replaces the lecture article', async t => {
  const coursePath = ['large-language-models', 'Berkeley-LLM-Agents']
  for (const [locale, shared, unitWork] of [
    ['en', /All enrolled students.*attend lectures in person.*weekly reading summaries/i,
      /One-unit students.*article summarizing one lecture.*More than one unit.*lab assignment and a project instead of the article/i],
    ['zh', /所有选课学生.*到场听课.*每周.*阅读总结/,
      /1 学分.*总结一场讲座的文章.*超过 1 学分.*实验作业和项目替代这篇文章/]
  ] as const) {
    await t.test(locale, async () => {
      const { content } = await getCourseContent(coursePath, locale)
      const html = await markdownToHTML(content, { locale, coursePath: coursePath.join('/') }, { removeFirstHeading: true })
      const paragraphs = elements(renderCourseDocument(html, locale), 'p').map(textContent).join('\n')
      assert.match(paragraphs, shared)
      assert.match(paragraphs, unitWork)
    })
  }
})

test('Berkeley LLM Agents renders the project deliverables by unit count', async t => {
  const path = ['large-language-models', 'Berkeley-LLM-Agents']
  for (const [locale, label, shared, survey, implementation] of [
    ['en', 'Steps and output:',
      /For a two-unit project, submit a proposal, complete both milestones, give a final presentation, and submit a written report/i,
      /The report may be a survey of an LLM-related topic/i,
      /Three- and four-unit projects also require working code that interacts with LLMs/i],
    ['zh', '步骤与产出：',
      /2 学分项目也要提交提案、完成两次里程碑、做最终展示并提交报告/,
      /报告可以是 LLM 相关方向的调研综述/,
      /3–4 学分项目还要提交与 LLM 交互的可运行代码/]
  ] as const) {
    await t.test(locale, async () => {
      const article = elements(await renderCoursePage(locale, path), 'article')[0]
      const steps = elements(article, 'li').find(item => elements(item, 'strong').some(node => textContent(node) === label))
      assert.ok(steps, 'project steps appear in the rendered article')
      const visible = textContent(steps)
      assert.match(visible, shared, 'two-unit students submit a proposal, complete both milestones, present, and report')
      assert.match(visible, survey, 'the written report may be a survey')
      assert.match(visible, implementation, 'three- and four-unit students also implement the project')
    })
  }
})

test('Berkeley LLM Agents separates public MOOC coursework from enrolled-course grading', async t => {
  const path = ['large-language-models', 'Berkeley-LLM-Agents']
  const scheduleUrl = 'https://rdi.berkeley.edu/llm-agents/f24'
  const moocUrl = 'https://llmagents-learning.org/f24'
  for (const [locale, loginRequired, publicVideos, publicMaterials, enrolledWork] of [
    ['en', /Original Recording[^.]*require[^.]*Berkeley login/, /Edited Video[^.]*public[^.]*MOOC/,
      /MOOC Coursework.*public.*self-study.*Lab 1.*archived quizzes/i,
      /public MOOC materials.*official Berkeley course submissions.*staff feedback.*grades.*enrolled/i],
    ['zh', /原始录像[^。]*Original Recording[^。]*伯克利账号[^。]*bCourses/, /剪辑视频[^。]*Edited Video[^。]*公开/,
      /MOOC Coursework.*匿名查看 Lab 1.*Instructions\.md.*main\.py.*test\.py.*测验归档/,
      /正式课程.*作业提交.*教职员反馈.*评分.*只面向选课学生/]
  ] as const) {
    await t.test(locale, async () => {
      const article = elements(await renderCoursePage(locale, path), 'article')[0]
      const access = elements(article, 'p').find(p => elements(p, 'a').some(link => link.properties.href === moocUrl))
      assert.ok(access, 'the access paragraph links to the MOOC')
      assert.match(textContent(access), loginRequired)
      assert.match(textContent(access), publicVideos)
      assert.match(textContent(access), publicMaterials, 'public MOOC coursework supports independent study')
      assert.match(textContent(access), enrolledWork, 'course submissions and grading remain enrollment-restricted')
      assert.ok(elements(article, 'a').some(link => link.properties.href === scheduleUrl), 'the official schedule remains linked')
    })
  }
})

test('Berkeley LLM Agents week 1 evaluates self-correction with retained initial and revised answers', async t => {
  const path = ['large-language-models', 'Berkeley-LLM-Agents']
  for (const [locale, practiceRule, outputRule] of [
    ['en', /critique.*revise.*initial answer/i, /retain.*initial and revised answers.*correct.*introduced errors/i],
    ['zh', /复查.*修订.*初答/, /保留.*初答.*修订稿.*纠正.*引入错误/]
  ] as const) {
    await t.test(locale, async () => {
      const { content } = await getCourseContent(path, locale)
      const week1Start = content.indexOf(locale === 'en' ? '#### Week 1:' : '#### 第 1 周：')
      const week2Start = content.indexOf(locale === 'en' ? '#### Week 2:' : '#### 第 2 周：', week1Start)
      assert.ok(week1Start >= 0 && week2Start > week1Start, `${locale}: week 1 section`)
      const week1 = content.slice(week1Start, week2Start)
      assert.match(week1, practiceRule, `${locale}: asks for a review and revision of the initial answer`)
      assert.match(week1, outputRule, `${locale}: preserves and evaluates both answer versions`)
    })
  }
})

test('CS336 A3 separates the public IsoFLOPs exercise from the restricted training API', async t => {
  const path = ['deep-generative-models', 'large-language-models', 'CS336']
  for (const [locale, access, publicData, apiTask, retired] of [
    ['en', /training API.*eight-digit Stanford student ID.*Stanford network/i,
      /public.*IsoFLOPs.*isoflops_curves\.json/i, /training API.*fit a scaling law/i,
      /initialization|weight\/activation dynamics/i],
    ['zh', /训练 API.*斯坦福八位学号.*校网/,
      /公开.*IsoFLOPs.*isoflops_curves\.json/, /训练 API.*拟合扩展律/,
      /初始化|权重\/激活动态/]
  ] as const) {
    await t.test(locale, async () => {
      const article = elements(await renderCoursePage(locale, path), 'article')[0]
      const paragraphs = elements(article, 'p').map(textContent)
      const assignment = paragraphs.find(text => text.includes(locale === 'en' ? 'Assignment 3 (Scaling' : '作业 3（扩展'))
      assert.ok(assignment, 'A3 appears in the assignment overview')
      assert.match(assignment, publicData)
      assert.match(assignment, apiTask)
      assert.doesNotMatch(assignment, retired)
      const accessParagraph = paragraphs.find(text => text.includes('Slack') && text.includes('Gradescope'))
      assert.ok(accessParagraph, 'course access paragraph')
      assert.match(accessParagraph, access)
    })
  }
})

test('FSDL and CS336 render independently organized bilingual project advice', async t => {
  for (const [path, locale, structure] of [
    ['deep-generative-models/large-language-models/Full-Stack-Deep-Learning', 'en',
      /2023.*API and library documentation.*prompt.*representative data.*evaluation results.*logs.*confidence.*retries.*failure/i],
    ['deep-generative-models/large-language-models/Full-Stack-Deep-Learning', 'zh',
      /重试.*失败反馈.*请求日志.*自信.*自己的数据.*评测.*提示词.*2023 年.*API 和库文档/],
    ['deep-generative-models/large-language-models/CS336', 'en',
      /self-study.*honor code.*numerical bug.*GPU prices and quotas.*CPU or a small model/i],
    ['deep-generative-models/large-language-models/CS336', 'zh',
      /GPU 价格.*CPU 或小模型.*脚手架.*数值.*荣誉准则.*自学/]
  ] as const) {
    await t.test(`${locale}/${path}`, async () => {
      const document = await renderCoursePage(locale, path.split('/'))
      const pitfall = elements(document, 'li').map(textContent)
        .find(line => line.startsWith(locale === 'en' ? 'Pitfall:' : '易错点：'))
      assert.ok(pitfall, `${locale}/${path}: Pitfall guidance`)
      assert.match(pitfall, structure, `${locale}/${path}: course facts remain in an independent order`)
    })
  }
})

test('reviewed self-study weeks render distinct guidance and retain the same checks in both languages', async t => {
  for (const [course, week, english, chinese] of [
    ['Full-Stack-Deep-Learning', 2,
      [/ten test inputs.*expected properties.*three prompt variants/i, /evaluation table.*pass rates.*failure modes/i],
      [/三种提示.*同一批.*十个.*预期属性/, /失败模式.*评测表.*通过率/]],
    ['Full-Stack-Deep-Learning', 3,
      [/Week 1 app.*log each tool call/i, /tool trace.*with and without.*action-safety checklist/i],
      [/两轮.*第 1 周.*检索或计算器.*逐次记录/, /动作安全清单.*有无工具.*调用轨迹/]],
    ['CS336', 2,
      [/Transformer.*causal masking.*overfit a tiny batch/i, /shape and gradient tests.*loss curve/i],
      [/极小批次.*过拟合.*因果掩码.*Transformer/, /损失曲线.*形状.*梯度/]],
    ['CS336', 3,
      [/tiled or fused attention kernel.*Triton.*PyTorch/i, /unit tests.*timing table.*memory traffic/i],
      [/PyTorch.*Triton.*分块或融合.*对照/, /访存.*耗时表.*单元测试/]],
    ['CMU11-667', 2,
      [/public text sample.*two tokenizers.*compression.*duplicates/i, /comparison table.*before\/after statistics/i],
      [/重复.*公开文本.*两种分词器.*压缩率/, /清洗记录.*清洗前后.*分词对比表/]],
    ['CMU11-667', 3,
      [/public benchmark.*LoRA/i, /evaluation script.*metric table.*full fine-tuning versus LoRA.*resource use/i],
      [/LoRA.*适配.*公开基准.*小型预训练模型/, /资源.*全量微调.*LoRA.*指标表.*评测脚本/]],
  ] as const) {
    for (const [locale, rules] of [['en', english], ['zh', chinese]] as const) {
      await t.test(`${locale}/${course} week ${week}`, async () => {
        const article = elements(await renderCoursePage(locale, ['deep-generative-models', 'large-language-models', course]), 'article')[0]
        const body = elements(article, 'div')[0]
        const heading = body.children.findIndex(node => node.type === 'element' && node.tagName === 'h4'
          && textContent(node).startsWith(locale === 'en' ? `Week ${week}:` : `第 ${week} 周：`))
        assert.ok(heading >= 0, 'the week is present')
        const list = body.children.slice(heading + 1).find(node => node.type === 'element')
        assert.ok(list?.type === 'element' && list.tagName === 'ul')
        const [, practice, output] = elements(list, 'li').map(textContent)
        assert.match(practice, rules[0])
        assert.match(output, rules[1])
      })
    }
  }
})

test('Hugging Face and CMU 11-777 render project advice organized separately by language', async t => {
  for (const [path, locale, checks] of [
    ['deep-generative-models/large-language-models/HuggingFace-LLM-Course', 'en', [
      /self-study capstone.*held-out split.*base model.*LoRA.*Trainer or SFTTrainer.*model card.*Gradio/i,
      /empty or malformed inputs.*tokenization.*label alignment.*versions/i,
      /publishing.*license.*data card.*credit.*pin.*training loss/i
    ]],
    ['deep-generative-models/large-language-models/HuggingFace-LLM-Course', 'zh', [
      /小型开源模型.*公开数据集.*Trainer 或 SFTTrainer.*LoRA.*超参数.*留出集.*模型卡片.*Gradio/,
      /版本.*分词.*标签.*评测集.*基线.*空输入/,
      /训练损失.*固定.*许可.*数据卡片.*署名.*自学.*证书/
    ]],
    ['large-language-models/CMU11-777', 'en', [
      /self-study.*public data.*multimodal benchmark.*compute.*AWS credits.*dataset.*baseline.*analysis.*late days/i
    ]],
    ['large-language-models/CMU11-777', 'zh', [
      /迟交日.*全组.*数据集.*基线.*分析.*公开数据.*自拟多模态基准.*自学.*算力.*AWS/
    ]]
  ] as const) {
    await t.test(`${locale}/${path}`, async () => {
      const article = elements(await renderCoursePage(locale, path.split('/')), 'article')[0]
      const items = elements(article, 'li').map(textContent)
        .filter(line => /^(?:Steps and output:|步骤与产出：|Check:|检查方法：|Pitfall:|易错点：)/.test(line))
      assert.equal(items.length, 3, 'project guidance includes steps, checks and pitfalls')
      const actual = checks.length === 1 ? items.slice(-1) : items
      for (const [index, rule] of checks.entries()) assert.match(actual[index], rule)
    })
  }
})

test('MIT 6.S978 and CS224G render distinct bilingual advice while retaining the exercises and deliverables', async t => {
  for (const [path, locale, weekTitle, advice, practice, output] of [
    ['deep-generative-models/MIT6.S978', 'en', 'Week 8:',
      /derive.*experimental setup.*bi-weekly.*late.*self-study.*experiment.*blog/i,
      /20-minute.*paper.*ablation.*blog/i,
      /public-facing blog draft.*reproduc.*slides.*Q&A/i],
    ['deep-generative-models/MIT6.S978', 'zh', '第 8 周：',
      /自学博客.*复现.*MIT.*双周.*迟交.*阅读.*推导.*实验设置/,
      /消融.*博客.*20 分钟.*论文报告/,
      /问答笔记.*幻灯片.*公开博客草稿.*复现/],
    ['deep-generative-models/large-language-models/CS224G', 'en', 'Week 6:',
      /retrieval.*context.*tool calls.*evaluation.*deployment.*observability.*two to five.*attendance.*recorded lectures.*four sprints.*public demo.*self-study/i,
      /tests.*small feature.*failed.*diff/i,
      /reviewed diff.*test results.*repository instructions.*guardrails/i],
    ['deep-generative-models/large-language-models/CS224G', 'zh', '第 6 周：',
      /四轮冲刺.*公开演示.*自学.*评测.*观测.*部署.*检索.*上下文.*工具调用.*2 至 5 人.*出勤.*录播/,
      /diff.*失败.*测试.*小功能/,
      /仓库说明.*防护.*diff.*测试结果/]
  ] as const) {
    await t.test(`${locale}/${path}`, async courseTest => {
      const article = elements(await renderCoursePage(locale, path.split('/')), 'article')[0]
      const pitfall = elements(article, 'li').map(textContent)
        .find(line => line.startsWith(locale === 'en' ? 'Pitfall:' : '易错点：'))
      assert.ok(pitfall)
      const body = elements(article, 'div')[0]
      const heading = body.children.findIndex(node =>
        node.type === 'element' && node.tagName === 'h4' && textContent(node).startsWith(weekTitle))
      assert.ok(heading >= 0, weekTitle)
      const weekList = body.children.slice(heading + 1).find(node => node.type === 'element')
      assert.ok(weekList?.type === 'element' && weekList.tagName === 'ul')
      const [, practiceItem, outputItem] = elements(weekList, 'li').map(textContent)
      await courseTest.test('advice', () => assert.match(pitfall, advice))
      await courseTest.test('practice', () => assert.match(practiceItem, practice))
      await courseTest.test('deliverables', () => assert.match(outputItem, output))
    })
  }
})

test('reviewed Chinese capstones and project tips organize instructions for their readers', async t => {
  for (const [path, week, practice, output, advice] of [
    ['deep-generative-models/CMU10423', 8, /对照.*自拟项目报告.*多模态或 Agent.*失效/, /可复现.*海报草稿.*安全审查记录/],
    ['deep-generative-models/CMU15-779', 8, /评测指标.*批处理.*KV cache 分页/, /一页.*延迟.*吞吐/, /报告.*展示.*宽限日.*7 个.*3 天.*单次基准测试.*公开论文.*复现.*外部代码/],
    ['deep-generative-models/CS294-158', 8, /五分钟视频.*六页.*报告/, /复现检查表.*数据.*随机种子.*超参数.*报告.*视频/],
    ['deep-generative-models/MIT6.S184', 6, /可选.*训练.*潜空间扩散模型.*CTMC.*实现.*转移率/, /实验日志.*自学.*简短报告.*实验 3 输出/],
    ['deep-generative-models/large-language-models/CMU11-667', 8, /报告.*局限.*调用工具的 Agent.*轨迹/, /评测表.*简明项目报告.*复现步骤.*日志/],
    ['deep-generative-models/large-language-models/CMU11-711', 8, /海报.*方法.*局限.*公开任务.*论文基线.*错误/, /海报草稿.*错误样例.*报告.*指标.*偏差/, /作业 1.*来源.*自学.*基线.*原创扩展.*海报.*组内共享.*作业 2.*获准/],
    ['deep-generative-models/large-language-models/CMU11-868', 8, /提案.*服务模拟.*KV cache 复用.*批处理吞吐/, /算力估算.*评测计划.*吞吐.*延迟曲线/, /PSC.*30%.*负载.*算力估算.*显存.*公开作业.*GPU.*自学.*独立.*外部材料.*AI Agent/],
    ['deep-generative-models/large-language-models/CS224G', 10, /干净环境.*完整评测.*文档.*五分钟.*排练/, /最终演示视频或现场构建.*评测总结.*反思报告.*海报.*展示.*仓库/],
    ['deep-generative-models/large-language-models/CS324', 8, /属性.*数据集.*基座模型.*对照结果.*完成报告/, /样例.*指标.*数据集统计.*局限.*作者贡献声明/, /CodaLab.*小型开源模型.*本地算力.*自学.*checkpoint.*worksheet.*评测脚本.*token 预算.*verbalizer.*迟交/],
    ['deep-generative-models/large-language-models/CS336', 8, /自拟.*数据准备.*评测.*小型训练.*DPO.*偏好优化/, /报告.*自学.*模型卡片.*复现.*日志/],
    ['deep-generative-models/large-language-models/Full-Stack-Deep-Learning', 8, /评测.*报告.*简短.*模型卡片.*失效.*自拟.*演示/, /演示说明.*自学.*可复现.*仓库.*模型卡片.*评测总结/],
    ['deep-generative-models/large-language-models/HuggingFace-LLM-Course', 8, /自学项目.*卡片.*DeepSeek R1.*GRPO.*算力.*运行或模拟/, /模型卡片.*自学.*评测总结.*复跑.*结课仓库/],
    ['large-language-models/Berkeley-LLM-Agents', 8, /自学项目展示.*前几周.*跑一轮红队测试.*最终评测报告/, /项目展示.*可复现评测集.*严重程度.*安全报告/],
    ['large-language-models/CMU11-664', 8, /缓存和批处理.*HTTP 推理服务.*打包.*延迟上限.*四页报告/, /自学示意图.*技术报告.*可运行.*延迟预算评测表/],
    ['large-language-models/CMU11-777', 8, /报告.*偏见或不确定性.*多模态模型.*最终稿/, /个人贡献.*评测局限.*复现/],
    ['large-language-models/ETH-LLM', 8, /笔记.*复习提纲.*小型模型管线.*提示注入.*泄漏/, /限时模拟考试.*解答.*缓解措施.*威胁模型/],
    ['large-language-models/PKU-LLM-Alignment', 8, /项目.*设计说明.*DOCA.*主机.*DPU.*流程/, /两页设计报告.*架构图.*自学.*未实际运行验证/, /作业 1.*作业 2.*GPU 或 CPU.*规模.*作业 3.*BlueField-3.*Ascend.*26 套.*自拟.*CC BY NC ND.*BPE.*超参数/],
    ['large-language-models/Tsinghua-LLM-From-Scratch', 8, /提示.*基座模型.*SFT.*评测局限.*项目报告/, /项目报告.*自学.*SFT 损失曲线.*固定提示.*对照表/]
  ] as const) {
    await t.test(path, async courseTest => {
      const article = elements(await renderCoursePage('zh', path.split('/')), 'article')[0]
      const body = elements(article, 'div')[0]
      const heading = body.children.findIndex(node =>
        node.type === 'element' && node.tagName === 'h4' && textContent(node).startsWith(`第 ${week} 周：`))
      assert.ok(heading >= 0, `Week ${week}`)
      const weekList = body.children.slice(heading + 1).find(node => node.type === 'element')
      assert.ok(weekList?.type === 'element' && weekList.tagName === 'ul')
      const [, practiceItem, outputItem] = elements(weekList, 'li').map(textContent)
      await courseTest.test('practice and deliverables', () => {
        assert.match(practiceItem, practice)
        assert.match(outputItem, output)
      })
      if (advice) {
        await courseTest.test('advice', () => {
          const pitfall = elements(article, 'li').map(textContent).find(line => line.startsWith('易错点：'))
          assert.ok(pitfall)
          assert.match(pitfall, advice)
        })
      }
    })
  }
})

test('CMU 10-423 explains when Slot B opens and how homework is scored', async t => {
  const path = ['deep-generative-models', 'CMU10423']
  for (const [locale, opening, weighting, bonus, example] of [
    ['en', /Slot B opens when Slot A is due/, /higher score from Slot A or Slot B for each problem.*sum.*90%/,
      /Slot A total exceeds 50%.*10 percentage points/, /40% in Slot A.*full marks in Slot B.*90%/],
    ['zh', /Slot A 截止时开放 Slot B/, /每题取 Slot A 和 Slot B 的较高分.*合计.*90%/,
      /Slot A 总分超过 50%.*10 个百分点/, /Slot A 得 40%.*Slot B 订正至全对.*90%/]
  ] as const) {
    await t.test(locale, async () => {
      const { content } = await getCourseContent(path, locale)
      const document = parser.parse(await markdownToHTML(content, { locale, coursePath: path.join('/') }))
      const scoring = elements(document, 'p').map(textContent).find(paragraph => paragraph.includes('Slot B') && paragraph.includes('Slot A'))
      assert.ok(scoring)
      for (const rule of [opening, weighting, bonus, example]) assert.match(scoring, rule)
    })
  }
})

test('CMU 11-667 uses the Fall 2025 archive for the course page and FAQ assignment links', async t => {
  const path = ['deep-generative-models', 'large-language-models', 'CMU11-667']
  const website = 'https://2025.cmu-llms.org/'
  const assignments = new URL('assignments/', website).href
  for (const [locale, resourceSection, assignmentList] of [
    ['en', 'Course at a glance', /#0–#4.*mini-project/],
    ['zh', '课程速览', /#0–#4.*小型项目/]
  ] as const) {
    await t.test(locale, async () => {
      const document = await renderCoursePage(locale, path)
      const resources = elements(document, 'section').find(node => node.properties.ariaLabel === resourceSection)
      const faq = elements(document, 'section').find(node => elements(node, 'h2').some(heading => heading.properties.id === 'course-faq'))
      assert.ok(resources)
      assert.ok(faq)
      const resourceLinks = elements(resources, 'a').map(link => link.properties.href)
      assert.equal(resourceLinks.find(href => String(href).endsWith('/assignments/')), assignments)
      assert.equal(resourceLinks[0], website)
      const assignmentAnswer = elements(faq, 'details').map(item => elements(item, 'a').map(link => link.properties.href))
        .find(links => links.some(href => String(href).endsWith('/assignments/')))
      assert.deepEqual(assignmentAnswer, [assignments, website])

      const article = elements(document, 'article')[0]
      const assignmentEntry = elements(article, 'li').find(item => elements(item, 'a')[0]?.properties.href === assignments)
      assert.ok(assignmentEntry)
      assert.match(textContent(assignmentEntry), assignmentList)
      const newerOffering = elements(article, 'li').find(item => elements(item, 'a')[0]?.properties.href === 'https://cmu-llms.org/')
      assert.ok(newerOffering)
      assert.match(textContent(newerOffering), /11-766/)
    })
  }
})

test('the generative models roadmap groups CMU 15-779 under its parent directory', async t => {
  const path = ['deep-generative-models', 'roadmap']
  for (const [locale, prefix, section] of [
    ['en', '', 'Large language model systems in deep-generative-models'],
    ['zh', '/zh', 'deep-generative-models 目录下的大语言模型系统课程']
  ] as const) {
    await t.test(locale, async () => {
      const { content } = await getCourseContent(path, locale)
      const document = parser.parse(await markdownToHTML(content, { locale, coursePath: path.join('/') }))
      const target = `${prefix}/course/deep-generative-models/CMU15-779`
      const listIndex = document.children.findIndex(node => elements(node, 'a').some(link => link.properties.href === target))
      assert.ok(listIndex >= 0, target)
      const heading = document.children.slice(0, listIndex).reverse()
        .find(node => node.type === 'element' && node.tagName === 'h2')
      assert.ok(heading)
      assert.equal(textContent(heading), section)
    })
  }
})

test('FSDL distinguishes the 2022 cohort project from the public self-study materials', async t => {
  const path = ['deep-generative-models', 'large-language-models', 'Full-Stack-Deep-Learning']
  const schedule = 'https://fullstackdeeplearning.com/course/2022/'
  const announcement = `${schedule}announcement/#how-do-the-projects-work`
  for (const [locale, access, project, practice] of [
    ['en', [/Public recordings.*free.*no account/, /Self-study.*grading or a certificate/, /2022 cohort.*certificate of completion/],
      /teams of five.*four weeks.*graded on completion.*September 5.*October 10.*showcase.*deadline/i,
      /2023 LLM Bootcamp.*askFSDL.*2022 labs.*self-designed/],
    ['zh', [/免费、免账号观看录像/, /自学作业不评分，也不发证书/, /2022 年同步班.*须报名.*结业证书面向该班学员/],
      /五人.*四周.*按完成度评分.*9 月 5 日.*10 月 10 日.*展示.*截止/,
      /2023 年 LLM Bootcamp.*askFSDL.*2022 年实验.*自拟/]
  ] as const) {
    await t.test(locale, async () => {
      const article = elements(await renderCoursePage(locale, path), 'article')[0]
      const paragraphs = elements(article, 'p')
      const projectDetails = paragraphs.find(p => elements(p, 'a').some(a => a.properties.href === announcement))
      for (const requirement of access) assert.ok(paragraphs.some(p => requirement.test(textContent(p))), String(requirement))
      assert.ok(projectDetails, 'the project details link to the cohort announcement')
      assert.match(textContent(projectDetails), project)
      assert.ok(elements(projectDetails, 'a').some(a => a.properties.href === schedule))
      assert.match(paragraphs.map(textContent).join('\n'), practice)
    })
  }
})

test('PKU Homework 1 offers a choice of environment for LoRA fine-tuning', async t => {
  const path = ['large-language-models', 'PKU-LLM-Alignment']
  for (const [locale, homework, environment] of [
    ['en', /^Homework 1 is/, /LoRA fine-tuning.*Colab, (?:on )?a local machine, or (?:on )?another compute platform.*no (?:specific|particular) GPU model/i],
    ['zh', /^作业 1 为/, /LoRA 微调.*Colab、本机或常用计算平台.*不要求特定 GPU 型号/]
  ] as const) {
    await t.test(locale, async () => {
      const article = elements(await renderCoursePage(locale, path), 'article')[0]
      const assignment = elements(article, 'p').map(textContent).find(text => homework.test(text))
      assert.ok(assignment)
      assert.match(assignment, environment)
      assert.doesNotMatch(assignment, /\bT5\b/i, 'the assignment must not direct learners to a T5 GPU')
    })
  }
})

test('Hugging Face limits chapter quizzes to 1–11 and links both exams with their sign-in requirement', async t => {
  const path = ['deep-generative-models', 'large-language-models', 'HuggingFace-LLM-Course']
  const base = 'https://huggingface.co/learn/llm-course/en'
  for (const [locale, access, examLinks, quizzes, practice] of [
    ['en', /require signing in to a Hugging Face account/, ['Chapter 1 exam', 'Chapter 11 exam'],
      /Chapters 1–11.*quizzes.*Chapter 12.*hands-on.*Coming soon/, /GRPO exercise/],
    ['zh', /需登录 Hugging Face 账号/, ['第 1 章考试', '第 11 章考试'],
      /第 1–11 章.*测验.*第 12 章.*实作.*Coming soon/, /GRPO 练习/]
  ] as const) {
    await t.test(locale, async () => {
      const article = elements(await renderCoursePage(locale, path), 'article')[0]
      const paragraphs = elements(article, 'p')
      const exams = paragraphs.find(p => access.test(textContent(p)))
      assert.ok(exams, 'the exam sign-in requirement is visible')
      assert.deepEqual(elements(exams, 'a').filter(a => examLinks.some(label => label === textContent(a)))
        .map(a => a.properties.href), [`${base}/chapter1/11`, `${base}/chapter11/7`])
      const chapter12 = paragraphs.find(p => elements(p, 'a').some(a => a.properties.href === `${base}/chapter12/7`))
      assert.ok(chapter12, 'chapter 12 links to the Coming soon page')
      assert.match(textContent(chapter12), quizzes)
      assert.ok(elements(article, 'li').some(item => practice.test(textContent(item))))
    })
  }
})

test('ETH LLM separates extension requests from the no-credit late-submission rule', async t => {
  const path = ['large-language-models', 'ETH-LLM']
  for (const [locale, extension, lateWork] of [
    ['en', /exceptional circumstances.*request.*extension/i, /after the applicable deadline.*not graded/i],
    ['zh', /除有证明的.*特殊情况外，不接受延期/, /迟交不计分/]
  ] as const) {
    await t.test(locale, async () => {
      const article = elements(await renderCoursePage(locale, path), 'article')[0]
      const assignments = elements(article, 'p').map(textContent).find(paragraph => /^(Grading is 50% final exam|成绩构成为期末考试 50%)/.test(paragraph))
      assert.ok(assignments)
      assert.match(assignments, extension)
      assert.match(assignments, lateWork)
    })
  }
})

test('CMU 11-868 treats both project report lengths as examples', async t => {
  const path = ['deep-generative-models', 'large-language-models', 'CMU11-868']
  for (const [locale, steps, dates, reportLengths] of [
    ['en', /^Steps and output:/, /midterm report.*November 4.*final report.*December 6/,
      /Neither report has a page limit.*6 pages for the midterm and 8 for the final as examples/i],
    ['zh', /^步骤与产出：/, /11 月 4 日中期报告.*12 月 6 日最终报告/,
      /两份报告都没有页数上限.*6 页中期、8 页最终只是简洁写法示例/]
  ] as const) {
    await t.test(locale, async () => {
      const article = elements(await renderCoursePage(locale, path), 'article')[0]
      const reports = elements(article, 'li').map(textContent).find(item => steps.test(item))
      assert.ok(reports)
      assert.match(reports, reportLengths)
      assert.match(reports, dates)
    })
  }
})

test('the generative models roadmap opens with course choices and preserves attribution', async t => {
  const path = ['deep-generative-models', 'roadmap']
  for (const [locale, intro, foundations, languageModels] of [
    ['en', /^Start with the generative-model foundations/, /training exercise.*diffusion and flow.*GANs and variational autoencoders/i,
      /pretraining and inference.*systems, applications, alignment, and multimodal models/],
    ['zh', /^想弄清图像等内容如何生成/, /先选一门带实验的基础课.*扩散与流模型.*VAE.*GAN/,
      /先看预训练与推理.*系统、应用、对齐或多模态课程/]
  ] as const) {
    await t.test(locale, async () => {
      const article = elements(await renderCoursePage(locale, path), 'article')[0]
      const [attribution, introduction] = elements(article, 'p')
      assert.match(textContent(attribution), /Yinmin Zhong/)
      assert.ok(elements(attribution, 'a').some(link => link.properties.href ===
        'https://github.com/PKUFlyingPig/cs-self-learning/commit/2b4ba63b099265e21f17f5382e3d04a0afffc871'))
      const text = textContent(introduction)
      assert.match(text, intro)
      assert.match(text, foundations)
      assert.match(text, languageModels)
      assert.match(text, /AIGC/)
      const fsdl = elements(article, 'li').find(item =>
        elements(item, 'a').some(link => textContent(link).includes('Full Stack Deep Learning')))
      assert.ok(fsdl, 'the roadmap links to the FSDL guide')
      assert.match(textContent(fsdl), locale === 'zh'
        ? /已有机器学习应用.*2022 年课程.*部署和监控.*LLM 应用.*2023 年 4 月免费录像/
        : /free April 2023 bootcamp recordings.*2022 course/)
    })
  }
})

test('Hugging Face Week 2 reproduces the sentiment pipeline with a classifier', async t => {
  const path = ['deep-generative-models', 'large-language-models', 'HuggingFace-LLM-Course']
  for (const [locale, heading, checkpoint, predictions] of [
    ['en', /^Week 2:/, /same checkpoint as the Week 1 sentiment pipeline/, /labels and scores.*pipeline/],
    ['zh', /^第 2 周：/, /与第 1 周情感分析 pipeline 相同的检查点/, /对比.*pipeline.*标签和分数/]
  ] as const) {
    await t.test(locale, async () => {
      const article = elements(await renderCoursePage(locale, path), 'article')[0]
      const body = elements(article, 'div')[0].children
      const start = body.findIndex(node =>
        node.type === 'element' && node.tagName === 'h4' && heading.test(textContent(node)))
      assert.ok(start >= 0, 'Week 2 heading is present')
      const following = body.slice(start + 1)
      const end = following.findIndex(node => node.type === 'element' && node.tagName === 'h4')
      assert.ok(end > 0, 'the next week bounds the Week 2 exercise')
      const week = following.slice(0, end)
      const code = week.flatMap(node => elements(node, 'code').map(block => textContent(block).trim()))
      assert.ok(code.includes('AutoTokenizer'))
      assert.ok(code.includes('AutoModelForSequenceClassification'), 'the exercise needs a classification head')
      const fencedCode = week.flatMap(node => elements(node, 'pre').flatMap(pre =>
        pre.children.filter(child => child.type === 'element' && child.tagName === 'code')))
      assert.ok(fencedCode.some(block => textContent(block).trim() === 'AutoModelForSequenceClassification'),
        'the full classifier name belongs in a scrollable code block')
      assert.ok(!code.includes('AutoModel'))
      const exercise = week.map(textContent).join(' ')
      assert.match(exercise, checkpoint)
      assert.match(exercise, /logits.*softmax|softmax.*logits/)
      assert.match(exercise, /id2label/)
      assert.match(exercise, predictions)
    })
  }
})

test('CMU 11-711 identifies the Fall 2025 edition in both languages', async t => {
  const path = ['deep-generative-models', 'large-language-models', 'CMU11-711']
  const website = 'https://cmu-l3.github.io/anlp-fall2025/'
  for (const [locale, edition, unsupported] of [
    ['en', /This page follows the Fall 2025 offering/, /latest public|most recent/i],
    ['zh', /本页采用 2025 年秋季版/, /最新公开|最近一期/]
  ] as const) {
    await t.test(locale, async () => {
      const article = elements(await renderCoursePage(locale, path), 'article')[0]
      const version = elements(article, 'p').find(p => elements(p, 'a').some(a => a.properties.href === website))
      assert.ok(version, 'the Fall 2025 edition still links to its course site')
      assert.match(textContent(version), edition)
      assert.doesNotMatch(textContent(article), unsupported)
    })
  }
})

test('CMU 10-623 and 10-723 assign 30% to all six homework assignments together', async () => {
  const document = await renderCoursePage('en', ['deep-generative-models', 'CMU10423'])
  const article = elements(document, 'article')[0]
  const grading = elements(article, 'p').map(textContent).find(p => p.startsWith('Grading for 10-423'))
  assert.ok(grading)
  assert.match(grading, /10-623 and 10-723[^.]*six homework assignments, including Homework 623,[^.]*together account for 30% of the course grade/)
  assert.doesNotMatch(grading, /Homework 623, worth 30%/)
})

test('CS224G separates the official recorded Demo Day pitch from the self-study demo', async t => {
  const path = ['deep-generative-models', 'large-language-models', 'CS224G']
  for (const [locale, checkLabel, officialPitch, liveRequirement, selfStudyOutput] of [
    ['en', /^Check:/, /Demo Day.*each team.*five minutes.*pre-recorded demo/, /must work live/i,
      /^Checkable output: Final demo video or live build/],
    ['zh', /^检查方法：/, /Demo Day.*每组.*五分钟.*预录演示/, /最终演示需现场可用/,
      /^可检查产出：.*最终演示视频或现场构建/]
  ] as const) {
    await t.test(locale, async () => {
      const article = elements(await renderCoursePage(locale, path), 'article')[0]
      const items = elements(article, 'li').map(textContent)
      const projectCheck = items.find(item => checkLabel.test(item))
      assert.ok(projectCheck, 'the official project check is rendered')
      assert.ok(items.some(item => selfStudyOutput.test(item)), 'self-study still accepts a video or live build')
      assert.match(projectCheck, officialPitch)
      assert.doesNotMatch(projectCheck, liveRequirement)
    })
  }
})

test('same-page links resolve to sanitized IDs including encoded and already-prefixed names', () => {
  for (const id of ['resources', '课程资源', 'section one', '100%', 'user-content-resources', 'location']) {
    for (const fragment of [id, encodeURIComponent(id)]) {
      const document = parser.parse(sanitizeMarkdownHTML(`<a href="#${fragment}">Jump</a><h2 id="${id}">Resources</h2>`))
      const targetId = elements(document, 'h2')[0].properties.id
      const href = elements(document, 'a')[0].properties.href as string
      assert.equal(targetId, `user-content-${id}`, 'DOM clobbering protection must remain enabled')
      assert.equal(decodeURIComponent(href.slice(1)), targetId, `${id}: the link must match the emitted ID`)
    }
  }
})

test('anchor rewriting leaves external, cross-page and unmatched links unchanged', () => {
  const links = ['https://example.org/#resources', '/other#resources', '?edition=2#resources', '#missing', '#', '#%ZZ']
  const document = parser.parse(sanitizeMarkdownHTML('<h2 id="resources">Resources</h2>' + links.map(href => `<a href="${href}">Link</a>`).join('')))
  assert.deepEqual(elements(document, 'a').map(link => link.properties.href), links)
})

test('final course rendering preserves anchors on removed titles and sanitizes their replacement', async () => {
  const markdown = '<h1 id="course-title" onclick="alert(1)">Title</h1>\n\n[Top](#course-title) · [Resources](#resources)\n\n<h2 id="resources">Resources</h2>'
  const html = await markdownToHTML(markdown, undefined, { removeFirstHeading: true })
  const article = elements(renderCourseDocument(html), 'article')[0]
  const anchor = elements(article, 'span')[0]
  assert.deepEqual(anchor.properties, { id: 'user-content-course-title' })
  assert.equal(elements(article, 'h1').length, 0)
  assert.deepEqual(elements(article, 'a').map(link => link.properties.href), ['#user-content-course-title', '#user-content-resources'])
  assert.equal(elements(article, 'h2')[0].properties.id, 'user-content-resources')
})

test('both Docker articles distinguish the writable layer from anonymous volumes', async t => {
  const coursePath = 'essential-tools/Docker'
  for (const [locale, layer, volume, durable] of [
    ['zh', /删除容器.*可写层.*消失/, /docker rm.*默认保留.*匿名卷/, /持久化.*具名卷或绑定挂载/],
    ['en', /files in the container.s writable layer disappear.*container is removed/, /docker rm.*keeps anonymous volumes by default/, /persistent data.*named volume or bind mount/],
  ] as const) {
    await t.test(locale, async () => {
      const { content } = await getCourseContent(coursePath.split('/'), locale)
      const document = parser.parse(await markdownToHTML(content, { locale, coursePath }, { removeFirstHeading: true }))
      const checkpoint = elements(document, 'li').map(textContent).find(item =>
        locale === 'zh' ? item.includes('具名卷') : item.includes('named volume'))
      assert.ok(checkpoint)
      assert.match(checkpoint, layer)
      assert.match(checkpoint, volume)
      assert.match(checkpoint, durable)
    })
  }
})

test('both Scoop tutorials retain all commands, headings and syntax highlighting after sanitization', async () => {
  for (const locale of ['en', 'zh']) {
    const markdown = await readFile(`course-content/${locale}/essential-tools/Scoop.md`, 'utf8')
    const document = parser.parse(await markdownToHTML(markdown))
    const expectedCode = [...markdown.matchAll(/```powershell\n([\s\S]*?)\n```/g)].map(match => match[1])
    const blocks = elements(document, 'pre')
    assert.equal(blocks.length, 3)
    assert.deepEqual(blocks.map(textContent), expectedCode, `${locale}: code blocks must not swallow later content`)
    assert.deepEqual(elements(document, 'h2').map(textContent), [...markdown.matchAll(/^## (.+)$/gm)].map(match => match[1]))
    for (const block of blocks) {
      assert.deepEqual(elements(block, 'code')[0].properties.className, ['hljs', 'language-powershell'])
    }
  }
})

test('the Chinese Scoop tutorial uses the installer parameter in its prose and code', async () => {
  const coursePath = 'essential-tools/Scoop'
  const { content } = await getCourseContent(coursePath.split('/'), 'zh')
  const document = parser.parse(await markdownToHTML(content, { locale: 'zh', coursePath }, { removeFirstHeading: true }))
  assert.doesNotMatch(textContent(document), /--ScoopDir\b/)
  assert.ok(elements(document, 'blockquote').some(quote => elements(quote, 'code').some(code => textContent(code) === '-ScoopDir')))
  const install = elements(document, 'pre').map(textContent).find(block => block.includes('install.ps1'))
  assert.match(install ?? '', /# 执行安装，-ScoopDir 指定 Scoop 安装路径\n\.\\install\.ps1 -ScoopDir 'C:\\Scoop'/)
})

test('both Scoop tutorials tell readers without Git to install it before adding the versions bucket', async t => {
  const coursePath = 'essential-tools/Scoop'
  for (const [locale, prerequisite] of [
    ['zh', /如果尚未安装 Git.*先运行 scoop install git/],
    ['en', /If Git is not installed.*run scoop install git first/],
  ] as const) {
    await t.test(locale, async () => {
      const { content } = await getCourseContent(coursePath.split('/'), locale)
      const document = parser.parse(await markdownToHTML(content, { locale, coursePath }, { removeFirstHeading: true }))
      const blocks = document.children.filter((node): node is Element => node.type === 'element')
      const example = blocks.findIndex(node => node.tagName === 'pre' && textContent(node).includes('scoop bucket add versions'))
      assert.ok(example > 0)
      assert.equal(textContent(blocks[example]).trim(), 'scoop bucket add versions\nscoop install python27')
      const preceding = blocks[example - 1]
      assert.equal(preceding.tagName, 'p')
      assert.match(textContent(preceding), prerequisite)
      assert.ok(elements(preceding, 'code').some(code => textContent(code) === 'scoop install git'))
    })
  }
})

test('both workflow articles link to the official Cubox free-plan limits', async t => {
  const coursePath = 'essential-tools/workflow'
  for (const [locale, pricing] of [['zh', 'https://cubox.pro/pricing/'], ['en', 'https://cubox.cc/pricing/']] as const) {
    await t.test(locale, async () => {
      const { content } = await getCourseContent(coursePath.split('/'), locale)
      const document = parser.parse(await markdownToHTML(content, { locale, coursePath }, { removeFirstHeading: true }))
      const paragraph = elements(document, 'p').find(node => textContent(node).includes('Cubox'))
      assert.ok(paragraph)
      assert.doesNotMatch(textContent(paragraph), /\b100\b/)
      assert.ok(elements(paragraph, 'a').some(link => link.properties.href === pricing), pricing)
    })
  }
})

test('both tools articles keep the HelloGitHub link and explain how to choose a project', async t => {
  const coursePath = 'essential-tools/tools'
  const upstreamDescriptions = {
    zh: '分享 GitHub 上有趣、入门级的开源项目。',
    en: 'Shares interesting and beginner-friendly open-source projects on GitHub.',
  }
  for (const locale of ['zh', 'en'] as const) {
    await t.test(locale, async () => {
      const { content } = await getCourseContent(coursePath.split('/'), locale)
      const document = parser.parse(await markdownToHTML(content, { locale, coursePath }, { removeFirstHeading: true }))
      const item = elements(document, 'li').find(node => elements(node, 'a').some(link =>
        textContent(link) === 'HelloGitHub' && link.properties.href === 'https://hellogithub.com/'))
      assert.ok(item)
      const description = textContent(item)
      assert.ok(!description.includes(upstreamDescriptions[locale]), description)
      assert.match(description, locale === 'zh' ? /README.*运行.*示例/ : /README.*run.*example/)
    })
  }
})

test('safe attributes with spaces, quotes and greater-than signs remain intact', () => {
  const document = parser.parse(sanitizeMarkdownHTML('<p><a href="https://example.org/?a=1&amp;b=2" title="A &quot;quoted&quot; title > example">Resource</a><img src="/image.png" alt="An image description" width="300" height="200" /></p>'))
  const link = elements(document, 'a')[0]
  assert.equal(link.properties.title, 'A "quoted" title > example')
  assert.equal(link.properties.href, 'https://example.org/?a=1&b=2')
  assert.equal(textContent(link), 'Resource')
  assert.equal(elements(document, 'img')[0].properties.alt, 'An image description')
  assert.equal(elements(document, 'img')[0].properties.width, 300)
})

test('code examples keep text that resembles dangerous HTML or event attributes', async () => {
  const example = 'const options = "javascript: data: onclick= expression("; <script>example</script>'
  const document = parser.parse(await markdownToHTML('`' + example + '`'))
  assert.equal(textContent(elements(document, 'code')[0]), example)
  assert.equal(elements(document, 'script').length, 0)
})

test('encoded and control-character dangerous URL schemes are removed from links and images', () => {
  const urls = [
    'javascript:alert(1)', 'java&#x73;cript:alert(1)', '&#106;avascript:alert(1)',
    'JaVaScRiPt:alert(1)', 'java&#x09;script:alert(1)', 'java&#10;script:alert(1)',
    '&#32;javascript:alert(1)', 'vbscript:msgbox(1)', 'data:text/html,example'
  ]
  for (const url of urls) {
    const document = parser.parse(sanitizeMarkdownHTML(`<a href="${url}">Resource</a><img src="${url}" />`))
    assert.equal(elements(document, 'a')[0].properties.href, undefined, url)
    assert.equal(elements(document, 'img')[0].properties.src, undefined, url)
    assert.equal(textContent(document), 'Resource')
  }
})

test('ordinary URLs and relative course links survive filtering', () => {
  for (const url of ['https://example.org/a', 'http://example.org/a', 'mailto:hello@example.org', '//example.org/a', '/zh/course/essential-tools/Scoop', '../CS144.md', '#resources', '?edition=2026']) {
    const document = parser.parse(sanitizeMarkdownHTML(`<a href="${url}">Resource</a>`))
    assert.equal(elements(document, 'a')[0].properties.href, url)
  }
})

test('self-closing elements and embedded active HTML cannot bypass attribute filtering', () => {
  const html = '<img src="/safe.png" onerror="alert(1)" style="position:fixed" />' +
    '<script>alert(2)</script><iframe src="https://example.org"></iframe><style>body{display:none}</style>' +
    '<svg><a href="javascript:alert(3)">SVG link</a></svg><p>Safe text</p>'
  const document = parser.parse(sanitizeMarkdownHTML(html))
  assert.deepEqual(elements(document, 'img')[0].properties, { src: '/safe.png' })
  for (const tag of ['script', 'iframe', 'style', 'svg']) assert.equal(elements(document, tag).length, 0)
  assert.equal(textContent(document), 'Safe text')
})

test('the Markdown rendering entry point sanitizes content before it reaches the client', async () => {
  const document = parser.parse(await markdownToHTML('[Resource](java&#x73;cript:void(0))\n\n<img src="/safe.png" onerror="alert(1)" />'))
  assert.equal(elements(document, 'a')[0].properties.href, undefined)
  assert.equal(elements(document, 'img')[0].properties.onError, undefined)
})

test('malformed course path encodings resolve as missing courses instead of throwing', async () => {
  for (const locale of ['en', 'zh']) {
    for (const segment of ['%', 'bad%', '%ZZ', '%E0%A4%A', '%C0%AF', '%25']) {
      const result = await getCourseContent(['essential-tools', segment], locale)
      assert.equal(result.exists, false, `${locale}/${segment}`)
    }
    assert.equal((await getCourseContent([], locale)).exists, false)
  }
})

test('locale routing rejects encodings that become malformed during URL rewriting', () => {
  for (const prefix of ['', '/en', '/zh']) {
    for (const segment of ['%', '%25', '%2525', '%252525', '%25ZZ', '%ZZ', '%E0%A4%A', '%' + '25'.repeat(12)]) {
      const request = new NextRequest(`https://www.cs61bbeyond.com${prefix}/course/essential-tools/${segment}`)
      assert.equal(middleware(request).status, 400, request.url)
    }
  }
})

test('locale routing preserves valid encoded course paths and query strings', () => {
  for (const prefix of ['', '/zh']) {
    const request = new NextRequest(`https://www.cs61bbeyond.com${prefix}/course/programming-introduction/java/MIT%206.092?from=a%25b`)
    const response = middleware(request)
    assert.equal(response.status, 200)
    const rewrite = new URL(response.headers.get('x-middleware-rewrite') || request.url)
    assert.equal(decodeURIComponent(rewrite.pathname), `${prefix || '/en'}/course/programming-introduction/java/MIT 6.092`)
    assert.equal(rewrite.searchParams.get('from'), 'a%b')
  }
})

test('decoded, encoded and legacy space-containing course paths still load both translations', async () => {
  for (const locale of ['en', 'zh']) {
    for (const filename of ['MIT 6.092', 'MIT%206.092', 'MIT+6.092']) {
      const result = await getCourseContent(['programming-introduction', 'java', filename], locale)
      assert.equal(result.exists, true, `${locale}/${filename}`)
      assert.equal(result.hasEnglishVersion, true)
      assert.equal(result.hasChineseVersion, true)
    }
    assert.equal((await getCourseContent(['essential-tools', 'does-not-exist'], locale)).exists, false)
  }
})

test('invalid path segments cannot resolve files outside the requested course directory', async () => {
  for (const segments of [['..', '..', 'README'], ['%2e%2e', '%2e%2e', 'README'], ['..%2F..%2FREADME'], ['..\\..\\README'], ['essential-tools', 'Scoop%00'], ['essential-tools', '']]) {
    assert.equal((await getCourseContent(segments, 'en')).exists, false, segments.join('/'))
  }
})

test('CS189 Berkeley renders one matching heading and the full study guide plan', async () => {
  const params = { locale: 'en', path: ['machine-learning', 'CS189'] }
  const metadata = await generateMetadata({ params: Promise.resolve(params) })
  assert.ok(metadata.title && typeof metadata.title === 'object' && 'absolute' in metadata.title)
  assert.match(metadata.title.absolute, /CS189 Berkeley/)
  assert.equal(metadata.alternates?.canonical, 'https://www.cs61bbeyond.com/course/machine-learning/CS189')

  const enDocument = await renderCoursePage('en', params.path)
  assert.deepEqual(elements(enDocument, 'h1').map(textContent), ['CS189 Berkeley: Introduction to Machine Learning'])
  const enText = textContent(enDocument)
  for (const section of [
    'Prerequisites and Preparation',
    'Textbooks, Lecture Notes, and Videos',
    'Homework, Exams, and Grading',
    'Project Work',
    'Suggested Practice Project (Self-Study)',
    'Weekly Self-Study Plan',
    '2026-12-17'
  ]) {
    assert.match(enText, new RegExp(section.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')))
  }
  assert.equal((enText.match(/Topic:/g) || []).length, 12)
  assert.equal((enText.match(/Practice:/g) || []).length, 12)
  assert.equal((enText.match(/Checkable output:/g) || []).length, 12)
  const resourceItems = elements(enDocument, 'li').map(textContent)
  const textbook = resourceItems.find(item => item.startsWith('How to use the textbook:')) ?? ''
  const notebooks = resourceItems.find(item => item.startsWith('Lecture slides and notebooks:')) ?? ''
  assert.match(textbook, /when a Fall 2026 lecture page lists a textbook reading/)
  assert.match(notebooks, /the readings and code linked for that lecture when available/)

  const zhDocument = await renderCoursePage('zh', params.path)
  assert.deepEqual(elements(zhDocument, 'h1').map(textContent), ['CS189: Introduction to Machine Learning'])
  const zhText = textContent(zhDocument)
  assert.doesNotMatch(zhText, /Self-study plan and common pitfalls/)
  assert.doesNotMatch(zhText, /CS189 Berkeley/)
})

test('bilingual course pages present version, access, and project advice around distinct reader questions', async t => {
  for (const [course, locale, section, checks] of [
    ['Full-Stack-Deep-Learning', 'zh', 'access', [
      /^自学可以免费/, /2023 年春季.*两天.*LLM/, /机器学习项目.*测试、部署和监控.*2022 年课程/,
      /自学.*不评分.*不发证书/, /同步班.*报名.*证书/, /admin@fullstackdeeplearning\.com/
    ]],
    ['Full-Stack-Deep-Learning', 'en', 'access', [
      /Spring 2023.*two-day/, /2022.*cohort/, /certificate/, /admin@fullstackdeeplearning\.com/
    ]],
    ['CS324', 'zh', 'access', [
      /^从归档自学/, /两项项目的规范/, /没有.*提交入口/, /GPT-3.*token/, /CodaLab.*GPU/
    ]],
    ['CS324', 'en', 'access', [
      /Winter 2021-22/, /first two weeks/, /GPT-3 davinci/, /CodaLab Worksheets/
    ]],
    ['CMU11-667', 'zh', 'project', [
      /检查方法：\s*先看报告里的结论/, /实测.*推测/, /代码或提示/, /课堂展示.*局限/
    ]],
    ['CMU11-667', 'en', 'project', [
      /focused question/, /settings and evaluation data/, /separate observed results from speculation/
    ]],
  ] as const) {
    await t.test(`${locale}/${course}`, async () => {
      const article = elements(await renderCoursePage(locale, ['deep-generative-models', 'large-language-models', course]), 'article')[0]
      const body = elements(article, 'div')[0]
      const headings = section === 'access'
        ? ['Scope, Version, and Access', '范围、版本与访问']
        : ['Assignments and Projects', '作业与项目']
      const start = body.children.findIndex(node => node.type === 'element' && node.tagName === 'h3' && headings.includes(textContent(node)))
      assert.ok(start >= 0, 'expected the section heading in the rendered article')
      const end = body.children.findIndex((node, index) => index > start && node.type === 'element' && /^h[23]$/.test(node.tagName))
      assert.ok(end > start)
      const visible = body.children.slice(start + 1, end).map(textContent).join(' ').replace(/\s+/g, ' ').trim()
      for (const check of checks) assert.match(visible, check)
    })
  }
})

test('CMU11-711 renders the official A4 submission after the poster session', async t => {
  for (const [locale, label, submission] of [
    ['en', 'Steps and output:', /poster.*December 2 or 4, 2025.*After the poster session.*A4.*ZIP.*code.*report\.pdf.*github\.txt.*repository.*teaching assistants.*Canvas.*December 9/],
    ['zh', '步骤与产出：', /2025 年 12 月 2 日或 4 日.*海报.*展示之后.*12 月 9 日.*作业 4.*ZIP.*Canvas.*代码.*report\.pdf.*助教.*GitHub 仓库.*github\.txt/],
  ] as const) {
    await t.test(locale, async () => {
      const article = elements(await renderCoursePage(locale, ['deep-generative-models', 'large-language-models', 'CMU11-711']), 'article')[0]
      const steps = elements(article, 'li').map(textContent).find(item => item.startsWith(label)) ?? ''
      assert.match(steps, submission)
    })
  }
})

test('CMU11-711 renders the official A3.2 baseline reproduction criteria', async t => {
  for (const [locale, label, reproduction, incorrect] of [
    ['en', 'Check:', /Assignment 3\.2.*original paper.*alongside.*reproduced results.*discuss.*differences.*possible explanations.*substantial.*analyze.*failure cases/, /match or exceed/],
    ['zh', '检查方法：', /作业 3\.2.*并列.*原论文.*实测结果.*讨论差异.*显著偏差.*可能原因.*分析.*失败样例/, /追平或超过/],
  ] as const) {
    await t.test(locale, async () => {
      const article = elements(await renderCoursePage(locale, ['deep-generative-models', 'large-language-models', 'CMU11-711']), 'article')[0]
      const check = elements(article, 'li').map(textContent).find(item => item.startsWith(label)) ?? ''
      assert.match(check, reproduction)
      assert.doesNotMatch(check, incorrect)
    })
  }
})

test('Chinese course pages reorganize project advice around different reader questions', async t => {
  const cases = [
    [['deep-generative-models', 'CMU10423'], [/三人组队后，先把真实生成建模问题/, /最终报告保留数据、评估流程与可复现代码/]],
    [['deep-generative-models', 'CMU15-779'], [/先用一页提案把与机器学习或大语言模型执行相关的系统问题说清/]],
    [['deep-generative-models', 'CS294-158'], [/先在一页提案里写清目标/]],
    [['deep-generative-models', 'MIT6.S184'], [/实验 1 练 ODE 与 SDE/]],
    [['deep-generative-models', 'MIT6.S978'], [/先读近期生成模型论文，把题目收窄/, /研讨课展示要在限定时间内交代问题、方法和结果.*博客则面向一般技术读者/]],
    [['deep-generative-models', 'large-language-models', 'CMU11-711'], [/最终项目按新颖性、技术深度、证据和分析评分/]],
    [['deep-generative-models', 'large-language-models', 'CMU11-868'], [/先凑齐 2–3 人小组.*9 月 30 日前的提案/]],
    [['deep-generative-models', 'large-language-models', 'CS224G'], [/先组队并定下一个聚焦的 LLM 应用/]],
    [['deep-generative-models', 'large-language-models', 'CS324'], [/以 1–2 人小组完成：先在 ANLI 上设计提示评测 GPT-3/, /随结果记下/]],
    [['deep-generative-models', 'large-language-models', 'HuggingFace-LLM-Course'], [/用 Trainer 或 SFTTrainer 试 LoRA/]],
    [['large-language-models', 'CMU11-664'], [/作业部分先从解码与元解码实现做起/]],
    [['large-language-models', 'CMU11-777'], [/种子方向包括视觉问答与校准.*也可自选题目/]],
    [['large-language-models', 'ETH-LLM'], [/三次作业分别交付：理论作业要有完整推导和排版证明/]],
    [['large-language-models', 'PKU-LLM-Alignment'], [/作业 1 的产出包括 BPE 实现与测试/]],
    [['large-language-models', 'Tsinghua-LLM-From-Scratch'], [/期末项目用基线和对照实验界定结论.*作业检查按交付物看/]],
  ] as const
  for (const [path, checks] of cases) {
    await t.test(path.join('/'), async () => {
      const article = elements(await renderCoursePage('zh', [...path]), 'article')[0]
      const body = elements(article, 'div')[0]
      const start = body.children.findIndex(node => node.type === 'element' && node.tagName === 'h3' && textContent(node) === '作业与项目')
      assert.ok(start >= 0, 'expected the assignments and projects heading')
      const end = body.children.findIndex((node, index) => index > start && node.type === 'element' && /^h[23]$/.test(node.tagName))
      assert.ok(end > start)
      const visible = body.children.slice(start + 1, end).map(textContent).join(' ').replace(/\s+/g, ' ').trim()
      for (const check of checks) assert.match(visible, check)
    })
  }
})
