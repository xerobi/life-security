// Authors per file from git history, ranked by lines changed. GitHub logins are looked up once per email.
import { execFileSync } from 'node:child_process'
export const REPO = 'xerobi/life-security'
export const BRANCH = 'main'
let files
const users = new Map()

function load() {
  const map = new Map()
  try {
    const out = execFileSync(
      'git',
      [
        '-c',
        'core.quotepath=false',
        'log',
        '--no-merges',
        '--no-renames',
        '--numstat',
        '--relative',
        '--format=#%H%x09%aN%x09%aE',
      ],
      { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 },
    )
    let commit
    for (const line of out.split('\n')) {
      if (line.startsWith('#')) {
        const [sha, name, email] = line.slice(1).split('\t')
        commit = { sha, name, email }
      } else if (line && !commit.name.includes('[bot]')) {
        const [add, del, file] = line.split('\t')
        const authors = map.get(file) ?? new Map()
        const a = authors.get(commit.email) ?? { ...commit, score: 0 }
        a.score += (Number(add) || 0) + (Number(del) || 0)
        map.set(file, authors.set(commit.email, a))
      }
    }
  } catch {
    console.warn('[contributors] git history unavailable')
  }
  return map
}

async function lookup({ sha, name, email }) {
  let login = email.match(/^(?:\d+\+)?([^@]+)@users\.noreply\.github\.com$/)?.[1]
  if (!login) {
    try {
      const token = process.env.GITHUB_TOKEN
      const res = await fetch(`https://api.github.com/repos/${REPO}/commits/${sha}`, {
        headers: token ? { authorization: `Bearer ${token}` } : {},
        signal: AbortSignal.timeout(5000),
      })
      if (res.ok) login = (await res.json()).author?.login
      else console.warn(`[contributors] GitHub ${res.status} for ${name}`)
    } catch {}
  }
  return {
    name,
    url: login && `https://github.com/${login}`,
    avatar: login && `https://github.com/${login}.png?size=64`,
  }
}

/** @param {string} file @returns {Promise<{name:string,url?:string,avatar?:string}[]>} */
export async function contributors(file) {
  files ??= load()
  const authors = [...(files.get(file.replace(/\\/g, '/'))?.values() ?? [])].sort(
    (a, b) => b.score - a.score,
  )
  return Promise.all(
    authors.map((a) => {
      if (!users.has(a.email)) users.set(a.email, lookup(a))
      return users.get(a.email)
    }),
  )
}
