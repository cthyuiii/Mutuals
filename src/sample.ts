import { analyze, type Results } from './lib/parse'

// Made-up accounts for the "Try sample data" button. Not real people.
const first = ['mara', 'theo', 'juno', 'ravi', 'lena', 'kofi', 'iris', 'nico', 'sana', 'otto', 'ada', 'felix', 'yuki', 'rosa', 'ezra']
const last = ['.draws', '_runs', '.bakes', '.films', '_climbs', '.studio', '.eats', '_travels', '.reads', '.jpg', '_music', '.plants']

export function sampleResults(): Results {
  const names = first.flatMap((f) => last.map((l) => f + l)) // 180 handles
  const following = new Set(names.filter((_, i) => i % 5 !== 0 && i < 150))
  const followers = new Set(names.filter((_, i) => i % 7 !== 3 && i > 20))
  return analyze(followers, following)
}
