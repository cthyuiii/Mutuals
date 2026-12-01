import type { CSSProperties } from 'react'
import type { Results } from './lib/parse'
import { layout, type Circle } from './lib/venn'

export type Region = 'notFollowingBack' | 'mutuals' | 'fans'

const W = 400
const H = 280

// Circles are unit circles moved by CSS transform so they glide into place.
const place = (c: Circle): CSSProperties => ({ transform: `translate(${c.cx}px, ${c.cy}px) scale(${Math.max(c.r, 0.001)})` })

interface Props {
  results: Results | null
  selected: Region
  onSelect: (r: Region) => void
}

export function Venn({ results, selected, onSelect }: Props) {
  const empty = !results
  const { a, b } = empty
    ? layout(1, 1, 0.3, W, H, 24)
    : layout(results.following, results.followers, results.mutuals.length, W, H)

  // Horizontal extent of each region, used to decide whether its count fits inside.
  const spans: Record<Region, [number, number]> = {
    notFollowingBack: [a.cx - a.r, Math.min(a.cx + a.r, b.cx - b.r)],
    mutuals: [Math.max(a.cx - a.r, b.cx - b.r), Math.min(a.cx + a.r, b.cx + b.r)],
    fans: [Math.max(a.cx + a.r, b.cx - b.r), b.cx + b.r],
  }

  // Regions always use the full logo colours; selection is an ink outline, so it never relies on hue.
  const fill = (r: Region) => (empty ? 'none' : `var(--${r})`)
  const pick = (r: Region) => (empty ? undefined : () => onSelect(r))

  return (
    <svg className={`venn${empty ? ' is-empty' : ''}`} viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
      <defs>
        <clipPath id="clip-a">
          <circle r="1" className="venn-c" style={place(a)} />
        </clipPath>
        <clipPath id="clip-b">
          <circle r="1" className="venn-c" style={place(b)} />
        </clipPath>
        {/* "outside a" / "outside b", for outlining the crescents */}
        {[['out-a', a] as const, ['out-b', b] as const].map(([id, c]) => (
          <mask key={id} id={id} maskUnits="userSpaceOnUse" x={-W} y={-H} width={3 * W} height={3 * H}>
            <rect x={-W} y={-H} width={3 * W} height={3 * H} fill="#fff" />
            <circle r="1" className="venn-c" style={{ ...place(c), fill: '#000', stroke: 'none' }} />
          </mask>
        ))}
      </defs>
      <circle r="1" className="venn-c venn-a" style={{ ...place(a), fill: fill('notFollowingBack') }} onClick={pick('notFollowingBack')} />
      <circle r="1" className="venn-c venn-b" style={{ ...place(b), fill: fill('fans') }} onClick={pick('fans')} />
      {!empty && (
        <g clipPath="url(#clip-a)">
          <circle r="1" className="venn-c venn-lens" style={{ ...place(b), fill: fill('mutuals') }} onClick={pick('mutuals')} />
        </g>
      )}
      {!empty && (
        <g className="venn-sel">
          {selected === 'notFollowingBack' && (
            <>
              <g mask="url(#out-b)"><circle r="1" className="venn-c" style={place(a)} /></g>
              <g clipPath="url(#clip-a)"><circle r="1" className="venn-c" style={place(b)} /></g>
            </>
          )}
          {selected === 'mutuals' && (
            <>
              <g clipPath="url(#clip-b)"><circle r="1" className="venn-c" style={place(a)} /></g>
              <g clipPath="url(#clip-a)"><circle r="1" className="venn-c" style={place(b)} /></g>
            </>
          )}
          {selected === 'fans' && (
            <>
              <g mask="url(#out-a)"><circle r="1" className="venn-c" style={place(b)} /></g>
              <g clipPath="url(#clip-b)"><circle r="1" className="venn-c" style={place(a)} /></g>
            </>
          )}
        </g>
      )}
      {empty ? (
        <>
          <text x={a.cx - a.r * 0.35} y={H / 2} className="venn-hint">You follow</text>
          <text x={b.cx + b.r * 0.35} y={H / 2} className="venn-hint">Follow you</text>
        </>
      ) : (
        (Object.keys(spans) as Region[]).map((r) => {
          const [x0, x1] = spans[r]
          const n = results[r].length
          if (x1 - x0 < String(n).length * 16 + 14) return null
          return (
            <text key={r} x={(x0 + x1) / 2} y={H / 2} className={`venn-n${selected === r ? ' is-on' : ''} venn-n-${r}`}>
              {n.toLocaleString()}
            </text>
          )
        })
      )}
    </svg>
  )
}
