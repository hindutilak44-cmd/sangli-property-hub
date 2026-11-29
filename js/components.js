/* =========================================================
   Sangli Property Hub - Shared UI Components
   Theme: 3D Executive Luxury (Obsidian + Champagne Gold)
   - Auto-loads Header, Bottom Nav, Footer & Compact WhatsApp Concierge
   - Syncs Support WhatsApp Number directly with Super Admin Settings
   - Smart "+ Post Property" Modal for Builder, Landowner & Consultant
   ========================================================= */
(function () {
  const DEFAULT_CONCIERGE_PHONE = "9423151668";
  const isSubPage = window.location.pathname.includes("/pages/");
  const root = isSubPage ? "../" : "./";
  const page = isSubPage ? "./" : "./pages/";

  function getSupportPhone() {
    try {
      if (window.SPH_DB && typeof window.SPH_DB.getSiteSettings === "function") {
        const s = window.SPH_DB.getSiteSettings();
        if (s && s.waPhone && /^[0-9]{10}$/.test(String(s.waPhone).trim())) {
          return String(s.waPhone).trim();
        }
      }
      const raw = JSON.parse(localStorage.getItem("sph_site_settings") || "null");
      if (raw && raw.waPhone && /^[0-9]{10}$/.test(String(raw.waPhone).trim())) {
        return String(raw.waPhone).trim();
      }
    } catch (e) {}
    return DEFAULT_CONCIERGE_PHONE;
  }

  function getActiveUser() {
    try {
      if (window.SPH_AUTH && typeof window.SPH_AUTH.getCurrentUser === "function") {
        return window.SPH_AUTH.getCurrentUser();
      }
      return JSON.parse(localStorage.getItem("sph_current_user") || "null");
    } catch (e) {
      return null;
    }
  }

  function getActiveKey() {
    const p = window.location.pathname;
    if (p.includes("search.html")) return "search";
    if (p.includes("compare.html")) return "saved";
    if (p.includes("tools.html")) return "tools";
    if (p.includes("services.html")) return "services";
    if (p.includes("dashboard") || p.includes("auth.html") || p.includes("admin")) return "profile";
    return "home";
  }

  function injectPostChoiceModal() {
    if (document.getElementById("sph-post-choice-modal")) return;

    const style = document.createElement("style");
    style.textContent = `
      .sph-post-modal-overlay {
        position: fixed;
        inset: 0;
        background: rgba(9, 13, 22, 0.78);
        backdrop-filter: blur(6px);
        -webkit-backdrop-filter: blur(6px);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 2500;
        padding: 16px;
      }
      .sph-post-modal-overlay.open { display: flex; }
      .sph-post-modal-card {
        background: #FFFFFF;
        width: 100%;
        max-width: 400px;
        border-radius: 20px;
        border: 1px solid rgba(245, 158, 11, 0.45);
        border-top: 4px solid #D97706;
        padding: 20px 18px 14px;
        box-shadow: 0 20px 44px rgba(9, 13, 22, 0.35);
      }
      .sph-post-modal-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
        margin-bottom: 14px;
      }
      .sph-post-modal-head h3 {
        font-size: 15.5px;
        font-weight: 800;
        color: #090D16;
      }
      .sph-post-close-btn {
        background: #F1F5F9;
        color: #0F172A;
        border: 1px solid #E2E8F0;
        width: 30px;
        height: 30px;
        border-radius: 50%;
        font-size: 14px;
        font-weight: 800;
        cursor: pointer;
        flex-shrink: 0;
      }
      .sph-post-opt-btn {
        width: 100%;
        text-align: left;
        background: linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%);
        border: 1.5px solid #E2E8F0;
        border-radius: 14px;
        padding: 13px;
        margin-bottom: 10px;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 12px;
        box-shadow: 0 4px 12px rgba(15, 23, 42, 0.06);
        transition: border-color 0.2s, background 0.2s, transform 0.15s;
      }
      .sph-post-opt-btn:hover {
        border-color: #D97706;
        background: #FFFBEB;
        transform: translateY(-1px);
      }
      .sph-post-opt-icon {
        width: 44px;
        height: 44px;
        border-radius: 12px;
        background: linear-gradient(145deg, #1E293B, #090D16);
        color: #FCD34D;
        border: 1px solid rgba(245, 158, 11, 0.45);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 18px;
        flex-shrink: 0;
        box-shadow: 0 4px 10px rgba(15, 23, 42, 0.22);
      }
      .sph-post-opt-icon.gold {
        background: linear-gradient(145deg, #FBBF24, #D97706);
        color: #FFFFFF;
        border-color: rgba(255, 255, 255, 0.35);
      }
      .sph-post-opt-icon.emerald {
        background: linear-gradient(145deg, #16A34A, #15803D);
        color: #FFFFFF;
        border-color: rgba(255, 255, 255, 0.35);
      }
      .sph-post-opt-btn strong {
        display: block;
        font-size: 14px;
        font-weight: 800;
        color: #090D16;
      }
      .sph-post-opt-btn small {
        display: block;
        font-size: 11.5px;
        color: #475569;
        margin-top: 2px;
      }
    `;
    document.head.appendChild(style);

    const modal = document.createElement("div");
    modal.id = "sph-post-choice-modal";
    modal.className = "sph-post-modal-overlay";
    modal.innerHTML = `
      <div class="sph-post-modal-card">
        <div class="sph-post-modal-head">
          <h3><i class="fa-solid fa-crown" style="color:#D97706;"></i> तुम्हाला कोणती प्रॉपर्टी टाकायची आहे?</h3>
          <button class="sph-post-close-btn" onclick="closeSphPostModal()">✕</button>
        </div>

        <button class="sph-post-opt-btn" onclick="goToSphPostForm('builder')">
          <div class="sph-post-opt-icon"><i class="fa-solid fa-building"></i></div>
          <div>
            <strong>बिल्डर प्रोजेक्ट / फ्लॅट / दुकान</strong>
            <small>फ्लॅट्स, रो-हाऊस, कमर्शियल गाळे किंवा NA प्लॉटिंग लेआउट</small>
          </div>
        </button>

        <button class="sph-post-opt-btn" onclick="goToSphPostForm('landowner')">
          <div class="sph-post-opt-icon gold"><i class="fa-solid fa-map-location-dot"></i></div>
          <div>
            <strong>स्वतःचा प्लॉट किंवा शेतजमीन</strong>
            <small>कलेक्टर NA प्लॉट, फार्म प्लॉट, गुंठेवारी किंवा शेतजमीन</small>
          </div>
        </button>

        <button class="sph-post-opt-btn" onclick="goToSphPostForm('consultant')">
          <div class="sph-post-opt-icon emerald"><i class="fa-solid fa-handshake"></i></div>
          <div>
            <strong>प्रॉपर्टी कन्सल्टंट / एजंट लिस्टिंग</strong>
            <small>ग्राहकांचे रिसेल फ्लॅट, प्लॉट, दुकान किंवा जमीन लिस्टिंग टाका</small>
          </div>
        </button>
      </div>
    `;
    modal.addEventListener("click", (ev) => {
      if (ev.target === modal) closeSphPostModal();
    });
    document.body.appendChild(modal);
  }

  window.closeSphPostModal = function () {
    document.getElementById("sph-post-choice-modal")?.classList.remove("open");
  };

  window.handlePostPropertyClick = function (e) {
    if (e) e.preventDefault();
    const user = getActiveUser();

    // युजर लॉगिन नसेल तर थेट ४ ब्रॉड कार्ड्स असलेल्या auth.html वर पाठवा
    if (!user) {
      window.location.href = `${page}auth.html`;
      return;
    }

    // युजर लॉगिन असेल तर थेट प्रॉपर्टी प्रकार निवडण्याचा पॉपअप दाखवा
    injectPostChoiceModal();
    document.getElementById("sph-post-choice-modal")?.classList.add("open");
  };

  window.goToSphPostForm = async function (targetRole) {
    const user = getActiveUser();
    if (user) {
      user.roles = Array.from(new Set([...(user.roles || ["customer"]), targetRole]));
      localStorage.setItem("sph_current_user", JSON.stringify(user));

      if (window.SPH_DB && typeof window.SPH_DB.isLive === "function" && window.SPH_DB.isLive() && typeof firebase !== "undefined" && user.uid) {
        try {
          await firebase.firestore().collection("users").doc(user.uid).set({ roles: user.roles }, { merge: true });
        } catch (err) {
          console.warn("Role sync fallback:", err);
        }
      }
    }
    closeSphPostModal();

    if (targetRole === "landowner") {
      window.location.href = `${page}landowner-dashboard.html?action=add`;
    } else if (targetRole === "consultant") {
      window.location.href = `${page}builder-projects.html?role=consultant&action=add`;
    } else {
      window.location.href = `${page}builder-projects.html?action=add`;
    }
  };

  function injectConciergeWidget() {
    if (document.getElementById("sph-wa-concierge")) return;

    const supportPhone = getSupportPhone();
    const isPropertyPage = window.location.pathname.includes("property.html");
    const mobileBottomOffset = isPropertyPage ? "128px" : "74px";

    const style = document.createElement("style");
    style.textContent = `
      .sph-wa-fab {
        position: fixed;
        right: 10px;
        bottom: ${mobileBottomOffset};
        z-index: 1200;
        width: 44px;
        height: 44px;
        border-radius: 50%;
        background: linear-gradient(135deg, #22C55E, #128C7E);
        color: #FFFFFF;
        border: 2px solid rgba(255, 255, 255, 0.92);
        box-shadow: 0 5px 16px rgba(18, 140, 126, 0.38), 0 0 0 2px rgba(245, 158, 11, 0.25);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 21px;
        cursor: pointer;
        opacity: 0.94;
        transition: transform 0.2s, opacity 0.2s;
      }
      .sph-wa-fab:hover,
      .sph-wa-fab:active {
        transform: scale(1.06);
        opacity: 1;
      }
      .sph-wa-popup {
        position: fixed;
        right: 12px;
        bottom: calc(${mobileBottomOffset} + 54px);
        z-index: 1201;
        width: 282px;
        background: #FFFFFF;
        border: 1.5px solid rgba(245, 158, 11, 0.45);
        border-radius: 18px;
        box-shadow: 0 16px 36px rgba(9, 13, 22, 0.28);
        overflow: hidden;
        display: none;
      }
      .sph-wa-popup.open { display: block; }
      .sph-wa-head {
        background: linear-gradient(135deg, #090D16 0%, #0F3D2E 65%, #128C7E 100%);
        border-bottom: 1.5px solid rgba(245, 158, 11, 0.45);
        color: #FFFFFF;
        padding: 13px 14px;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .sph-wa-head strong { font-size: 13.5px; display: block; color: #FDE68A; }
      .sph-wa-head small { font-size: 10.5px; color: #DCFCE7; }
      .sph-wa-body {
        padding: 10px;
        display: grid;
        gap: 8px;
        background: #F8FAFC;
      }
      .sph-wa-opt {
        background: #FFFFFF;
        border: 1px solid #E2E8F0;
        border-left: 3.5px solid #16A34A;
        border-radius: 11px;
        padding: 10px 11px;
        font-size: 12px;
        font-weight: 700;
        color: #090D16;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        box-shadow: 0 2px 6px rgba(15, 23, 42, 0.05);
      }
      .sph-wa-opt:hover {
        background: #FFFBEB;
        border-color: #FDE68A;
        border-left-color: #D97706;
      }
      @media (min-width: 768px) {
        .sph-wa-fab {
          width: 50px;
          height: 50px;
          font-size: 24px;
          bottom: 22px;
          right: 22px;
        }
        .sph-wa-popup {
          bottom: 82px;
          right: 22px;
        }
      }
    `;
    document.head.appendChild(style);

    const wrap = document.createElement("div");
    wrap.id = "sph-wa-concierge";
    wrap.innerHTML = `
      <div class="sph-wa-popup" id="sphWaPopup">
        <div class="sph-wa-head">
          <div>
            <strong><i class="fa-brands fa-whatsapp" style="color:#4ADE80;"></i> SPH मदत केंद्र (Concierge)</strong>
            <small>सांगली प्रॉपर्टी हब • थेट WhatsApp सहाय्य</small>
          </div>
          <button onclick="toggleSphConcierge()" style="background:none; border:none; color:#FFFFFF; font-size:16px; cursor:pointer;">✕</button>
        </div>
        <div class="sph-wa-body">
          <a class="sph-wa-opt" target="_blank"
             href="https://wa.me/91${supportPhone}?text=${encodeURIComponent('नमस्कार, मला सांगली जिल्ह्यात फ्लॅट / NA प्लॉट शोधायला मदत हवी आहे.')}">
            <span>🏡 फ्लॅट / प्लॉट शोधायला मदत हवी</span>
            <i class="fa-solid fa-chevron-right" style="color:#15803D;"></i>
          </a>
          <a class="sph-wa-opt" target="_blank"
             href="https://wa.me/91${supportPhone}?text=${encodeURIComponent('नमस्कार, मला माझा प्रोजेक्ट / NA प्लॉट / जमीन Sangli Property Hub वर लिस्ट करायची आहे.')}">
            <span>🏗️ माझा प्रोजेक्ट / जमीन टाकायची आहे</span>
            <i class="fa-solid fa-chevron-right" style="color:#15803D;"></i>
          </a>
          <a class="sph-wa-opt" target="_blank"
             href="https://wa.me/91${supportPhone}?text=${encodeURIComponent('नमस्कार, मला होम लोन किंवा प्रॉपर्टी जाहिरात पॅकेजबद्दल माहिती हवी आहे.')}">
            <span>🏦 होम लोन / जाहिरात पॅकेज माहिती</span>
            <i class="fa-solid fa-chevron-right" style="color:#15803D;"></i>
          </a>
        </div>
      </div>

      <button class="sph-wa-fab" onclick="toggleSphConcierge()" aria-label="WhatsApp Help" title="WhatsApp सहाय्य">
        <i class="fa-brands fa-whatsapp"></i>
      </button>
    `;
    document.body.appendChild(wrap);
  }

  window.toggleSphConcierge = function () {
    document.getElementById("sphWaPopup")?.classList.toggle("open");
  };

  // होमपेजवरील Popular Builders कार्ड्सना आपोआप Builder Mini-Site शी जोडणे
  function wireHomepageBuilderCards() {
    if (isSubPage) return;
    const cards = document.querySelectorAll(".builder-card");
    const ids = ["KR", "SV", "SD"];
    cards.forEach((card, idx) => {
      card.style.cursor = "pointer";
      card.addEventListener("click", (ev) => {
        ev.preventDefault();
        if (idx < ids.length) {
          window.location.href = `./pages/builder-profile.html?id=${ids[idx]}`;
        } else {
          window.location.href = `./pages/auth.html?role=builder`;
        }
      });
    });
  }

  function renderSharedLayout() {
    const active = getActiveKey();

    // 1. Header
    const headerHost = document.getElementById("app-header");
    if (headerHost) {
      headerHost.innerHTML = `
        <header class="site-header">
          <div class="container header-inner">
            <a href="${root}index.html" class="brand-wrap">
              <img src="${root}assets/logo.png" alt="SPH" class="brand-logo-img"
                   onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
              <div class="brand-logo-fallback" style="display:none;">SPH</div>
              <div class="brand-text">
                <h1 data-i18n="brandName">सांगली प्रॉपर्टी हब</h1>
                <span data-i18n="tagline">सुवर्णनगरीतील सुवर्ण गुंतवणूक</span>
              </div>
            </a>

            <nav class="desktop-nav">
              <a href="${root}index.html" class="${active === 'home' ? 'active' : ''}" data-i18n="navHome">होम</a>
              <a href="${page}search.html" class="${active === 'search' ? 'active' : ''}" data-i18n="navSearch">शोध</a>
              <a href="${page}tools.html" class="${active === 'tools' ? 'active' : ''}" data-i18n="navTools">कॅल्क्युलेटर</a>
              <a href="${page}services.html" class="${active === 'services' ? 'active' : ''}" data-i18n="navServices">सेवा</a>
              <a href="${page}compare.html" class="${active === 'saved' ? 'active' : ''}" data-i18n="navSaved">सेव्ह</a>
              <a href="${page}auth.html" class="${active === 'profile' ? 'active' : ''}" data-i18n="navProfile">लॉगिन / प्रोफाइल</a>
            </nav>

            <div class="header-actions">
              <button id="langToggleBtn" class="lang-btn" onclick="toggleLanguage()">
                <i class="fa-solid fa-language"></i> EN
              </button>
              <a href="${page}auth.html" class="btn-post-mini" data-i18n="postProp" onclick="handlePostPropertyClick(event)">+ प्रॉपर्टी टाका</a>
            </div>
          </div>
        </header>
      `;
    }

    // 2. Footer
    const footerHost = document.getElementById("app-footer");
    if (footerHost) {
      footerHost.innerHTML = `
        <footer class="site-footer">
          <div class="container">
            <div class="footer-grid">
              <div class="footer-col">
                <h4 data-i18n="brandName">सांगली प्रॉपर्टी हब</h4>
                <p data-i18n="footerAbout">सांगली जिल्ह्यातील फ्लॅट्स, NA प्लॉट्स, शेतजमीन, कमर्शियल जागा आणि प्रॉपर्टी सेवांचे आधुनिक डिजिटल मार्केटप्लेस.</p>
                <p style="margin-top:8px; color:#FCD34D; font-weight:700;">सुवर्णनगरीतील सुवर्ण गुंतवणूक</p>
              </div>
              <div class="footer-col">
                <h4>प्रॉपर्टी विभाग</h4>
                <a href="${page}search.html?type=flat">सांगली फ्लॅट्स (1/2/3 BHK)</a>
                <a href="${page}search.html?type=plot">NA प्लॉट्स व लेआउट्स</a>
                <a href="${page}search.html?type=land">शेतजमीन व फार्म प्लॉट्स</a>
                <a href="${page}search.html?type=commercial">कमर्शियल दुकाने व ऑफिस</a>
              </div>
              <div class="footer-col">
                <h4>पार्टनर्स व टूल्स</h4>
                <a href="${page}builder-profile.html?id=KR">व्हेरिफाईड बिल्डर्स डायरेक्टरी</a>
                <a href="${page}auth.html?role=builder">बिल्डर नोंदणी (Builder Portal)</a>
                <a href="${page}auth.html?role=landowner">जमीन मालक नोंदणी</a>
                <a href="${page}auth.html?role=consultant">प्रॉपर्टी कन्सल्टंट नोंदणी</a>
                <a href="${page}tools.html">15 फायनान्शियल कॅल्क्युलेटर्स</a>
                <a href="${page}services.html">होम लोन व लोकल सेवा</a>
              </div>
              <div class="footer-col">
                <h4>कायदेशीर माहिती</h4>
                <a href="${page}legal.html#about">आमच्याबद्दल (About Us)</a>
                <a href="${page}legal.html#pricing">सबस्क्रिप्शन प्लॅन्स</a>
                <a href="${page}legal.html#privacy">Privacy Policy & Terms</a>
                <a href="${page}legal.html#contact">संपर्क व तक्रार निवारण</a>
              </div>
            </div>
            <div class="footer-bottom">
              © 2026 Sangli Property Hub (SPH). All Rights Reserved. | माहितीपूर्ण प्लॅटफॉर्म — व्यवहारापूर्वी अधिकृत कागदपत्रे व MahaRERA नोंदणी तपासावी.
            </div>
          </div>
        </footer>
      `;
    }

    // 3. Mobile 5-Tab Bottom Navigation
    const bnavHost = document.getElementById("app-bottom-nav");
    if (bnavHost) {
      bnavHost.innerHTML = `
        <nav class="bottom-nav">
          <a href="${root}index.html" class="bnav-item ${active === 'home' ? 'active' : ''}">
            <i class="fa-solid fa-house"></i>
            <span data-i18n="navHome">होम</span>
          </a>
          <a href="${page}search.html" class="bnav-item ${active === 'search' ? 'active' : ''}">
            <i class="fa-solid fa-magnifying-glass"></i>
            <span data-i18n="navSearch">शोध</span>
          </a>
          <a href="${page}compare.html" class="bnav-item ${active === 'saved' ? 'active' : ''}">
            <i class="fa-regular fa-heart"></i>
            <span data-i18n="navSaved">सेव्ह</span>
          </a>
          <a href="${page}tools.html" class="bnav-item ${active === 'tools' ? 'active' : ''}">
            <i class="fa-solid fa-calculator"></i>
            <span data-i18n="navTools">कॅल्क्युलेटर</span>
          </a>
          <a href="${page}auth.html" class="bnav-item ${active === 'profile' ? 'active' : ''}">
            <i class="fa-regular fa-user"></i>
            <span data-i18n="navProfile">प्रोफाइल</span>
          </a>
        </nav>
      `;
    }

    // 4. Floating WhatsApp Concierge + Post Property Choice Modal + Builder Mini-Site Links
    injectConciergeWidget();
    injectPostChoiceModal();
    wireHomepageBuilderCards();

    if (typeof applyLanguage === "function") {
      applyLanguage(window.SPH_LANG || "mr");
    }
  }

  document.addEventListener("DOMContentLoaded", renderSharedLayout);
})();
