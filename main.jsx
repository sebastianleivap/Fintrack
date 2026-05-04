import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'

// ── Seed data para cuando no hay Supabase configurado ──────────────────────
const SEED = {
  gastos: [
    {id:1,fecha:'2026-04-05',desc:'Supermercado Líder',monto:48900,banco:'Banco Falabella',tarjeta:'CMR',cat:'Alimentación'},
    {id:2,fecha:'2026-04-08',desc:'Copec Combustible',monto:32000,banco:'BCI',tarjeta:'Mastercard',cat:'Transporte'},
    {id:3,fecha:'2026-04-10',desc:'Netflix',monto:9900,banco:'Banco Falabella',tarjeta:'CMR',cat:'Entretenimiento'},
    {id:4,fecha:'2026-04-15',desc:'Arriendo Depto',monto:480000,banco:'Banco Chile',tarjeta:'Transferencia',cat:'Vivienda'},
    {id:5,fecha:'2026-04-22',desc:'Gimnasio Power Fit',monto:30000,banco:'Santander',tarjeta:'Life Visa',cat:'Salud'},
    {id:6,fecha:'2026-04-28',desc:'Falabella.com ropa',monto:67800,banco:'Banco Falabella',tarjeta:'CMR',cat:'Ropa'},
    {id:7,fecha:'2026-05-02',desc:'Uber',monto:8900,banco:'MACH',tarjeta:'Prepago',cat:'Transporte'},
  ],
  ingresos: [
    {id:1,fecha:'2026-04-30',desc:'Sueldo Molycop',monto:2800000},
    {id:2,fecha:'2026-04-30',desc:'Honorarios Consultoría',monto:450000},
  ],
  inversiones: [
    {id:1,nombre:'BTG Deuda Corporativa',tipo:'Fondo Mutuo',monto:3500000,inicio:'2025-10-01',tasa:5.8},
    {id:2,nombre:'APV Habitat',tipo:'APV',monto:8200000,inicio:'2024-03-15',tasa:9.2},
    {id:3,nombre:'DAP BCI 90 días',tipo:'Depósito a Plazo',monto:5000000,inicio:'2026-03-10',tasa:3.9},
  ],
  recurrentes: [
    {id:1,desc:'Arriendo Depto',monto:480000,cat:'Vivienda',dia:15,activo:true},
    {id:2,desc:'Netflix',monto:9900,cat:'Entretenimiento',dia:10,activo:true},
    {id:3,desc:'Gimnasio',monto:30000,cat:'Salud',dia:1,activo:true},
    {id:4,desc:'Cuenta Luz',monto:42000,cat:'Servicios',dia:20,activo:true},
  ],
  presupuesto: {
    'Alimentación':300000,'Transporte':80000,'Vivienda':500000,'Salud':60000,
    'Entretenimiento':50000,'Ropa':100000,'Educación':0,'Servicios':80000,'Inversión':500000,'Otros':50000
  }
}

const USE_SUPABASE = !!(
  import.meta.env.VITE_SUPABASE_URL &&
  import.meta.env.VITE_SUPABASE_ANON_KEY &&
  import.meta.env.VITE_SUPABASE_URL !== 'https://xxxxxxxxxxxx.supabase.co'
)

let localId = 200
const uid = () => ++localId

