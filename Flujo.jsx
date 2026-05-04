export const CATS = [
  'Alimentación','Transporte','Vivienda','Salud','Entretenimiento',
  'Ropa','Educación','Servicios','Inversión','Otros'
]
export const BANCOS = [
  'Banco Chile','BCI','Santander','Itaú','Falabella','Ripley',
  'BICE','Scotiabank','Consorcio','MACH','Otro'
]
export const TIPOS_INV = ['Fondo Mutuo','APV','Depósito a Plazo','Ahorro']
export const MESES     = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic']

export const CAT_COLORS = {
  'Alimentación':'#f0c060','Transporte':'#6ab4f5','Vivienda':'#f06868',
  'Salud':'#5be4a0','Entretenimiento':'#c084fc','Ropa':'#fb923c',
  'Servicios':'#38bdf8','Educación':'#a3e635','Inversión':'#34d399','Otros':'#94a3b8'
}
export const CAT_ICONS = {
  'Alimentación':'🍔','Transporte':'🚗','Vivienda':'🏠','Salud':'💊',
  'Entretenimiento':'🎬','Ropa':'👕','Educación':'📚','Servicios':'⚡',
  'Inversión':'📈','Otros':'📦'
}

export const fmt  = n => '$' + Math.round(n).toLocaleString('es-CL')
export const fmtK = n => n >= 1e6 ? '$' + (n/1e6).toFixed(1) + 'M' : '$' + Math.round(n/1000) + 'k'
export const today = () => new Date().toISOString().split('T')[0]

export function parseExcelDate(v) {
  if (!v && v !== 0) return today()
  if (typeof v === 'number' || /^\d{5}$/.test(String(v).trim())) {
    const serial = +v
    if (serial > 40000 && serial < 60000) {
      const d = new Date(Date.UTC(1899,11,30) + serial * 86400000)
      if (!isNaN(d)) return d.toISOString().split('T')[0]
    }
  }
  const s = String(v).trim()
  const m1 = s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/)
  if (m1) { const d = new Date(`${m1[3]}-${m1[2].padStart(2,'0')}-${m1[1].padStart(2,'0')}`); if (!isNaN(d)) return d.toISOString().split('T')[0] }
  const m2 = s.match(/^(\d{4})[\/\-]\d/)
  if (m2) { const d = new Date(s.substring(0,10)); if (!isNaN(d)) return d.toISOString().split('T')[0] }
  const d = new Date(s)
  return isNaN(d) ? today() : d.toISOString().split('T')[0]
}

export function parseMonto(v) {
  if (!v && v !== 0) return 0
  if (typeof v === 'number') return Math.abs(Math.round(v))
  const clean = String(v).replace(/[$\s]/g,'').replace(/\.(?=\d{3})/g,'').replace(',','.')
  const n = parseFloat(clean)
  return isNaN(n) ? 0 : Math.abs(Math.round(n))
}

export const FIELD_ALIASES = {
  fecha:   ['fecha','date','fec','f. operacion','fecha operacion','fecha transaccion','fecha mov','f.op','dia'],
  desc:    ['descripcion','descripción','glosa','detalle','concepto','comercio','nombre','motivo','detail'],
  monto:   ['monto','cargo','importe','valor','amount','debito','debito','abono','total'],
  banco:   ['banco','bank','entidad','institucion'],
  tarjeta: ['tarjeta','cuenta','card','producto','medio de pago','numero tarjeta'],
  cat:     ['categoria','categoría','category','tipo','rubro'],
}

export function normalize(s) {
  return (s||'').toString().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()
}
export function detectCol(headers, field) {
  const aliases = FIELD_ALIASES[field]
  for (const h of headers) {
    const hn = normalize(h)
    for (const a of aliases) { if (hn.includes(normalize(a))) return h }
  }
  return ''
}

export function rentCLP(inv) {
  const dias = Math.floor((Date.now() - new Date(inv.inicio)) / 86400000)
  return Math.round(inv.monto * (inv.tasa / 100) * (dias / 365))
}
