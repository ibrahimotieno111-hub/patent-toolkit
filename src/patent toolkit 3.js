// ============================================================
// IMPORTS — We bring in tools we need
// useState is a React tool that lets us store and change values
// ============================================================
import { useState } from "react";

// ============================================================
// TABS — These are the 3 buttons at the top of the app
// You can rename them here if you want
// ============================================================
const tabs = ["Financial Model", "Investor Pitch", "PCT Strategy"];

// ============================================================
// NUMBER FORMATTER — Converts big numbers to readable format
// Example: 1000000 becomes $1.00M, 5000 becomes $5,000
// ============================================================
const fmt = (n) => n >= 1e6 ? `$${(n/1e6).toFixed(2)}M` : `$${n.toLocaleString()}`;

// ============================================================
// MAIN APP — Everything inside here is what you see on screen
// ============================================================
export default function App() {

  // ----------------------------------------------------------
  // ACTIVE TAB — Tracks which tab is currently open
  // 0 = Financial Model, 1 = Investor Pitch, 2 = PCT Strategy
  // ----------------------------------------------------------
  const [tab, setTab] = useState(0);

  // ----------------------------------------------------------
  // DEFAULT VALUES — These are the starting numbers in the app
  // Change the number inside useState() to change the default
  // ----------------------------------------------------------
  const [units, setUnits] = useState(12);        // Year 1 units sold
  const [price, setPrice] = useState(12000);     // Price per unit in dollars
  const [cogs, setCogs] = useState(8000);        // Cost to build one unit
  const [growth, setGrowth] = useState(1);       // Annual growth rate in %
  const [royaltyRate, setRoyaltyRate] = useState(5); // Royalty % for licensing mode
  const [mode, setMode] = useState("sell");      // Revenue mode: "sell" or "license"

  // ----------------------------------------------------------
  // SLIDERS — Controls the min, max and step of each slider
  // min = lowest value allowed
  // max = highest value allowed
  // step = how much it moves per click
  // ----------------------------------------------------------
  const sliders = [
    { label: "Year 1 Units Sold",         val: units,  set: setUnits,  min: 12,     max: 60,    step: 1  },
    { label: "Price per Unit ($)",         val: price,  set: setPrice,  min: 12000, max: 20000, step: 50 },
    { label: "Cost to Build per Unit ($)", val: cogs,   set: setCogs,   min: 8000,  max: 11000, step: 50 },
    { label: "Annual Growth Rate (%)",     val: growth, set: setGrowth, min: 1,     max: 200,   step: 1  },
  ];

  // ----------------------------------------------------------
  // PATENT VALUE MULTIPLIER
  // Patent value = total 5-year income x this number
  // 0.15 means patent is estimated at 15% of total income
  // Change 0.15 to adjust the patent valuation percentage
  // ----------------------------------------------------------
  const patentMultiplier = 0.15;

  // ----------------------------------------------------------
  // PROJECTIONS — Calculates revenue for each of the 5 years
  // It uses the values above to work out:
  // u = units sold that year
  // rev = total revenue (units x price)
  // cost = total cost (units x cogs)
  // gross = profit (revenue - cost)
  // royalty = income if using licensing mode
  // ----------------------------------------------------------
  const years = [1, 2, 3, 4, 5];
  const projections = years.map((y) => {
    const u = Math.round(units * Math.pow(1 + growth / 100, y - 1)); // Units grow each year
    const rev = u * price;       // Revenue = units x price
    const cost = u * cogs;       // Total cost = units x cost to build
    const gross = rev - cost;    // Gross profit = revenue - cost
    const royalty = mode === "license" ? rev * (royaltyRate / 100) : null; // Royalty income
    return { y, u, rev, cost, gross, royalty };
  });

  // Total income across all 5 years
  const totalRev = projections.reduce((s, p) => s + (mode === "license" ? p.royalty : p.rev), 0);

  // Estimated patent value
  const patentVal = totalRev * patentMultiplier;

  // ==========================================================
  // WHAT GETS DISPLAYED ON SCREEN starts here
  // Everything inside "return" is what the user sees
  // ==========================================================
  return (
    <div style={{ fontFamily: "system-ui,sans-serif", maxWidth: 800, margin: "0 auto", padding: 16 }}>

      {/* --------------------------------------------------
          HEADER — The green banner at the top
          Change the text below to update the title
      -------------------------------------------------- */}
      <div style={{ background: "linear-gradient(135deg,#1a6b3c,#2d9e5f)", borderRadius: 12, padding: "20px 24px", marginBottom: 20, color: "#fff" }}>
        <div style={{ fontSize: 11, opacity: .8, letterSpacing: 1, textTransform: "uppercase" }}>Patent Toolkit</div>
        <div style={{ fontSize: 22, fontWeight: 700, marginTop: 4 }}>Waste-to-Energy for Schools</div>
        <div style={{ fontSize: 13, opacity: .85, marginTop: 4 }}>Financial Model · Investor Pitch · PCT Strategy</div>
      </div>

      {/* --------------------------------------------------
          TAB BUTTONS — Renders the 3 buttons at the top
          Clicking a button changes the "tab" value above
      -------------------------------------------------- */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {tabs.map((t, i) => (
          <button key={i} onClick={() => setTab(i)} style={{
            padding: "8px 16px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600,
            background: tab === i ? "#1a6b3c" : "#f0f0f0", // Active tab is green
            color: tab === i ? "#fff" : "#444"
          }}>{t}</button>
        ))}
      </div>

      {/* =================================================
          TAB 1: FINANCIAL MODEL
          Only shows when tab === 0
      ================================================= */}
      {tab === 0 && (
        <div>
          {/* SLIDERS PANEL */}
          <div style={{ background: "#f8fffe", border: "1px solid #c8e6d8", borderRadius: 10, padding: 16, marginBottom: 16 }}>
            <div style={{ fontWeight: 700, marginBottom: 12, color: "#1a6b3c" }}>⚙️ Adjust Your Assumptions</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {/* Loops through sliders array and draws each one */}
              {sliders.map(({ label, val, set, min, max, step }) => (
                <div key={label}>
                  <div style={{ fontSize: 12, color: "#555", marginBottom: 4 }}>{label}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <input type="range" min={min} max={max} step={step} value={val}
                      onChange={e => set(Number(e.target.value))} // Updates value when slider moves
                      style={{ flex: 1, accentColor: "#1a6b3c" }} />
                    <span style={{ fontSize: 13, fontWeight: 700, minWidth: 50, textAlign: "right" }}>{val}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* REVENUE MODE TOGGLE — Switch between Direct Sales and Licensing */}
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
              {/* ROYALTY SLIDER — Only shows when Licensing mode is selected */}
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

          {/* PROJECTIONS TABLE — Shows the 5 year financial breakdown */}
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ background: "#1a6b3c", color: "#fff" }}>
                  <th style={{ padding: "10px 12px", textAlign: "left" }}>Year</th>
                  <th style={{ padding: "10px 12px", textAlign: "right" }}>Units</th>
                  <th style={{ padding: "10px 12px", textAlign: "right" }}>Revenue</th>
                  {mode === "sell" && <th style={{ padding: "10px 12px", textAlign: "right" }}>COGS</th>}
                  <th style={{ padding: "10px 12px", textAlign: "right" }}>{mode === "sell" ? "Gross Profit" : "Royalty Income"}</th>
                  {mode === "sell" && <th style={{ padding: "10px 12px", textAlign: "right" }}>Margin</th>}
                </tr>
              </thead>
              <tbody>
                {/* Loops through each year and draws a row */}
                {projections.map((p, i) => (
                  <tr key={p.y} style={{ background: i % 2 === 0 ? "#f9fffe" : "#fff" }}>
                    <td style={{ padding: "9px 12px", fontWeight: 600 }}>Year {p.y}</td>
                    <td style={{ padding: "9px 12px", textAlign: "right" }}>{p.u.toLocaleString()}</td>
                    <td style={{ padding: "9px 12px", textAlign: "right" }}>{fmt(p.rev)}</td>
                    {mode === "sell" && <td style={{ padding: "9px 12px", textAlign: "right", color: "#c0392b" }}>{fmt(p.cost)}</td>}
                    <td style={{ padding: "9px 12px", textAlign: "right", fontWeight: 600, color: "#1a6b3c" }}>
                      {fmt(mode === "sell" ? p.gross : p.royalty)}
                    </td>
                    {mode === "sell" && (
                      <td style={{ padding: "9px 12px", textAlign: "right" }}>
                        {((p.gross / p.rev) * 100).toFixed(0)}% {/* Margin as a percentage */}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* SUMMARY CARDS — 3 boxes at the bottom showing key numbers */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginTop: 16 }}>
            {[
              { label: "5-Year Total Income",    val: fmt(totalRev),                     color: "#1a6b3c" },
              { label: "Indicative Patent Value", val: fmt(patentVal),                    color: "#2471a3" },
              { label: "Year 5 Units",            val: projections[4].u.toLocaleString(), color: "#7d3c98" },
            ].map(({ label, val, color }) => (
              <div key={label} style={{ background: "#fff", border: `2px solid ${color}`, borderRadius: 10, padding: 14, textAlign: "center" }}>
                <div style={{ fontSize: 11, color: "#777", marginBottom: 4 }}>{label}</div>
                <div style={{ fontSize: 20, fontWeight: 800, color }}>{val}</div>
              </div>
            ))}
          </div>
          {/* Footnote below the cards */}
          <div style={{ fontSize: 11, color: "#999", marginTop: 8 }}>
            * Patent value estimated at {patentMultiplier * 100}% of projected 5-year income — a conservative early-stage benchmark.
          </div>
        </div>
      )}

      {/* =================================================
          TAB 2: INVESTOR PITCH
          Only shows when tab === 1
          Edit the text inside "content: []" to change pitch
      ================================================= */}
      {tab === 1 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {[
            {
              icon: "🎯", title: "The Problem", color: "#e74c3c", content: [
                "Schools in Africa spend heavily on firewood for cooking and heating — a recurring, unavoidable cost.",
                "Waste disposal is a growing crisis: schools generate significant organic and solid waste with no sustainable outlet.",
                "Open burning of waste causes toxic emissions, harming students, staff, and surrounding communities.",
                "Existing incinerators are designed for Western markets — too expensive, too large, and not adapted to African school contexts."
              ]
            },
            {
              icon: "💡", title: "Our Solution", color: "#1a6b3c", content: [
                "A purpose-built waste-to-energy unit designed specifically for African schools.",
                "Converts school waste (organic, paper, plastic) into usable energy — reducing or eliminating firewood dependence.",
                "Lower cost, right-sized, and adapted to local infrastructure and maintenance realities.",
                "Dual benefit: solves waste disposal AND energy costs in one system — improving school economics and environment."
              ]
            },
            {
              icon: "📊", title: "Market Opportunity", color: "#2471a3", content: [
                "Africa has over 600,000 primary and secondary schools — a massive and underserved addressable market.",
                "Average school spends $1,000–$5,000/year on firewood and waste disposal combined.",
                "Targeting just 1% of schools = 6,000+ units, representing $12M+ in potential revenue.",
                "Expansion pathways: hospitals, military barracks, refugee camps, prisons — all with similar waste/energy profiles."
              ]
            },
            {
              icon: "🛡️", title: "Our Unfair Advantage", color: "#7d3c98", content: [
                "Patented technology — protected for up to 20 years, with international filing in progress.",
                "First-mover in the African school segment — no direct competitor currently addresses this niche.",
                "Deep understanding of African school infrastructure, procurement, and operational constraints.",
                "Strong ESG narrative — aligns with UN SDGs 7 (Clean Energy), 11 (Sustainable Cities), and 13 (Climate Action)."
              ]
            },
            {
              icon: "💰", title: "Business Model & Ask", color: "#e67e22", content: [
                "Revenue streams: direct unit sales, maintenance contracts, and licensing to manufacturers.",
                "Unit economics: ~$12,000 sale price, ~$8,000 COGS = 33% gross margin.",
                "Seeking seed investment to complete prototype, run 3 school pilots, and file PCT patent.",
                "Use of funds: 40% prototype completion, 30% pilot program, 20% PCT filing, 10% operations."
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

      {/* =================================================
          TAB 3: PCT STRATEGY
          Only shows when tab === 2
      ================================================= */}
      {tab === 2 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {/* PCT Explanation Box */}
          <div style={{ background: "#f0f9f4", border: "1px solid #1a6b3c", borderRadius: 10, padding: 16 }}>
            <div style={{ fontWeight: 700, color: "#1a6b3c", marginBottom: 6 }}>📋 What is a PCT Application?</div>
            <div style={{ fontSize: 13, color: "#333", lineHeight: 1.6 }}>
              A Patent Cooperation Treaty (PCT) application lets you file ONE international application that reserves your right to seek patent protection in 150+ countries. You have up to 30 months from your original filing date to enter individual countries — giving you time to find investors or licensees before committing to country fees.
            </div>
          </div>

          {/* PCT STEPS — Edit tasks inside each step to update content */}
          {[
            { step: 1, time: "Now – Month 3", title: "File PCT Application", color: "#1a6b3c", tasks: ["Engage a patent attorney with African/international IP experience", "File PCT via WIPO (wipo.int) — approx. cost: $3,000–$5,000 USD with attorney fees", "Your 12-month priority window from local filing date applies — act before it expires", "Key filing office options: USPTO, EPO, or Kenya Industrial Property Institute (KIPI) as receiving office"] },
            { step: 2, time: "Month 3 – Month 18", title: "International Search & Publication", color: "#2471a3", tasks: ["WIPO issues an International Search Report (ISR) — assesses novelty and inventiveness", "Your application is published internationally at 18 months — becomes prior art globally", "Optional: request International Preliminary Examination for stronger patentability opinion", "Use this period to build prototype, run pilots, and approach investors"] },
            { step: 3, time: "Month 18 – Month 30", title: "National Phase Entry", color: "#7d3c98", tasks: ["Choose which countries to enter based on your target markets and investor interest", "Priority target countries: Kenya, Nigeria, South Africa, Ghana, Ethiopia, Tanzania", "Secondary targets: UK, EU (via EPO), India, UAE — for licensing/manufacturing partners", "Each country entry costs $1,000–$5,000+ — focus budget on highest-value markets first"] },
            { step: 4, time: "Month 30+", title: "Grant & Commercialization", color: "#e67e22", tasks: ["Work with local patent attorneys in each target country to prosecute to grant", "Begin active licensing discussions — now backed by granted or pending patents in key markets", "Enforce against infringers — your documented prior art and PCT filing date is your weapon", "Consider patent pools or cross-licensing with complementary technology holders"] },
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
              You must file your PCT application within <strong>12 months</strong> of your original local patent filing date. Missing this deadline means losing international priority rights.
            </div>
          </div>

          {/* BUDGET TABLE */}
          <div style={{ background: "#f0f4ff", border: "1px solid #aab8e8", borderRadius: 8, padding: 14 }}>
            <div style={{ fontWeight: 700, color: "#2471a3", marginBottom: 6 }}>💰 Estimated Total PCT Budget</div>
            <table style={{ width: "100%", fontSize: 13 }}>
              <tbody>
                {/* Edit the text and amounts in each row below */}
                {[
                  ["PCT Filing Fee (WIPO)", "$1,500 – $2,500"],
                  ["Attorney Fees (filing)", "$1,500 – $3,000"],
                  ["International Search Fee", "$500 – $1,500"],
                  ["National Phase (5 countries)", "$5,000 – $15,000"],
                  ["Total Estimated Budget", "$8,500 – $22,000"], // Last row is bold/blue
                ].map(([item, cost], i) => (
                  <tr key={i} style={{ borderBottom: "1px solid #dde" }}>
                    <td style={{ padding: "7px 4px", color: i === 4 ? "#2471a3" : "#333", fontWeight: i === 4 ? 700 : 400 }}>{item}</td>
                    <td style={{ padding: "7px 4px", textAlign: "right", fontWeight: i === 4 ? 700 : 400, color: i === 4 ? "#2471a3" : "#333" }}>{cost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}