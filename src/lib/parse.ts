import { listZip, readEntry } from './zip'

// Reads Meta's "Export your information" files (JSON or HTML) and compares
// the two lists. Usernames are lowercased: Instagram handles are case-insensitive.

export type Kind = 'following' | 'followers'

export interface Results {
  notFollowingBack: string[]
  fans: string[]
  mutuals: string[]
  following: number
  followers: number
}

const HREF_RE = /instagram\.com\/(?:_u\/)?([A-Za-z0-9._]+)/g

/** Which list a file holds, judged by its base name; null for anything else. */
export function kindOf(path: string): Kind | null {
  const base = path.split('/').pop()?.toLowerCase() ?? ''
  if (/^following\.(json|html)$/.test(base)) return 'following'
  if (/^followers(_\d+)?\.(json|html)$/.test(base)) return 'followers'
  return null
}

interface Entry {
  title?: string
  string_list_data?: { value?: string; href?: string }[]
}

function usernameOf(entry: Entry): string | null {
  const title = entry.title?.trim()
  if (title) return title
  const first = entry.string_list_data?.[0]
  const value = first?.value?.trim()
  if (value) return value
  const m = first?.href?.match(/instagram\.com\/(?:_u\/)?([^/?#]+)/)
  return m ? m[1] : null
}

/** following.json is {"relationships_following": [...]}; followers_N.json is a bare array. */
export function usernamesFromJson(text: string): string[] {
  const data: unknown = JSON.parse(text)
  let list: unknown[] = []
  if (Array.isArray(data)) list = data
  else if (data && typeof data === 'object') {
    list = (Object.values(data).find(Array.isArray) as unknown[] | undefined) ?? []
  }
  const users: string[] = []
  for (const entry of list) {
    if (entry && typeof entry === 'object') {
      const u = usernameOf(entry as Entry)
      if (u) users.push(u.toLowerCase())
    }
  }
  return users
}

/** The HTML export links every account to its profile; collect those links. */
export function usernamesFromHtml(text: string): string[] {
  return [...text.matchAll(HREF_RE)].map((m) => m[1].toLowerCase())
}

export function usernamesFrom(path: string, text: string): string[] {
  return path.toLowerCase().endsWith('.html') ? usernamesFromHtml(text) : usernamesFromJson(text)
}

export function analyze(followers: Set<string>, following: Set<string>): Results {
  const sort = (a: string[]) => a.sort((x, y) => x.localeCompare(y))
  return {
    notFollowingBack: sort([...following].filter((u) => !followers.has(u))),
    fans: sort([...followers].filter((u) => !following.has(u))),
    mutuals: sort([...followers].filter((u) => following.has(u))),
    following: following.size,
    followers: followers.size,
  }
}

export class ExportError extends Error {}

/** Accepts the export ZIP(s) and/or loose JSON/HTML files. */
export async function readExport(files: File[]): Promise<Results> {
  const sets: Record<Kind, Set<string>> = { following: new Set(), followers: new Set() }
  const found: Record<Kind, boolean> = { following: false, followers: false }

  const add = (path: string, text: string) => {
    const kind = kindOf(path)
    if (!kind) return
    found[kind] = true
    for (const u of usernamesFrom(path, text)) sets[kind].add(u)
  }

  for (const file of files) {
    if (file.name.toLowerCase().endsWith('.zip')) {
      let entries
      try {
        entries = await listZip(file)
      } catch {
        throw new ExportError(`${file.name} couldn't be opened as a ZIP. Try downloading it again from Instagram.`)
      }
      for (const entry of entries) {
        if (kindOf(entry.name)) add(entry.name, await readEntry(file, entry))
      }
    } else {
      try {
        add(file.name, await file.text())
      } catch {
        throw new ExportError(`${file.name} isn't a readable Instagram export file.`)
      }
    }
  }

  if (!found.following && !found.followers) {
    throw new ExportError(
      "That file doesn't contain your followers or following lists. When you create the export, tick \"Followers and following\" (step 4).",
    )
  }
  if (!found.following) throw new ExportError('Found your followers but not following.json. Add that file too.')
  if (!found.followers) throw new ExportError('Found following.json but no followers_1.json. Add that file too.')

  return analyze(sets.followers, sets.following)
}

export function toCsv(r: Results): string {
  const rows = [
    ...r.notFollowingBack.map((u) => `${u},not following you back`),
    ...r.fans.map((u) => `${u},you don't follow back`),
    ...r.mutuals.map((u) => `${u},mutual`),
  ]
  return ['username,category', ...rows].join('\n') + '\n'
}
