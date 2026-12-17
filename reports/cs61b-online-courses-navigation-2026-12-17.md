# CS61B homepage title and contextual internal links (2026-12-17)

Base: `b631ce9315e1105b39ad84511b93646f524cb6a1`
Feature commits at verification time: `e2a5afe77fe1aa2213d5778e1b43379b6810a61c`, `70c1671b134bfe86c371483545a0864e33df4db9`

## Homepage titles

| Locale | Field | Before | After |
| --- | --- | --- | --- |
| en | `home.metadata.title` | `CS61B & Beyond \| Free Computer Science Courses and Learning Paths` | `Online CS Courses \| Computer Science Learning Paths` |
| en | `home.hero.title` | `CS61B & Beyond` | `Online CS Courses` |
| zh | `home.metadata.title` | `CS61B & Beyond - 免费计算机科学课程与学习路径` | `在线计算机科学课程 \| 学习路径与课程推荐` |
| zh | `home.hero.title` | `CS61B & Beyond` | `在线计算机科学课程` |

Rendered HTML checks (2026-12-17): `/` returns 200 with title `Online CS Courses | Computer Science Learning Paths` and one H1 `Online CS Courses`; `/zh` returns 200 with title `在线计算机科学课程 | 学习路径与课程推荐` and one H1 `在线计算机科学课程`. Neither title nor H1 contains `CS61B`, the withdrawn English phrase, or a leftover emphasis separator (`&`). The CS61B course page keeps its title, `FAQPage` data/FAQ section and canonical URL in both locales.

## Added internal links (verified 2026-12-17)

| Category | Source page | Source file | Anchor text | Target | Check |
| --- | --- | --- | --- | --- | --- |
| Related course | `/course/programming-introduction/python/CS61A` | `course-content/en/programming-introduction/python/CS61A.md` | `CS61B` | `/course/data-structures-algorithms/CS61B` | 200, body link present |
| Related course | `/zh/course/programming-introduction/python/CS61A` | `course-content/zh/programming-introduction/python/CS61A.md` | `CS61B` | `/zh/course/data-structures-algorithms/CS61B` | 200, body link present |
| Related course | `/course/computer-architecture/CS61C` | `course-content/en/computer-architecture/CS61C.md` | `CS61B` | `/course/data-structures-algorithms/CS61B` | 200, body link present |
| Related course | `/zh/course/computer-architecture/CS61C` | `course-content/zh/computer-architecture/CS61C.md` | `CS61B` | `/zh/course/data-structures-algorithms/CS61B` | 200, body link present |
| University | `/universities/uc-berkeley` | `src/app/[locale]/universities/[university]/page.tsx` | `CS61B: Data Structures and Algorithms` | `/course/data-structures-algorithms/CS61B` | 200, body link present |
| University | `/zh/universities/uc-berkeley` | `src/app/[locale]/universities/[university]/page.tsx` | `CS61B 数据结构与算法` | `/zh/course/data-structures-algorithms/CS61B` | 200, body link present |
| Category | `/courses/data-structures-algorithms` | `src/app/[locale]/courses/[...category]/page.tsx` | `CS61B: Data Structures and Algorithms` | `/course/data-structures-algorithms/CS61B` | 200, body link present |
| Category | `/zh/courses/data-structures-algorithms` | `src/app/[locale]/courses/[...category]/page.tsx` | `CS61B 数据结构与算法` | `/zh/course/data-structures-algorithms/CS61B` | 200, body link present |

Target course pages `/course/data-structures-algorithms/CS61B` and `/zh/course/data-structures-algorithms/CS61B` both returned 200.

Non-target checks: the new university paragraph did not render on `/universities/mit`, `/zh/universities/mit`, `/universities/stanford`, or `/zh/universities/stanford`; the new category paragraph did not render on `/courses/machine-learning`, `/zh/courses/machine-learning`, `/courses/programming-introduction`, or `/zh/courses/programming-introduction`. Built HTML scan confirmed each new paragraph appears only on its target page.

## Verification recorded

- `npm run test:seo`: 174 tests passed, 0 failed (includes new title/link regression tests in `tests/seo-home-links.test.tsx`).
- `npm run test:analytics`, `npm run test:admin`, `npm run test:gaps`, `npm run test:ui`: all passed (exit code 0).
- `npx tsc --noEmit`: passed.
- `npm run lint`: passed.
- `npm run build`: passed.
- `npm run build:cf`: passed.
- OpenNext worker preview HTTP checks: all listed source and target URLs returned 200; link presence and non-target checks passed.
- Internal requirements were not referenced by any tracked public file and did not appear in server/static build output; Next output tracing remains limited to `./course-content/**/*`.

## Pending post-deployment validation

Search Console validation (query `cs61b`, page breakdown, date, observation window, URL, impressions; pass only if the target course page has impressions > 0 and no other URL has impressions) requires post-deployment recrawl and an authorized site owner. Not performed in this change.
