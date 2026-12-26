// Last commit date of every file, read once per build. Needs full git history (not a shallow clone).
import { execFileSync } from 'node:child_process'

let dates
function load() {
  const map = new Map()
  try {
    const git = (...args) =>
      execFileSync('git', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })
    if (git('rev-parse', '--is-shallow-repository').trim() === 'true')
      console.warn('[git-dates] shallow clone: dates may be wrong')
    let date
    // Newest commit first, so the first date seen for a file wins.
    for (const line of git(
      '-c',
      'core.quotepath=false',
      'log',
      '--format=#%cI',
      '--name-only',
      '--relative',
    ).split('\n')) {
      if (line.startsWith('#')) date = new Date(line.slice(1))
      else if (line && !map.has(line)) map.set(line, date)
    }
  } catch {
    console.warn('[git-dates] git history unavailable')
  }
  return map
}

/** @param {string | undefined} file path relative to the project root @returns {Date | undefined} */
export const gitDate = (file) => {
  if (!file) return undefined
  dates ??= load()
  return dates.get(file.replace(/\\/g, '/'))
}
