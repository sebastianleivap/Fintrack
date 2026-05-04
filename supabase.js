*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg:       #0d0f14;
  --surface:  #161a22;
  --surface2: #1d2230;
  --border:   #252d3e;
  --accent:   #f0c060;
  --green:    #5be4a0;
  --blue:     #6ab4f5;
  --red:      #f06868;
  --text:     #e8eaf0;
  --muted:    #68748e;
  --fh: 'Syne', sans-serif;
  --fb: 'DM Sans', sans-serif;
  --r: 14px;
  --bottom-nav: 64px;
  --safe-bottom: env(safe-area-inset-bottom, 0px);
}

html, body, #root {
  height: 100%;
  background: var(--bg);
  color: var(--text);
  font-family: var(--fb);
  -webkit-font-smoothing: antialiased;
  overscroll-behavior: none;
}

/* Scrollbar */
::-webkit-scrollbar { width: 3px; }
::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }

/* Layout shell */
.shell {
  display: flex;
  flex-direction: column;
  height: 100%;
  max-width: 480px;
  margin: 0 auto;
  position: relative;
}

/* Top header */
.top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px 10px;
  background: var(--bg);
  position: sticky;
  top: 0;
  z-index: 10;
  border-bottom: 1px solid var(--border);
}
.top-bar-title {
  font-family: var(--fh);
  font-size: 1.1rem;
  font-weight: 700;
}
.top-bar-logo {
  font-family: var(--fh);
  font-weight: 800;
  font-size: 1.2rem;
  color: var(--accent);
}
.top-bar-logo span { color: var(--text); }

/* Scrollable content area */
.page-body {
  flex: 1;
  overflow-y: auto;
  padding: 16px 16px calc(var(--bottom-nav) + var(--safe-bottom) + 16px);
  -webkit-overflow-scrolling: touch;
}

/* Bottom nav */
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 480px;
  height: calc(var(--bottom-nav) + var(--safe-bottom));
  padding-bottom: var(--safe-bottom);
  background: var(--surface);
  border-top: 1px solid var(--border);
  display: flex;
  z-index: 100;
}
.nav-btn {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  cursor: pointer;
  color: var(--muted);
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 0.3px;
  text-transform: uppercase;
  transition: color 0.15s;
  -webkit-tap-highlight-color: transparent;
  user-select: none;
  border: none;
  background: none;
  font-family: var(--fb);
}
.nav-btn.active { color: var(--accent); }
.nav-icon { font-size: 1.3rem; line-height: 1; }

/* Cards */
.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--r);
  padding: 16px;
  margin-bottom: 12px;
}
.card-label {
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: 0.8px;
  margin-bottom: 4px;
}
.card-value {
  font-family: var(--fh);
  font-size: 1.5rem;
  font-weight: 700;
}
.card-sub { font-size: 0.75rem; color: var(--muted); margin-top: 2px; }

/* KPI row */
.kpi-row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 12px; }
.kpi-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--r);
  padding: 14px;
  border-top: 3px solid var(--border);
}
.kpi-label { font-size: 0.67rem; font-weight: 700; color: var(--muted); text-transform: uppercase; letter-spacing: 0.7px; margin-bottom: 5px; }
.kpi-value { font-family: var(--fh); font-size: 1.2rem; font-weight: 700; }
.kpi-delta { font-size: 0.72rem; margin-top: 2px; }

/* Section header */
.sec-hdr {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}
.sec-title { font-family: var(--fh); font-size: 0.95rem; font-weight: 700; }

