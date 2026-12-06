import { useState, useRef } from 'react'
import { HashRouter, Routes, Route, Link } from 'react-router-dom'
import './game.css'

function speak(text) {
  try {
    const synth = window.speechSynthesis
    if (!synth) return
    synth.cancel()
    const u = new SpeechSynthesisUtterance(text)
    u.lang = 'he-IL'
    u.rate = 0.8
    u.pitch = 1.2
    synth.speak(u)
  } catch {
    /* sound is optional */
  }
}

function Shell({ children, title }) {
  return (
    <main className="shell">
      <Link to="/" className="home-btn" aria-label="בית">🏠</Link>
      {title && <h1 className="page-title">{title}</h1>}
      {children}
    </main>
  )
}

function Home() {
  const items = [
    { to: '/candles', icon: '🕎', label: 'מדליקים נרות', color: '#f59e0b' },
    { to: '/dreidel', icon: '🪀', label: 'סביבון', color: '#3b82f6' },
    { to: '/story', icon: '🫙', label: 'הסיפור של חנוכה', color: '#10b981' },
    { to: '/donut', icon: '🍩', label: 'מצא את הסופגניה', color: '#ec4899' },
  ]
  return (
    <main className="shell home">
      <div className="stars">✨ ⭐ ✨</div>
      <h1 className="big-title">חנוכה שמח!</h1>
      <p className="sub">בואו נשחק ונגלה למה חוגגים</p>
      <div className="menu">
        {items.map((i) => (
          <Link key={i.to} to={i.to} className="menu-btn" style={{ background: i.color }} onClick={() => speak(i.label)}>
            <span className="menu-icon">{i.icon}</span>
            <span>{i.label}</span>
          </Link>
        ))}
      </div>
    </main>
  )
}

function Candles() {
  const [lit, setLit] = useState([])
  // order: shamash (index 4, middle) first, then the others left to right
  const order = [4, 0, 1, 2, 3, 5, 6, 7, 8]
  const next = order.find((i) => !lit.includes(i))
  const tap = (i) => {
    if (lit.includes(i)) return
    if (i !== next) {
      speak(lit.length === 0 ? 'קודם מדליקים את השמש' : 'עוד נר')
      return
    }
    const n = [...lit, i]
    setLit(n)
    if (n.length === 1) speak('השמש מדליקה את הנרות')
    else if (n.length === 9) speak('איזה יופי! כל הנרות דולקים. חנוכה שמח!')
    else speak(String(n.length - 1))
  }
  return (
    <Shell title="מדליקים נרות">
      <p className="hint">{lit.length === 0 ? 'לחצו על הנר הגבוה – השמש 👆' : lit.length === 9 ? '🎉 חנוכה שמח! 🎉' : 'עכשיו הנר הבא 👆'}</p>
      <div className="menorah">
        {Array.from({ length: 9 }, (_, i) => (
          <button
            key={i}
            className={`candle ${i === 4 ? 'shamash' : ''} ${lit.includes(i) ? 'lit' : ''} ${i === next ? 'next' : ''}`}
            onClick={() => tap(i)}
            aria-label={i === 4 ? 'שמש' : 'נר'}
          >
            <span className="flame">{lit.includes(i) ? '🔥' : ''}</span>
            <span className="stick" />
          </button>
        ))}
        <div className="base" />
      </div>
      <button className="again" onClick={() => setLit([])}>🔄 שוב</button>
      <p className="why">8 נרות + שמש אחד, כי השמן הספיק לשמונה ימים</p>
    </Shell>
  )
}

const LETTERS = [
  { l: 'נ', w: 'נס' },
  { l: 'ג', w: 'גדול' },
  { l: 'ה', w: 'היה' },
  { l: 'פ', w: 'פה' },
]

