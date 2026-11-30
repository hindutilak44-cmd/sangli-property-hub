/* =========================================================
   Sangli Property Hub - Front Page High-Revenue Ad Engine
   Theme: 3D Luxury Obsidian + Champagne Gold
   - Live Firestore Sync (platform_settings/front_page_ads)
   - Live Click ROI Tracking (platform_settings/ad_clicks)
   - 1) Mega Flash Popup  2) Launch Poster Slider  3) 10-Sec Video Reels
   ========================================================= */
(function () {
  const DEFAULT_FRONT_ADS = {
    flashPopup: {
      id: "FL-01",
      active: true,
      badge: "🔥 नवीन साईट लॉन्च • सांगली",
      title: "सुवर्ण टॉवर्स — 2 & 3 BHK प्री-लॉन्च ऑफर!",
      subtitle: "विश्रामबाग, सांगली • बुकिंगवर ₹1.5 लाखांपर्यंत विशेष सूट",
      img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=85",
      ctaText: "ऑफर व ब्रोशर मिळवा",
      phone: "9423151668",
      link: "./pages/property.html?id=SPH-SGL-101"
    },
    posters: [
      {
        id: "PS-01",
        tag: "MEGA LAUNCH",
        title: "कृष्णा हाइट्स — विश्रामबाग 2 BHK रेडी फ्लॅट्स",
        sub: "MahaRERA मंजूर • 90% बँक लोन • आजच साईट व्हिजिट बुक करा",
        img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=85",
        phone: "9423151668",
        link: "./pages/property.html?id=SPH-SGL-101"
      },
      {
        id: "PS-02",
        tag: "COLLECTOR NA",
        title: "सुवर्णनगरी NA प्लॉटिंग — धामणी रोड, सांगली",
        sub: "2 ते 4 गुंठे स्वतंत्र 7/12 • 30 फूट डांबरी रस्ता • ₹18.5 लाखांपासून",
        img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=85",
        phone: "9423151668",
        link: "./pages/property.html?id=SPH-SGL-102"
      },
      {
        id: "PS-03",
        tag: "COMMERCIAL",
        title: "गोल्डन प्लाझा — कुपवाड फाटा रोड-टच दुकाने",
        sub: "व्यावसायिक गाळे व ऑफिसेस • मर्यादित युनिट्स शिल्लक",
        img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85",
        phone: "9423151668",
        link: "./pages/property.html?id=SPH-KPD-104"
      }
    ],
    reels: [
      {
        id: "RL-01",
        duration: "0:10",
        builder: "कृष्णा रिअॅल्टी",
        title: "2 BHK सॅम्पल फ्लॅट टूर — विश्रामबाग",
        price: "₹42 लाख",
        thumb: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=600&q=85",
        videoUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
        phone: "9423151668",
        propLink: "./pages/property.html?id=SPH-SGL-101"
      },
      {
        id: "RL-02",
        duration: "0:12",
        builder: "सुवर्णभूमी NA",
        title: "धामणी रोड NA लेआउट ड्रोन व्ह्यू",
        price: "₹18.5 लाख",
        thumb: "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&w=600&q=85",
        videoUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
        phone: "9423151668",
        propLink: "./pages/property.html?id=SPH-SGL-102"
      },
      {
        id: "RL-03",
        duration: "0:10",
        builder: "सह्याद्री ग्रुप",
        title: "मिरज 3 BHK डुप्लेक्स रो-हाऊस लॉन्च",
        price: "₹56 लाख",
        thumb: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=85",
        videoUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
        phone: "9423151668",
        propLink: "./pages/property.html?id=SPH-MRJ-103"
      }
    ]
  };

  let activeAdsData = null;
  let currentSlide = 0;
  let slideTimer = null;

  function escHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getCachedFrontAdsData() {
    try {
      const saved = JSON.parse(localStorage.getItem("sph_front_ads") || "null");
      if (saved && (saved.flashPopup || saved.posters || saved.reels)) {
        return {
          flashPopup: saved.flashPopup || DEFAULT_FRONT_ADS.flashPopup,
          posters: Array.isArray(saved.posters) ? saved.posters : DEFAULT_FRONT_ADS.posters,
          reels: Array.isArray(saved.reels) ? saved.reels : DEFAULT_FRONT_ADS.reels
        };
      }
    } catch (e) {}
    return JSON.parse(JSON.stringify(DEFAULT_FRONT_ADS));
  }

  async function loadFrontAdsData() {
    let data = getCachedFrontAdsData();

    // Live Firebase असल्यास Firestore मधून ताज्या अ‍ॅडमिन जाहिराती आणा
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
          .doc("front_page_ads")
          .get();
        if (doc.exists) {
          const remote = doc.data() || {};
          data = {
            flashPopup: remote.flashPopup || data.flashPopup,
            posters: Array.isArray(remote.posters) ? remote.posters : data.posters,
            reels: Array.isArray(remote.reels) ? remote.reels : data.reels
          };
          localStorage.setItem("sph_front_ads", JSON.stringify(data));
        }
      } catch (err) {
        console.warn("Firestore front_page_ads fallback:", err);
      }
    }

    activeAdsData = data;
    return data;
  }

  function getReelStartPriceText() {
    try {
      if (window.SPH_DB && typeof window.SPH_DB.getPlanCatalog === "function") {
        const cat = window.SPH_DB.getPlanCatalog();
        const reelPkg = (cat.adPackages || []).find(a => a.slot === "reels");
        if (reelPkg && Number(reelPkg.price) > 0) {
          return "₹" + Number(reelPkg.price).toLocaleString("en-IN");
        }
      }
    } catch (e) {}
    return "₹1,999";
  }

  function formatEmbedVideoUrl(rawUrl) {
    let url = String(rawUrl || "").trim();
    if (url.includes("youtube.com/shorts/")) {
      const id = url.split("youtube.com/shorts/")[1].split(/[?&]/)[0];
      url = `https://www.youtube.com/embed/${id}`;
    } else if (url.includes("youtu.be/")) {
      const id = url.split("youtu.be/")[1].split(/[?&]/)[0];
      url = `https://www.youtube.com/embed/${id}`;
    } else if (url.includes("youtube.com/watch?v=")) {
      const id = url.split("v=")[1].split(/[?&]/)[0];
      url = `https://www.youtube.com/embed/${id}`;
    }
    return url;
  }

  // जाहिरात क्लिक ट्रॅकिंग (Local + Live Firestore ROI)
  window.trackSphAdClick = function (adId) {
    if (!adId) return;
    try {
      const stats = JSON.parse(localStorage.getItem("sph_ad_clicks") || "{}");
      stats[adId] = (stats[adId] || 0) + 1;
      localStorage.setItem("sph_ad_clicks", JSON.stringify(stats));
    } catch (e) {}

    if (
      window.SPH_DB &&
      typeof window.SPH_DB.isLive === "function" &&
      window.SPH_DB.isLive() &&
      typeof firebase !== "undefined" &&
      firebase.firestore
    ) {
      try {
        firebase
          .firestore()
          .collection("platform_settings")
          .doc("ad_clicks")
          .set({ [adId]: firebase.firestore.FieldValue.increment(1) }, { merge: true });
      } catch (err) {
        console.warn("Firestore ad click log warning:", err);
      }
    }
  };

  function injectAdStyles() {
    if (document.getElementById("sph-front-ads-style")) return;
    const style = document.createElement("style");
    style.id = "sph-front-ads-style";
    style.textContent = `
      /* 3D Luxury Launch Ticker */
      .launch-ticker {
        background: linear-gradient(135deg, #090D16 0%, #1E293B 62%, #3A2508 100%);
        border: 1.5px solid rgba(251, 191, 36, 0.5);
        color: #F8FAFC;
        border-radius: 14px;
        padding: 10px 13px;
        margin-bottom: 16px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        font-size: 12px;
        font-weight: 700;
        box-shadow: 0 8px 20px rgba(9, 13, 22, 0.2);
      }
      .launch-ticker a {
        background: linear-gradient(135deg, #FDE047, #F59E0B);
        color: #090D16;
        padding: 5px 12px;
        border-radius: 16px;
        font-size: 11px;
        font-weight: 800;
        white-space: nowrap;
        flex-shrink: 0;
        box-shadow: 0 2px 0 #B45309;
      }

      /* 3D Luxury Poster Carousel */
      .poster-slider-wrap {
        position: relative;
        border-radius: 18px;
        overflow: hidden;
        border: 1.5px solid rgba(245, 158, 11, 0.45);
        box-shadow: 0 14px 32px rgba(9, 13, 22, 0.24);
        margin-bottom: 22px;
        background: #090D16;
      }
      .poster-slide {
        display: none;
        position: relative;
        height: 220px;
      }
      .poster-slide.active { display: block; }
      .poster-slide img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        opacity: 0.78;
      }
      .poster-overlay {
        position: absolute;
        inset: 0;
        z-index: 2;
        background: linear-gradient(180deg, rgba(9,13,22,0.28) 0%, rgba(9,13,22,0.58) 45%, rgba(9,13,22,0.95) 100%);
        padding: 18px 16px 16px;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        color: #FFFFFF;
      }
      .poster-tag {
        position: absolute;
        top: 12px;
        left: 14px;
        z-index: 4;
        background: linear-gradient(135deg, #FDE047 0%, #F59E0B 100%);
        color: #090D16;
        font-size: 10.5px;
        font-weight: 800;
        letter-spacing: 0.4px;
        padding: 4px 10px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.42);
      }
      .poster-ad-label {
        position: absolute;
        top: 12px;
        right: 12px;
        z-index: 4;
        background: rgba(9, 13, 22, 0.78);
        border: 1px solid rgba(255, 255, 255, 0.25);
        backdrop-filter: blur(6px);
        color: #FDE68A;
        font-size: 10px;
        font-weight: 700;
        padding: 3px 8px;
        border-radius: 6px;
      }
      .poster-overlay h3 {
        font-size: 17px;
        font-weight: 800;
        color: #FFFFFF;
        text-shadow: 0 2px 10px rgba(0,0,0,0.55);
        margin-bottom: 4px;
      }
      .poster-overlay p {
        font-size: 12px;
        color: #E2E8F0;
        margin-bottom: 11px;
      }
      .poster-cta-row {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
      }
      .poster-dots {
        position: absolute;
        bottom: 12px;
        right: 14px;
        z-index: 5;
        display: flex;
        gap: 5px;
      }
      .poster-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: rgba(255,255,255,0.45);
        cursor: pointer;
        transition: all 0.2s ease;
      }
      .poster-dot.active {
        background: #FBBF24;
        width: 22px;
        border-radius: 8px;
      }

      /* Reels Section Header */
      .reels-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 12px;
      }
      .reels-header .section-title {
        font-size: 15.5px;
        min-width: 0;
      }
      .reels-header .view-all-link {
        white-space: nowrap;
        flex-shrink: 0;
      }

      /* 10-Sec Video Reels Strip */
      .reels-scroll {
        display: flex;
        gap: 12px;
        overflow-x: auto;
        padding: 2px 2px 10px;
        scrollbar-width: none;
      }
      .reels-scroll::-webkit-scrollbar { display: none; }
      .reel-card {
        min-width: 158px;
        width: 158px;
        height: 255px;
        border-radius: 18px;
        overflow: hidden;
        position: relative;
        flex-shrink: 0;
        cursor: pointer;
        border: 2px solid #D97706;
        box-shadow: 0 10px 22px rgba(9, 13, 22, 0.2);
        background: #090D16;
      }
      .reel-card img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        opacity: 0.85;
      }
      .reel-play-icon {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -65%);
        width: 46px;
        height: 46px;
        border-radius: 50%;
        background: linear-gradient(135deg, #FBBF24, #EA580C);
        color: #FFFFFF;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 16px;
        box-shadow: 0 0 0 6px rgba(251, 191, 36, 0.28), 0 6px 16px rgba(0, 0, 0, 0.4);
      }
      .reel-duration {
        position: absolute;
        top: 8px;
        right: 8px;
        background: rgba(9, 13, 22, 0.78);
        border: 1px solid rgba(252, 211, 77, 0.4);
        color: #FDE68A;
        font-size: 10px;
        font-weight: 700;
        padding: 2px 7px;
        border-radius: 6px;
      }
      .reel-caption {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        padding: 32px 10px 10px;
        background: linear-gradient(transparent, rgba(9, 13, 22, 0.96));
        color: #FFFFFF;
      }
      .reel-caption small { font-size: 10px; color: #FCD34D; font-weight: 700; display: block; margin-bottom: 2px; }
      .reel-caption strong { font-size: 12px; line-height: 1.28; display: block; }

      .reel-cta-card {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        padding: 14px;
        background: radial-gradient(circle at top, rgba(251, 191, 36, 0.22), transparent 60%), linear-gradient(145deg, #090D16, #1E293B);
        color: #FFFFFF;
      }

      /* Reel Player & Flash Popup Modals */
      .sph-ad-modal {
        position: fixed;
        inset: 0;
        background: rgba(9, 13, 22, 0.86);
        backdrop-filter: blur(6px);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 3000;
        padding: 16px;
      }
      .sph-ad-modal.open { display: flex; }
      .flash-box {
        background: #FFFFFF;
        width: 100%;
        max-width: 390px;
        border-radius: 20px;
        border: 1.5px solid rgba(245, 158, 11, 0.55);
        overflow: hidden;
        position: relative;
        box-shadow: 0 20px 46px rgba(0, 0, 0, 0.45);
      }
      .flash-close {
        position: absolute;
        top: 10px;
        right: 10px;
        z-index: 5;
        background: rgba(9, 13, 22, 0.82);
        border: 1px solid rgba(255, 255, 255, 0.25);
        color: #FFFFFF;
        border-radius: 20px;
        padding: 5px 12px;
        font-size: 12px;
        font-weight: 800;
        cursor: pointer;
      }
      .reel-player-box {
        background: #000000;
        width: 100%;
        max-width: 340px;
        border-radius: 20px;
        border: 1.5px solid rgba(245, 158, 11, 0.55);
        overflow: hidden;
        position: relative;
      }
      .reel-player-box video,
      .reel-player-box iframe {
        width: 100%;
        height: 460px;
        object-fit: cover;
        display: block;
        border: none;
      }
      .reel-player-footer {
        background: #090D16;
        border-top: 1px solid rgba(245, 158, 11, 0.3);
        color: #FFFFFF;
        padding: 13px;
      }
      @media (min-width: 768px) {
        .poster-slide { height: 265px; }
        .poster-overlay h3 { font-size: 22px; }
      }
    `;
    document.head.appendChild(style);
  }

  async function renderFrontAds() {
    const root = document.getElementById("sph-front-ads-root");
    if (!root) return;
    injectAdStyles();

    const data = await loadFrontAdsData();
    const fl = data.flashPopup || DEFAULT_FRONT_ADS.flashPopup;
    const posters = Array.isArray(data.posters) ? data.posters : [];
    const reels = Array.isArray(data.reels) ? data.reels : [];
    const reelPriceText = getReelStartPriceText();

    const tickerHtml = fl && fl.active && fl.title ? `
      <div class="launch-ticker">
        <span><i class="fa-solid fa-fire" style="color:#FCD34D;"></i> ${escHtml(fl.title)}</span>
        <a href="${escHtml(fl.link || './pages/search.html')}" onclick="trackSphAdClick('${escHtml(fl.id)}')">पहा →</a>
      </div>` : "";

    const sliderHtml = posters.length ? `
      <div class="poster-slider-wrap" id="sphPosterSlider">
        ${posters.map((p, idx) => `
          <div class="poster-slide ${idx === 0 ? 'active' : ''}">
            <img src="${escHtml(p.img)}" alt="${escHtml(p.title)}" />
            <span class="poster-tag">${escHtml(p.tag || 'LAUNCH')}</span>
            <span class="poster-ad-label">Sponsored Ad</span>
            <div class="poster-overlay">
              <h3>${escHtml(p.title)}</h3>
              <p>${escHtml(p.sub || '')}</p>
              <div class="poster-cta-row">
                <a href="${escHtml(p.link || './pages/search.html')}" onclick="trackSphAdClick('${escHtml(p.id)}')" class="btn-action btn-enquire" style="padding:8px 14px;">प्रोजेक्ट पहा</a>
                <a href="https://wa.me/91${escHtml(p.phone || '9423151668')}?text=${encodeURIComponent('नमस्कार, Sangli Property Hub वर ' + (p.title || '') + ' जाहिरात पाहिली. कृपया माहिती द्या.')}"
                   target="_blank" onclick="trackSphAdClick('${escHtml(p.id)}')" class="btn-action btn-wa" style="padding:8px 13px;">
                  <i class="fa-brands fa-whatsapp"></i> WhatsApp
                </a>
              </div>
            </div>
          </div>
        `).join("")}
        ${posters.length > 1 ? `
          <div class="poster-dots">
            ${posters.map((_, i) => `<span class="poster-dot ${i === 0 ? 'active' : ''}" onclick="goSphSlide(${i})"></span>`).join("")}
          </div>` : ""}
      </div>` : "";

    const reelsHtml = `
      <section class="section-block">
        <div class="reels-header">
          <h3 class="section-title"><i class="fa-solid fa-clapperboard"></i> 10-सेकंद साईट लॉन्च रील्स</h3>
          <a href="./pages/builder-plans.html#launchPackages" class="view-all-link">तुमची रील टाका →</a>
        </div>
        <div class="reels-scroll">
          ${reels.map((r, i) => `
            <div class="reel-card" onclick="openSphReel(${i})">
              <img src="${escHtml(r.thumb)}" alt="${escHtml(r.title)}" loading="lazy" />
              <span class="reel-duration"><i class="fa-solid fa-video"></i> ${escHtml(r.duration || '0:10')}</span>
              <div class="reel-play-icon"><i class="fa-solid fa-play"></i></div>
              <div class="reel-caption">
                <small>${escHtml(r.builder)} • ${escHtml(r.price)}</small>
                <strong>${escHtml(r.title)}</strong>
              </div>
            </div>
          `).join("")}
          <a href="./pages/builder-plans.html#launchPackages" class="reel-card reel-cta-card">
            <i class="fa-solid fa-circle-plus" style="font-size:34px; color:#FBBF24; margin-bottom:10px;"></i>
            <strong style="font-size:13.5px; color:#FDE68A;">तुमची साईट रील येथे झळकवा!</strong>
            <small style="font-size:11px; color:#CBD5E1; margin-top:6px;">फक्त ${escHtml(reelPriceText)} पासून • 10-Sec Video Ad</small>
          </a>
        </div>
      </section>`;

    root.innerHTML = `
      ${tickerHtml}
      ${sliderHtml}
      ${reelsHtml}

      <!-- Flash Popup Modal -->
      <div class="sph-ad-modal" id="sphFlashModal" onclick="if(event.target===this) closeSphFlash()">
        <div class="flash-box">
          <button type="button" class="flash-close" onclick="closeSphFlash()">✕ बंद करा</button>
          <img src="${escHtml(fl.img)}" style="width:100%; height:220px; object-fit:cover; display:block;" alt="Launch Ad" />
          <div style="padding:16px;">
            <span class="badge badge-featured" style="margin-bottom:6px;">${escHtml(fl.badge || 'NEW LAUNCH')}</span>
            <h3 style="font-size:17px; color:#090D16; font-weight:800; margin-bottom:4px;">${escHtml(fl.title)}</h3>
            <p style="font-size:12.5px; color:#475569; margin-bottom:14px;">${escHtml(fl.subtitle || '')}</p>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
              <a href="${escHtml(fl.link || './pages/search.html')}" onclick="trackSphAdClick('${escHtml(fl.id)}')" class="btn-action btn-enquire" style="padding:10px;">${escHtml(fl.ctaText || 'ऑफर पहा')}</a>
              <a href="https://wa.me/91${escHtml(fl.phone || '9423151668')}?text=${encodeURIComponent('नमस्कार, ' + (fl.title || '') + ' बद्दल माहिती हवी आहे.')}"
                 target="_blank" onclick="trackSphAdClick('${escHtml(fl.id)}')" class="btn-action btn-wa" style="padding:10px;">
                <i class="fa-brands fa-whatsapp"></i> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- Video Reel Player Modal -->
      <div class="sph-ad-modal" id="sphReelModal" onclick="if(event.target===this) closeSphReel()">
        <div class="reel-player-box">
          <button type="button" class="flash-close" onclick="closeSphReel()">✕</button>
          <div id="sphReelVideoHost"></div>
          <div class="reel-player-footer" id="sphReelFooter"></div>
        </div>
      </div>
    `;

    // Safe Auto-Slide Posters
    if (slideTimer) clearInterval(slideTimer);
    if (posters.length > 1) {
      currentSlide = 0;
      slideTimer = setInterval(() => {
        goSphSlide((currentSlide + 1) % posters.length);
      }, 4500);
    }

    // Show Flash Launch Popup once per browser session
    if (fl && fl.active && !sessionStorage.getItem("sph_flash_seen")) {
      setTimeout(() => {
        document.getElementById("sphFlashModal")?.classList.add("open");
        sessionStorage.setItem("sph_flash_seen", "1");
      }, 1800);
    }
  }

  window.goSphSlide = function (idx) {
    const slides = document.querySelectorAll("#sphPosterSlider .poster-slide");
    const dots = document.querySelectorAll("#sphPosterSlider .poster-dot");
    if (!slides.length) return;
    currentSlide = idx;
    slides.forEach((s, i) => s.classList.toggle("active", i === idx));
    dots.forEach((d, i) => d.classList.toggle("active", i === idx));
  };

  window.closeSphFlash = function () {
    document.getElementById("sphFlashModal")?.classList.remove("open");
  };

  window.openSphReel = function (idx) {
    const data = activeAdsData || getCachedFrontAdsData();
    const r = (data.reels || [])[idx];
    if (!r) return;
    trackSphAdClick(r.id);

    const host = document.getElementById("sphReelVideoHost");
    const embedUrl = formatEmbedVideoUrl(r.videoUrl);
    if (embedUrl.includes("youtube.com/embed/")) {
      const sep = embedUrl.includes("?") ? "&" : "?";
      host.innerHTML = `<iframe src="${escHtml(embedUrl + sep + 'autoplay=1')}" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
    } else {
      host.innerHTML = `<video src="${escHtml(embedUrl)}" autoplay loop controls playsinline></video>`;
    }

    document.getElementById("sphReelFooter").innerHTML = `
      <div style="font-size:11px; color:#FCD34D; font-weight:700;">${escHtml(r.builder)} • ${escHtml(r.price)}</div>
      <div style="font-size:14px; font-weight:800; margin-bottom:10px;">${escHtml(r.title)}</div>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
        <a href="${escHtml(r.propLink || './pages/search.html')}" class="btn-action btn-enquire" style="padding:9px;">प्रोजेक्ट पहा</a>
        <a href="https://wa.me/91${escHtml(r.phone || '9423151668')}?text=${encodeURIComponent('नमस्कार, Sangli Property Hub वर ' + (r.title || '') + ' व्हिडिओ पाहिला.')}" target="_blank" class="btn-action btn-wa" style="padding:9px;">
          <i class="fa-brands fa-whatsapp"></i> WhatsApp
        </a>
      </div>
    `;
    document.getElementById("sphReelModal")?.classList.add("open");
  };

  window.closeSphReel = function () {
    document.getElementById("sphReelModal")?.classList.remove("open");
    const host = document.getElementById("sphReelVideoHost");
    if (host) host.innerHTML = "";
  };

  document.addEventListener("DOMContentLoaded", renderFrontAds);
})();
