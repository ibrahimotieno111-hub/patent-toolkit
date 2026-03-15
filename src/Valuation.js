import { useState } from "react";

const tabs = ["Financial Model", "Investor Pitch", "PCT Strategy"];
const fmt = (n) => n >= 1e6 ? `$${(n/1e6).toFixed(2)}M` : `$${n.toLocaleString()}`;

export default function App() {
  const [tab, setTab] = useState(0);

  // ============================================================
  // DEFAULT VALUES — Change numbers inside useState() to update
  // ============================================================
  const [units, setUnits] = useState(12);         // Year 1 units sold
  const [price, setPrice] = useState(12000);      // Price per unit ($)
  const [cogs, setCogs] = useState(8000);         // Cost to build per unit ($)
  const [growth, setGrowth] = useState(1);        // Annual growth rate (%)
  const [royaltyRate, setRoyaltyRate] = useState(5); // Royalty rate (%) — licensing mode
  const [mode, setMode] = useState("sell");       // "sell" = Direct Sales | "license" = Licensing

  // ============================================================
  // SLIDER CONFIG — Change min, max, step per slider here
  // ============================================================
  const sliders = [
    { label: "Year 1 Units Sold",         val: units,  set: setUnits,  min: 12,    max: 60,    step: 1  },
    { label: "Price per Unit ($)",         val: price,  set: setPrice,  min: 12000, max: 20000, step: 50 },
    { label: "Cost to Build per Unit ($)", val: cogs,   set: setCogs,   min: 8000,  max: 11000, step: 50 },
    { label: "Annual Growth Rate (%)",     val: growth, set: setGrowth, min: 1,     max: 200,   step: 1  },
  ];

  // ============================================================
  // PATENT MULTIPLIER — Patent value = total revenue x this
  // 0.15 = 15% of 5-year projected income
  // ============================================================
  const patentMultiplier = 0.15;

  // ============================================================
  // PATENT MAINTENANCE COST — Fixed annual cost for licensing
  // Change 5000 to adjust annual patent maintenance deduction
  // ============================================================
  const patentMaintenance = 5000;

  // ============================================================
  // NET PROFIT RATE — Net profit = gross profit x this rate
  // 0.70 = 70% of gross profit after other deductions
  // ============================================================
  const netProfitRate = 0.70;

  // ============================================================
  // PROJECTIONS — Calculates all figures for each of 5 years
  // ============================================================
  const years = [1, 2, 3, 4, 5];
  const projections = years.map((y) => {
    const u = Math.round(units * Math.pow(1 + growth / 100, y - 1));
    const rev = u * price;
    const cost = u * cogs;
    const gross = rev - cost;
    const net = gross * netProfitRate;
    const royalty = mode === "license" ? rev * (royaltyRate / 100) : null;
    const licenseGross = mode === "license" ? royalty - patentMaintenance : null;
    const licenseNet = mode === "license" ? licenseGross * netProfitRate : null;
    return { y, u, rev, cost, gross, net, royalty, licenseGross, licenseNet };
  });

  const totalRev          = projections.reduce((s, p) => s + (mode === "license" ? p.royalty : p.rev), 0);
  const totalGross        = projections.reduce((s, p) => s + p.gross, 0);
  const totalNet          = projections.reduce((s, p) => s + p.net, 0);
  const totalUnits        = projections.reduce((s, p) => s + p.u, 0);
  const totalLicenseGross = projections.reduce((s, p) => s + (p.licenseGross || 0), 0);
  const totalLicenseNet   = projections.reduce((s, p) => s + (p.licenseNet || 0), 0);
  const cumMargin         = ((totalNet / totalRev) * 100).toFixed(0);
  const patentVal         = totalRev * patentMultiplier;

  return (
    <div style={{ fontFamily: "system-ui,sans-serif", maxWidth: 800, margin: "0 auto", padding: 16 }}>

      {/* HEADER — Change title and subtitle text here */}
      <div style={{ background: "linear-gradient(135deg,#1a6b3c,#2d9e5f)", borderRadius: 12, padding: "20px 24px", marginBottom: 20, color: "#fff" }}>
        <div style={{ fontSize: 11, opacity: .8, letterSpacing: 1, textTransform: "uppercase" }}>Patent Toolkit</div>
        <div style={{ fontSize: 22, fontWeight: 700, marginTop: 4 }}>Waste-to-Energy for Schools</div>
        <div style={{ fontSize: 13, opacity: .85, marginTop: 4 }}>Financial Model · Investor Pitch · PCT Strategy</div>
      </div>

      {/* TAB BUTTONS */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {tabs.map((t, i) => (
          <button key={i} onClick={() => setTab(i)} style={{
            padding: "8px 16px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600,
            background: tab === i ? "#1a6b3c" : "#f0f0f0",
            color: tab === i ? "#fff" : "#444"
          }}>{t}</button>
        ))}
      </div>

      {/* ========================================================
          TAB 1: FINANCIAL MODEL
      ======================================================== */}
      {tab === 0 && (
        <div>
          <div style={{ background: "#f8fffe", border: "1px solid #c8e6d8", borderRadius: 10, padding: 16, marginBottom: 16 }}>
            <div style={{ fontWeight: 700, marginBottom: 12, color: "#1a6b3c" }}>⚙️ Adjust Your Assumptions</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {sliders.map(({ label, val, set, min, max, step }) => (
                <div key={label}>
                  <div style={{ fontSize: 12, color: "#555", marginBottom: 4 }}>{label}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <button onClick={() => set(Math.max(min, val - step))} style={{
                      width: 28, height: 28, borderRadius: 6, border: "1px solid #1a6b3c",
                      background: "#fff", color: "#1a6b3c", fontWeight: 900, fontSize: 16,
                      cursor: "pointer", lineHeight: 1, flexShrink: 0
                    }}>−</button>
                    <input type="range" min={min} max={max} step={step} value={val}
                      onChange={e => set(Number(e.target.value))}
                      style={{ flex: 1, accentColor: "#1a6b3c" }} />
                    <button onClick={() => set(Math.min(max, val + step))} style={{
                      width: 28, height: 28, borderRadius: 6, border: "1px solid #1a6b3c",
                      background: "#fff", color: "#1a6b3c", fontWeight: 900, fontSize: 16,
                      cursor: "pointer", lineHeight: 1, flexShrink: 0
                    }}>+</button>
                    <span style={{ fontSize: 13, fontWeight: 700, minWidth: 50, textAlign: "right" }}>{val}</span>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 12 }}>
              <div style={{ fontSize: 12, color: "#555", marginBottom: 6 }}>Revenue Model</div>
              <div style={{ display: "flex", gap: 8 }}>
                {["sell", "license"].map(m => (
                  <button key={m} onClick={() => setMode(m)} style={{
                    padding: "6px 14px", borderRadius: 6, border: "none", cursor: "pointer", fontSize: 12, fontWeight: 600,
                    background: mode === m ? "#1a6b3c" : "#e8e8e8",
                    color: mode === m ? "#fff" : "#444"
                  }}>{m === "sell" ? "Direct Sales" : "Licensing"}</button>
                ))}
              </div>
              {mode === "license" && (
                <div style={{ marginTop: 10 }}>
                  <div style={{ fontSize: 12, color: "#555", marginBottom: 4 }}>Royalty Rate (%)</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <input type="range" min={1} max={15} step={0.5} value={royaltyRate}
                      onChange={e => setRoyaltyRate(Number(e.target.value))}
                      style={{ flex: 1, accentColor: "#1a6b3c" }} />
                    <span style={{ fontSize: 13, fontWeight: 700, minWidth: 40 }}>{royaltyRate}%</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* PROJECTIONS TABLE */}
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ background: "#1a6b3c", color: "#fff" }}>
                  <th style={{ padding: "10px 12px", textAlign: "left" }}>Year</th>
                  <th style={{ padding: "10px 12px", textAlign: "right" }}>Units</th>
                  <th style={{ padding: "10px 12px", textAlign: "right" }}>Revenue</th>
                  {mode === "sell" && <th style={{ padding: "10px 12px", textAlign: "right" }}>COGS</th>}
                  <th style={{ padding: "10px 12px", textAlign: "right" }}>{mode === "sell" ? "Gross Profit" : "Royalty Income"}</th>
                  {mode === "license" && <th style={{ padding: "10px 12px", textAlign: "right" }}>Gross Profit</th>}
                  {mode === "license" && <th style={{ padding: "10px 12px", textAlign: "right" }}>Net Profit</th>}
                  {mode === "sell" && <th style={{ padding: "10px 12px", textAlign: "right" }}>Net Profit</th>}
                  {mode === "sell" && <th style={{ padding: "10px 12px", textAlign: "right" }}>Margin</th>}
                </tr>
              </thead>
              <tbody>
                {projections.map((p, i) => (
                  <tr key={p.y} style={{ background: i % 2 === 0 ? "#f9fffe" : "#fff" }}>
                    <td style={{ padding: "9px 12px", fontWeight: 600 }}>Year {p.y}</td>
                    <td style={{ padding: "9px 12px", textAlign: "right" }}>{p.u.toLocaleString()}</td>
                    <td style={{ padding: "9px 12px", textAlign: "right" }}>{fmt(p.rev)}</td>
                    {mode === "sell" && <td style={{ padding: "9px 12px", textAlign: "right", color: "#c0392b" }}>{fmt(p.cost)}</td>}
                    <td style={{ padding: "9px 12px", textAlign: "right", fontWeight: 600, color: "#1a6b3c" }}>
                      {fmt(mode === "sell" ? p.gross : p.royalty)}
                    </td>
                    {mode === "license" && <td style={{ padding: "9px 12px", textAlign: "right", fontWeight: 600, color: "#e67e22" }}>{fmt(p.licenseGross)}</td>}
                    {mode === "license" && <td style={{ padding: "9px 12px", textAlign: "right", fontWeight: 600, color: "#2471a3" }}>{fmt(p.licenseNet)}</td>}
                    {mode === "sell" && <td style={{ padding: "9px 12px", textAlign: "right", fontWeight: 600, color: "#2471a3" }}>{fmt(p.net)}</td>}
                    {mode === "sell" && <td style={{ padding: "9px 12px", textAlign: "right" }}>{((p.net / p.rev) * 100).toFixed(0)}%</td>}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* SUMMARY CARDS */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginTop: 16 }}>
            {[
              { label: "5-Year Total Revenue",      val: fmt(totalRev),                                                        color: "#1a6b3c" },
              { label: "5-Year Total Gross Profit", val: fmt(mode === "license" ? totalLicenseGross : totalGross),             color: "#e67e22" },
              { label: "5-Year Total Net Profit",   val: fmt(mode === "license" ? totalLicenseNet : totalNet),                 color: "#2471a3" },
              { label: "Indicative Patent Value",   val: fmt(patentVal),                                                       color: "#7d3c98" },
              ...(mode === "sell" ? [{ label: "Cumulative 5-Year Margin", val: `${cumMargin}%`, color: "#c0392b" }] : []),
              { label: "Total Units Sold (5 Years)", val: totalUnits.toLocaleString(),                                         color: "#1a6b3c" },
            ].map(({ label, val, color }) => (
              <div key={label} style={{ background: "#fff", border: `2px solid ${color}`, borderRadius: 10, padding: 14, textAlign: "center" }}>
                <div style={{ fontSize: 11, color: "#777", marginBottom: 4 }}>{label}</div>
                <div style={{ fontSize: 20, fontWeight: 800, color }}>{val}</div>
              </div>
            ))}
          </div>

          {/* FOOTNOTES */}
          <div style={{ fontSize: 11, color: "#999", marginTop: 8 }}>
            * Patent value estimated at {patentMultiplier * 100}% of projected 5-year income — a conservative early-stage benchmark.<br/>
            ** Gross and net profit may fluctuate based on other deductions that may be subtracted from the revenue as per the law.<br/>
            *** Economies of scale may offer advantage by reducing the COGS (Cost of Goods Sold — the direct cost of building/manufacturing one unit, including materials, labour, and production expenses).
          </div>
        </div>
      )}

      {/* ========================================================
          TAB 2: INVESTOR PITCH
      ======================================================== */}
      {tab === 1 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ border: "1px solid #2471a330", borderLeft: "4px solid #2471a3", borderRadius: 8, padding: 14, background: "#fff" }}>
            <div style={{ fontWeight: 700, fontSize: 15, color: "#2471a3", marginBottom: 12 }}>📐 Market Size — Schools in Africa</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 14 }}>
              {[
                { type: "🏛️ Public Schools", total: "480,000", pct: "80%", target: false, color: "#888",    reason: "Budget constrained — rely on government funding. Lower purchasing power." },
                { type: "🏫 Private Schools", total: "120,000", pct: "20%", target: true,  color: "#1a6b3c", reason: "Our primary target — higher budgets, faster decisions, pay for efficiency." },
              ].map(({ type, total, pct, target, color, reason }) => (
                <div key={type} style={{ border: `2px solid ${color}`, borderRadius: 10, padding: 12, background: target ? "#f0f9f4" : "#f9f9f9" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                    <div style={{ fontWeight: 700, fontSize: 13, color }}>{type}</div>
                    {target && <div style={{ fontSize: 10, fontWeight: 700, color: "#fff", background: "#1a6b3c", borderRadius: 4, padding: "2px 8px" }}>✅ OUR TARGET</div>}
                  </div>
                  <div style={{ fontSize: 22, fontWeight: 900, color }}>{total}</div>
                  <div style={{ fontSize: 11, color: "#777", marginBottom: 6 }}>{pct} of all African schools</div>
                  <div style={{ fontSize: 11, color: "#555", lineHeight: 1.5 }}>{reason}</div>
                </div>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 14 }}>
              {[
                { label: "TAM", title: "Total Available Market",        value: "120,000", sub: "All private schools in Africa",                  detail: "$1.44B", color: "#1a6b3c" },
                { label: "SAM", title: "Serviceable Available Market",  value: "36,000",  sub: "Private schools with energy & waste needs",       detail: "$432M",  color: "#2471a3" },
                { label: "SOM", title: "Serviceable Obtainable Market", value: "1,200",   sub: "Reachable in 5 years (1% of SAM)",                detail: "$14.4M", color: "#7d3c98" },
              ].map(({ label, title, value, sub, detail, color }) => (
                <div key={label} style={{ border: `2px solid ${color}`, borderRadius: 10, padding: 12, textAlign: "center" }}>
                  <div style={{ fontSize: 18, fontWeight: 900, color }}>{label}</div>
                  <div style={{ fontSize: 10, color: "#777", marginBottom: 6 }}>{title}</div>
                  <div style={{ fontSize: 18, fontWeight: 800, color }}>{value}</div>
                  <div style={{ fontSize: 10, color: "#555", marginBottom: 4 }}>{sub}</div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "#fff", background: color, borderRadius: 4, padding: "2px 6px" }}>{detail}</div>
                </div>
              ))}
            </div>
            <div style={{ background: "#f8fffe", borderRadius: 8, padding: 10 }}>
              <div style={{ fontWeight: 700, fontSize: 12, color: "#333", marginBottom: 6 }}>📌 Assumptions Used</div>
              <ul style={{ margin: 0, paddingLeft: 16 }}>
                {[
                  "Africa has 600,000+ primary and secondary schools across 54 countries",
                  "80% are public (480,000) and 20% are private (120,000)",
                  "We target private schools — they have budgets, autonomy, and efficiency-driven decisions",
                  "TAM: All 120,000 private schools in Africa",
                  "SAM: 30% of private schools (36,000) that actively face waste and energy cost challenges",
                  "SOM: 1% of SAM (1,200 schools) realistically reachable within 5 years",
                  "Revenue calculated at $12,000 per unit sale price",
                  "Future expansion: public schools via government procurement programs",
                ].map((t, i) => <li key={i} style={{ fontSize: 12, color: "#444", marginBottom: 4, lineHeight: 1.5 }}>{t}</li>)}
              </ul>
            </div>
          </div>

          {/* PITCH CARDS — Edit text inside content: [] to change bullet points */}
          {[
            { icon: "🎯", title: "The Problem", color: "#e74c3c", content: [
                "Schools in Africa spend heavily on firewood for cooking and heating — a recurring, unavoidable cost.",
                "Waste disposal is a growing crisis: schools generate significant organic and solid waste with no sustainable outlet.",
                "Open burning of waste causes toxic emissions, harming students, staff, and surrounding communities.",
                "Existing incinerators are designed for Western markets — too expensive, too large, and not adapted to African school contexts.",
              ]
            },
            { icon: "💡", title: "Our Solution", color: "#1a6b3c", content: [
                "A purpose-built waste-to-energy unit designed specifically for African schools.",
                "Converts school waste (organic, paper, plastic) into usable energy — reducing or eliminating firewood dependence.",
                "Lower cost, right-sized, and adapted to local infrastructure and maintenance realities.",
                "Dual benefit: solves waste disposal AND energy costs in one system — improving school economics and environment.",
              ]
            },
            { icon: "📊", title: "Market Opportunity", color: "#2471a3", content: [
                "Africa has 600,000+ schools — we focus on 120,000 private schools with stronger budgets and faster buying decisions.",
                "Our SAM is 36,000 private schools that actively face both waste disposal and energy cost challenges.",
                "Targeting just 1% of our SAM = 1,200 units, representing $14.4M in revenue potential.",
                "Expansion pathways: public schools via government procurement, hospitals, military barracks, refugee camps, and prisons — all sharing the same waste and energy profile.",
              ]
            },
            { icon: "🛡️", title: "Our Unfair Advantage", color: "#7d3c98", content: [
                "Patented technology — protected for up to 20 years, with international filing in progress.",
                "First-mover in the African private school segment — no direct competitor currently addresses this niche.",
                "Deep understanding of African school infrastructure, procurement, and operational constraints.",
                "Strong ESG narrative — aligns with UN SDGs 7 (Clean Energy), 11 (Sustainable Cities), and 13 (Climate Action).",
              ]
            },
            { icon: "💰", title: "Business Model & Ask", color: "#e67e22", content: [
                "Revenue streams: direct unit sales, maintenance contracts, and licensing to manufacturers.",
                `Unit economics: ~$${price.toLocaleString()} sale price, ~$${cogs.toLocaleString()} COGS — Net Margin = ((Sale Price - COGS) × 70%) / Sale Price = ${(((price - cogs) * 0.70 / price) * 100).toFixed(0)}%.`,
                "Seeking seed investment to complete prototype, run 3 school pilots, and file PCT patent.",
                "Use of funds: 40% prototype completion, 30% pilot program, 20% PCT filing, 10% operations.",
              ]
            },
          ].map(({ icon, title, color, content }) => (
            <div key={title} style={{ border: `1px solid ${color}30`, borderLeft: `4px solid ${color}`, borderRadius: 8, padding: 14, background: "#fff" }}>
              <div style={{ fontWeight: 700, fontSize: 15, color, marginBottom: 10 }}>{icon} {title}</div>
              <ul style={{ margin: 0, paddingLeft: 18 }}>
                {content.map((c, i) => <li key={i} style={{ fontSize: 13, color: "#333", marginBottom: 6, lineHeight: 1.5 }}>{c}</li>)}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* ========================================================
          TAB 3: PCT STRATEGY
      ======================================================== */}
      {tab === 2 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ background: "#f0f9f4", border: "1px solid #1a6b3c", borderRadius: 10, padding: 16 }}>
            <div style={{ fontWeight: 700, color: "#1a6b3c", marginBottom: 6 }}>📋 What is a PCT Application?</div>
            <div style={{ fontSize: 13, color: "#333", lineHeight: 1.6 }}>
              A Patent Cooperation Treaty (PCT) application lets you file ONE international application reserving your right to seek patent protection across Africa and beyond. Since our target market is African private schools, we will prioritise African jurisdictions first — then selectively enter manufacturing/licensing markets to protect revenue streams.
            </div>
          </div>

          {/* PCT STEPS — Edit tasks inside each step to update content */}
          {[
            { step: 1, time: "Now – Month 3", title: "File at KIPI (Kenya)", color: "#1a6b3c", tasks: [
                "File your patent application at KIPI (Kenya Industrial Property Institute) — your home jurisdiction",
                "File with provisional specification first (KES 1,000) then final specification (KES 3,000)",
                "This establishes your priority date — the date from which your 12-month PCT window starts",
                "Engage a Kenyan patent attorney to ensure claims are broad enough to cover your invention fully",
              ]
            },
            { step: 2, time: "Month 1 – Month 12", title: "File PCT Application", color: "#2471a3", tasks: [
                "File a PCT application via KIPI as the receiving office — lower cost than USPTO or EPO",
                "PCT filing fee via KIPI: KES 5,000 transmittal fee plus WIPO international fees",
                "This single filing reserves your rights in all 150+ PCT member countries including all African nations",
                "Must be filed within 12 months of your KIPI priority date — do not miss this deadline",
              ]
            },
            { step: 3, time: "Month 3 – Month 18", title: "International Search & Publication", color: "#7d3c98", tasks: [
                "WIPO issues an International Search Report (ISR) assessing novelty and inventiveness of your invention",
                "Application published internationally at 18 months — becomes prior art globally protecting your position",
                "Use this period to run school pilots, build your prototype, and approach African investors",
                "Optional: request International Preliminary Examination for a stronger patentability opinion before national phase",
              ]
            },
            { step: 4, time: "Month 18 – Month 30", title: "African National Phase Entry", color: "#e67e22", tasks: [
                "Enter national phase in priority African countries aligned with your TAM and SAM markets",
                "Tier 1 — SOM markets (immediate targets): Kenya, Nigeria, South Africa, Ghana, Ethiopia, Tanzania",
                "Tier 2 — SAM expansion markets: Uganda, Rwanda, Zambia, Zimbabwe, Senegal, Côte d'Ivoire",
                "ARIPO filing covers 22 member states in one application — cost effective for broad African coverage",
                "OAPI filing covers 17 francophone African countries — consider if targeting West/Central Africa",
                "Each national entry costs KES 3,000 (local) — budget KES 50,000–150,000 for full African coverage",
              ]
            },
            { step: 5, time: "Month 30+", title: "Grant & African Commercialization", color: "#1a6b3c", tasks: [
                "Work with local patent attorneys in each target African country to prosecute applications to grant",
                "Begin active licensing discussions with African school networks, NGOs, and government procurement bodies",
                "Enforce against infringers — your PCT filing date and KIPI priority date are your legal weapons",
                "Pay annual maintenance fees at KIPI to keep your Kenyan patent alive (KES 2,000/yr for Years 2–7)",
                "Re-invest licensing revenue into expanding patent coverage to remaining African SAM countries",
              ]
            },
          ].map(({ step, time, title, color, tasks }) => (
            <div key={step} style={{ border: `1px solid ${color}40`, borderRadius: 10, overflow: "hidden" }}>
              <div style={{ background: color, color: "#fff", padding: "10px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontWeight: 700, fontSize: 14 }}>Step {step}: {title}</span>
                <span style={{ fontSize: 12, opacity: .85 }}>{time}</span>
              </div>
              <div style={{ padding: 14, background: "#fff" }}>
                <ul style={{ margin: 0, paddingLeft: 18 }}>
                  {tasks.map((t, i) => <li key={i} style={{ fontSize: 13, color: "#333", marginBottom: 6, lineHeight: 1.5 }}>{t}</li>)}
                </ul>
              </div>
            </div>
          ))}

          {/* WARNING BOX */}
          <div style={{ background: "#fff8e1", border: "1px solid #f9a825", borderRadius: 8, padding: 14 }}>
            <div style={{ fontWeight: 700, color: "#e65100", marginBottom: 6 }}>⚠️ Critical Deadline Warning</div>
            <div style={{ fontSize: 13, color: "#333", lineHeight: 1.6 }}>
              You must file your PCT application within <strong>12 months</strong> of your original KIPI filing date. Missing this deadline means losing international priority rights across all African markets.
            </div>
          </div>

          {/* KIPI FEE TABLE */}
          <div style={{ background: "#f0f4ff", border: "1px solid #aab8e8", borderRadius: 8, padding: 14 }}>
            <div style={{ fontWeight: 700, color: "#2471a3", marginBottom: 4 }}>💰 KIPI Patent Fees (Kenya)</div>
            <div style={{ fontSize: 11, color: "#888", marginBottom: 10 }}>Converted at KES 120 = USD 1.</div>
            <table style={{ width: "100%", fontSize: 12, marginBottom: 10 }}>
              <thead>
                <tr style={{ background: "#2471a3", color: "#fff" }}>
                  <th style={{ padding: "7px 8px", textAlign: "left" }}>Fee Description</th>
                  <th style={{ padding: "7px 8px", textAlign: "right" }}>KES</th>
                  <th style={{ padding: "7px 8px", textAlign: "right" }}>USD Equiv.</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { section: "📋 Application & Filing", isSection: true },
                  { item: "Application with provisional specification", kes: 1000  },
                  { item: "Application with final specification",       kes: 3000  },
                  { item: "Filing a final specification",               kes: 3000  },
                  { item: "Publication of patent application",          kes: 3000  },
                  { item: "Substantive examination",                    kes: 5000  },
                  { item: "Grant of patent",                            kes: 3000  },
                  { item: "Transmittal fee (PCT)",                      kes: 5000  },
                  { section: "🔄 Annual Maintenance Fees", isSection: true },
                  { item: "Years 2–7 (per year)", kes: 2000  },
                  { item: "Year 8",               kes: 6000  },
                  { item: "Year 9",               kes: 7000  },
                  { item: "Year 10",              kes: 8000  },
                  { item: "Year 11",              kes: 10000 },
                  { item: "Year 12",              kes: 12000 },
                  { item: "Year 13",              kes: 14000 },
                  { item: "Year 14",              kes: 16000 },
                  { item: "Year 15",              kes: 18000 },
                  { item: "Year 16",              kes: 20000 },
                  { item: "Year 17",              kes: 30000 },
                  { item: "Year 18",              kes: 35000 },
                  { item: "Year 19",              kes: 40000 },
                  { item: "Year 20",              kes: 50000 },
                  { section: "📝 Other Key Fees", isSection: true },
                  { item: "Amendment or division of application",      kes: 2000  },
                  { item: "Extension of time",                         kes: 1000  },
                  { item: "Licence contract registration",             kes: 30000 },
                  { item: "Change of ownership (contract assignment)", kes: 7000  },
                  { item: "Restoration of patent",                     kes: 6000  },
                  { section: "💡 Estimated Cost Summaries", isSection: true },
                  { item: "Total to file & grant (provisional → grant)",      kes: 1000+3000+3000+5000+3000,                                                                              bold: true },
                  { item: "Total annual fees Years 2–7 (6 × KES 2,000)",      kes: 12000,                                                                                                bold: true },
                  { item: "Total maintenance Years 2–20 (full patent life)",  kes: 2000*6+6000+7000+8000+10000+12000+14000+16000+18000+20000+30000+35000+40000+50000,                    bold: true },
                ].map((row, i) =>
                  row.isSection ? (
                    <tr key={i}><td colSpan={3} style={{ padding: "10px 8px 4px", fontWeight: 700, fontSize: 12, color: "#2471a3", borderTop: "1px solid #ccd" }}>{row.section}</td></tr>
                  ) : (
                    <tr key={i} style={{ borderBottom: "1px solid #eee", background: row.bold ? "#eef4ff" : "transparent" }}>
                      <td style={{ padding: "6px 8px", color: "#333", fontWeight: row.bold ? 700 : 400 }}>{row.item}</td>
                      <td style={{ padding: "6px 8px", textAlign: "right", color: "#555", fontWeight: row.bold ? 700 : 400 }}>{row.kes.toLocaleString()}</td>
                      <td style={{ padding: "6px 8px", textAlign: "right", color: row.bold ? "#2471a3" : "#333", fontWeight: row.bold ? 700 : 400 }}>${(row.kes/120).toFixed(2)}</td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
            <div style={{ fontSize: 11, color: "#888" }}>
              * Fees sourced from KIPI First Schedule. Conversion rate: KES 120 = USD 1. PCT/WIPO international filing fees are separate and not included above.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}