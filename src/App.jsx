import { useState } from 'react'
import TagInput from './components/TagInput'
import TosModal from './components/TosModal'

const AGE_RANGES = ['Under 18', '18–24', '25–34', '35–44', '45–54', '55–64', '65+']

const LIFESTYLE = [
  'Early bird','Night owl','Homebody','Adventurer','Health-focused','Foodie',
  'Tech-savvy','Minimalist','Social butterfly','Solo explorer','Eco-conscious',
  'Creative','Bookworm','Fitness enthusiast','Work-life balanced','Spontaneous',
  'Planner','Introvert','Extrovert','Pet lover',
]

const STEPS = [
  { num: '00', label: 'Participant' },
  { num: '01', label: 'About You' },
  { num: '02', label: 'Your Passions' },
  { num: '03', label: 'Your World' },
]

const INITIAL = {
  participantId: '',
  name: '',
  ageRange: '',
  country: '',
  fieldOfWork: '',
  hobbies: [],
  favoritePlaces: [],
  lifestyle: [],
}

const LAST_STEP = STEPS.length - 1

async function saveToServer(data) {
  const res = await fetch('http://localhost:3001/save', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error('Save failed')
}

export default function App() {
  const [step, setStep] = useState(0)
  const [done, setDone] = useState(false)
  const [showTos, setShowTos] = useState(false)
  const [data, setData] = useState(INITIAL)

  const set = (key, val) => setData(d => ({ ...d, [key]: val }))

  const toggleLifestyle = (item) => {
    setData(d => ({
      ...d,
      lifestyle: d.lifestyle.includes(item)
        ? d.lifestyle.filter(x => x !== item)
        : [...d.lifestyle, item],
    }))
  }

  const canNext = () => {
    if (step === 0) return /^\d+$/.test(data.participantId)
    if (step === 1) return data.name.trim() && data.ageRange && data.country.trim()
    if (step === 2) return data.fieldOfWork.trim() && data.hobbies.length > 0
    return data.favoritePlaces.length > 0 && data.lifestyle.length > 0
  }

  const handleNext = () => {
    if (step < LAST_STEP) {
      setStep(s => s + 1)
    } else {
      fetch(`http://localhost:3001/tos/${data.participantId}`)
        .then(r => r.json())
        .then(({ showTos }) => {
          if (showTos) {
            setShowTos(true)
          } else {
            const payload = { ...data, submittedAt: new Date().toISOString() }
            saveToServer(payload).then(() => setDone(true))
          }
        })
    }
  }

  const handleBack = () => setStep(s => s - 1)

  const handleTosAccept = () => {
    setShowTos(false)
    const payload = { ...data, submittedAt: new Date().toISOString() }
    saveToServer(payload).then(() => setDone(true))
  }

  const handleTosDecline = () => setShowTos(false)

  const handleReset = () => { setData(INITIAL); setStep(0); setDone(false) }

  return (
    <div className="page">
      {showTos && <TosModal onAccept={handleTosAccept} onDecline={handleTosDecline} />}
      <header className="page-header">
        <div className="wordmark">HDT Travel Agency</div>
      </header>

      <main>
        <div className="card">
          {!done ? (
            <>
              {/* Progress bar */}
              <div className="progress-bar" role="list">
                {STEPS.map((s, i) => (
                  <div
                    key={i}
                    className={`progress-step${i === step ? ' active' : ''}${i < step ? ' done' : ''}`}
                    role="listitem"
                    aria-current={i === step ? 'step' : undefined}
                  >
                    {i < step
                      ? <span className="done-check" aria-hidden="true" />
                      : <span className="step-num">{s.num}</span>
                    }
                    <span className="step-label">{s.label}</span>
                  </div>
                ))}
              </div>

              {/* Step 0 — Participant ID */}
              {step === 0 && (
                <div className="step-panel" key="step0">
                  <div className="step-heading">
                    <p className="step-eyebrow">Step 00</p>
                    <h1 className="step-title">Enter your <em>participant ID</em></h1>
                  </div>
                  <div className="fields">
                    <div className="field">
                      <label className="field-label" htmlFor="pid">Participant ID</label>
                      <p className="field-hint">Provided by the study coordinator</p>
                      <input
                        id="pid"
                        type="number"
                        min="1"
                        step="1"
                        className="input"
                        placeholder="e.g. 42"
                        value={data.participantId}
                        onChange={e => set('participantId', e.target.value.replace(/[^0-9]/g, ''))}
                        autoFocus
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 1 — About You */}
              {step === 1 && (
                <div className="step-panel" key="step1">
                  <div className="step-heading">
                    <p className="step-eyebrow">Step 01</p>
                    <h1 className="step-title">Tell us <em>who you are</em></h1>
                  </div>
                  <div className="fields">
                    <div className="field">
                      <label className="field-label" htmlFor="name">Full Name</label>
                      <input
                        id="name"
                        type="text"
                        className="input"
                        placeholder="Your name"
                        value={data.name}
                        onChange={e => set('name', e.target.value)}
                        autoFocus
                      />
                    </div>

                    <div className="field">
                      <label className="field-label" htmlFor="age">Age Range</label>
                      <div className="select-wrap">
                        <select
                          id="age"
                          className="select"
                          value={data.ageRange}
                          onChange={e => set('ageRange', e.target.value)}
                        >
                          <option value="" disabled>Select your age range</option>
                          {AGE_RANGES.map(r => (
                            <option key={r} value={r}>{r}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="field">
                      <label className="field-label" htmlFor="country">Home Country</label>
                      <input
                        id="country"
                        type="text"
                        className="input"
                        placeholder="Your home country"
                        value={data.country}
                        onChange={e => set('country', e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2 — Passions */}
              {step === 2 && (
                <div className="step-panel" key="step2">
                  <div className="step-heading">
                    <p className="step-eyebrow">Step 02</p>
                    <h1 className="step-title">What <em>drives you</em></h1>
                  </div>
                  <div className="fields">
                    <div className="field">
                      <label className="field-label" htmlFor="field">Field of Study / Work</label>
                      <input
                        id="field"
                        type="text"
                        className="input"
                        placeholder="e.g. Software Engineering, Medicine, Art…"
                        value={data.fieldOfWork}
                        onChange={e => set('fieldOfWork', e.target.value)}
                        autoFocus
                      />
                    </div>

                    <div className="field">
                      <label className="field-label">Hobbies & Interests</label>
                      <p className="field-hint">Type and press Enter or comma to add</p>
                      <TagInput
                        tags={data.hobbies}
                        onChange={val => set('hobbies', val)}
                        placeholder="e.g. Photography, Hiking, Chess…"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3 — Your World */}
              {step === 3 && (
                <div className="step-panel" key="step3">
                  <div className="step-heading">
                    <p className="step-eyebrow">Step 03</p>
                    <h1 className="step-title">Your <em>world</em></h1>
                  </div>
                  <div className="fields">
                    <div className="field">
                      <label className="field-label">Favorite Places</label>
                      <p className="field-hint">Cities, countries, spaces — add as many as you like</p>
                      <TagInput
                        tags={data.favoritePlaces}
                        onChange={val => set('favoritePlaces', val)}
                        placeholder="e.g. Kyoto, Patagonia, a local café…"
                      />
                    </div>

                    <div className="field">
                      <label className="field-label">Lifestyle Preferences</label>
                      <p className="field-hint">Select everything that feels like you</p>
                      <div className="pill-grid">
                        {LIFESTYLE.map(item => (
                          <button
                            key={item}
                            type="button"
                            className={`pill${data.lifestyle.includes(item) ? ' selected' : ''}`}
                            onClick={() => toggleLifestyle(item)}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div className="nav">
                <div>
                  {step > 0 && (
                    <button type="button" className="btn btn-ghost" onClick={handleBack}>
                      <span className="btn-arrow btn-arrow-back">←</span> Back
                    </button>
                  )}
                </div>
                <button
                  type="button"
                  className={`btn ${step === LAST_STEP ? 'btn-accent' : 'btn-primary'}`}
                  onClick={handleNext}
                  disabled={!canNext()}
                  style={{ opacity: canNext() ? 1 : .45, cursor: canNext() ? 'pointer' : 'not-allowed' }}
                >
                  {step === LAST_STEP ? 'Submit & Save' : 'Continue'}
                  {step < LAST_STEP && <span className="btn-arrow">→</span>}
                </button>
              </div>
            </>
          ) : (
            <div className="success">
              <div className="success-icon" aria-hidden="true" />
              <h2 className="success-title">Profile saved</h2>
              <p className="success-sub">
                Thank you, {data.name.split(' ')[0]}. Your profile has been saved as{' '}
                <strong>participant_{data.participantId}.json</strong> in the{' '}
                <strong>data/</strong> folder.
              </p>

              <div className="summary-grid">
                {[
                  ['Participant ID', data.participantId],
                  ['Name',          data.name],
                  ['Age Range',     data.ageRange],
                  ['Country',       data.country],
                  ['Field',         data.fieldOfWork],
                  ['Hobbies',       data.hobbies.join(', ') || '—'],
                  ['Places',        data.favoritePlaces.join(', ') || '—'],
                  ['Lifestyle',     data.lifestyle.join(', ') || '—'],
                ].map(([k, v]) => (
                  <div key={k} className="summary-item">
                    <p className="summary-key">{k}</p>
                    <p className="summary-val">{v}</p>
                  </div>
                ))}
              </div>

              <button
                type="button"
                className="btn btn-ghost"
                style={{ marginTop: '2rem' }}
                onClick={handleReset}
              >
                Start over
              </button>
            </div>
          )}
        </div>
      </main>

      <footer className="page-footer">
        © {new Date().getFullYear()} HDT Travel Agency
      </footer>
    </div>
  )
}
