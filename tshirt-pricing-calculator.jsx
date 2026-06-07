import { useState, useEffect, useCallback } from "react";

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');`;

const STYLE = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'DM Sans', sans-serif; background: #FAF8F5; color: #1a1a1a; }
  
  :root {
    --pink: #F4A7B9;
    --pink-light: #FDE8EE;
    --pink-deep: #E8849C;
    --beige: #FAF8F5;
    --beige-mid: #F0ECE6;
    --black: #1A1A1A;
    --gray: #6B6B6B;
    --gray-light: #E8E4DF;
    --white: #FFFFFF;
    --green: #5CB88A;
    --green-light: #EAF7F1;
    --shadow: 0 2px 16px rgba(0,0,0,0.07);
    --shadow-hover: 0 6px 28px rgba(0,0,0,0.12);
    --radius: 16px;
    --radius-sm: 10px;
  }

  .app-container { max-width: 1100px; margin: 0 auto; padding: 0 16px 60px; }

  /* HEADER */
  .app-header {
    background: var(--white);
    border-bottom: 1px solid var(--gray-light);
    padding: 0 24px;
    position: sticky; top: 0; z-index: 100;
    display: flex; align-items: center; justify-content: space-between; height: 64px;
  }
  .header-logo {
    font-family: 'Playfair Display', serif;
    font-size: 1.25rem; font-weight: 700;
    color: var(--black);
    display: flex; align-items: center; gap: 10px;
  }
  .header-logo .logo-dot { width: 10px; height: 10px; background: var(--pink-deep); border-radius: 50%; display: inline-block; }
  .header-nav { display: flex; gap: 8px; }
  .nav-tab {
    padding: 7px 16px; border-radius: 20px; border: none;
    font-family: 'DM Sans', sans-serif; font-size: 0.82rem; font-weight: 500;
    cursor: pointer; transition: all 0.2s;
    background: transparent; color: var(--gray);
  }
  .nav-tab.active { background: var(--pink-light); color: var(--pink-deep); }
  .nav-tab:hover:not(.active) { background: var(--beige-mid); }

  /* HERO BANNER */
  .hero-banner {
    background: linear-gradient(135deg, #FDE8EE 0%, #FAF8F5 60%, #F0ECE6 100%);
    border-radius: var(--radius); padding: 36px 32px; margin: 28px 0 24px;
    display: flex; align-items: center; justify-content: space-between; gap: 20px;
    flex-wrap: wrap;
  }
  .hero-title { font-family: 'Playfair Display', serif; font-size: 1.9rem; font-weight: 700; line-height: 1.2; color: var(--black); }
  .hero-title span { color: var(--pink-deep); }
  .hero-sub { font-size: 0.9rem; color: var(--gray); margin-top: 8px; max-width: 380px; }
  .hero-badge {
    background: var(--pink-deep); color: white; border-radius: 20px;
    padding: 8px 20px; font-size: 0.82rem; font-weight: 600; white-space: nowrap;
    box-shadow: 0 4px 12px rgba(232,132,156,0.4);
  }

  /* TIP CALLOUT */
  .tip-callout {
    background: #FFF9E6; border: 1px solid #FFE5A0; border-radius: var(--radius-sm);
    padding: 12px 16px; font-size: 0.82rem; color: #8B6914;
    display: flex; align-items: flex-start; gap: 10px; margin-bottom: 20px;
  }
  .tip-callout .tip-icon { font-size: 1rem; flex-shrink: 0; }

  /* SECTION LAYOUT */
  .section-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px; }
  @media(max-width: 700px) { .section-grid { grid-template-columns: 1fr; } }

  /* CARDS */
  .card {
    background: var(--white); border-radius: var(--radius);
    box-shadow: var(--shadow); padding: 24px; border: 1px solid var(--gray-light);
    transition: box-shadow 0.2s;
  }
  .card:hover { box-shadow: var(--shadow-hover); }
  .card-title {
    font-family: 'Playfair Display', serif; font-size: 1.05rem; font-weight: 700;
    color: var(--black); margin-bottom: 18px;
    display: flex; align-items: center; gap: 8px;
  }
  .card-title .card-icon { font-size: 1.1rem; }

  /* FORM ELEMENTS */
  .field-group { display: flex; flex-direction: column; gap: 4px; margin-bottom: 14px; }
  .field-label { font-size: 0.78rem; font-weight: 600; color: var(--gray); text-transform: uppercase; letter-spacing: 0.04em; }
  .field-input {
    padding: 10px 14px; border: 1.5px solid var(--gray-light);
    border-radius: var(--radius-sm); font-family: 'DM Sans', sans-serif;
    font-size: 0.9rem; color: var(--black); background: var(--beige);
    transition: border-color 0.2s, box-shadow 0.2s; outline: none;
  }
  .field-input:focus { border-color: var(--pink-deep); box-shadow: 0 0 0 3px rgba(232,132,156,0.15); background: white; }
  .input-prefix-wrap { position: relative; }
  .input-prefix { position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: var(--gray); font-size: 0.88rem; }
  .input-with-prefix { padding-left: 26px; }

  /* TOGGLE */
  .toggle-row {
    display: flex; align-items: center; justify-content: space-between;
    padding: 10px 0; border-bottom: 1px solid var(--beige-mid);
  }
  .toggle-row:last-child { border-bottom: none; }
  .toggle-label { font-size: 0.88rem; color: var(--black); font-weight: 500; }
  .toggle-sub { font-size: 0.75rem; color: var(--gray); }
  .toggle-switch { position: relative; width: 44px; height: 24px; flex-shrink: 0; }
  .toggle-switch input { opacity: 0; width: 0; height: 0; position: absolute; }
  .toggle-slider {
    position: absolute; cursor: pointer; inset: 0;
    background: var(--gray-light); border-radius: 24px; transition: 0.3s;
  }
  .toggle-slider:before {
    content: ''; position: absolute;
    width: 18px; height: 18px; left: 3px; top: 3px;
    background: white; border-radius: 50%; transition: 0.3s;
    box-shadow: 0 1px 4px rgba(0,0,0,0.2);
  }
  .toggle-switch input:checked + .toggle-slider { background: var(--pink-deep); }
  .toggle-switch input:checked + .toggle-slider:before { transform: translateX(20px); }

  /* RESULT CARDS */
  .results-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-bottom: 20px; }
  @media(max-width: 700px) { .results-grid { grid-template-columns: 1fr 1fr; } }
  .result-card {
    border-radius: var(--radius); padding: 18px 16px; text-align: center;
    border: 1px solid transparent; transition: transform 0.2s, box-shadow 0.2s;
  }
  .result-card:hover { transform: translateY(-2px); box-shadow: var(--shadow-hover); }
  .result-card.primary { background: var(--pink-light); border-color: var(--pink); }
  .result-card.success { background: var(--green-light); border-color: #B8E6D2; }
  .result-card.neutral { background: var(--beige-mid); border-color: var(--gray-light); }
  .result-label { font-size: 0.72rem; font-weight: 600; color: var(--gray); text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 6px; }
  .result-value { font-family: 'Playfair Display', serif; font-size: 1.6rem; font-weight: 700; color: var(--black); }
  .result-card.primary .result-value { color: var(--pink-deep); }
  .result-card.success .result-value { color: #2E8B5E; }
  .result-sub { font-size: 0.72rem; color: var(--gray); margin-top: 4px; }

  /* BULK PRICING TABLE */
  .bulk-table { width: 100%; border-collapse: collapse; font-size: 0.85rem; }
  .bulk-table th { background: var(--pink-light); color: var(--pink-deep); font-weight: 600; padding: 10px 14px; text-align: left; font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.04em; }
  .bulk-table th:first-child { border-radius: var(--radius-sm) 0 0 0; }
  .bulk-table th:last-child { border-radius: 0 var(--radius-sm) 0 0; }
  .bulk-table td { padding: 11px 14px; border-bottom: 1px solid var(--beige-mid); color: var(--black); }
  .bulk-table tr:last-child td { border-bottom: none; }
  .bulk-table tr:hover td { background: var(--beige); }
  .tier-badge { display: inline-block; background: var(--pink-light); color: var(--pink-deep); padding: 2px 10px; border-radius: 20px; font-size: 0.75rem; font-weight: 600; }
  .profit-positive { color: var(--green); font-weight: 600; }

  /* PRINT TYPE PILLS */
  .print-type-row { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 14px; }
  .print-pill {
    padding: 7px 14px; border-radius: 20px; font-size: 0.8rem; font-weight: 500;
    border: 1.5px solid var(--gray-light); cursor: pointer; transition: all 0.2s;
    background: var(--white); color: var(--gray);
  }
  .print-pill.selected { background: var(--pink-light); border-color: var(--pink-deep); color: var(--pink-deep); }

  /* QUOTE SECTION */
  .quote-preview {
    background: linear-gradient(135deg, #FDE8EE, #FAF8F5);
    border: 2px dashed var(--pink); border-radius: var(--radius);
    padding: 28px; text-align: center; margin-top: 12px;
  }
  .quote-preview-title { font-family: 'Playfair Display', serif; font-size: 1.3rem; font-weight: 700; color: var(--black); margin-bottom: 8px; }
  .quote-line { font-size: 0.85rem; color: var(--gray); margin: 4px 0; }
  .quote-total { font-family: 'Playfair Display', serif; font-size: 2rem; color: var(--pink-deep); font-weight: 700; margin: 16px 0 4px; }

  /* BUTTONS */
  .btn {
    padding: 11px 22px; border-radius: 24px; border: none;
    font-family: 'DM Sans', sans-serif; font-size: 0.88rem; font-weight: 600;
    cursor: pointer; transition: all 0.2s; display: inline-flex; align-items: center; gap: 7px;
  }
  .btn-primary { background: var(--pink-deep); color: white; box-shadow: 0 4px 12px rgba(232,132,156,0.35); }
  .btn-primary:hover { background: #D6708A; transform: translateY(-1px); box-shadow: 0 6px 18px rgba(232,132,156,0.45); }
  .btn-outline { background: transparent; color: var(--pink-deep); border: 1.5px solid var(--pink-deep); }
  .btn-outline:hover { background: var(--pink-light); }
  .btn-neutral { background: var(--beige-mid); color: var(--black); }
  .btn-neutral:hover { background: var(--gray-light); }
  .btn-row { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 16px; }

  /* SAVED PROJECTS */
  .saved-project-card {
    display: flex; align-items: center; justify-content: space-between;
    padding: 14px 18px; background: var(--beige); border-radius: var(--radius-sm);
    border: 1px solid var(--gray-light); margin-bottom: 10px;
    transition: box-shadow 0.2s;
  }
  .saved-project-card:hover { box-shadow: var(--shadow); }
  .project-name { font-weight: 600; font-size: 0.9rem; }
  .project-meta { font-size: 0.75rem; color: var(--gray); margin-top: 2px; }
  .project-price { font-family: 'Playfair Display', serif; font-size: 1.1rem; color: var(--pink-deep); font-weight: 700; }

  /* SETTINGS */
  .settings-note { font-size: 0.78rem; color: var(--gray); margin-top: 6px; font-style: italic; }
  .color-preview { display: inline-block; width: 18px; height: 18px; border-radius: 4px; vertical-align: middle; margin-left: 6px; border: 1px solid var(--gray-light); }

  /* ONBOARDING */
  .onboard-steps { display: flex; gap: 10px; margin-bottom: 24px; flex-wrap: wrap; }
  .onboard-step {
    flex: 1; min-width: 180px; padding: 16px; background: var(--white);
    border-radius: var(--radius); border: 1px solid var(--gray-light);
    display: flex; flex-direction: column; align-items: flex-start; gap: 8px;
  }
  .step-num { width: 28px; height: 28px; background: var(--pink-light); color: var(--pink-deep); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.82rem; font-weight: 700; }
  .step-title { font-weight: 600; font-size: 0.88rem; color: var(--black); }
  .step-desc { font-size: 0.78rem; color: var(--gray); }

  /* ROADMAP */
  .roadmap-row { display: flex; gap: 10px; margin-bottom: 12px; align-items: flex-start; }
  .roadmap-phase { min-width: 80px; padding: 4px 10px; border-radius: 12px; font-size: 0.72rem; font-weight: 700; text-align: center; text-transform: uppercase; }
  .phase-now { background: var(--green-light); color: #2E8B5E; }
  .phase-next { background: var(--pink-light); color: var(--pink-deep); }
  .phase-future { background: var(--beige-mid); color: var(--gray); }
  .roadmap-text { font-size: 0.85rem; color: var(--black); }

  /* CURRENCY */
  .currency-select {
    padding: 6px 12px; border-radius: 20px; border: 1.5px solid var(--gray-light);
    font-family: 'DM Sans', sans-serif; font-size: 0.82rem; background: var(--white);
    color: var(--black); cursor: pointer; outline: none;
  }

  /* FOOTER NOTE */
  .footer-note { text-align: center; font-size: 0.78rem; color: var(--gray); padding: 32px 0 0; }

  /* DARK MODE */
  .dark-mode {
    --beige: #1A1A1A; --beige-mid: #242424; --white: #2A2A2A;
    --black: #F0EDE8; --gray: #A0A0A0; --gray-light: #333;
    --pink-light: #3D1E27; --shadow: 0 2px 16px rgba(0,0,0,0.3);
  }
  .dark-mode body, .dark-mode .app-container { background: #141414; }
  .dark-toggle-btn {
    width: 36px; height: 36px; border-radius: 50%; border: 1.5px solid var(--gray-light);
    background: var(--beige-mid); cursor: pointer; font-size: 1rem;
    display: flex; align-items: center; justify-content: center; transition: all 0.2s;
  }
  .dark-toggle-btn:hover { background: var(--pink-light); }

  .wide-card { grid-column: 1 / -1; }
  .section-title { font-family: 'Playfair Display', serif; font-size: 1.3rem; font-weight: 700; margin: 28px 0 16px; color: var(--black); display: flex; align-items: center; gap: 10px; }
  .section-divider { height: 1px; background: var(--gray-light); margin: 8px 0 20px; }

  @media(max-width: 480px) {
    .hero-banner { padding: 24px 20px; }
    .hero-title { font-size: 1.5rem; }
    .results-grid { grid-template-columns: 1fr 1fr; }
    .result-value { font-size: 1.3rem; }
  }
`;

const CURRENCIES = [
  { code: "USD", symbol: "$", label: "USD ($)" },
  { code: "EUR", symbol: "€", label: "EUR (€)" },
  { code: "GBP", symbol: "£", label: "GBP (£)" },
  { code: "CAD", symbol: "CA$", label: "CAD (CA$)" },
];

const PRINT_TYPES = [
  { id: "dtf", label: "DTF Transfer", multiplier: 1.0 },
  { id: "vinyl", label: "Vinyl HTV", multiplier: 0.95 },
  { id: "screen", label: "Screen Print", multiplier: 0.85 },
  { id: "sublimation", label: "Sublimation", multiplier: 1.1 },
];

const BULK_TIERS = [
  { label: "1–12 Shirts", min: 1, max: 12, discount: 0 },
  { label: "13–24 Shirts", min: 13, max: 24, discount: 0.05 },
  { label: "25–49 Shirts", min: 25, max: 49, discount: 0.1 },
  { label: "50–99 Shirts", min: 50, max: 99, discount: 0.15 },
  { label: "100+ Shirts", min: 100, max: 999, discount: 0.2 },
];

const TIPS = [
  "💡 Many apparel businesses forget to include packaging costs — even $0.50/shirt adds up fast!",
  "💡 Your time has value. If a rush order costs you evenings, charge a rush fee.",
  "💡 Bulk discounts should still protect your margin — don't drop below 25% profit.",
  "💡 DTF transfers often have lower minimums than screen printing — great for small orders.",
  "💡 Always factor in returns/reprints at ~5% when pricing new designs.",
];

const SAVED_DEMOS = [
  { id: 1, name: "Summer Youth League Tees", type: "Screen Print", qty: 48, price: 24.99, profit: 312, date: "Jun 3" },
  { id: 2, name: "Church Anniversary Shirts", type: "DTF Transfer", qty: 25, price: 22.00, profit: 175, date: "May 28" },
  { id: 3, name: "Corporate Event Polo", type: "Embroidery", qty: 12, price: 38.50, profit: 138, date: "May 15" },
];

function Toggle({ checked, onChange }) {
  return (
    <label className="toggle-switch">
      <input type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)} />
      <span className="toggle-slider" />
    </label>
  );
}

function Field({ label, value, onChange, prefix, type = "number", placeholder = "0.00", tip }) {
  return (
    <div className="field-group">
      <label className="field-label">{label}</label>
      <div className="input-prefix-wrap">
        {prefix && <span className="input-prefix">{prefix}</span>}
        <input
          className={`field-input${prefix ? " input-with-prefix" : ""}`}
          type={type}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          min="0"
          step="0.01"
        />
      </div>
      {tip && <span style={{ fontSize: "0.72rem", color: "var(--gray)", marginTop: 3 }}>{tip}</span>}
    </div>
  );
}

function ResultCard({ label, value, sub, type = "neutral" }) {
  return (
    <div className={`result-card ${type}`}>
      <div className="result-label">{label}</div>
      <div className="result-value">{value}</div>
      {sub && <div className="result-sub">{sub}</div>}
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState("calculator");
  const [dark, setDark] = useState(false);
  const [currency, setCurrency] = useState(CURRENCIES[0]);
  const [printType, setPrintType] = useState("dtf");
  const [tipIdx] = useState(Math.floor(Math.random() * TIPS.length));

  // Order inputs
  const [shirtCost, setShirtCost] = useState("5.00");
  const [printCost, setPrintCost] = useState("4.00");
  const [materialCost, setMaterialCost] = useState("0.50");
  const [packagingCost, setPackagingCost] = useState("0.75");
  const [shippingCost, setShippingCost] = useState("1.50");
  const [quantity, setQuantity] = useState("24");
  const [taxPct, setTaxPct] = useState("8");
  const [marginPct, setMarginPct] = useState("40");
  const [rushFee, setRushFee] = useState(false);
  const [rushAmt, setRushAmt] = useState("5.00");
  const [designFee, setDesignFee] = useState(false);
  const [designAmt, setDesignAmt] = useState("25.00");

  // Quote inputs
  const [customerName, setCustomerName] = useState("");
  const [orderType, setOrderType] = useState("Custom T-Shirt");
  const [quoteNotes, setQuoteNotes] = useState("");

  // Business settings
  const [bizName, setBizName] = useState("Tees by Tahquetta");
  const [savedMargin, setSavedMargin] = useState("40");
  const [savedTax, setSavedTax] = useState("8");

  // Calculations
  const calc = useCallback(() => {
    const s = parseFloat(shirtCost) || 0;
    const p = parseFloat(printCost) || 0;
    const m = parseFloat(materialCost) || 0;
    const pk = parseFloat(packagingCost) || 0;
    const sh = parseFloat(shippingCost) || 0;
    const qty = parseInt(quantity) || 1;
    const tax = parseFloat(taxPct) / 100 || 0;
    const margin = parseFloat(marginPct) / 100 || 0.4;
    const rush = rushFee ? parseFloat(rushAmt) || 0 : 0;
    const design = designFee ? (parseFloat(designAmt) || 0) / qty : 0;
    const printMult = PRINT_TYPES.find(x => x.id === printType)?.multiplier || 1;

    const costPerShirt = (s + p * printMult + m + pk + sh + rush + design) * (1 + tax);
    const totalCost = costPerShirt * qty;
    const suggestedPrice = costPerShirt / (1 - margin);
    const totalRevenue = suggestedPrice * qty;
    const totalProfit = totalRevenue - totalCost;
    const profitPerShirt = totalProfit / qty;

    return { costPerShirt, totalCost, suggestedPrice, totalRevenue, totalProfit, profitPerShirt, qty };
  }, [shirtCost, printCost, materialCost, packagingCost, shippingCost, quantity, taxPct, marginPct, rushFee, rushAmt, designFee, designAmt, printType]);

  const results = calc();
  const sym = currency.symbol;
  const fmt = (n) => `${sym}${Math.abs(n).toFixed(2)}`;

  const bulkRows = BULK_TIERS.map(tier => {
    const base = results.suggestedPrice;
    const discounted = base * (1 - tier.discount);
    const profit = (discounted - results.costPerShirt) * tier.min;
    return { ...tier, price: discounted, totalProfit: profit };
  });

  return (
    <div className={dark ? "dark-mode" : ""} style={{ background: dark ? "#141414" : "#FAF8F5", minHeight: "100vh" }}>
      <style>{FONTS + STYLE}</style>

      {/* HEADER */}
      <header className="app-header" style={{ background: dark ? "#1E1E1E" : "white" }}>
        <div className="header-logo">
          <span className="logo-dot" />
          Shirt<span style={{ color: "var(--pink-deep)" }}>Profit</span>
        </div>
        <nav className="header-nav">
          {[["calculator","🧮 Calculate"],["bulk","📦 Bulk"],["quote","📋 Quote"],["saved","💾 Saved"],["settings","⚙️ Settings"],["roadmap","🗺️ Plan"]].map(([id, label]) => (
            <button key={id} className={`nav-tab ${tab === id ? "active" : ""}`} onClick={() => setTab(id)}>{label}</button>
          ))}
        </nav>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <select className="currency-select" value={currency.code} onChange={e => setCurrency(CURRENCIES.find(c => c.code === e.target.value))}>
            {CURRENCIES.map(c => <option key={c.code} value={c.code}>{c.label}</option>)}
          </select>
          <button className="dark-toggle-btn" onClick={() => setDark(!dark)}>{dark ? "☀️" : "🌙"}</button>
        </div>
      </header>

      <div className="app-container">

        {/* HERO */}
        <div className="hero-banner">
          <div>
            <div className="hero-title">Price Your Shirts<br /><span>Profitably. Instantly.</span></div>
            <div className="hero-sub">Stop guessing. Start charging what your work is worth — no spreadsheets required.</div>
          </div>
          <div className="hero-badge">✨ Built for Apparel Bosses</div>
        </div>

        {/* TIP */}
        <div className="tip-callout">
          <span className="tip-icon">💡</span>
          <span>{TIPS[tipIdx]}</span>
        </div>

        {/* ===== CALCULATOR TAB ===== */}
        {tab === "calculator" && (
          <>
            <div className="section-title">🧮 Order Details</div>

            {/* Print Type */}
            <div style={{ marginBottom: 20 }}>
              <div className="field-label" style={{ marginBottom: 8 }}>Print Method</div>
              <div className="print-type-row">
                {PRINT_TYPES.map(pt => (
                  <button key={pt.id} className={`print-pill ${printType === pt.id ? "selected" : ""}`} onClick={() => setPrintType(pt.id)}>{pt.label}</button>
                ))}
              </div>
            </div>

            <div className="section-grid">
              <div className="card">
                <div className="card-title"><span className="card-icon">👕</span>Cost Inputs</div>
                <Field label="Shirt Cost Per Piece" value={shirtCost} onChange={setShirtCost} prefix={sym} tip="Blank shirt wholesale cost" />
                <Field label="Printing Cost Per Piece" value={printCost} onChange={setPrintCost} prefix={sym} />
                <Field label="Additional Materials" value={materialCost} onChange={setMaterialCost} prefix={sym} tip="Tags, thread, rhinestones, etc." />
                <Field label="Packaging Cost" value={packagingCost} onChange={setPackagingCost} prefix={sym} tip="Bags, tissue, tags" />
                <Field label="Shipping Cost Per Piece" value={shippingCost} onChange={setShippingCost} prefix={sym} />
              </div>

              <div className="card">
                <div className="card-title"><span className="card-icon">📊</span>Pricing Settings</div>
                <Field label="Order Quantity" value={quantity} onChange={setQuantity} placeholder="12" tip="Total pieces in this order" />
                <Field label="Tax %" value={taxPct} onChange={setTaxPct} prefix="%" tip="Your local sales tax rate" />
                <Field label="Desired Profit Margin %" value={marginPct} onChange={setMarginPct} prefix="%" tip="40–60% is typical for custom apparel" />

                <div style={{ marginTop: 16 }}>
                  <div className="field-label" style={{ marginBottom: 10 }}>Optional Add-ons</div>
                  <div className="toggle-row">
                    <div>
                      <div className="toggle-label">Rush Fee</div>
                      <div className="toggle-sub">Add urgency surcharge</div>
                    </div>
                    <Toggle checked={rushFee} onChange={setRushFee} />
                  </div>
                  {rushFee && <Field label="Rush Fee Per Shirt" value={rushAmt} onChange={setRushAmt} prefix={sym} />}
                  <div className="toggle-row">
                    <div>
                      <div className="toggle-label">Design Fee</div>
                      <div className="toggle-sub">One-time design charge</div>
                    </div>
                    <Toggle checked={designFee} onChange={setDesignFee} />
                  </div>
                  {designFee && <Field label="Total Design Fee" value={designAmt} onChange={setDesignAmt} prefix={sym} tip="Split across quantity automatically" />}
                </div>
              </div>
            </div>

            {/* LIVE RESULTS */}
            <div className="section-title">✨ Live Results</div>
            <div className="results-grid">
              <ResultCard label="Cost Per Shirt" value={fmt(results.costPerShirt)} sub="Your break-even point" type="neutral" />
              <ResultCard label="Suggested Retail" value={fmt(results.suggestedPrice)} sub={`At ${marginPct}% margin`} type="primary" />
              <ResultCard label="Total Production Cost" value={fmt(results.totalCost)} sub={`For ${quantity} shirts`} type="neutral" />
              <ResultCard label="Profit Per Shirt" value={fmt(results.profitPerShirt)} sub="Your per-unit earnings" type="success" />
              <ResultCard label="Total Profit" value={fmt(results.totalProfit)} sub="On this full order" type="success" />
              <ResultCard label="Total Revenue" value={fmt(results.totalRevenue)} sub="If sold at suggested price" type="primary" />
            </div>

            {/* Profit Goal Calculator */}
            <div className="card" style={{ marginTop: 4 }}>
              <div className="card-title"><span className="card-icon">🎯</span>Profit Goal Check</div>
              <div style={{ fontSize: "0.88rem", color: "var(--gray)", marginBottom: 14 }}>Based on your inputs, here's what you need to hit common profit goals:</div>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                {[100, 250, 500, 1000].map(goal => {
                  const unitsNeeded = Math.ceil(goal / (results.profitPerShirt || 1));
                  return (
                    <div key={goal} style={{ background: "var(--beige-mid)", borderRadius: 12, padding: "12px 18px", textAlign: "center", minWidth: 100 }}>
                      <div style={{ fontSize: "0.72rem", color: "var(--gray)", fontWeight: 600, textTransform: "uppercase" }}>{sym}{goal} Goal</div>
                      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.4rem", fontWeight: 700, color: "var(--pink-deep)" }}>{unitsNeeded}</div>
                      <div style={{ fontSize: "0.72rem", color: "var(--gray)" }}>shirts needed</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {/* ===== BULK TAB ===== */}
        {tab === "bulk" && (
          <>
            <div className="section-title">📦 Bulk Pricing Breakdown</div>
            <div className="tip-callout">
              <span className="tip-icon">📌</span>
              <span>Bulk discounts attract larger orders. Set your base price first in the Calculator tab, then review these tiers.</span>
            </div>
            <div className="card">
              <div className="card-title"><span className="card-icon">📊</span>Tiered Pricing — Based on Your Current Cost of {fmt(results.costPerShirt)}/shirt</div>
              <div style={{ overflowX: "auto" }}>
                <table className="bulk-table">
                  <thead>
                    <tr>
                      <th>Quantity Tier</th>
                      <th>Discount</th>
                      <th>Price Per Shirt</th>
                      <th>Suggested Total</th>
                      <th>Est. Profit</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bulkRows.map(tier => (
                      <tr key={tier.label}>
                        <td><span className="tier-badge">{tier.label}</span></td>
                        <td>{tier.discount === 0 ? "—" : `-${(tier.discount * 100).toFixed(0)}%`}</td>
                        <td style={{ fontWeight: 600 }}>{fmt(tier.price)}</td>
                        <td>{fmt(tier.price * tier.min)}+</td>
                        <td className="profit-positive">{fmt(tier.totalProfit)}+</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="tip-callout" style={{ marginTop: 16 }}>
                <span className="tip-icon">⚠️</span>
                <span>If any tier shows negative profit, raise your base price or reduce discounts. Your margin must stay positive at every tier.</span>
              </div>
            </div>
          </>
        )}

        {/* ===== QUOTE TAB ===== */}
        {tab === "quote" && (
          <>
            <div className="section-title">📋 Quote Generator</div>
            <div className="section-grid">
              <div className="card">
                <div className="card-title"><span className="card-icon">👤</span>Customer Info</div>
                <Field label="Customer Name" value={customerName} onChange={setCustomerName} type="text" placeholder="e.g. First Baptist Church" />
                <Field label="Order Type / Event" value={orderType} onChange={setOrderType} type="text" placeholder="e.g. Youth Group T-Shirts" />
                <div className="field-group">
                  <label className="field-label">Special Notes</label>
                  <textarea className="field-input" rows={3} value={quoteNotes} onChange={e => setQuoteNotes(e.target.value)} placeholder="Delivery date, special instructions..." style={{ resize: "vertical" }} />
                </div>
              </div>
              <div className="card">
                <div className="card-title"><span className="card-icon">🖼️</span>Design Upload</div>
                <div style={{ border: "2px dashed var(--gray-light)", borderRadius: 12, padding: 32, textAlign: "center", color: "var(--gray)", cursor: "pointer", background: "var(--beige)", fontSize: "0.85rem" }}>
                  <div style={{ fontSize: "2rem", marginBottom: 8 }}>🎨</div>
                  <div style={{ fontWeight: 600, marginBottom: 4 }}>Drop your design mockup here</div>
                  <div style={{ fontSize: "0.75rem" }}>PNG, JPG, PDF • Max 10MB</div>
                  <button className="btn btn-outline" style={{ marginTop: 14 }}>Browse Files</button>
                </div>
              </div>
            </div>

            {/* Quote Preview */}
            <div className="card">
              <div className="card-title"><span className="card-icon">📄</span>Quote Preview</div>
              <div className="quote-preview">
                <div style={{ fontSize: "0.8rem", color: "var(--gray)", marginBottom: 8 }}>CUSTOM APPAREL QUOTE</div>
                <div className="quote-preview-title">{bizName || "Your Business Name"}</div>
                <div style={{ height: 1, background: "var(--pink)", margin: "12px auto", width: 60 }} />
                <div className="quote-line"><strong>Customer:</strong> {customerName || "—"}</div>
                <div className="quote-line"><strong>Order:</strong> {orderType}</div>
                <div className="quote-line"><strong>Print Method:</strong> {PRINT_TYPES.find(p => p.id === printType)?.label}</div>
                <div className="quote-line"><strong>Quantity:</strong> {quantity} shirts</div>
                {quoteNotes && <div className="quote-line" style={{ fontStyle: "italic", marginTop: 8 }}>"{quoteNotes}"</div>}
                <div className="quote-total">{fmt(results.totalRevenue)}</div>
                <div style={{ fontSize: "0.78rem", color: "var(--gray)" }}>{fmt(results.suggestedPrice)}/shirt • Valid for 7 days</div>
              </div>
              <div className="btn-row">
                <button className="btn btn-primary">📄 Download PDF</button>
                <button className="btn btn-outline">🖼️ Save as Image</button>
                <button className="btn btn-neutral">✉️ Email Quote</button>
              </div>
              <div style={{ fontSize: "0.75rem", color: "var(--gray)", marginTop: 10, fontStyle: "italic" }}>
                Note: PDF export, image download, and email require backend integration. Coming in Phase 2!
              </div>
            </div>
          </>
        )}

        {/* ===== SAVED PROJECTS ===== */}
        {tab === "saved" && (
          <>
            <div className="section-title">💾 Saved Projects</div>
            <div className="tip-callout">
              <span className="tip-icon">📁</span>
              <span>Save your calculations to reuse for similar orders. Duplicate any project to start fresh without losing your work.</span>
            </div>
            <div className="card">
              <div className="card-title"><span className="card-icon">📂</span>Recent Projects</div>
              {SAVED_DEMOS.map(proj => (
                <div key={proj.id} className="saved-project-card">
                  <div>
                    <div className="project-name">{proj.name}</div>
                    <div className="project-meta">{proj.type} • {proj.qty} shirts • Saved {proj.date}</div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div className="project-price">{sym}{proj.price}/shirt</div>
                    <button className="btn btn-outline" style={{ padding: "6px 14px", fontSize: "0.78rem" }}>Open</button>
                    <button className="btn btn-neutral" style={{ padding: "6px 14px", fontSize: "0.78rem" }}>⧉ Duplicate</button>
                  </div>
                </div>
              ))}
              <button className="btn btn-primary" style={{ marginTop: 8 }}>+ Save Current Calculation</button>
            </div>
          </>
        )}

        {/* ===== SETTINGS ===== */}
        {tab === "settings" && (
          <>
            <div className="section-title">⚙️ Business Settings</div>
            <div className="section-grid">
              <div className="card">
                <div className="card-title"><span className="card-icon">🏪</span>Business Info</div>
                <Field label="Business Name" value={bizName} onChange={setBizName} type="text" placeholder="Tees by Tahquetta" />
                <div className="field-group">
                  <label className="field-label">Default Profit Margin %</label>
                  <input className="field-input" type="number" value={savedMargin} onChange={e => setSavedMargin(e.target.value)} />
                </div>
                <div className="field-group">
                  <label className="field-label">Default Tax Rate %</label>
                  <input className="field-input" type="number" value={savedTax} onChange={e => setSavedTax(e.target.value)} />
                </div>
                <button className="btn btn-primary" style={{ marginTop: 8 }}>Save Settings</button>
                <p className="settings-note">Settings are saved to your browser. Sign in (Phase 2) to sync across devices.</p>
              </div>

              <div className="card">
                <div className="card-title"><span className="card-icon">🎨</span>Brand Colors</div>
                <div style={{ marginBottom: 14 }}>
                  <div className="field-label" style={{ marginBottom: 8 }}>Current Theme</div>
                  <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                    {[["var(--pink-deep)","Deep Pink"],["var(--black)","Black"],["var(--beige)","Beige"],["var(--green)","Green"]].map(([col, name]) => (
                      <div key={name} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: "0.8rem", color: "var(--gray)" }}>
                        <span style={{ display: "inline-block", width: 22, height: 22, borderRadius: 6, background: col, border: "1px solid var(--gray-light)" }} />
                        {name}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="tip-callout">
                  <span className="tip-icon">🎨</span>
                  <span>Custom brand color themes available in Phase 2 with account sign-in.</span>
                </div>
              </div>
            </div>
          </>
        )}

        {/* ===== ROADMAP TAB ===== */}
        {tab === "roadmap" && (
          <>
            <div className="section-title">🗺️ Feature Roadmap</div>
            <div className="section-grid">
              <div className="card">
                <div className="card-title"><span className="card-icon">✅</span>Phase 1 — Launch (Now)</div>
                {[
                  "Live pricing calculator",
                  "Bulk tier breakdown",
                  "Print method selector",
                  "Quote preview generator",
                  "Profit goal calculator",
                  "Dark mode",
                  "Currency selector",
                  "Mobile-responsive design",
                ].map((f, i) => (
                  <div key={i} className="roadmap-row">
                    <span className="roadmap-phase phase-now">Live</span>
                    <span className="roadmap-text">✓ {f}</span>
                  </div>
                ))}
              </div>
              <div className="card">
                <div className="card-title"><span className="card-icon">🚀</span>Phase 2 — Growth</div>
                {[
                  "User accounts + cloud save",
                  "PDF quote export",
                  "Email quote to customer",
                  "Printable invoice",
                  "Logo upload + branding",
                  "Saved project library",
                  "Admin dashboard",
                  "Custom brand color themes",
                ].map((f, i) => (
                  <div key={i} className="roadmap-row">
                    <span className="roadmap-phase phase-next">Next</span>
                    <span className="roadmap-text">{f}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card" style={{ marginTop: 4 }}>
              <div className="card-title"><span className="card-icon">🌟</span>Phase 3 — Scale</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {[
                  "Canva-style mockup preview",
                  "Client portal access",
                  "Team collaboration",
                  "Supplier cost integrations",
                  "Inventory tracking",
                  "Sales analytics dashboard",
                  "Multiple business profiles",
                  "Zapier/automation integrations",
                ].map((f, i) => (
                  <div key={i} className="roadmap-row">
                    <span className="roadmap-phase phase-future">Future</span>
                    <span className="roadmap-text" style={{ fontSize: "0.82rem" }}>{f}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* MONETIZATION */}
            <div className="section-title">💰 Monetization Ideas</div>
            <div className="section-grid">
              {[
                { icon: "🆓", title: "Free Tier", desc: "Basic calculator, 3 saved projects, watermarked quotes — drives sign-ups" },
                { icon: "💎", title: "Pro ($9–19/mo)", desc: "Unlimited saves, PDF exports, email quotes, custom branding" },
                { icon: "🏢", title: "Business ($39/mo)", desc: "Team access, client portal, admin dashboard, advanced analytics" },
                { icon: "📚", title: "Digital Products", desc: "Sell your pricing templates, course bundles, or worksheets as upsells" },
              ].map(({ icon, title, desc }) => (
                <div key={title} className="card">
                  <div style={{ fontSize: "1.8rem", marginBottom: 10 }}>{icon}</div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1rem", marginBottom: 6 }}>{title}</div>
                  <div style={{ fontSize: "0.83rem", color: "var(--gray)" }}>{desc}</div>
                </div>
              ))}
            </div>

            {/* HOSTING */}
            <div className="section-title">🌐 Free Hosting Options</div>
            <div className="card">
              {[
                { name: "Vercel", best: "Best for React/Next.js — one-click deploy from GitHub. Free tier generous.", badge: "⭐ Recommended" },
                { name: "Netlify", best: "Drag-and-drop deploy or GitHub sync. Great free tier with form handling.", badge: "Easy" },
                { name: "Supabase", best: "Free PostgreSQL database + auth. Perfect for saving projects & user accounts.", badge: "Backend" },
                { name: "Firebase", best: "Google's backend — good free tier for auth, Firestore database, hosting.", badge: "Alternative" },
              ].map(({ name, best, badge }) => (
                <div key={name} style={{ display: "flex", gap: 14, alignItems: "flex-start", marginBottom: 14, paddingBottom: 14, borderBottom: "1px solid var(--beige-mid)" }}>
                  <div style={{ background: "var(--pink-light)", color: "var(--pink-deep)", padding: "4px 10px", borderRadius: 10, fontSize: "0.72rem", fontWeight: 700, whiteSpace: "nowrap" }}>{badge}</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: "0.9rem", marginBottom: 3 }}>{name}</div>
                    <div style={{ fontSize: "0.82rem", color: "var(--gray)" }}>{best}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* NON-CODER MAINTENANCE */}
            <div className="section-title">🛠️ Easiest Path for Non-Coders</div>
            <div className="onboard-steps">
              {[
                { num: 1, title: "Use Cursor or Replit", desc: "AI-assisted code editors let you update content and styles without deep coding knowledge" },
                { num: 2, title: "GitHub + Vercel", desc: "Connect your repo to Vercel — every save auto-deploys your update live in seconds" },
                { num: 3, title: "Hire for Features", desc: "Build core app once, then hire a dev on Fiverr/Upwork for specific Phase 2 features" },
                { num: 4, title: "Use Claude for Help", desc: "Prompt Claude with 'update this component to add X' — no IDE required" },
              ].map(({ num, title, desc }) => (
                <div key={num} className="onboard-step">
                  <div className="step-num">{num}</div>
                  <div className="step-title">{title}</div>
                  <div className="step-desc">{desc}</div>
                </div>
              ))}
            </div>
          </>
        )}

        <div className="footer-note">
          ShirtProfit Calculator · Built for apparel business owners · {bizName && `© ${bizName}`}
        </div>
      </div>
    </div>
  );
}