function Dreidel() {
  const [spin, setSpin] = useState(false)
  const [letter, setLetter] = useState(null)
  const timer = useRef(null)
  const go = () => {
    if (spin) return
    setSpin(true)
    setLetter(null)
    speak('סביבון סובב סובב סובב')
    timer.current = setTimeout(() => {
      const r = LETTERS[Math.floor(Math.random() * 4)]
      setLetter(r)
      setSpin(false)
      speak(r.w)
    }, 2200)
  }
  return (
    <Shell title="סביבון">
      <p className="hint">לחצו על הסביבון 👆</p>
      <button className="dreidel-wrap" onClick={go} aria-label="סביבון">
        <span className={`dreidel ${spin ? 'spinning' : ''}`}>🪀</span>
      </button>
      <div className="letter-box">
        {letter ? (
          <>
            <span className="letter">{letter.l}</span>
            <span className="word">{letter.w}</span>
          </>
        ) : (
          <span className="word">{spin ? '...' : ' '}</span>
        )}
      </div>
      <p className="why">נ־ג־ה־פ: ״נס גדול היה פה״</p>
    </Shell>
  )
}

const SLIDES = [
  { icon: '🏛️', text: 'פעם, בבית המקדש היה מנורה גדולה.' },
  { icon: '🌑', text: 'באו אנשים רעים והחשיכו הכול. המכבים האמיצים ניצחו!' },
  { icon: '🫙', text: 'מצאו קנקן קטן עם קצת שמן. רק לילה אחד!' },
  { icon: '🕎', text: 'נס! השמן דלק שמונה ימים. לכן מדליקים נרות בחנוכה.' },
  { icon: '🍩', text: 'ואוכלים סופגניות ולביבות עם שמן, ומשחקים בסביבון. חנוכה שמח!' },
]

function Story() {
  const [i, setI] = useState(0)
  const s = SLIDES[i]
  const go = (n) => {
    setI(n)
    speak(SLIDES[n].text)
  }
  return (
    <Shell title="הסיפור של חנוכה">
      <button className="story-card" onClick={() => speak(s.text)}>
        <span className="story-icon">{s.icon}</span>
        <span className="story-text">{s.text}</span>
        <span className="speaker">🔊</span>
      </button>
      <div className="nav">
        <button disabled={i === 0} onClick={() => go(i - 1)} aria-label="אחורה">➡️</button>
        <span className="dots">{SLIDES.map((_, k) => (<b key={k} className={k === i ? 'on' : ''} />))}</span>
        <button disabled={i === SLIDES.length - 1} onClick={() => go(i + 1)} aria-label="קדימה">⬅️</button>
      </div>
    </Shell>
  )
}

function Donut() {
  const [hidden, setHidden] = useState(() => Math.floor(Math.random() * 3))
  const [open, setOpen] = useState([])
  const found = open.includes(hidden)
  const tap = (i) => {
    if (found || open.includes(i)) return
    setOpen([...open, i])
    speak(i === hidden ? 'מצאת! סופגניה! מה טעים' : 'אין כאן. נסו עוד פעם')
  }
  const again = () => {
    setHidden(Math.floor(Math.random() * 3))
    setOpen([])
  }
  return (
    <Shell title="מצא את הסופגניה">
      <p className="hint">{found ? '🎉 מצאתם! 🎉' : 'איפה הסופגניה? 👆'}</p>
      <div className="plates">
        {[0, 1, 2].map((i) => (
          <button key={i} className={`plate ${open.includes(i) ? 'open' : ''}`} onClick={() => tap(i)} aria-label="כיסוי">
            <span className="plate-item">{open.includes(i) ? (i === hidden ? '🍩' : '💨') : '🫕'}</span>
          </button>
        ))}
      </div>
      {found && <button className="again" onClick={again}>🔄 שוב</button>}
      <p className="why">בחנוכה אוכלים סופגניות, כי מטגנים אותן בשמן – כמו בנס!</p>
    </Shell>
  )
}

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/candles" element={<Candles />} />
        <Route path="/dreidel" element={<Dreidel />} />
        <Route path="/story" element={<Story />} />
        <Route path="/donut" element={<Donut />} />
        <Route path="*"element={<Home />} />
      </Routes>
    </HashRouter>
  )
}
