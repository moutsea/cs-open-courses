import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { cp, mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { test } from 'node:test'

const projectRoot = process.cwd()
const tsxBinary = path.join(projectRoot, 'node_modules', '.bin', 'tsx')
const seoScript = path.join(projectRoot, 'scripts', 'generate-course-seo-data.ts')
const T1 = '2026-01-01T00:00:00Z'
const T2 = '2026-01-02T00:00:00Z'
const T3 = '2026-01-03T00:00:00Z'
const T4 = '2026-01-04T00:00:00Z'
const T5 = '2026-01-05T00:00:00Z'
const T6 = '2026-01-06T00:00:00Z'
const A_EN = '# Course A\n\n## Overview\n\nAlpha.\n'
const A2_EN = '# Course A\n\n## Overview\n\nAlpha revised.\n'
const A_ZH = '# 课程 A\n\n## 概述\n\n中文内容。\n'
const B_EN = '# Course B\n\n## Overview\n\nBeta.\n'
const B2_EN = '# Course B\n\n## Overview\n\nBeta revised.\n'
const B3_EN = '# Course B\n\n## Overview\n\nBeta uncommitted.\n'
const C_EN = '# Course C\n\n## Overview\n\nGamma.\n'

const iso = (date: string) => new Date(date).toISOString()
const sha256 = (text: string) => createHash('sha256').update(text).digest('hex')
const revisionsPath = (root: string) => path.join(root, 'src', 'data', 'generated', 'course-revisions.json')

function runGit(root: string, args: string[], env: NodeJS.ProcessEnv = process.env) {
  return execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], env }).trim()
}

async function writeFixtureFile(root: string, file: string, text: string) {
  await mkdir(path.dirname(path.join(root, file)), { recursive: true })
  await writeFile(path.join(root, file), text)
}

function commitFixture(root: string, message: string, date: string, files: string[]) {
  runGit(root, ['add', '--', ...files])
  runGit(root, ['commit', '-m', message], { ...process.env, GIT_AUTHOR_DATE: date, GIT_COMMITTER_DATE: date })
}

function generateSeo(root: string) {
  execFileSync(tsxBinary, [seoScript], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] })
}

async function readRevisions(root: string) {
  return JSON.parse(await readFile(revisionsPath(root), 'utf8')) as Record<string, { hash: string; lastModified?: string }>
}

async function createSeoFixture() {
  const directory = await mkdtemp(path.join(tmpdir(), 'course-seo-test-'))
  const repo = path.join(directory, 'repo')
  await mkdir(repo)
  runGit(repo, ['init', '-b', 'main'])
  runGit(repo, ['config', 'user.name', 'SEO Test'])
  runGit(repo, ['config', 'user.email', 'seo@example.invalid'])
  runGit(repo, ['config', 'commit.gpgsign', 'false'])
  await writeFixtureFile(repo, 'course-content/en/example/a.md', A_EN)
  await writeFixtureFile(repo, 'course-content/zh/example/a.md', A_ZH)
  await writeFixtureFile(repo, 'src/data/generated/course-revisions.json', '{}\n')
  commitFixture(repo, 'Add course A', T1, ['.'])
  await writeFixtureFile(repo, 'course-content/en/example/b.md', B_EN)
  commitFixture(repo, 'Add course B', T2, ['course-content/en/example/b.md'])
  await writeFixtureFile(repo, 'course-content/notes.txt', 'unrelated\n')
  commitFixture(repo, 'Update unrelated course note', T3, ['course-content/notes.txt'])
  return { directory, repo }
}

async function cloneShallow(directory: string, repo: string) {
  const shallow = path.join(directory, 'shallow')
  execFileSync('git', ['clone', '--quiet', '--depth', '1', `file://${repo}`, shallow], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] })
  assert.equal(runGit(shallow, ['rev-parse', '--is-shallow-repository']), 'true')
  return shallow
}

async function copyWithoutGit(repo: string, target: string) {
  await cp(repo, target, { recursive: true, filter: source => path.basename(source) !== '.git' })
  return target
}

