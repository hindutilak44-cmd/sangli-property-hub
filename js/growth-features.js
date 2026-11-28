/* =========================================================
   Sangli Property Hub - Growth & Revenue Features Module
   1) "मला प्रॉपर्टी हवी आहे" (Reverse Hot Lead Form)
   2) सांगली परिसर निहाय सरासरी दर तक्ता (Locality Price Trends)
   ========================================================= */
(function () {
  const SPH_SUPPORT_PHONE = "9423151668";

  // सांगली जिल्हा परिसर निहाय मार्गदर्शक सरासरी बाजारभाव (Admin मधून पुढे अपडेट करता येतील)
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

  function injectGrowthStyles() {
    if (document.getElementById("sph-growth-css")) return;
    const style = document.createElement("style");
    style.id = "sph-growth-css";
    style.textContent = `
      /* Reverse Lead Card ("मला प्रॉपर्टी हवी आहे") */
      .req-lead-card {
        background: linear-gradient(135deg, #0D47A1 0%, #1565C0 100%);
        border-radius: 16px;
        padding: 18px;
        color: #fff;
        box-shadow: 0 8px 24px rgba(13, 71, 161, 0.16);
        margin-bottom: 24px;
        display: grid;
        grid-template-columns: 1fr;
        gap: 16px;
      }
      .req-lead-badge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        background: #FFA000;
        color: #1A2332;
        font-size: 11px;
        font-weight: 800;
        padding: 4px 10px;
        border-radius: 20px;
        margin-bottom: 8px;
      }
      .req-lead-info h3 {
        font-size: 19px;
        font-weight: 800;
        line-height: 1.3;
        margin-bottom: 6px;
      }
      .req-lead-info p {
        font-size: 12.5px;
        color: #E3F2FD;
        margin-bottom: 10px;
      }
      .req-lead-points {
        list-style: none;
        font-size: 12px;
        color: #FFF8E1;
      }
      .req-lead-points li {
        margin-bottom: 5px;
        display: flex;
        align-items: center;
        gap: 7px;
      }
      .req-form-box {
        background: #FFFFFF;
        color: #1A2332;
        border-radius: 14px;
        padding: 14px;
      }
      .req-form-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
        margin-bottom: 8px;
      }
      .req-field {
        display: flex;
        flex-direction: column;
        gap: 3px;
      }
      .req-field.full {
        grid-column: 1 / -1;
      }
      .req-field label {
        font-size: 11.5px;
        font-weight: 700;
        color: #5A6779;
      }
      .req-field input,
      .req-field select {
        width: 100%;
        padding: 9px 10px;
        border: 1px solid #E2E8F0;
        border-radius: 8px;
        background: #F4F7FB;
        font-size: 13px;
        color: #1A2332;
        outline: none;
      }
      .req-field input:focus,
      .req-field select:focus {
        border-color: #1565C0;
        background: #fff;
      }
      .req-success-box {
        display: none;
        background: #E8F5E9;
        border: 1px solid #A5D6A7;
        border-radius: 10px;
        padding: 12px;
        margin-top: 10px;
        font-size: 12.5px;
        color: #1B5E20;
      }

      /* Locality Price Trends Table */
      .trends-card {
        background: #FFFFFF;
        border: 1px solid #E2E8F0;
        border-radius: 14px;
        padding: 16px;
        box-shadow: 0 2px 8px rgba(13, 71, 161, 0.06);
        margin-bottom: 24px;
      }
      .trends-tabs {
        display: flex;
        gap: 8px;
        margin-bottom: 12px;
        flex-wrap: wrap;
      }
      .trend-tab-btn {
        border: 1px solid #E2E8F0;
        background: #F4F7FB;
        color: #5A6779;
        padding: 7px 14px;
        border-radius: 20px;
        font-size: 12.5px;
        font-weight: 800;
        cursor: pointer;
      }
      .trend-tab-btn.active {
        background: #1565C0;
        color: #fff;
        border-color: #1565C0;
      }
      .trends-scroll {
        overflow-x: auto;
      }
      .trends-table {
        width: 100%;
        min-width: 540px;
        border-collapse: collapse;
        font-size: 12.5px;
      }
      .trends-table th,
      .trends-table td {
        padding: 10px;
        border-bottom: 1px solid #E2E8F0;
        text-align: left;
      }
      .trends-table th {
        background: #F4F7FB;
        color: #0D47A1;
        font-weight: 800;
      }
      .trend-pill {
        display: inline-block;
        padding: 3px 8px;
        border-radius: 12px;
        font-size: 11px;
        font-weight: 700;
      }
      .trend-hot { background: #FFF3E0; color: #E65100; }
      .trend-up { background: #E8F5E9; color: #2E7D32; }
      .trend-steady { background: #E3F2FD; color: #1565C0; }
      .trends-note {
        font-size: 11px;
        color: #5A6779;
        margin-top: 10px;
        background: #FFF8E1;
        padding: 8px 10px;
        border-radius: 8px;
      }

      @media (min-width: 768px) {
        .req-lead-card {
          grid-template-columns: 1fr 1.25fr;
          align-items: center;
          padding: 22px;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function getOrCreateMountPoint() {
    let mount = document.getElementById("sph-growth-root");
    if (mount) return mount;

    // जर index.html मध्ये स्वतंत्र div नसेल तर मुख्य <main> मध्ये 5 व्या सेक्शननंतर आपोआप बसवा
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
    const rows = SANGLI_PRICE_TRENDS[mode] || SANGLI_PRICE_TRENDS.flats;
    const typeParam = mode === "plots" ? "plot" : "flat";

    tbody.innerHTML = rows.map((r) => `
      <tr>
        <td><strong>${r.area}</strong></td>
        <td><strong style="color:#0D47A1;">${r.rate}</strong></td>
        <td><span class="trend-pill trend-${r.trendCls}">${r.trend}</span></td>
        <td style="color:#2E7D32; font-weight:700;">${r.growth}</td>
        <td>
          <a href="./pages/search.html?type=${typeParam}&loc=${encodeURIComponent(r.locKey)}"
             style="color:#F57C00; font-weight:800; white-space:nowrap;">पहा →</a>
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

    // 1. Save to Reverse Leads Store
    const revList = JSON.parse(localStorage.getItem("sph_reverse_leads") || "[]");
    revList.unshift(payload);
    localStorage.setItem("sph_reverse_leads", JSON.stringify(revList));

    // 2. Also mirror into shared Service Enquiries so Admin & Customer Dashboard show it immediately
    const srvList = JSON.parse(localStorage.getItem("sph_service_enquiries") || "[]");
    srvList.unshift({
      ...payload,
      serviceType: `[खरेदीदार गरज] ${payload.propertyType} • ${payload.talukaArea} (${payload.budget})`
    });
    localStorage.setItem("sph_service_enquiries", JSON.stringify(srvList));

    // 3. Save to Firestore when Live
    if (window.SPH_DB && window.SPH_DB.isLive() && typeof firebase !== "undefined") {
      try {
        await firebase.firestore().collection("reverse_leads").add(payload);
      } catch (err) {
        console.warn("Firestore reverse_leads fallback:", err);
      }
    }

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
      <strong><i class="fa-solid fa-circle-check"></i> धन्यवाद ${payload.customerName}! तुमची गरज (${payload.id}) नोंदवली गेली आहे.</strong><br/>
      तुमच्या बजेटनुसार योग्य फ्लॅट/प्लॉट पर्याय लवकरच पाठवले जातील.
      <div style="margin-top:8px;">
        <a href="https://wa.me/91${SPH_SUPPORT_PHONE}?text=${waText}" target="_blank"
           class="btn-action btn-wa" style="padding:8px 12px; display:inline-flex;">
          <i class="fa-brands fa-whatsapp"></i> थेट WhatsApp वरही पाठवा
        </a>
      </div>
    `;
    e.target.reset();
  };

  function renderGrowthFeatures() {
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
            <li><i class="fa-solid fa-circle-check" style="color:#FFA000;"></i> फ्लॅट, रो-हाऊस, कलेक्टर NA प्लॉट किंवा शेतजमीन</li>
            <li><i class="fa-solid fa-circle-check" style="color:#FFA000;"></i> तुमच्या संमतीनेच निवडक संबंधित बिल्डर्सशी संपर्क</li>
            <li><i class="fa-solid fa-circle-check" style="color:#FFA000;"></i> होम लोन व कागदपत्र तपासणीसाठी मोफत मार्गदर्शन</li>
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
        <div class="section-header" style="margin-bottom:10px;">
          <h3 class="section-title"><i class="fa-solid fa-chart-line"></i> सांगली जिल्हा परिसर निहाय सरासरी प्रॉपर्टी दर (2026)</h3>
          <a href="./pages/tools.html#pricesqft" class="view-all-link">दर कॅल्क्युलेटर →</a>
        </div>

        <div class="trends-tabs">
          <button class="trend-tab-btn active" onclick="switchSphTrendTab('flats', this)">
            <i class="fa-solid fa-building"></i> फ्लॅट्स (प्रति Sq.Ft. दर)
          </button>
          <button class="trend-tab-btn" onclick="switchSphTrendTab('plots', this)">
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

    renderTrendsRows("flats");
  }

  document.addEventListener("DOMContentLoaded", renderGrowthFeatures);
})();
 