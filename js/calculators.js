/* =========================================================
   Sangli Property Hub - 15 Financial Calculators Engine
   Includes Dynamic Stamp Duty config from Firestore + History
   ========================================================= */

// Default Maharashtra Stamp Duty Config (Admin Panel मधून Firestore 'platform_settings/stamp_duty_rates' द्वारे बदलता येईल)
window.SPH_STAMP_CONFIG = {
  effectiveDate: "2026-04-01",
  sourceName: "IGR Maharashtra (अंदाजित दर — कृपया अधिकृत पोर्टलवर खात्री करा)",
  lastUpdated: "Nov 2026",
  rates: {
    municipal_corp: { label: "महापालिका (सांगली-मिरज-कुपवाड)", male: 6, female: 5, joint: 5.5 },
    nagar_parishad: { label: "नगरपरिषद (इस्लामपूर, विटा, तासगाव इ.)", male: 5, female: 4, joint: 4.5 },
    gram_panchayat: { label: "ग्रामपंचायत / ग्रामीण भाग", male: 4, female: 3, joint: 3.5 }
  },
  regPercent: 1,
  regCap: 30000
};

async function loadDynamicStampDutyRates() {
  if (window.SPH_DB && window.SPH_DB.isLive() && typeof firebase !== "undefined") {
    try {
      const doc = await firebase.firestore().collection("platform_settings").doc("stamp_duty_rates").get();
      if (doc.exists && doc.data().rates) {
        window.SPH_STAMP_CONFIG = { ...window.SPH_STAMP_CONFIG, ...doc.data() };
      }
    } catch (e) {
      console.warn("Using default stamp duty config:", e);
    }
  }
  const metaEl = document.getElementById("stampMetaInfo");
  if (metaEl) {
    const c = window.SPH_STAMP_CONFIG;
    metaEl.innerHTML = `<strong>स्रोत:</strong> ${c.sourceName} | <strong>लागू दिनांक:</strong> ${c.effectiveDate} | <strong>अपडेट:</strong> ${c.lastUpdated}`;
  }
}

function fmtINR(num) {
  if (!isFinite(num)) return "₹0";
  return "₹" + Math.round(num).toLocaleString("en-IN");
}

function saveCalcHistory(toolName, summary) {
  const hist = JSON.parse(localStorage.getItem("sph_calc_history") || "[]");
  hist.unshift({ tool: toolName, summary, time: new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }) });
  localStorage.setItem("sph_calc_history", JSON.stringify(hist.slice(0, 10)));
  renderCalcHistory();
}

function renderCalcHistory() {
  const box = document.getElementById("calcHistoryList");
  if (!box) return;
  const hist = JSON.parse(localStorage.getItem("sph_calc_history") || "[]");
  if (!hist.length) {
    box.innerHTML = `<p style="font-size:12px; color:var(--text-muted);">अलीकडील हिशोब येथे दिसतील.</p>`;
    return;
  }
  box.innerHTML = hist.map(h => `
    <div style="padding:8px 10px; background:var(--bg-body); border-radius:8px; margin-bottom:6px; font-size:12px;">
      <strong>${h.tool}</strong> <span style="color:var(--text-muted); float:right;">${h.time}</span>
      <div style="color:var(--primary-dark); margin-top:2px;">${h.summary}</div>
    </div>`).join("");
}

function shareCalcResult(title, text) {
  const msg = encodeURIComponent(`📊 *Sangli Property Hub — ${title}*\n\n${text}\n\n(टीप: हा अंदाजे हिशोब आहे.)`);
  window.open(`https://wa.me/?text=${msg}`, "_blank");
}