test('course SEO revisions keep matched dates across full, shallow and git-less builds', async () => {
  const { directory, repo } = await createSeoFixture()
  try {
    generateSeo(repo)
    const fullText = await readFile(revisionsPath(repo), 'utf8')
    const full = await readRevisions(repo)
    assert.equal(full['en/example/a.md'].lastModified, iso(T1))
    assert.equal(full['zh/example/a.md'].lastModified, iso(T1))
    assert.equal(full['en/example/b.md'].lastModified, iso(T2))

    generateSeo(repo)
    assert.equal(await readFile(revisionsPath(repo), 'utf8'), fullText)

    const shallow = await cloneShallow(directory, repo)
    await writeFile(revisionsPath(shallow), fullText)
    generateSeo(shallow)
    assert.deepEqual(await readRevisions(shallow), full)

    const noGit = await copyWithoutGit(repo, path.join(directory, 'no-git'))
    generateSeo(noGit)
    assert.deepEqual(await readRevisions(noGit), full)
  } finally {
    await rm(directory, { recursive: true, force: true })
  }
})

test('course SEO revisions preserve squash dates and follow committed or uncommitted edits', async () => {
  const { directory, repo } = await createSeoFixture()
  try {
    generateSeo(repo)
    runGit(repo, ['checkout', '-q', '-b', 'feature'])
    await writeFixtureFile(repo, 'course-content/en/example/a.md', A2_EN)
    commitFixture(repo, 'Revise A', T4, ['course-content/en/example/a.md'])
    generateSeo(repo)
    const feature = await readRevisions(repo)
    assert.equal(feature['en/example/a.md'].lastModified, iso(T4))

    runGit(repo, ['checkout', '--', 'src/data/generated/course-revisions.json'])
    runGit(repo, ['checkout', '-q', 'main'])
    await writeFixtureFile(repo, 'course-content/en/example/a.md', A2_EN)
    commitFixture(repo, 'Squash revise A', T5, ['course-content/en/example/a.md'])
    await writeFile(revisionsPath(repo), `${JSON.stringify(feature, null, 2)}\n`)
    generateSeo(repo)
    const afterSquashText = await readFile(revisionsPath(repo), 'utf8')
    const afterSquash = await readRevisions(repo)
    assert.equal(afterSquash['en/example/a.md'].lastModified, iso(T4))
    assert.equal(afterSquash['en/example/b.md'].lastModified, iso(T2))
    assert.equal(afterSquash['zh/example/a.md'].lastModified, iso(T1))
    generateSeo(repo)
    assert.equal(await readFile(revisionsPath(repo), 'utf8'), afterSquashText)

    await writeFixtureFile(repo, 'course-content/en/example/b.md', B2_EN)
    commitFixture(repo, 'Revise B', T6, ['course-content/en/example/b.md'])
    generateSeo(repo)
    const afterEdit = await readRevisions(repo)
    assert.equal(afterEdit['en/example/b.md'].lastModified, iso(T6))
    assert.equal(afterEdit['en/example/a.md'].lastModified, iso(T4))
    assert.equal(afterEdit['zh/example/a.md'].lastModified, iso(T1))

    await writeFixtureFile(repo, 'course-content/en/example/b.md', B3_EN)
    generateSeo(repo)
    const dirtyText = await readFile(revisionsPath(repo), 'utf8')
    const dirty = await readRevisions(repo)
    assert.equal(dirty['en/example/b.md'].hash, sha256(B3_EN))
    assert.equal('lastModified' in dirty['en/example/b.md'], false)
    assert.equal(dirty['en/example/a.md'].lastModified, iso(T4))
    generateSeo(repo)
    assert.equal(await readFile(revisionsPath(repo), 'utf8'), dirtyText)
  } finally {
    await rm(directory, { recursive: true, force: true })
  }
})