export function useFinData() {
  const [gastos,       setGastosState]      = useState(SEED.gastos)
  const [ingresos,     setIngresosState]    = useState(SEED.ingresos)
  const [inversiones,  setInversionesState] = useState(SEED.inversiones)
  const [recurrentes,  setRecurrentesState] = useState(SEED.recurrentes)
  const [presupuesto,  setPresupuestoState] = useState(SEED.presupuesto)
  const [loading,      setLoading]          = useState(USE_SUPABASE)

  // ── Load from Supabase ──────────────────────────────────────────────────
  useEffect(() => {
    if (!USE_SUPABASE) return
    async function load() {
      setLoading(true)
      const [g, i, inv, rec, pres] = await Promise.all([
        supabase.from('gastos').select('*').order('fecha', {ascending:false}),
        supabase.from('ingresos').select('*').order('fecha', {ascending:false}),
        supabase.from('inversiones').select('*'),
        supabase.from('recurrentes').select('*'),
        supabase.from('presupuesto').select('*'),
      ])
      if (g.data)   setGastosState(g.data)
      if (i.data)   setIngresosState(i.data)
      if (inv.data) setInversionesState(inv.data)
      if (rec.data) setRecurrentesState(rec.data)
      if (pres.data && pres.data.length) {
        const obj = {}
        pres.data.forEach(r => { obj[r.cat] = r.monto })
        setPresupuestoState(obj)
      }
      setLoading(false)
    }
    load()
  }, [])

  // ── GASTOS ─────────────────────────────────────────────────────────────
  const addGasto = useCallback(async (data) => {
    if (USE_SUPABASE) {
      const { data: row } = await supabase.from('gastos').insert(data).select().single()
      if (row) setGastosState(p => [row, ...p])
    } else {
      setGastosState(p => [{...data, id: uid()}, ...p])
    }
  }, [])

  const addGastosBulk = useCallback(async (rows) => {
    if (USE_SUPABASE) {
      const { data: inserted } = await supabase.from('gastos').insert(rows).select()
      if (inserted) setGastosState(p => [...inserted, ...p])
    } else {
      const withIds = rows.map(r => ({...r, id: uid()}))
      setGastosState(p => [...withIds, ...p])
    }
  }, [])

  const deleteGasto = useCallback(async (id) => {
    if (USE_SUPABASE) await supabase.from('gastos').delete().eq('id', id)
    setGastosState(p => p.filter(g => g.id !== id))
  }, [])

  // ── INGRESOS ───────────────────────────────────────────────────────────
  const addIngreso = useCallback(async (data) => {
    if (USE_SUPABASE) {
      const { data: row } = await supabase.from('ingresos').insert(data).select().single()
      if (row) setIngresosState(p => [row, ...p])
    } else {
      setIngresosState(p => [{...data, id: uid()}, ...p])
    }
  }, [])

  const deleteIngreso = useCallback(async (id) => {
    if (USE_SUPABASE) await supabase.from('ingresos').delete().eq('id', id)
    setIngresosState(p => p.filter(i => i.id !== id))
  }, [])

  // ── INVERSIONES ────────────────────────────────────────────────────────
  const addInversion = useCallback(async (data) => {
    if (USE_SUPABASE) {
      const { data: row } = await supabase.from('inversiones').insert(data).select().single()
      if (row) setInversionesState(p => [...p, row])
    } else {
      setInversionesState(p => [...p, {...data, id: uid()}])
    }
  }, [])

  const deleteInversion = useCallback(async (id) => {
    if (USE_SUPABASE) await supabase.from('inversiones').delete().eq('id', id)
    setInversionesState(p => p.filter(i => i.id !== id))
  }, [])

  // ── RECURRENTES ────────────────────────────────────────────────────────
  const addRecurrente = useCallback(async (data) => {
    if (USE_SUPABASE) {
      const { data: row } = await supabase.from('recurrentes').insert(data).select().single()
      if (row) setRecurrentesState(p => [...p, row])
    } else {
      setRecurrentesState(p => [...p, {...data, id: uid()}])
    }
  }, [])

  const toggleRecurrente = useCallback(async (id) => {
    setRecurrentesState(p => p.map(r => {
      if (r.id !== id) return r
      const updated = {...r, activo: !r.activo}
      if (USE_SUPABASE) supabase.from('recurrentes').update({activo: updated.activo}).eq('id', id)
      return updated
    }))
  }, [])

  const deleteRecurrente = useCallback(async (id) => {
    if (USE_SUPABASE) await supabase.from('recurrentes').delete().eq('id', id)
    setRecurrentesState(p => p.filter(r => r.id !== id))
  }, [])

  // ── PRESUPUESTO ────────────────────────────────────────────────────────
  const savePresupuesto = useCallback(async (nuevo) => {
    setPresupuestoState(nuevo)
    if (USE_SUPABASE) {
      const rows = Object.entries(nuevo).map(([cat, monto]) => ({cat, monto}))
      await supabase.from('presupuesto').upsert(rows, {onConflict: 'cat'})
    }
  }, [])

  return {
    gastos, ingresos, inversiones, recurrentes, presupuesto, loading,
    addGasto, addGastosBulk, deleteGasto,
    addIngreso, deleteIngreso,
    addInversion, deleteInversion,
    addRecurrente, toggleRecurrente, deleteRecurrente,
    savePresupuesto,
  }
}
