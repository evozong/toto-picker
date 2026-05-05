import { useState } from 'react'
import './App.css'

const NUMBERS = Array.from({ length: 49 }, (_, i) => i + 1)

function pickRandom(pool: number[], size: number): number[] {
  const p = [...pool]
  const pick: number[] = []
  for (let i = 0; i < size; i += 1) {
    const idx = Math.floor(Math.random() * p.length)
    const [chosen] = p.splice(idx, 1)
    pick.push(chosen)
  }
  return pick.sort((a, b) => a - b)
}

interface SetResult {
  label: string
  note: string
  pick: number[]
}

function generateSets(): SetResult[] {
  const set1 = pickRandom(NUMBERS, 6)
  const set2 = pickRandom(NUMBERS, 6)
  const excl1 = new Set(set1)
  const excl2 = new Set(set2)
  const excl12 = new Set([...set1, ...set2])

  return [
    { label: 'Set 1', note: 'Ordinary', pick: set1 },
    { label: 'Set 2', note: 'Ordinary', pick: set2 },
    { label: 'Set 3', note: 'Excl. Set 1', pick: pickRandom(NUMBERS.filter((n) => !excl1.has(n)), 6) },
    { label: 'Set 4', note: 'Excl. Set 2', pick: pickRandom(NUMBERS.filter((n) => !excl2.has(n)), 6) },
    { label: 'Set 5', note: 'Excl. Sets 1 & 2', pick: pickRandom(NUMBERS.filter((n) => !excl12.has(n)), 6) },
  ]
}

export default function MultiPick() {
  const [sets, setSets] = useState<SetResult[] | null>(null)

  return (
    <div className="page">
      <header className="intro">
        <h1 className="eyebrow">Multi Pick</h1>
        <p className="description">Generate 5 sets with automatic exclusion rules</p>
      </header>

      <section className="panel">
        <div className="multi-header">
          <div>
            <p className="label">5-set generator</p>
            <p className="count">Sets 3–5 are drawn from pools that exclude earlier sets</p>
          </div>
          <button
            type="button"
            className="generate-btn"
            onClick={() => setSets(generateSets())}
          >
            Generate
          </button>
        </div>

        {sets ? (
          <div className="multi-sets">
            {sets.map(({ label, note, pick }) => (
              <div key={label} className="multi-row">
                <div className="multi-row__meta">
                  <span className="bet-tag">{label}</span>
                  <span className="set-note">{note}</span>
                </div>
                <div className="chips pick-row">
                  {pick.map((n) => (
                    <span key={n} className="chip">{n}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="empty">Tap Generate to create all 5 sets.</p>
        )}
      </section>
    </div>
  )
}
