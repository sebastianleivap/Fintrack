import { useMemo } from 'react'
import { CAT_COLORS, CAT_ICONS, MESES, fmt, fmtK, rentCLP } from '../lib/helpers'

export default function Dashboard({ gastos, ingresos, inversiones, recurrentes }) {
  const totalG   = useMemo(() => gastos.reduce((s,g) => s+g.monto, 0), [gastos])
  const totalI   = useMemo(() => ingresos.reduce((s,i) => s+i.monto, 0), [ingresos])
  const neto     = totalI - totalG
  const totalInv = useMemo(() => inversiones.reduce((s,i) => s+i.monto, 0), [inversiones])
  const totalRent= useMemo(() => inversiones.reduce((s,i) => s+rentCLP(i), 0), [inversiones])

  const porCat = useMemo(() => {
    const m = {}
    gastos.forEach(g => { m[g.cat] = (m[g.cat]||0) + g.monto })
    return Object.entries(m).sort((a,b) => b[1]-a[1]).slice(0,5)
  }, [gastos])

  const mesNombre = MESES[new Date().getMonth()] + ' ' + new Date().getFullYear()

  return (
    <div className="page-body fade-up">
      {/* Balance principal */}
      <div className="card" style={{ borderTop:'3px solid var(--accent)', marginBottom:12 }}>
        <div className="card-label">Flujo Neto · {mesNombre}</div>
        <div className="card-value" style={{ color: neto >= 0 ? 'var(--green)' : 'var(--red)', fontSize:'2rem' }}>
          {neto >= 0 ? '+' : ''}{fmtK(neto)}
        </div>
        <div className="card-sub">{neto >= 0 ? '📈 Superávit' : '📉 Déficit'} este mes</div>
      </div>

      {/* KPIs */}
      <div className="kpi-row">
        <div className="kpi-card" style={{ borderTopColor:'var(--green)' }}>
          <div className="kpi-label">Ingresos</div>
          <div className="kpi-value" style={{ color:'var(--green)' }}>{fmtK(totalI)}</div>
        </div>
        <div className="kpi-card" style={{ borderTopColor:'var(--red)' }}>
          <div className="kpi-label">Gastos</div>
          <div className="kpi-value" style={{ color:'var(--red)' }}>{fmtK(totalG)}</div>
        </div>
      </div>
      <div className="kpi-row">
        <div className="kpi-card" style={{ borderTopColor:'var(--blue)' }}>
          <div className="kpi-label">Invertido</div>
          <div className="kpi-value" style={{ color:'var(--blue)', fontSize:'1rem' }}>{fmtK(totalInv)}</div>
          <div className="kpi-delta" style={{ color:'var(--green)' }}>+{fmtK(totalRent)} rent.</div>
        </div>
        <div className="kpi-card" style={{ borderTopColor:'var(--accent)' }}>
          <div className="kpi-label">Patrimonio</div>
          <div className="kpi-value" style={{ color:'var(--accent)', fontSize:'1rem' }}>{fmtK(totalInv+totalRent)}</div>
          <div className="kpi-delta" style={{ color:'var(--muted)' }}>{inversiones.length} instrumentos</div>
        </div>
      </div>

      {/* Gastos por categoría */}
      {porCat.length > 0 && (
        <div className="card">
          <div className="sec-hdr"><div className="sec-title">Gastos por categoría</div></div>
          {porCat.map(([cat, val]) => (
            <div key={cat} style={{ marginBottom:12 }}>
              <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.84rem', marginBottom:4 }}>
                <span><span style={{ marginRight:6 }}>{CAT_ICONS[cat]||'📦'}</span>{cat}</span>
                <span style={{ color:'var(--muted)' }}>{fmt(val)}</span>
              </div>
              <div className="pb">
                <div className="pf" style={{ width:`${totalG>0?(val/totalG*100):0}%`, background:CAT_COLORS[cat]||'#94a3b8' }}/>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Últimas transacciones */}
      <div className="card">
        <div className="sec-hdr"><div className="sec-title">Últimas transacciones</div></div>
        {gastos.length === 0
          ? <div className="empty"><div className="empty-icon">💳</div>Sin movimientos aún</div>
          : gastos.slice(0,7).map(g => (
            <div key={g.id} className="tx-row">
              <div className="tx-icon" style={{ background: (CAT_COLORS[g.cat]||'#94a3b8')+'22' }}>
                {CAT_ICONS[g.cat]||'📦'}
              </div>
              <div className="tx-body">
                <div className="tx-desc">{g.desc}</div>
                <div className="tx-meta">{g.fecha} · {g.banco}</div>
              </div>
              <div className="tx-amount negative">{fmt(g.monto)}</div>
            </div>
          ))
        }
      </div>
    </div>
  )
}