/* Buttons */
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  padding: 10px 18px; border-radius: 10px; border: none;
  font-family: var(--fb); font-size: 0.875rem; font-weight: 600;
  cursor: pointer; transition: all 0.15s; -webkit-tap-highlight-color: transparent;
  white-space: nowrap;
}
.btn-primary   { background: var(--accent); color: #0d0f14; }
.btn-primary:active { background: #e0b050; }
.btn-secondary { background: var(--surface2); color: var(--text); border: 1px solid var(--border); }
.btn-secondary:active { background: var(--border); }
.btn-ghost     { background: transparent; color: var(--muted); }
.btn-danger    { background: rgba(240,104,104,0.12); color: var(--red); border: 1px solid rgba(240,104,104,0.25); }
.btn-sm { padding: 7px 13px; font-size: 0.8rem; border-radius: 8px; }
.btn-full { width: 100%; }
.btn-icon { width: 38px; height: 38px; padding: 0; border-radius: 10px; font-size: 1.1rem; }

/* Inputs */
.input, .sel {
  width: 100%;
  background: var(--surface2);
  border: 1px solid var(--border);
  border-radius: 10px;
  color: var(--text);
  font-family: var(--fb);
  font-size: 0.9rem;
  padding: 11px 13px;
  outline: none;
  transition: border-color 0.15s;
  -webkit-appearance: none;
}
.input:focus, .sel:focus { border-color: var(--accent); }
.input::placeholder { color: var(--muted); }
.label {
  display: block;
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 5px;
}
.fg { display: flex; flex-direction: column; gap: 4px; }
.form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }

/* Badges */
.badge { display: inline-block; padding: 3px 8px; border-radius: 20px; font-size: 0.7rem; font-weight: 600; }
.b-green  { background: rgba(91,228,160,0.14); color: var(--green); }
.b-yellow { background: rgba(240,192,96,0.14); color: var(--accent); }
.b-blue   { background: rgba(106,180,245,0.14); color: var(--blue); }
.b-red    { background: rgba(240,104,104,0.14); color: var(--red); }
.b-gray   { background: rgba(104,116,142,0.18); color: var(--muted); }

/* Transaction row */
.tx-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid var(--border);
}
.tx-row:last-child { border-bottom: none; }
.tx-icon {
  width: 38px; height: 38px; border-radius: 10px;
  display: flex; align-items: center; justify-content: center;
  font-size: 1rem; flex-shrink: 0;
}
.tx-body { flex: 1; min-width: 0; }
.tx-desc { font-size: 0.875rem; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.tx-meta { font-size: 0.72rem; color: var(--muted); margin-top: 1px; }
.tx-amount { font-family: var(--fh); font-size: 0.9rem; font-weight: 700; flex-shrink: 0; }

/* Progress bar */
.pb { height: 5px; background: var(--border); border-radius: 3px; overflow: hidden; }
.pf { height: 100%; border-radius: 3px; transition: width 0.4s; }

/* Bottom sheet modal */
.sheet-overlay {
  position: fixed; inset: 0; background: rgba(0,0,0,0.6);
  z-index: 200; display: flex; align-items: flex-end;
  animation: fadeIn 0.15s;
}
.sheet {
  background: var(--surface);
  border-radius: 20px 20px 0 0;
  width: 100%; max-width: 480px; margin: 0 auto;
  padding: 0 0 calc(16px + var(--safe-bottom));
  max-height: 92vh;
  overflow-y: auto;
  animation: slideUp 0.25s cubic-bezier(0.32,0.72,0,1);
}
.sheet-handle {
  width: 36px; height: 4px; background: var(--border);
  border-radius: 2px; margin: 12px auto 16px;
}
.sheet-title {
  font-family: var(--fh); font-size: 1rem; font-weight: 700;
  padding: 0 20px 16px;
  border-bottom: 1px solid var(--border);
  margin-bottom: 16px;
}
.sheet-body { padding: 0 20px; display: flex; flex-direction: column; gap: 13px; }
.sheet-footer { padding: 16px 20px 0; display: flex; gap: 10px; }

/* Chips */
.chips { display: flex; gap: 7px; flex-wrap: nowrap; overflow-x: auto; padding-bottom: 4px; -webkit-overflow-scrolling: touch; }
.chips::-webkit-scrollbar { display: none; }
.chip {
  display: inline-flex; align-items: center; white-space: nowrap;
  padding: 5px 12px; border-radius: 20px; font-size: 0.75rem; font-weight: 600;
  background: var(--surface2); color: var(--muted); border: 1px solid var(--border);
  cursor: pointer; transition: all 0.15s; flex-shrink: 0;
  -webkit-tap-highlight-color: transparent;
}
.chip.active { background: rgba(240,192,96,0.15); color: var(--accent); border-color: rgba(240,192,96,0.4); }

/* Upload zone */
.upload-zone {
  border: 2px dashed var(--border); border-radius: var(--r);
  padding: 30px 20px; text-align: center; cursor: pointer;
  transition: all 0.2s; color: var(--muted);
}
.upload-zone.drag, .upload-zone:active { border-color: var(--accent); color: var(--accent); }

/* Tabs (horizontal scroll) */
.htabs { display: flex; gap: 4px; overflow-x: auto; padding-bottom: 2px; margin-bottom: 14px; }
.htabs::-webkit-scrollbar { display: none; }
.htab {
  padding: 7px 16px; border-radius: 8px; white-space: nowrap;
  font-size: 0.82rem; font-weight: 600; color: var(--muted);
  cursor: pointer; flex-shrink: 0; transition: all 0.15s;
  -webkit-tap-highlight-color: transparent;
  background: var(--surface2); border: 1px solid var(--border);
}
.htab.active { background: var(--accent); color: #0d0f14; border-color: var(--accent); }

/* Misc */
.divider { border: none; border-top: 1px solid var(--border); margin: 12px 0; }
.dot { width: 8px; height: 8px; border-radius: 50%; display: inline-block; margin-right: 6px; flex-shrink: 0; }
.empty { text-align: center; padding: 40px 20px; color: var(--muted); }
.empty-icon { font-size: 2.5rem; margin-bottom: 8px; }
.positive { color: var(--green); }
.negative { color: var(--red); }
.tip { background: var(--surface2); border-left: 3px solid var(--accent); border-radius: 8px; padding: 10px 13px; font-size: 0.8rem; color: var(--muted); }

@keyframes fadeIn  { from { opacity: 0 } to { opacity: 1 } }
@keyframes slideUp { from { transform: translateY(100%) } to { transform: translateY(0) } }
@keyframes fadeUp  { from { opacity: 0; transform: translateY(10px) } to { opacity: 1; transform: translateY(0) } }

.fade-up { animation: fadeUp 0.25s both; }
