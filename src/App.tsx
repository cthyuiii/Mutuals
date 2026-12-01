import { useState, type DragEvent } from 'react'
import { Guide } from './Guide'
import { ExportError, readExport, toCsv, type Results } from './lib/parse'
import { sampleResults } from './sample'
import { Venn, type Region } from './Venn'

const TABS: { id: Region; label: string; empty: string }[] = [
  { id: 'notFollowingBack', label: "Don't follow you back", empty: 'Everyone you follow follows you back.' },
  { id: 'fans', label: "You don't follow back", empty: 'You follow back everyone who follows you.' },
  { id: 'mutuals', label: 'Mutuals', empty: 'No mutuals yet.' },
]

type Status = { state: 'idle' } | { state: 'loading' } | { state: 'error'; message: string }

export default function App() {
  const [results, setResults] = useState<Results | null>(null)
  const [isSample, setIsSample] = useState(false)
  const [selected, setSelected] = useState<Region>('notFollowingBack')
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<Status>({ state: 'idle' })
  const [dragging, setDragging] = useState(false)

  async function load(files: File[]) {
    if (!files.length) return
    setStatus({ state: 'loading' })
    try {
      show(await readExport(files), false)
    } catch (e) {
      const message = e instanceof ExportError ? e.message : "Something went wrong reading that file. Try downloading the export again."
      setStatus({ state: 'error', message })
    }
  }

  function show(r: Results, sample: boolean) {
    setResults(r)
    setIsSample(sample)
    setSelected('notFollowingBack')
    setQuery('')
    setStatus({ state: 'idle' })
    window.scrollTo({ top: 0 })
  }

  function onDrop(e: DragEvent) {
    e.preventDefault()
    setDragging(false)
    load([...e.dataTransfer.files])
  }

  function download() {
    if (!results) return
    const url = URL.createObjectURL(new Blob([toCsv(results)], { type: 'text/csv' }))
    const a = Object.assign(document.createElement('a'), { href: url, download: 'mutuals.csv' })
    a.click()
    URL.revokeObjectURL(url)
  }

  const tab = TABS.find((t) => t.id === selected)!
  const list = results?.[selected] ?? []
  const q = query.trim().toLowerCase().replace(/^@/, '')
  const shown = q ? list.filter((u) => u.includes(q)) : list

  return (
    <div className={`page${results ? ' has-results' : ''}`}>
      <header className="top">
        <a className="wordmark" href="./" aria-label="Mutuals home">
          <svg viewBox="0 0 30 20" aria-hidden="true">
            <circle cx="10" cy="10" r="9" fill="var(--notFollowingBack)" />
            <circle cx="20" cy="10" r="9" fill="var(--fans)" />
            <path d="M15 2.5a9 9 0 0 1 0 15a9 9 0 0 1 0-15z" fill="var(--mutuals)" />
          </svg>
          Mutuals
        </a>
        <p className="promise">
          See who doesn't follow you back on Instagram, using your own data export. No login, no password, nothing
          uploaded.
        </p>
      </header>

      <main className="layout">
        <div className="stage">
          {results && (
            <h1 className="summary">
              {results.notFollowingBack.length ? (
                <>
                  <b>{results.notFollowingBack.length.toLocaleString()}</b> of the {results.following.toLocaleString()}{' '}
                  people you follow don't follow you back.
                </>
              ) : (
                <>Everyone you follow follows you back.</>
              )}
            </h1>
          )}
          {!results && <h1 className="visually-hidden">Mutuals: see who doesn't follow you back on Instagram</h1>}

          <Venn results={results} selected={selected} onSelect={setSelected} />

          {results ? (
            <>
              {isSample && <p className="note">Sample data. These accounts are made up.</p>}
              <div className="tabs" role="tablist" aria-label="Lists">
                {TABS.map((t) => (
                  <button
                    key={t.id}
                    role="tab"
                    id={`tab-${t.id}`}
                    aria-selected={selected === t.id}
                    aria-controls="list"
                    className={`tab tab-${t.id}`}
                    tabIndex={selected === t.id ? 0 : -1}
                    onClick={() => setSelected(t.id)}
                    onKeyDown={(e) => {
                      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
                      if (!step) return
                      e.preventDefault()
                      const next = TABS[(TABS.indexOf(t) + step + TABS.length) % TABS.length].id
                      setSelected(next)
                      document.getElementById(`tab-${next}`)?.focus()
                    }}
                  >
                    <span className="swatch" aria-hidden="true" />
                    <span className="tab-label">{t.label}</span>
                    <span className="tab-n">{results[t.id].length.toLocaleString()}</span>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div
              className={`drop${dragging ? ' is-over' : ''}`}
              onDragOver={(e) => {
                e.preventDefault()
                setDragging(true)
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={onDrop}
            >
              <p className="drop-title">Add your Instagram export</p>
              <p className="drop-sub">The .zip file, exactly as you downloaded it. Choose it or drop it here.</p>
              <div className="drop-actions">
                <label className="btn btn-primary">
                  <input
                    type="file"
                    accept=".zip,.json,.html"
                    multiple
                    onChange={(e) => {
                      load([...(e.target.files ?? [])])
                      e.target.value = ''
                    }}
                  />
                  {status.state === 'loading' ? 'Reading…' : 'Choose your export'}
                </label>
                <button className="btn" onClick={() => show(sampleResults(), true)}>
                  Try sample data
                </button>
              </div>
              <div aria-live="polite">
                {status.state === 'error' && (
                  <p className="error" role="alert">
                    {status.message} <a href="#guide">How to get the right file</a>
                  </p>
                )}
              </div>
              <p className="private">
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <rect x="3" y="7" width="10" height="7" rx="1.5" />
                  <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
                </svg>
                Read by this browser tab only. Nothing is uploaded or saved.
              </p>
              <p className="no-file">
                No export yet? <a href="#guide">Here's how to get one</a>. It takes a few minutes.
              </p>
            </div>
          )}
        </div>

        {results ? (
          <section className={`panel panel-${selected}`} id="list" role="tabpanel" aria-labelledby={`tab-${selected}`}>
            <div className="panel-head">
              <h2>
                {tab.label} <span className="count">{list.length.toLocaleString()}</span>
              </h2>
              <div className="panel-tools">
                <div className="search">
                  <input
                    type="search"
                    placeholder="Filter usernames"
                    aria-label="Filter usernames"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                  {query && (
                    <button className="search-clear" aria-label="Clear filter" onClick={() => setQuery('')}>
                      <svg viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M2.5 2.5l7 7M9.5 2.5l-7 7" />
                      </svg>
                    </button>
                  )}
                </div>
                <button className="btn" onClick={download}>
                  Download CSV
                </button>
                <button className="btn btn-quiet" onClick={() => {
                    setResults(null)
                    setStatus({ state: 'idle' })
                  }}>
                  Start over
                </button>
              </div>
            </div>
            {shown.length ? (
              <ul className="users">
                {shown.map((u) => (
                  <li key={u}>
                    <a href={`https://www.instagram.com/${encodeURIComponent(u)}/`} target="_blank" rel="noreferrer">
                      {u}
                      <svg viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M4 2h6v6M10 2 3 9" />
                      </svg>
                      <span className="visually-hidden"> (opens Instagram)</span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="empty">{q ? `No usernames match “${query.trim()}”.` : tab.empty}</p>
            )}
            <p className="legend">
              Drawn to scale. Left circle: the {results.following.toLocaleString()} accounts you follow. Right: your{' '}
              {results.followers.toLocaleString()} followers.
            </p>
          </section>
        ) : (
          <Guide />
        )}
      </main>

      <footer className="foot">
        <p>
          Mutuals isn't affiliated with Instagram or Meta. <a href="https://github.com/cthyuiii/Mutuals">Source code</a>
        </p>
      </footer>
    </div>
  )
}
