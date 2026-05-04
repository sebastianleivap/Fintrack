import { useState } from 'react'
import { useFinData } from './hooks/useFinData'
import Dashboard   from './pages/Dashboard'
import Movimientos from './pages/Movimientos'
import Inversiones from './pages/Inversiones'
import Flujo       from './pages/Flujo'

const TABS = [
  { id:'dashboard',   label:'Inicio',      icon:'⬡' },
  { id:'movimientos', label:'Movimientos', icon:'💳' },
  { id:'inversiones', label:'Inversiones', icon:'📈' },
  { id:'flujo',       label:'Flujo',       icon:'🔮' },
]

export default function App() {
  const [tab, setTab] = useState('dashboard')
  const data = useFinData()

  if (data.loading) return (
    <div style={{ display:'flex', alignItems:'center', justifyContent:'center', height:'100vh', flexDirection:'column', gap:16, color:'var(--muted)' }}>
      <div style={{ fontSize:'2rem' }}>⬡</div>
      <div style={{ fontFamily:'var(--fh)', color:'var(--accent)', fontWeight:700 }}>FinTrack</div>
      <div style={{ fontSize:'0.8rem' }}>Cargando datos...</div>
    </div>
  )

  return (
    <div className="shell">
      {/* TOP BAR — solo en dashboard */}
      {tab === 'dashboard' && (
        <div className="top-bar">
          <div className="top-bar-logo">Fin<span>Track</span></div>
          <div style={{ fontSize:'0.75rem', color:'var(--muted)' }}>Sebastián Leiva</div>
        </div>
      )}

      {/* PAGE CONTENT */}
      {tab === 'dashboard'   && <Dashboard   {...data} />}
      {tab === 'movimientos' && <Movimientos {...data} />}
      {tab === 'inversiones' && <Inversiones {...data} />}
      {tab === 'flujo'       && <Flujo       {...data} />}

      {/* BOTTOM NAV */}
      <nav className="bottom-nav">
        {TABS.map(t => (
          <button key={t.id} className={`nav-btn${tab===t.id?' active':''}`} onClick={() => setTab(t.id)}>
            <span className="nav-icon">{t.icon}</span>
            {t.label}
          </button>
        ))}
      </nav>
    </div>
  )
}
