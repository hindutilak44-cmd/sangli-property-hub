/* =========================================================
   Sangli Property Hub - Shared UI Components
   Auto-loads Header, Bottom Nav, Footer, Floating WhatsApp Concierge
   & Smart "+ Post Property" Direct Form Routing across ALL 18+ pages
   ========================================================= */
(function () {
  const SPH_CONCIERGE_PHONE = "9423151668";
  const isSubPage = window.location.pathname.includes("/pages/");
  const root = isSubPage ? "../" : "./";
  const page = isSubPage ? "./" : "./pages/";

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
        background: rgba(15, 23, 42, 0.68);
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
        max-width: 380px;
        border-radius: 16px;
        padding: 18px;
        box-shadow: 0 14px 36px rgba(13, 35, 70, 0.25);
      }
      .sph-post-modal-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 12px;
      }
      .sph-post-modal-head h3 {
        font-size: 16px;
        font-weight: 800;
        color: #0D47A1;
      }
      .sph-post-opt-btn {
        width: 100%;
        text-align: left;
        background: #F4F7FB;
        border: 1.5px solid #E2E8F0;
        border-radius: 12px;
        padding: 13px;
        margin-bottom: 10px;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 12px;
        transition: border-color 0.2s, background 0.2s;
      }
      .sph-post-opt-btn:hover {
        border-color: #1565C0;
        background: #E3F2FD;
      }
      .sph-post-opt-icon {
        width: 44px;
        height: 44px;
        border-radius: 12px;
        background: #1565C0;
        color: #fff;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 18px;
        flex-shrink: 0;
      }
      .sph-post-opt-icon.gold {
        background: #F57C00;
      }
      .sph-post-opt-btn strong {
        display: block;
        font-size: 14px;
        color: #1A2332;
      }
      .sph-post-opt-btn small {
        display: block;
        font-size: 11.5px;
        color: #5A6779;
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
          <h3><i class="fa-solid fa-circle-plus" style="color:#F57C00;"></i> तुम्हाला कोणती प्रॉपर्टी टाकायची आहे?</h3>
          <button onclick="closeSphPostModal()" style="background:#F4F7FB; border:none; width:30px; height:30px; border-radius:50%; font-size:15px; cursor:pointer;">✕</button>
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
    const user = JSON.parse(localStorage.getItem("sph_current_user") || "null");

    // युजर लॉगिन नसेल तरच लॉगिन/नोंदणी पेज उघडा
    if (!user) {
      window.location.href = `${page}auth.html?role=builder`;
      return;
    }

    // युजर लॉगिन असेल तर थेट प्रॉपर्टी प्रकार निवडण्याचा पॉपअप दाखवा
    injectPostChoiceModal();
    document.getElementById("sph-post-choice-modal")?.classList.add("open");
  };

  window.goToSphPostForm = function (targetRole) {
    const user = JSON.parse(localStorage.getItem("sph_current_user") || "null");
    if (user) {
      user.roles = Array.from(new Set([...(user.roles || ["customer"]), targetRole]));
      localStorage.setItem("sph_current_user", JSON.stringify(user));
    }
    closeSphPostModal();

    if (targetRole === "landowner") {
      window.location.href = `${page}landowner-dashboard.html?action=add`;
    } else {
      window.location.href = `${page}builder-projects.html?action=add`;
    }
  };

  function injectConciergeWidget() {
    if (document.getElementById("sph-wa-concierge")) return;

    const isPropertyPage = window.location.pathname.includes("property.html");
    const mobileBottomOffset = isPropertyPage ? "132px" : "78px";

    const style = document.createElement("style");
    style.textContent = `
      .sph-wa-fab {
        position: fixed;
        right: 14px;
        bottom: ${mobileBottomOffset};
        z-index: 1200;
        width: 52px;
        height: 52px;
        border-radius: 50%;
        background: linear-gradient(135deg, #25D366, #128C7E);
        color: #fff;
        border: 2.5px solid #fff;
        box-shadow: 0 6px 18px rgba(18, 140, 126, 0.4);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 26px;
        cursor: pointer;
        transition: transform 0.2s;
      }
      .sph-wa-fab:hover { transform: scale(1.06); }
      .sph-wa-popup {
        position: fixed;
        right: 14px;
        bottom: calc(${mobileBottomOffset} + 62px);
        z-index: 1201;
        width: 280px;
        background: #FFFFFF;
        border: 1px solid #E2E8F0;
        border-radius: 16px;
        box-shadow: 0 12px 32px rgba(13, 35, 70, 0.22);
        overflow: hidden;
        display: none;
      }
      .sph-wa-popup.open { display: block; }
      .sph-wa-head {
        background: linear-gradient(135deg, #075E54, #128C7E);
        color: #fff;
        padding: 12px 14px;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .sph-wa-head strong { font-size: 13.5px; display: block; }
      .sph-wa-head small { font-size: 10.5px; color: #DCF8C6; }
      .sph-wa-body {
        padding: 10px;
        display: grid;
        gap: 7px;
        background: #F4F7FB;
      }
      .sph-wa-opt {
        background: #FFFFFF;
        border: 1px solid #E2E8F0;
        border-left: 3.5px solid #25D366;
        border-radius: 10px;
        padding: 9px 10px;
        font-size: 12px;
        font-weight: 700;
        color: #1A2332;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .sph-wa-opt:hover { background: #E8F5E9; }
      @media (min-width: 768px) {
        .sph-wa-fab { bottom: 22px; right: 22px; }
        .sph-wa-popup { bottom: 84px; right: 22px; }
      }
    `;
    document.head.appendChild(style);

    const wrap = document.createElement("div");
    wrap.id = "sph-wa-concierge";
    wrap.innerHTML = `
      <div class="sph-wa-popup" id="sphWaPopup">
        <div class="sph-wa-head">
          <div>
            <strong><i class="fa-brands fa-whatsapp"></i> SPH मदत केंद्र (Concierge)</strong>
            <small>सांगली प्रॉपर्टी हब • थेट WhatsApp सहाय्य</small>
          </div>
          <button onclick="toggleSphConcierge()" style="background:none; border:none; color:#fff; font-size:16px; cursor:pointer;">✕</button>
        </div>
        <div class="sph-wa-body">
          <a class="sph-wa-opt" target="_blank"
             href="https://wa.me/91${SPH_CONCIERGE_PHONE}?text=${encodeURIComponent('नमस्कार, मला सांगली जिल्ह्यात फ्लॅट / NA प्लॉट शोधायला मदत हवी आहे.')}">
            <span>🏡 फ्लॅट / प्लॉट शोधायला मदत हवी</span>
            <i class="fa-solid fa-chevron-right" style="color:#128C7E;"></i>
          </a>
          <a class="sph-wa-opt" target="_blank"
             href="https://wa.me/91${SPH_CONCIERGE_PHONE}?text=${encodeURIComponent('नमस्कार, मला माझा प्रोजेक्ट / NA प्लॉट / जमीन Sangli Property Hub वर लिस्ट करायची आहे.')}">
            <span>🏗️ माझा प्रोजेक्ट / जमीन टाकायची आहे</span>
            <i class="fa-solid fa-chevron-right" style="color:#128C7E;"></i>
          </a>
          <a class="sph-wa-opt" target="_blank"
             href="https://wa.me/91${SPH_CONCIERGE_PHONE}?text=${encodeURIComponent('नमस्कार, मला होम लोन किंवा प्रॉपर्टी जाहिरात पॅकेजबद्दल माहिती हवी आहे.')}">
            <span>🏦 होम लोन / जाहिरात पॅकेज माहिती</span>
            <i class="fa-solid fa-chevron-right" style="color:#128C7E;"></i>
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
      card.addEventListener("click", () => {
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
              <a href="${page}auth.html?role=builder" class="btn-post-mini" data-i18n="postProp" onclick="handlePostPropertyClick(event)">+ प्रॉपर्टी टाका</a>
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
                <p style="margin-top:8px; color:#FFA000; font-weight:700;">सुवर्णनगरीतील सुवर्ण गुंतवणूक</p>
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
