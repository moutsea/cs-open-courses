import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { getCategoriesForLocale } from '../src/lib/getServerData'
import { getUniversityKey, getUniversityCourses } from '../src/lib/universityUtils'
import { universities } from '../src/components/UniversitiesData'

interface Revision { hash: string; lastModified?: string }

function normalizeRevisionDate(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined
  const timestamp = Date.parse(value)
  return Number.isFinite(timestamp) && timestamp > 0 ? new Date(timestamp).toISOString() : undefined
}

function nonEmptyLines(output: string): string[] {
  return output.split('\n').filter(line => line.length > 0)
}

async function main() {
  const directory = path.join(process.cwd(), 'src/data/generated')
  await mkdir(directory, { recursive: true })
  let previous: Record<string, Revision> = {}
  try { previous = JSON.parse(await readFile(path.join(directory, 'course-revisions.json'), 'utf8')) } catch { /* First build. */ }

  const dates = new Map<string, string>()
  const dirtyFiles = new Set<string>()
  const trackedFiles = new Set<string>()
  let hasTrustedHistory = false
  try {
    const shallow = execFileSync('git', ['rev-parse', '--is-shallow-repository'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim() === 'true'
    if (shallow) {
      console.warn('Shallow Git history; retaining only content-matched revision dates.')
    } else {
      const log = execFileSync('git', ['-c', 'core.quotepath=false', 'log', '--format=@@%cI', '--name-only', '--no-renames', '--', 'course-content'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 16 * 1024 * 1024 })
      let date = ''
      for (const line of log.split('\n')) {
        if (line.startsWith('@@')) date = line.slice(2)
        else if (line.startsWith('course-content/') && !dates.has(line)) dates.set(line, date)
      }
      for (const file of nonEmptyLines(execFileSync('git', ['-c', 'core.quotepath=false', 'diff', '--name-only', 'HEAD', '--', 'course-content'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }))) dirtyFiles.add(file)
      for (const file of nonEmptyLines(execFileSync('git', ['-c', 'core.quotepath=false', 'ls-files', '--', 'course-content'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }))) trackedFiles.add(file)
      hasTrustedHistory = true
    }
  } catch {
    console.warn('Git history unavailable; retaining only content-matched revision dates.')
  }

  const revisions: Record<string, Revision> = {}
  const routes: Record<string, { categories: Record<string, string[]>; universities: string[] }> = {}
  for (const locale of ['en', 'zh']) {
    const categories = await getCategoriesForLocale(locale)
    if (!categories.length) throw new Error(`No categories found for ${locale}`)
    const courses = categories.flatMap(category => category.courses)
    routes[locale] = {
      categories: Object.fromEntries(categories.map(category => [category.slug, category.subcategories.map(subcategory => subcategory.slug)])),
      universities: universities.flatMap(university => {
        const key = getUniversityKey(university.name)
        return key && getUniversityCourses(courses, key).length ? [key] : []
      })
    }
    for (const course of courses) {
      const hash = createHash('sha256').update(course.content).digest('hex')
      const file = `course-content/${course.path}`
      const previousRevision = previous[course.path]
      // A hash-matched manifest date describes this exact content, so unrelated
      // commits, squash merges and repeat builds must not rewrite it.
      const matchedDate = previousRevision?.hash === hash ? normalizeRevisionDate(previousRevision.lastModified) : undefined
      // Missing, stale or invalid manifest dates fall back only to per-file
      // history that is complete and committed. Never substitute build time or
      // filesystem mtime for a content revision.
      const historyDate = hasTrustedHistory && trackedFiles.has(file) && !dirtyFiles.has(file)
        ? normalizeRevisionDate(dates.get(file))
        : undefined
      const lastModified = matchedDate ?? historyDate
      revisions[course.path] = { hash, ...(lastModified ? { lastModified } : {}) }
    }
  }
  await writeFile(path.join(directory, 'course-revisions.json'), `${JSON.stringify(revisions, null, 2)}\n`)
  await writeFile(path.join(directory, 'catalog-routes.json'), `${JSON.stringify(routes, null, 2)}\n`)
  console.log(`Generated SEO routes and ${Object.keys(revisions).length} course revisions`)
}

main().catch(error => { console.error(error); process.exitCode = 1 })
