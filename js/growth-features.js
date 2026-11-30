/* =========================================================
   Sangli Property Hub - Growth & Revenue Features Module
   Theme: 3D HD Architectural Luxury (Obsidian + Champagne Gold)
   - Live Firestore Sync for Locality Price Trends (platform_settings/locality_rates)
   - Connected to Central SPH_DB.saveReverseLead() & Global Support Settings
   1) "मला प्रॉपर्टी हवी आहे" (Reverse Hot Lead Form)
   2) सांगली परिसर निहाय सरासरी दर तक्ता (Auto-Synced with Admin)
   ========================================================= */
(function () {
  const DEFAULT_SUPPORT_PHONE = "9423151668";

  function escHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getSupportPhone() {
    try {
      if (window.SPH_DB && typeof window.SPH_DB.getSiteSettings === "function") {
        const s = window.SPH_DB.getSiteSettings();
        if (s && s.waPhone && /^[0-9]{10}$/.test(String(s.waPhone).trim())) {
          return String(s.waPhone).trim();
        }
      }
      const settings = JSON.parse(localStorage.getItem("sph_site_settings") || "null");
      if (settings && settings.waPhone && /^[0-9]{10}$/.test(String(settings.waPhone).trim())) {
        return String(settings.waPhone).trim();
      }
    } catch (e) {}
    return DEFAULT_SUPPORT_PHONE;
  }

  // सांगली जिल्हा परिसर निहाय डिफॉल्ट बाजारभाव (Admin मधून अपडेट केल्यास नवीन दर दिसतील)
  const SANGLI_PRICE_TRENDS = {
    flats: [
      { area: "विश्रामबाग (Vishrambag)", locKey: "Vishrambag", rate: "₹4,200 – ₹5,400 / Sq.Ft.", trend: "उच्च मागणी", trendCls: "hot", growth: "+9% वार्षिक" },
      { area: "धामणी रोड (Dhamni Road)", locKey: "Dhamni", rate: "₹4,000 – ₹5,200 / Sq.Ft.", trend: "प्रीमियम झोन", trendCls: "hot", growth: "+11% वार्षिक" },
      { area: "विजयनगर (Vijaynagar)", locKey: "Vijaynagar", rate: "₹3,600 – ₹4,500 / Sq.Ft.", trend: "वेगाने वाढणारा", trendCls: "up", growth: "+8% वार्षिक" },
      { area: "कुपवाड / MIDC परिसर", locKey: "Kupwad", rate: "₹3,100 – ₹3,900 / Sq.Ft.", trend: "बजेट फ्रेंडली", trendCls: "steady", growth: "+7% वार्षिक" },
      { area: "मिरज शहर (Miraj)", locKey: "Miraj", rate: "₹3,400 – ₹4,400 / Sq.Ft.", trend: "मेडिकल हब मागणी", trendCls: "up", growth: "+8% वार्षिक" },
      { area: "इस्लामपूर (Islampur)", locKey: "Islampur", rate: "₹3,000 – ₹3,900 / Sq.Ft.", trend: "वेगाने वाढणारा", trendCls: "up", growth: "+9% वार्षिक" },
      { area: "विटा व तासगाव", locKey: "Vita", rate: "₹2,700 – ₹3,500 / Sq.Ft.", trend: "स्थिर वाढ", trendCls: "steady", growth: "+6% वार्षिक" }
    ],
    plots: [
      { area: "विश्रामबाग परिसर (NA)", locKey: "Vishrambag", rate: "₹18 – ₹32 लाख / गुंठा", trend: "उच्च मागणी", trendCls: "hot", growth: "+12% वार्षिक" },
      { area: "धामणी रोड (Collector NA)", locKey: "Dhamni", rate: "₹12 – ₹22 लाख / गुंठा", trend: "हॉट गुंतवणूक", trendCls: "hot", growth: "+14% वार्षिक" },
      { area: "विजयनगर / संजयनगर", locKey: "Vijaynagar", rate: "₹10 – ₹18 लाख / गुंठा", trend: "वेगाने वाढणारा", trendCls: "up", growth: "+10% वार्षिक" },
      { area: "कुपवाड-बामणोली रोड", locKey: "Kupwad", rate: "₹6.5 – ₹12 लाख / गुंठा", trend: "बजेट NA प्लॉट्स", trendCls: "up", growth: "+11% वार्षिक" },
      { area: "मिरज-कुपवाड व पंढरपूर रोड", locKey: "Miraj", rate: "₹7.5 – ₹15 लाख / गुंठा", trend: "उत्तम कनेक्टिव्हिटी", trendCls: "up", growth: "+9% वार्षिक" },
      { area: "इस्लामपूर (NH-48 जवळ)", locKey: "Islampur", rate: "₹7 – ₹14 लाख / गुंठा", trend: "हायवे ग्रोथ", trendCls: "hot", growth: "+12% वार्षिक" },
      { area: "विटा / तासगाव / पलूस", locKey: "Tasgaon", rate: "₹4.5 – ₹9.5 लाख / गुंठा", trend: "दीर्घकालीन गुंतवणूक", trendCls: "steady", growth: "+8% वार्षिक" }
    ]
  };

  let activePriceTrends = null;

  function getCachedPriceTrends() {
    try {
      const saved = JSON.parse(localStorage.getItem("sph_locality_rates") || "null");
      if (saved && Array.isArray(saved.flats) && Array.isArray(saved.plots)) {
        return saved;
      }
    } catch (e) {}
    return JSON.parse(JSON.stringify(SANGLI_PRICE_TRENDS));
  }

  async function loadLivePriceTrends() {
    let data = getCachedPriceTrends();

    // Live Firebase असल्यास Firestore मधून ताजे अ‍ॅडमिन दर आणा
    if (
      window.SPH_DB &&
      typeof window.SPH_DB.isLive === "function" &&
      window.SPH_DB.isLive() &&
      typeof firebase !== "undefined" &&
      firebase.firestore
    ) {
      try {
        const doc = await firebase
          .firestore()
          .collection("platform_settings")
          .doc("locality_rates")
          .get();
        if (doc.exists) {
          const remote = doc.data() || {};
          if (Array.isArray(remote.flats) && Array.isArray(remote.plots)) {
            data = remote;
            localStorage.setItem("sph_locality_rates", JSON.stringify(data));
          }
        }
      } catch (err) {
        console.warn("Firestore locality_rates fallback:", err);
      }
    }

    activePriceTrends = data;
    return data;
  }

  function injectGrowthStyles() {
    if (document.getElementById("sph-growth-css")) return;
    const style = document.createElement("style");
    style.id = "sph-growth-css";
    style.textContent = `
      /* --- 3D Luxury Reverse Lead Card ("मला प्रॉपर्टी हवी आहे") --- */
      .req-lead-card {
        background:
          radial-gradient(circle at 90% 10%, rgba(251, 191, 36, 0.24) 0%, transparent 48%),
          linear-gradient(135deg, #090D16 0%, #162032 58%, #2C1D07 100%);
        border: 1.5px solid rgba(251, 191, 36, 0.55);
        border-radius: 20px;
        padding: 18px 16px;
        color: #FFFFFF;
        box-shadow: 0 16px 36px rgba(9, 13, 22, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.12);
        margin-bottom: 26px;
        display: grid;
        grid-template-columns: 1fr;
        gap: 16px;
      }
      .req-lead-badge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        background: linear-gradient(135deg, #FDE047, #F59E0B);
        color: #090D16;
        font-size: 11px;
        font-weight: 800;
        padding: 4px 11px;
        border-radius: 20px;
        margin-bottom: 10px;
        box-shadow: 0 4px 12px rgba(245, 158, 11, 0.3);
      }
      .req-lead-info h3 {
        font-size: 19px;
        font-weight: 800;
        line-height: 1.32;
        color: #FFFFFF;
        margin-bottom: 7px;
      }
      .req-lead-info p {
        font-size: 12.5px;
        color: #CBD5E1;
        margin-bottom: 11px;
      }
      .req-lead-points {
        list-style: none;
        font-size: 12px;
        font-weight: 600;
        color: #FDE68A;
      }
      .req-lead-points li {
        margin-bottom: 6px;
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .req-form-box {
        background: #FFFFFF;
        color: #090D16;
        border: 1px solid rgba(255, 255, 255, 0.9);
        border-top: 3px solid #D97706;
        border-radius: 16px;
        padding: 15px 14px;
        box-shadow: 0 14px 30px rgba(0, 0, 0, 0.32);
      }
      .req-form-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 9px;
        margin-bottom: 9px;
      }
      .req-field {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .req-field.full { grid-column: 1 / -1; }
      .req-field label {
        font-size: 11.5px;
        font-weight: 800;
        color: #334155;
      }
      .req-field input,
      .req-field select {
        width: 100%;
        padding: 9px 10px;
        border: 1px solid #CBD5E1;
        border-radius: 10px;
        background: #F8FAFC;
        font-size: 13px;
        font-weight: 600;
        color: #090D16;
        outline: none;
        box-shadow: inset 0 2px 4px rgba(15, 23, 42, 0.04);
        transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
      }
      .req-field input:focus,
      .req-field select:focus {
        border-color: #D97706;
        background: #FFFFFF;
        box-shadow: 0 0 0 3px rgba(245, 158, 11, 0.18);
      }
      .req-success-box {
        display: none;
        background: #DCFCE7;
        border: 1px solid #86EFAC;
        border-left: 4px solid #15803D;
        border-radius: 12px;
        padding: 12px;
        margin-top: 12px;
        font-size: 12.5px;
        color: #14532D;
      }

      /* --- 3D Luxury Locality Price Trends Table --- */
      .trends-card {
        background: #FFFFFF;
        border: 1px solid #E2E8F0;
        border-top: 3px solid #D97706;
        border-radius: 18px;
        padding: 16px;
        box-shadow: 0 4px 0 rgba(15, 23, 42, 0.05), 0 12px 26px rgba(15, 23, 42, 0.08);
        margin-bottom: 26px;
      }
      .trends-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 12px;
      }
      .trends-header .section-title {
        font-size: 15.5px;
        min-width: 0;
      }
      .trends-header .view-all-link {
        white-space: nowrap;
        flex-shrink: 0;
      }
      .trends-tabs {
        display: flex;
        gap: 8px;
        margin-bottom: 13px;
        flex-wrap: wrap;
      }
      .trend-tab-btn {
        border: 1px solid #CBD5E1;
        background: #F8FAFC;
        color: #475569;
        padding: 8px 14px;
        border-radius: 22px;
        font-size: 12.5px;
        font-weight: 800;
        cursor: pointer;
        transition: all 0.2s ease;
      }
      .trend-tab-btn.active {
        background: linear-gradient(135deg, #1E293B, #090D16);
        color: #FCD34D;
        border-color: #D97706;
        box-shadow: 0 4px 12px rgba(9, 13, 22, 0.22);
      }
      .trends-scroll {
        overflow-x: auto;
        border-radius: 12px;
        border: 1px solid #E2E8F0;
      }
      .trends-table {
        width: 100%;
        min-width: 540px;
        border-collapse: collapse;
        font-size: 12.5px;
        background: #FFFFFF;
      }
      .trends-table th,
      .trends-table td {
        padding: 11px 10px;
        border-bottom: 1px solid #E2E8F0;
        text-align: left;
      }
      .trends-table th {
        background: #0F172A;
        color: #FDE68A;
        font-weight: 800;
        font-size: 12px;
      }
      .trends-table tbody tr:hover { background: #FFFBEB; }
      .trend-pill {
        display: inline-block;
        padding: 3px 9px;
        border-radius: 14px;
        font-size: 11px;
        font-weight: 800;
        white-space: nowrap;
      }
      .trend-hot {
        background: #FEF3C7;
        color: #B45309;
        border: 1px solid #FDE68A;
      }
      .trend-up {
        background: #DCFCE7;
        color: #15803D;
        border: 1px solid #BBF7D0;
      }
      .trend-steady {
        background: #F1F5F9;
        color: #0F172A;
        border: 1px solid #CBD5E1;
      }
      .trends-note {
        font-size: 11.5px;
        color: #78350F;
        margin-top: 12px;
        background: #FFFBEB;
        border: 1px solid #FDE68A;
        border-left: 4px solid #D97706;
        padding: 9px 11px;
        border-radius: 10px;
      }

      @media (min-width: 768px) {
        .req-lead-card {
          grid-template-columns: 1fr 1.25fr;
          align-items: center;
          padding: 24px;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function getOrCreateMountPoint() {
    let mount = document.getElementById("sph-growth-root");
    if (mount) return mount;

    const mainEl = document.querySelector("main.container");
    if (!mainEl) return null;
    mount = document.createElement("div");
    mount.id = "sph-growth-root";
    const promo = mainEl.querySelector(".promo-banner")?.closest("section");
    if (promo) mainEl.insertBefore(mount, promo);
    else mainEl.appendChild(mount);
    return mount;
  }

  function renderTrendsRows(mode) {
    const tbody = document.getElementById("sphTrendsBody");
    if (!tbody) return;
    const liveRates = activePriceTrends || getCachedPriceTrends();
    const rows = liveRates[mode] || SANGLI_PRICE_TRENDS.flats;
    const typeParam = mode === "plots" ? "plot" : "flat";

    tbody.innerHTML = rows.map((r) => `
      <tr>
        <td><strong style="color:#090D16;">${escHtml(r.area)}</strong></td>
        <td><strong style="color:#0F172A;">${escHtml(r.rate)}</strong></td>
        <td><span class="trend-pill trend-${escHtml(r.trendCls || 'up')}">${escHtml(r.trend)}</span></td>
        <td style="color:#15803D; font-weight:800;">${escHtml(r.growth)}</td>
        <td>
          <a href="./pages/search.html?type=${typeParam}&loc=${encodeURIComponent(r.locKey || r.area)}"
             style="color:#B45309; font-weight:800; white-space:nowrap;">पहा →</a>
        </td>
      </tr>
    `).join("");
  }

  window.switchSphTrendTab = function (mode, btn) {
    document.querySelectorAll(".trend-tab-btn").forEach((b) => b.classList.remove("active"));
    if (btn) btn.classList.add("active");
    renderTrendsRows(mode);
  };

  window.submitReverseRequirement = async function (e) {
    e.preventDefault();
    const payload = {
      id: "REQ-" + Math.floor(1000 + Math.random() * 8999),
      serviceType: "मला प्रॉपर्टी हवी आहे — " + document.getElementById("reqPropType").value,
      propertyType: document.getElementById("reqPropType").value,
      talukaArea: document.getElementById("reqArea").value,
      budget: document.getElementById("reqBudget").value,
      details: document.getElementById("reqDetails").value.trim(),
      customerName: document.getElementById("reqName").value.trim(),
      phone: document.getElementById("reqPhone").value.trim(),
      customerConsent: true,
      status: "Hot Buyer Lead",
      createdAt: new Date().toISOString()
    };

    // 1. केंद्रीय SPH_DB द्वारे सेव्ह करा (Local + Live Firestore 'reverse_leads')
    if (window.SPH_DB && typeof window.SPH_DB.saveReverseLead === "function") {
      await window.SPH_DB.saveReverseLead(payload);
    } else {
      const revList = JSON.parse(localStorage.getItem("sph_reverse_leads") || "[]");
      revList.unshift(payload);
      localStorage.setItem("sph_reverse_leads", JSON.stringify(revList));
    }

    // 2. Service Enquiries यादीतही मिरर ठेवा (Admin Monetization मध्ये दिसण्यासाठी)
    const srvList = JSON.parse(localStorage.getItem("sph_service_enquiries") || "[]");
    srvList.unshift({
      ...payload,
      serviceType: `[खरेदीदार गरज] ${payload.propertyType} • ${payload.talukaArea} (${payload.budget})`
    });
    localStorage.setItem("sph_service_enquiries", JSON.stringify(srvList));

    const supportPhone = getSupportPhone();
    const waText = encodeURIComponent(
      `🏡 *मला प्रॉपर्टी हवी आहे (Sangli Property Hub)*\n` +
      `🆔 Req ID: ${payload.id}\n` +
      `👤 नाव: ${payload.customerName}\n` +
      `📱 मोबाईल: ${payload.phone}\n` +
      `🏠 प्रकार: ${payload.propertyType}\n` +
      `📍 परिसर: ${payload.talukaArea}\n` +
      `💰 बजेट: ${payload.budget}\n` +
      `📝 गरज: ${payload.details || "योग्य पर्याय पाठवा"}`
    );

    const box = document.getElementById("reqSuccessBox");
    box.style.display = "block";
    box.innerHTML = `
      <strong><i class="fa-solid fa-circle-check"></i> धन्यवाद ${escHtml(payload.customerName)}! तुमची गरज (${escHtml(payload.id)}) नोंदवली गेली आहे.</strong><br/>
      तुमच्या बजेटनुसार योग्य फ्लॅट/प्लॉट पर्याय लवकरच पाठवले जातील.
      <div style="margin-top:8px;">
        <a href="https://wa.me/91${escHtml(supportPhone)}?text=${waText}" target="_blank"
           class="btn-action btn-wa" style="padding:8px 12px; display:inline-flex;">
          <i class="fa-brands fa-whatsapp"></i> थेट WhatsApp वरही पाठवा
        </a>
      </div>
    `;
    e.target.reset();
  };

  function prefillLoggedInBuyer() {
    try {
      const u = (window.SPH_AUTH && window.SPH_AUTH.getCurrentUser()) || JSON.parse(localStorage.getItem("sph_current_user") || "null");
      if (!u) return;
      const nameEl = document.getElementById("reqName");
      const phoneEl = document.getElementById("reqPhone");
      if (nameEl && !nameEl.value && u.name) nameEl.value = u.name;
      if (phoneEl && !phoneEl.value && u.phone) phoneEl.value = u.phone;
    } catch (e) {}
  }

  async function renderGrowthFeatures() {
    const mount = getOrCreateMountPoint();
    if (!mount) return;
    injectGrowthStyles();

    mount.innerHTML = `
      <!-- FEATURE 1: "मला प्रॉपर्टी हवी आहे" Reverse Buyer Lead Form -->
      <section class="req-lead-card" id="buyerRequirementSection">
        <div class="req-lead-info">
          <span class="req-lead-badge"><i class="fa-solid fa-bullseye"></i> मोफत प्रॉपर्टी शोध मदत</span>
          <h3>मला प्रॉपर्टी हवी आहे! तुमची गरज सांगा, आम्ही योग्य पर्याय देऊ</h3>
          <p>वेगवेगळ्या साईट्सवर शोधण्यात वेळ घालवू नका. तुमचा परिसर आणि बजेट सांगा — सांगलीतील व्हेरिफाईड बिल्डर्स व थेट मालकांचे सर्वोत्तम पर्याय मिळवा.</p>
          <ul class="req-lead-points">
            <li><i class="fa-solid fa-circle-check" style="color:#FCD34D;"></i> फ्लॅट, रो-हाऊस, कलेक्टर NA प्लॉट किंवा शेतजमीन</li>
            <li><i class="fa-solid fa-circle-check" style="color:#FCD34D;"></i> तुमच्या संमतीनेच निवडक संबंधित बिल्डर्सशी संपर्क</li>
            <li><i class="fa-solid fa-circle-check" style="color:#FCD34D;"></i> होम लोन व कागदपत्र तपासणीसाठी मोफत मार्गदर्शन</li>
          </ul>
        </div>

        <div class="req-form-box">
          <form onsubmit="submitReverseRequirement(event)">
            <div class="req-form-grid">
              <div class="req-field">
                <label>काय हवे आहे? *</label>
                <select id="reqPropType" required>
                  <option value="2 BHK / 1 BHK फ्लॅट">फ्लॅट (1 / 2 / 3 BHK)</option>
                  <option value="कलेक्टर NA प्लॉट">कलेक्टर NA प्लॉट</option>
                  <option value="रो-हाऊस / बंगला">रो-हाऊस / बंगला</option>
                  <option value="शेतजमीन / फार्म प्लॉट">शेतजमीन / फार्म प्लॉट</option>
                  <option value="कमर्शियल दुकान / ऑफिस">कमर्शियल दुकान / ऑफिस</option>
                </select>
              </div>
              <div class="req-field">
                <label>पसंतीचा परिसर *</label>
                <select id="reqArea" required>
                  <option value="विश्रामबाग / धामणी रोड">विश्रामबाग / धामणी रोड</option>
                  <option value="विजयनगर / सांगली शहर">विजयनगर / सांगली शहर</option>
                  <option value="कुपवाड / MIDC">कुपवाड / MIDC</option>
                  <option value="मिरज शहर">मिरज शहर</option>
                  <option value="इस्लामपूर / वाळवा">इस्लामपूर / वाळवा</option>
                  <option value="विटा / तासगाव / पलूस">विटा / तासगाव / पलूस</option>
                  <option value="इतर तालुका (सांगली जिल्हा)">इतर तालुका (सांगली जिल्हा)</option>
                </select>
              </div>
              <div class="req-field">
                <label>तुमचे बजेट *</label>
                <select id="reqBudget" required>
                  <option value="₹15 लाखांपर्यंत">₹15 लाखांपर्यंत</option>
                  <option value="₹15 ते ₹30 लाख">₹15 ते ₹30 लाख</option>
                  <option value="₹30 ते ₹50 लाख" selected>₹30 ते ₹50 लाख</option>
                  <option value="₹50 ते ₹80 लाख">₹50 ते ₹80 लाख</option>
                  <option value="₹80 लाखांपुढे">₹80 लाखांपुढे</option>
                </select>
              </div>
              <div class="req-field">
                <label>मोबाईल नंबर (10 अंकी) *</label>
                <input type="tel" id="reqPhone" pattern="[0-9]{10}" required placeholder="98XXXXXXXX" />
              </div>
              <div class="req-field">
                <label>तुमचे पूर्ण नाव *</label>
                <input type="text" id="reqName" required placeholder="उदा. प्रदीप मोहिते" />
              </div>
              <div class="req-field">
                <label>खास अपेक्षा (पर्यायी)</label>
                <input type="text" id="reqDetails" placeholder="उदा. रेडी ताबा / 2 गुंठे प्लॉट" />
              </div>
            </div>

            <label class="consent-row" style="margin:6px 0 10px;">
              <input type="checkbox" required checked />
              <span>माझ्या गरजेनुसार योग्य प्रॉपर्टी पर्याय सुचवण्यासाठी सांगली प्रॉपर्टी हब व संबंधित बिल्डर्सनी संपर्क साधण्यास माझी संमती आहे.</span>
            </label>

            <button type="submit" class="btn-search-main">
              <i class="fa-solid fa-paper-plane"></i> माझी प्रॉपर्टी गरज नोंदवा (मोफत)
            </button>
          </form>
          <div id="reqSuccessBox" class="req-success-box"></div>
        </div>
      </section>

      <!-- FEATURE 2: सांगली परिसर निहाय सरासरी दर तक्ता (Locality Price Trends) -->
      <section class="trends-card" id="sangliPriceTrends">
        <div class="trends-header">
          <h3 class="section-title"><i class="fa-solid fa-chart-line"></i> सांगली जिल्हा सरासरी प्रॉपर्टी दर (2026)</h3>
          <a href="./pages/tools.html#pricesqft" class="view-all-link">दर कॅल्क्युलेटर →</a>
        </div>

        <div class="trends-tabs">
          <button type="button" class="trend-tab-btn active" onclick="switchSphTrendTab('flats', this)">
            <i class="fa-solid fa-building"></i> फ्लॅट्स (प्रति Sq.Ft. दर)
          </button>
          <button type="button" class="trend-tab-btn" onclick="switchSphTrendTab('plots', this)">
            <i class="fa-solid fa-map-location-dot"></i> NA प्लॉट्स (प्रति गुंठा दर)
          </button>
        </div>

        <div class="trends-scroll">
          <table class="trends-table">
            <thead>
              <tr>
                <th>परिसर / शहर</th>
                <th>अंदाजे सरासरी बाजारभाव</th>
                <th>बाजारपेठ स्थिती</th>
                <th>वार्षिक ट्रेंड</th>
                <th>लिस्टिंग</th>
              </tr>
            </thead>
            <tbody id="sphTrendsBody"></tbody>
          </table>
        </div>

        <div class="trends-note">
          <i class="fa-solid fa-circle-info"></i> <strong>अस्वीकरण:</strong> वरील दर हे स्थानिक बाजारपेठेतील केवळ मार्गदर्शक अंदाज (Estimated Market Range) आहेत. प्रत्यक्ष किंमत रस्ता रुंदी, लोकेशन, बिल्डर दर्जा, MahaRERA व NA स्थितीनुसार कमी-जास्त होऊ शकते.
        </div>
      </section>
    `;

    prefillLoggedInBuyer();
    await loadLivePriceTrends();
    renderTrendsRows("flats");
  }

  document.addEventListener("DOMContentLoaded", renderGrowthFeatures);
})();