// 1. Home Loan EMI Calculator
function calcEMI() {
  const P = Number(document.getElementById("emiAmount").value) || 0;
  const annual = Number(document.getElementById("emiRate").value) || 0;
  const years = Number(document.getElementById("emiYears").value) || 1;
  const r = annual / 12 / 100;
  const n = years * 12;
  const emi = r === 0 ? P / n : (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const totalPay = emi * n;
  const totalInt = totalPay - P;
  const pPct = totalPay > 0 ? Math.round((P / totalPay) * 100) : 50;
  const iPct = 100 - pPct;

  const html = `
    <div class="res-grid">
      <div class="res-card highlight"><small>मासिक हप्ता (Monthly EMI)</small><strong>${fmtINR(emi)}</strong></div>
      <div class="res-card"><small>एकूण व्याज (Total Interest)</small><strong>${fmtINR(totalInt)}</strong></div>
      <div class="res-card"><small>एकूण परतफेड (Total Payment)</small><strong>${fmtINR(totalPay)}</strong></div>
    </div>
    <div style="margin-top:12px;">
      <div style="display:flex; justify-content:space-between; font-size:11.5px; font-weight:700; margin-bottom:4px;">
        <span style="color:var(--primary);">मुद्दल (Principal): ${pPct}%</span>
        <span style="color:var(--accent);">व्याज (Interest): ${iPct}%</span>
      </div>
      <div style="height:14px; border-radius:10px; overflow:hidden; display:flex; background:#eee;">
        <div style="width:${pPct}%; background:var(--primary);"></div>
        <div style="width:${iPct}%; background:var(--accent);"></div>
      </div>
    </div>
    <button class="btn-pill" style="margin-top:10px;" onclick="shareCalcResult('EMI Calculator', 'कर्ज: ${fmtINR(P)}\\nव्याजदर: ${annual}% | मुदत: ${years} वर्षे\\nमासिक EMI: ${fmtINR(emi)}\\nएकूण व्याज: ${fmtINR(totalInt)}')">
      <i class="fa-brands fa-whatsapp" style="color:#2E7D32;"></i> WhatsApp वर शेअर करा
    </button>`;
  document.getElementById("res-emi").innerHTML = html;
  saveCalcHistory("EMI Calculator", `कर्ज ${fmtINR(P)} → EMI ${fmtINR(emi)}/महिना`);
}

// 2. Loan Eligibility Calculator
function calcEligibility() {
  const income = Number(document.getElementById("elIncome").value) || 0;
  const existEmi = Number(document.getElementById("elExisting").value) || 0;
  const rate = Number(document.getElementById("elRate").value) || 8.75;
  const years = Number(document.getElementById("elYears").value) || 20;
  const maxEmiCap = Math.max(0, income * 0.50 - existEmi);
  const r = rate / 12 / 100;
  const n = years * 12;
  const eligibleLoan = r === 0 ? maxEmiCap * n : maxEmiCap * ((Math.pow(1 + r, n) - 1) / (r * Math.pow(1 + r, n)));

  document.getElementById("res-eligibility").innerHTML = `
    <div class="res-grid">
      <div class="res-card highlight"><small>अंदाजे पात्र कर्ज (Eligible Loan)</small><strong>${fmtINR(eligibleLoan)}</strong></div>
      <div class="res-card"><small>अंदाजे मासिक EMI क्षमता (50% FOIR)</small><strong>${fmtINR(maxEmiCap)}</strong></div>
    </div>`;
  saveCalcHistory("Loan Eligibility", `उत्पन्न ${fmtINR(income)} → पात्र कर्ज ${fmtINR(eligibleLoan)}`);
}

// 3. Property Affordability Calculator
function calcAffordability() {
  const income = Number(document.getElementById("afIncome").value) || 0;
  const down = Number(document.getElementById("afDown").value) || 0;
  const existEmi = Number(document.getElementById("afExisting").value) || 0;
  const rate = Number(document.getElementById("afRate").value) || 8.75;
  const years = Number(document.getElementById("afYears").value) || 20;
  const emiCap = Math.max(0, income * 0.45 - existEmi);
  const r = rate / 12 / 100;
  const n = years * 12;
  const loan = emiCap * ((Math.pow(1 + r, n) - 1) / (r * Math.pow(1 + r, n)));
  const maxPrice = loan + down;

  document.getElementById("res-affordability").innerHTML = `
    <div class="res-grid">
      <div class="res-card highlight"><small>परवडणारी प्रॉपर्टी किंमत</small><strong>${fmtINR(maxPrice)}</strong></div>
      <div class="res-card"><small>अंदाजे कर्ज + डाउन पेमेंट</small><strong>${fmtINR(loan)} + ${fmtINR(down)}</strong></div>
      <div class="res-card"><small>मासिक EMI अंदाज</small><strong>${fmtINR(emiCap)}</strong></div>
    </div>`;
  saveCalcHistory("Affordability", `परवडणारी किंमत: ${fmtINR(maxPrice)}`);
}

// 4. Maharashtra Stamp Duty & Registration Calculator
function calcStampDuty() {
  const val = Number(document.getElementById("sdValue").value) || 0;
  const locKey = document.getElementById("sdLoc").value;
  const buyer = document.getElementById("sdBuyer").value;
  const cfg = window.SPH_STAMP_CONFIG;
  const pct = cfg.rates[locKey][buyer];
  const stampAmt = (val * pct) / 100;
  const regAmt = Math.min((val * cfg.regPercent) / 100, cfg.regCap);
  const totalGov = stampAmt + regAmt;

  document.getElementById("res-stampduty").innerHTML = `
    <div class="res-grid">
      <div class="res-card highlight"><small>एकूण अंदाजे नोंदणी खर्च</small><strong>${fmtINR(totalGov)}</strong></div>
      <div class="res-card"><small>स्टॅम्प ड्युटी (${pct}%)</small><strong>${fmtINR(stampAmt)}</strong></div>
      <div class="res-card"><small>रजिस्ट्रेशन शुल्क (1%, कमाल ₹30,000)</small><strong>${fmtINR(regAmt)}</strong></div>
    </div>`;
  saveCalcHistory("Stamp Duty", `${fmtINR(val)} (${pct}%) → एकूण खर्च ${fmtINR(totalGov)}`);
}

// 5. Area Unit Converter (Maharashtra Guntha / Acre / Sq.Ft. / Sq.m. / Hectare)
function calcAreaConvert() {
  const val = Number(document.getElementById("arVal").value) || 0;
  const unit = document.getElementById("arUnit").value;
  const toSqft = {
    sqft: 1,
    sqm: 10.76391,
    guntha: 1089,
    acre: 43560,
    hectare: 107639.1
  };
  const sqft = val * toSqft[unit];

  document.getElementById("res-area").innerHTML = `
    <div class="res-grid">
      <div class="res-card highlight"><small>चौ. फूट (Sq.Ft.)</small><strong>${sqft.toFixed(2)}</strong></div>
      <div class="res-card"><small>गुंठे (Guntha)</small><strong>${(sqft / 1089).toFixed(4)}</strong></div>
      <div class="res-card"><small>एकर (Acre)</small><strong>${(sqft / 43560).toFixed(4)}</strong></div>
      <div class="res-card"><small>चौ. मीटर (Sq.m.)</small><strong>${(sqft / 10.76391).toFixed(2)}</strong></div>
      <div class="res-card"><small>हेक्टर (Hectare)</small><strong>${(sqft / 107639.1).toFixed(4)}</strong></div>
    </div>`;
  saveCalcHistory("Area Converter", `${val} ${unit} = ${(sqft / 1089).toFixed(2)} गुंठे`);
}

// 6. Price Per Sq.Ft. Calculator
function calcPricePerSqft() {
  const price = Number(document.getElementById("psPrice").value) || 0;
  const area = Number(document.getElementById("psArea").value) || 1;
  const rate = price / area;
  const gunthaRate = rate * 1089;
  document.getElementById("res-pricesqft").innerHTML = `
    <div class="res-grid">
      <div class="res-card highlight"><small>प्रति Sq.Ft. दर</small><strong>${fmtINR(rate)} / Sq.Ft.</strong></div>
      <div class="res-card"><small>प्रति गुंठा दर (1089 Sq.Ft.)</small><strong>${fmtINR(gunthaRate)} / गुंठा</strong></div>
    </div>`;
}

// 7. Down Payment Calculator
function calcDownPayment() {
  const price = Number(document.getElementById("dpPrice").value) || 0;
  const pct = Number(document.getElementById("dpPercent").value) || 20;
  const dp = (price * pct) / 100;
  const loan = price - dp;
  document.getElementById("res-downpayment").innerHTML = `
    <div class="res-grid">
      <div class="res-card highlight"><small>डाउन पेमेंट (${pct}%)</small><strong>${fmtINR(dp)}</strong></div>
      <div class="res-card"><small>उर्वरित होम लोन रक्कम</small><strong>${fmtINR(loan)}</strong></div>
    </div>`;
}

// 8. Property Investment ROI & CAGR Calculator
function calcROI() {
  const buy = Number(document.getElementById("roiBuy").value) || 0;
  const extra = Number(document.getElementById("roiExtra").value) || 0;
  const sell = Number(document.getElementById("roiSell").value) || 0;
  const yrs = Number(document.getElementById("roiYears").value) || 1;
  const invested = buy + extra;
  const profit = sell - invested;
  const roiPct = invested > 0 ? (profit / invested) * 100 : 0;
  const cagr = invested > 0 && sell > 0 ? (Math.pow(sell / invested, 1 / yrs) - 1) * 100 : 0;

  document.getElementById("res-roi").innerHTML = `
    <div class="res-grid">
      <div class="res-card highlight"><small>एकूण नफा (Net Profit)</small><strong>${fmtINR(profit)}</strong></div>
      <div class="res-card"><small>एकूण ROI %</small><strong>${roiPct.toFixed(2)}%</strong></div>
      <div class="res-card"><small>वार्षिक परतावा (CAGR)</small><strong>${cagr.toFixed(2)}% / वर्ष</strong></div>
    </div>`;
}

// 9. Rental Yield Calculator
function calcRentalYield() {
  const price = Number(document.getElementById("ryPrice").value) || 1;
  const rent = Number(document.getElementById("ryRent").value) || 0;
  const exp = Number(document.getElementById("ryExp").value) || 0;
  const annualRent = rent * 12;
  const gross = (annualRent / price) * 100;
  const net = ((annualRent - exp) / price) * 100;

  document.getElementById("res-rentalyield").innerHTML = `
    <div class="res-grid">
      <div class="res-card highlight"><small>निव्वळ उत्पन्न दर (Net Yield)</small><strong>${net.toFixed(2)}%</strong></div>
      <div class="res-card"><small>एकूण भाडे दर (Gross Yield)</small><strong>${gross.toFixed(2)}%</strong></div>
      <div class="res-card"><small>वार्षिक निव्वळ भाडे</small><strong>${fmtINR(annualRent - exp)}</strong></div>
    </div>`;
}

// 10. Rent vs Buy Calculator
function calcRentVsBuy() {
  const price = Number(document.getElementById("rbPrice").value) || 0;
  const rent = Number(document.getElementById("rbRent").value) || 0;
  const yrs = Number(document.getElementById("rbYears").value) || 10;
  const inc = (Number(document.getElementById("rbInc").value) || 5) / 100;

  let totalRent = 0;
  let curRent = rent * 12;
  for (let i = 0; i < yrs; i++) {
    totalRent += curRent;
    curRent *= (1 + inc);
  }
  const futureVal = price * Math.pow(1.07, yrs);
  const verdict = futureVal > totalRent * 2
    ? "दीर्घकाळासाठी घर खरेदी करणे अधिक फायदेशीर ठरू शकते (मालमत्ता मूल्यवाढीसह)."
    : "सध्या भाड्याने राहणे व उरलेले पैसे गुंतवणे कमी खर्चाचे ठरू शकते.";

  document.getElementById("res-rentvsbuy").innerHTML = `
    <div class="res-grid">
      <div class="res-card highlight"><small>${yrs} वर्षांचे एकूण भाडे</small><strong>${fmtINR(totalRent)}</strong></div>
      <div class="res-card"><small>${yrs} वर्षांनी घराचे संभाव्य मूल्य (7% वाढ)</small><strong>${fmtINR(futureVal)}</strong></div>
    </div>
    <p style="margin-top:8px; font-size:12px; font-weight:700; color:var(--primary-dark);">${verdict}</p>`;
}

// 11. Loan Prepayment Calculator
function calcPrepayment() {
  const P = Number(document.getElementById("ppLoan").value) || 0;
  const rate = (Number(document.getElementById("ppRate").value) || 8.75) / 12 / 100;
  const yrs = Number(document.getElementById("ppYears").value) || 15;
  const extra = Number(document.getElementById("ppExtra").value) || 0;

  const n = yrs * 12;
  const emi = (P * rate * Math.pow(1 + rate, n)) / (Math.pow(1 + rate, n) - 1);
  const oldInt = emi * n - P;

  const newP = Math.max(0, P - extra);
  const newN = newP > 0 ? Math.log(emi / (emi - newP * rate)) / Math.log(1 + rate) : 0;
  const newInt = Math.max(0, emi * newN - newP);
  const savedInt = Math.max(0, oldInt - newInt);
  const savedMonths = Math.max(0, Math.round(n - newN));

  document.getElementById("res-prepayment").innerHTML = `
    <div class="res-grid">
      <div class="res-card highlight"><small>वाचणारे अंदाजे व्याज</small><strong>${fmtINR(savedInt)}</strong></div>
      <div class="res-card"><small>कमी होणारे हप्ते (महिने)</small><strong>${savedMonths} महिने</strong></div>
    </div>`;
}

// 12. Property Appreciation Calculator
function calcAppreciation() {
  const cur = Number(document.getElementById("apValue").value) || 0;
  const rate = (Number(document.getElementById("apRate").value) || 8) / 100;
  const yrs = Number(document.getElementById("apYears").value) || 5;
  const future = cur * Math.pow(1 + rate, yrs);
  document.getElementById("res-appreciation").innerHTML = `
    <div class="res-grid">
      <div class="res-card highlight"><small>${yrs} वर्षांनी संभाव्य किंमत</small><strong>${fmtINR(future)}</strong></div>
      <div class="res-card"><small>एकूण मूल्यवाढ</small><strong>+${fmtINR(future - cur)}</strong></div>
    </div>`;
}

// 13. Construction Cost Calculator
function calcConstruction() {
  const area = Number(document.getElementById("ccArea").value) || 0;
  const rate = Number(document.getElementById("ccQuality").value) || 1750;
  const floors = Number(document.getElementById("ccFloors").value) || 1;
  const total = area * floors * rate;
  document.getElementById("res-construction").innerHTML = `
    <div class="res-grid">
      <div class="res-card highlight"><small>अंदाजे एकूण बांधकाम खर्च</small><strong>${fmtINR(total)}</strong></div>
      <div class="res-card"><small>एकूण बांधकाम क्षेत्रफळ</small><strong>${(area * floors).toLocaleString("en-IN")} Sq.Ft.</strong></div>
      <div class="res-card"><small>मटेरियल (~65%) / लेबर (~35%)</small><strong>${fmtINR(total * 0.65)} / ${fmtINR(total * 0.35)}</strong></div>
    </div>`;
}

// 14. Plot Measurement Calculator (Length x Width)
function calcPlotMeasure() {
  const len = Number(document.getElementById("pmLen").value) || 0;
  const wid = Number(document.getElementById("pmWid").value) || 0;
  const sqft = len * wid;
  document.getElementById("res-plotmeasure").innerHTML = `
    <div class="res-grid">
      <div class="res-card highlight"><small>एकूण क्षेत्रफळ (Sq.Ft.)</small><strong>${sqft.toFixed(2)} Sq.Ft.</strong></div>
      <div class="res-card"><small>गुंठे (Guntha)</small><strong>${(sqft / 1089).toFixed(3)} गुंठे</strong></div>
      <div class="res-card"><small>चौ. मीटर (Sq.m.)</small><strong>${(sqft / 10.76391).toFixed(2)} Sq.m.</strong></div>
    </div>`;
}

// 15. Carpet Area vs Super Built-up Calculator
function calcCarpetArea() {
  const superArea = Number(document.getElementById("caSuper").value) || 0;
  const loading = Number(document.getElementById("caLoading").value) || 28;
  const carpet = superArea / (1 + loading / 100);
  const builtup = carpet * 1.12;
  document.getElementById("res-carpet").innerHTML = `
    <div class="res-grid">
      <div class="res-card highlight"><small>अंदाजे Carpet Area</small><strong>${carpet.toFixed(1)} Sq.Ft.</strong></div>
      <div class="res-card"><small>अंदाजे Built-up Area</small><strong>${builtup.toFixed(1)} Sq.Ft.</strong></div>
      <div class="res-card"><small>लोडींग (कॉमन एरिया)</small><strong>${(superArea - carpet).toFixed(1)} Sq.Ft.</strong></div>
    </div>`;
}
