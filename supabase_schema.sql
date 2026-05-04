import { useState, useMemo } from 'react'
import BottomSheet from '../components/BottomSheet'
import { CATS, CAT_COLORS, MESES, fmt, fmtK, today } from '../lib/helpers'

export default function Flujo({ gastos, ingresos, recurrentes, addRecurrente, toggleRecurrente, deleteRecurrente, presupuesto, savePresupuesto }) {
  const [tab,     setTab]     = useState('flujo')
  const [showRec, setShowRec] = useState(false)
  const [editPres,setEditPres]= useState(false)
  const [presCopy,setPresCopy]= useState({...presupuesto})
  const [formR, setFormR]     = useState({ desc:'', monto:'', cat:'Vivienda', dia:1, activo:true })

  const totalI   = useMemo(() => ingresos.reduce((s,i)=>s+i.monto,0), [ingresos])
  const totalG   = useMemo(() => gastos.reduce((s,g)=>s+g.monto,0), [gastos])
  const totalRec = useMemo(() => recurrentes.filter(r=>r.activo).reduce((s,r)=>s+r.monto,0), [recurrentes])
  const mesActual = new Date().getMonth()

  const porCat = useMemo(() => {
    const m = {}
    gastos.forEach(g => { m[g.cat]=(m[g.cat]||0)+g.monto })
    return m
  }, [gastos])

  const proyeccion = useMemo(() => MESES.map((mes,i) => {
    const g = i === mesActual ? totalG : Math.round(totalRec * (0.88 + Math.random()*0.22))
    return { mes, g, i: totalI, neto: totalI - g }
  }), [totalG, totalI, totalRec, mesActual])

  function handleAddRec() {
    if (!formR.desc || !formR.monto) return
    addRecurrente({ ...formR, monto: parseInt(formR.monto), dia: parseInt(formR.dia) })
    setShowRec(false)
    setFormR({ desc:'', monto:'', cat:'Vivienda', dia:1, activo:true })
  }

  return (
    <>
      <div className="top-bar">
        <div className="top-bar-title">Flujo</div>
      </div>

      <div className="page-body">
        <div className="htabs">
          <div className={`htab${tab==='flujo'?' active':''}`} onClick={()=>setTab('flujo')}>📅 Proyección</div>
          <div className={`htab${tab==='rec'?' active':''}`} onClick={()=>setTab('rec')}>🔁 Recurrentes</div>
          <div className={`htab${tab==='pres'?' active':''}`} onClick={()=>setTab('pres')}>🎯 Presupuesto</div>
        </div>

        {/* FLUJO DE CAJA */}
        {tab === 'flujo' && <>
          <div className="kpi-row">
            <div className="kpi-card" style={{ borderTopColor:'var(--green)' }}>
              <div className="kpi-label">Ingreso Est.</div>
              <div className="kpi-value" style={{ color:'var(--green)', fontSize:'1rem' }}>{fmtK(totalI)}</div>
            </div>
            <div className="kpi-card" style={{ borderTopColor:'var(--red)' }}>
              <div className="kpi-label">Compromisos</div>
              <div className="kpi-value" style={{ color:'var(--red)', fontSize:'1rem' }}>{fmtK(totalRec)}</div>
              <div className="kpi-delta" style={{ color:'var(--muted)' }}>{recurrentes.filter(r=>r.activo).length} ítems</div>
            </div>
          </div>
          <div className="card" style={{ marginBottom:12, borderTop:'3px solid var(--accent)' }}>
            <div className="card-label">Margen libre estimado</div>
            <div className="card-value" style={{ color: totalI-totalRec >= 0 ? 'var(--accent)' : 'var(--red)' }}>
              {fmtK(totalI - totalRec)}
            </div>
          </div>
          <div className="card">
            <div className="sec-title" style={{ marginBottom:12 }}>Proyección 2026</div>
            {proyeccion.map((p,i) => (
              <div key={p.mes} style={{
                display:'flex', alignItems:'center', justifyContent:'space-between',
                padding:'10px 0', borderBottom:'1px solid var(--border)',
                background: i===mesActual ? 'rgba(240,192,96,0.05)' : 'transparent',
                borderRadius: i===mesActual ? '6px' : 0,
                paddingLeft: i===mesActual ? 8 : 0,
              }}>
                <div style={{ display:'flex', alignItems:'center', gap:8, minWidth:50 }}>
                  <span style={{ fontWeight: i===mesActual?700:400, fontSize:'0.88rem' }}>{p.mes}</span>
                  {i===mesActual && <span className="badge b-yellow" style={{ fontSize:'0.62rem' }}>hoy</span>}
                </div>
                <div style={{ fontSize:'0.78rem', color:'var(--muted)' }}>{fmtK(p.g)}</div>
                <div style={{ fontWeight:700, fontSize:'0.88rem', color: p.neto>=0?'var(--green)':'var(--red)' }}>
                  {p.neto>=0?'+':''}{fmtK(p.neto)}
                </div>
                <span className={`badge ${p.neto>=0?'b-green':'b-red'}`} style={{ fontSize:'0.65rem' }}>
                  {p.neto>=0?'OK':'Def.'}
                </span>
              </div>
            ))}
          </div>
        </>}

        {/* RECURRENTES */}
        {tab === 'rec' && <>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12 }}>
            <div style={{ fontSize:'0.82rem', color:'var(--muted)' }}>
              Mensual fijo: <strong style={{ color:'var(--red)' }}>{fmt(totalRec)}</strong>
            </div>
            <button className="btn btn-primary btn-sm" onClick={()=>setShowRec(true)}>+ Agregar</button>
          </div>
          {recurrentes.length === 0
            ? <div className="card"><div className="empty"><div className="empty-icon">🔁</div>Sin gastos recurrentes</div></div>
            : recurrentes.map(r => (
              <div key={r.id} className="card" style={{ padding:'14px 16px', marginBottom:8 }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontWeight:600, fontSize:'0.9rem' }}>{r.desc}</div>
                    <div style={{ fontSize:'0.75rem', color:'var(--muted)', marginTop:2 }}>
                      Día {r.dia} · <span style={{ color:CAT_COLORS[r.cat]||'var(--muted)' }}>{r.cat}</span>
                    </div>
                  </div>
                  <div style={{ display:'flex', alignItems:'center', gap:8, flexShrink:0 }}>
                    <div style={{ fontWeight:700, fontSize:'0.95rem' }}>{fmt(r.monto)}</div>
                    <span
                      className={`badge ${r.activo?'b-green':'b-gray'}`}
                      style={{ cursor:'pointer' }}
                      onClick={() => toggleRecurrente(r.id)}
                    >{r.activo?'ON':'OFF'}</span>
                    <button className="btn btn-danger btn-sm" style={{ padding:'4px 8px' }} onClick={() => deleteRecurrente(r.id)}>✕</button>
                  </div>
                </div>
              </div>
            ))
          }
        </>}

        {/* PRESUPUESTO */}
        {tab === 'pres' && <>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12 }}>
            <span style={{ fontSize:'0.82rem', color:'var(--muted)' }}>Metas mensuales por categoría</span>
            {!editPres
              ? <button className="btn btn-secondary btn-sm" onClick={() => { setPresCopy({...presupuesto}); setEditPres(true) }}>✏ Editar</button>
              : <div style={{ display:'flex', gap:8 }}>
                  <button className="btn btn-secondary btn-sm" onClick={() => setEditPres(false)}>Cancelar</button>
                  <button className="btn btn-primary btn-sm" onClick={() => { savePresupuesto({...presCopy}); setEditPres(false) }}>Guardar</button>
                </div>
            }
          </div>
          {CATS.map(cat => {
            const pres = presupuesto[cat]||0
            const real = porCat[cat]||0
            const pct  = pres>0 ? Math.min((real/pres)*100, 100) : 0
            const over = pres>0 && real>pres
            return (
              <div key={cat} className="card" style={{ padding:'14px 16px', marginBottom:8 }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:8 }}>
                  <div style={{ display:'flex', alignItems:'center', gap:6, fontSize:'0.88rem', fontWeight:500 }}>
                    <span className="dot" style={{ background:CAT_COLORS[cat]||'#94a3b8' }}/>
                    {cat}
                  </div>
                  {pres===0
                    ? <span className="badge b-gray">Sin meta</span>
                    : over ? <span className="badge b-red">Excedido</span>
                    : pct>80 ? <span className="badge b-yellow">Alerta</span>
                    : <span className="badge b-green">OK</span>
                  }
                </div>
                <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.8rem', color:'var(--muted)', marginBottom:6 }}>
                  <span>Gastado: <strong style={{ color: over?'var(--red)':'var(--text)' }}>{fmt(real)}</strong></span>
                  <span>Meta: {editPres
                    ? <input
                        type="number" inputMode="numeric"
                        style={{ background:'var(--surface2)', border:'1px solid var(--border)', borderRadius:6, color:'var(--text)', padding:'2px 6px', width:90, fontSize:'0.8rem' }}
                        value={presCopy[cat]||0}
                        onChange={e => setPresCopy(p=>({...p,[cat]:parseInt(e.target.value)||0}))}
                      />
                    : <strong>{fmt(pres)}</strong>
                  }</span>
                </div>
                {pres > 0 && (
                  <div className="pb">
                    <div className="pf" style={{ width:`${pct}%`, background: over?'var(--red)':CAT_COLORS[cat]||'#94a3b8' }}/>
                  </div>
                )}
              </div>
            )
          })}
        </>}
      </div>

      {/* Add Recurrente Sheet */}
      <BottomSheet open={showRec} onClose={() => setShowRec(false)} title="Agregar Recurrente"
        footer={<>
          <button className="btn btn-secondary btn-full" onClick={() => setShowRec(false)}>Cancelar</button>
          <button className="btn btn-primary btn-full" onClick={handleAddRec}>Guardar</button>
        </>}>
        <div className="fg">
          <label className="label">Descripción</label>
          <input className="input" placeholder="Ej: Arriendo" value={formR.desc} onChange={e => setFormR(p=>({...p,desc:e.target.value}))}/>
        </div>
        <div className="form-grid">
          <div className="fg">
            <label className="label">Monto ($)</label>
            <input className="input" type="number" inputMode="numeric" placeholder="0" value={formR.monto} onChange={e => setFormR(p=>({...p,monto:e.target.value}))}/>
          </div>
          <div className="fg">
            <label className="label">Día del mes</label>
            <input className="input" type="number" inputMode="numeric" min="1" max="31" value={formR.dia} onChange={e => setFormR(p=>({...p,dia:e.target.value}))}/>
          </div>
        </div>
        <div className="fg">
          <label className="label">Categoría</label>
          <select className="sel" value={formR.cat} onChange={e => setFormR(p=>({...p,cat:e.target.value}))}>
            {CATS.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
      </BottomSheet>
    </>
  )
}