test('course SEO revisions omit dates when history is unreliable or the manifest does not match', async () => {
  const { directory, repo } = await createSeoFixture()
  try {
    generateSeo(repo)
    const full = await readRevisions(repo)
    const shallow = await cloneShallow(directory, repo)

    await writeFixtureFile(repo, 'course-content/en/example/c.md', C_EN)
    generateSeo(repo)
    const withUntracked = await readRevisions(repo)
    assert.equal(withUntracked['en/example/c.md'].hash, sha256(C_EN))
    assert.equal('lastModified' in withUntracked['en/example/c.md'], false)
    assert.equal(withUntracked['en/example/a.md'].lastModified, iso(T1))

    const noGit = await copyWithoutGit(repo, path.join(directory, 'no-git'))
    const crafted = {
      'en/example/a.md': full['en/example/a.md'],
      'zh/example/a.md': { ...full['zh/example/a.md'], hash: '0'.repeat(64) },
      'en/example/b.md': { ...full['en/example/b.md'], lastModified: 'not-a-date' }
    }
    for (const root of [shallow, noGit]) {
      await writeFile(revisionsPath(root), `${JSON.stringify(crafted, null, 2)}\n`)
      await writeFixtureFile(root, 'course-content/en/example/c.md', C_EN)
      generateSeo(root)
      const revisions = await readRevisions(root)
      assert.equal(revisions['en/example/a.md'].lastModified, iso(T1))
      assert.equal(revisions['zh/example/a.md'].hash, full['zh/example/a.md'].hash)
      assert.equal('lastModified' in revisions['zh/example/a.md'], false)
      assert.equal(revisions['en/example/b.md'].hash, full['en/example/b.md'].hash)
      assert.equal('lastModified' in revisions['en/example/b.md'], false)
      assert.equal(revisions['en/example/c.md'].hash, sha256(C_EN))
      assert.equal('lastModified' in revisions['en/example/c.md'], false)
      assert.ok(Object.values(revisions).every(revision => revision.lastModified !== iso(T3)))
    }
  } finally {
    await rm(directory, { recursive: true, force: true })
  }
})

test('course workflow commits generated updates, ignores unrelated changes and safely skips empty commits', async () => {
  const workflow = await readFile('.github/workflows/auto-update-courses.yml', 'utf8')
  const step = workflow.slice(workflow.indexOf('      - name: Commit approved updates'))
  assert.ok(step.includes('if: ${{ !inputs.shadow_mode }}'), 'Shadow runs must not publish build changes')
  const script = step.split('        run: |\n')[1].split('\n').map(line => line.replace(/^          /, '')).join('\n')
  const directory = await mkdtemp(path.join(tmpdir(), 'course-workflow-test-'))
  const checkout = path.join(directory, 'checkout')
  const remote = path.join(directory, 'remote.git')
  await mkdir(checkout)
  const git = (...args: string[]) => execFileSync('git', args, { cwd: checkout, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim()
  const put = async (file: string, text: string) => {
    await mkdir(path.dirname(path.join(checkout, file)), { recursive: true })
    await writeFile(path.join(checkout, file), text)
  }
  const run = () => execFileSync('bash', ['-e', '-c', script], { cwd: checkout, encoding: 'utf8', env: { ...process.env, GITHUB_REF_NAME: 'main' }, stdio: ['ignore', 'pipe', 'pipe'] })
  try {
    git('init', '-b', 'main')
    git('config', 'user.name', 'Review Test')
    git('config', 'user.email', 'review@example.invalid')
    git('init', '--bare', remote)
    git('remote', 'add', 'origin', remote)
    await put('automation/course-feed-state.json', '{}\n')
    await put('course-content/en/example.md', '# Example\n')
    await put('src/data/generated/course-revisions.json', '{}\n')
    git('add', '.')
    git('commit', '-m', 'Initial fixture')
    const firstCommit = git('rev-parse', 'HEAD')
    assert.match(run(), /No approved course updates/)
    assert.equal(git('rev-parse', 'HEAD'), firstCommit)

    await put('src/data/generated/course-revisions.json', '{"changed":true}\n')
    await put('src/data/generated/catalog-routes.json', '{"new":true}\n')
    await put('unrelated.txt', 'Do not include this file\n')
    run()
    assert.notEqual(git('rev-parse', 'HEAD'), firstCommit)
    assert.deepEqual(git('diff-tree', '--no-commit-id', '--name-only', '-r', 'HEAD').split('\n'), [
      'src/data/generated/catalog-routes.json', 'src/data/generated/course-revisions.json'
    ])
    assert.equal(git('--git-dir', remote, 'rev-parse', 'main'), git('rev-parse', 'HEAD'))
    const generatedCommit = git('rev-parse', 'HEAD')
    assert.match(run(), /No approved course updates/)
    assert.equal(git('rev-parse', 'HEAD'), generatedCommit)

    await put('course-content/en/new-course.md', '# New Course\n')
    await put('src/data/generated/course-search-index.json', '[]\n')
    run()
    assert.deepEqual(git('diff-tree', '--no-commit-id', '--name-only', '-r', 'HEAD').split('\n'), [
      'course-content/en/new-course.md', 'src/data/generated/course-search-index.json'
    ])
    assert.equal(git('status', '--short'), '?? unrelated.txt')
  } finally {
    await rm(directory, { recursive: true, force: true })
  }
})
