/* =========================================================
   Sangli Property Hub - Front Page High-Revenue Ad Engine
   1) Mega Flash Popup  2) Launch Poster Slider  3) 10-Sec Video Reels
   ========================================================= */
(function () {
  // डिफॉल्ट डेमो जाहिराती (Admin मधून 'sph_front_ads' अपडेट करताच खऱ्या जाहिराती दिसतील)
  const DEFAULT_FRONT_ADS = {
    flashPopup: {
      id: "FL-01",
      active: true,
      badge: "🔥 नवीन साईट लॉन्च • सांगली",
      title: "सुवर्ण टॉवर्स — 2 & 3 BHK प्री-लॉन्च ऑफर!",
      subtitle: "विश्रामबाग, सांगली • बुकिंगवर ₹1.5 लाखांपर्यंत विशेष सूट",
      img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=75",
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
        img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=75",
        phone: "9423151668",
        link: "./pages/property.html?id=SPH-SGL-101"
      },
      {
        id: "PS-02",
        tag: "COLLECTOR NA",
        title: "सुवर्णनगरी NA प्लॉटिंग — धामणी रोड, सांगली",
        sub: "2 ते 4 गुंठे स्वतंत्र 7/12 • 30 फूट डांबरी रस्ता • ₹18.5 लाखांपासून",
        img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=75",
        phone: "9423151668",
        link: "./pages/property.html?id=SPH-SGL-102"
      },
      {
        id: "PS-03",
        tag: "COMMERCIAL",
        title: "गोल्डन प्लाझा — कुपवाड फाटा रोड-टच दुकाने",
        sub: "व्यावसायिक गाळे व ऑफिसेस • मर्यादित युनिट्स शिल्लक",
        img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=75",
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
        thumb: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=500&q=75",
        // इथे Cloudinary MP4 लिंक किंवा YouTube Shorts Embed URL टाका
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
        thumb: "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&w=500&q=75",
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
        thumb: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=500&q=75",
        videoUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
        phone: "9423151668",
        propLink: "./pages/property.html?id=SPH-MRJ-103"
      }
    ]
  };

  function getFrontAdsData() {
    const saved = JSON.parse(localStorage.getItem("sph_front_ads") || "null");
    return saved || DEFAULT_FRONT_ADS;
  }

  // जाहिरात क्लिक ट्रॅकिंग (बिल्डरला ROI रिपोर्ट दाखवण्यासाठी)
  window.trackSphAdClick = function (adId) {
    const stats = JSON.parse(localStorage.getItem("sph_ad_clicks") || "{}");
    stats[adId] = (stats[adId] || 0) + 1;
    localStorage.setItem("sph_ad_clicks", JSON.stringify(stats));
  };

  function injectAdStyles() {
    const style = document.createElement("style");
    style.textContent = `
      /* Ticker Strip */
      .launch-ticker {
        background: linear-gradient(90deg, #4E342E, #D84315);
        color: #fff;
        border-radius: 10px;
        padding: 8px 12px;
        margin-bottom: 14px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        font-size: 12px;
        font-weight: 700;
      }
      .launch-ticker a {
        background: #FFA000;
        color: #1A2332;
        padding: 4px 10px;
        border-radius: 14px;
        font-size: 11px;
        white-space: nowrap;
      }

      /* Poster Carousel */
      .poster-slider-wrap {
        position: relative;
        border-radius: 16px;
        overflow: hidden;
        box-shadow: 0 8px 24px rgba(13,71,161,0.14);
        margin-bottom: 20px;
        background: #0F1E36;
      }
      .poster-slide {
        display: none;
        position: relative;
        height: 210px;
      }
      .poster-slide.active { display: block; }
      .poster-slide img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        opacity: 0.65;
      }
      .poster-overlay {
        position: absolute;
        inset: 0;
        background: linear-gradient(90deg, rgba(13,35,70,0.92) 0%, rgba(13,35,70,0.35) 100%);
        padding: 18px;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        color: #fff;
      }
      .poster-tag {
        position: absolute;
        top: 12px;
        left: 14px;
        background: #FFA000;
        color: #1A2332;
        font-size: 10.5px;
        font-weight: 800;
        padding: 3px 9px;
        border-radius: 6px;
      }
      .poster-ad-label {
        position: absolute;
        top: 12px;
        right: 12px;
        background: rgba(0,0,0,0.55);
        color: #fff;
        font-size: 10px;
        padding: 2px 7px;
        border-radius: 4px;
      }
      .poster-overlay h3 { font-size: 17px; font-weight: 800; margin-bottom: 4px; }
      .poster-overlay p { font-size: 12px; color: #E3F2FD; margin-bottom: 10px; }
      .poster-cta-row { display: flex; gap: 8px; flex-wrap: wrap; }
      .poster-dots {
        position: absolute;
        bottom: 10px;
        right: 14px;
        display: flex;
        gap: 5px;
      }
      .poster-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: rgba(255,255,255,0.45);
        cursor: pointer;
      }
      .poster-dot.active { background: #FFA000; width: 20px; border-radius: 8px; }

      /* 10-Sec Video Reels Strip */
      .reels-scroll {
        display: flex;
        gap: 12px;
        overflow-x: auto;
        padding-bottom: 8px;
        scrollbar-width: none;
      }
      .reels-scroll::-webkit-scrollbar { display: none; }
      .reel-card {
        min-width: 155px;
        width: 155px;
        height: 250px;
        border-radius: 16px;
        overflow: hidden;
        position: relative;
        flex-shrink: 0;
        cursor: pointer;
        border: 2px solid #FFA000;
        box-shadow: 0 6px 16px rgba(0,0,0,0.12);
        background: #0F1E36;
      }
      .reel-card img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        opacity: 0.82;
      }
      .reel-play-icon {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -65%);
        width: 44px;
        height: 44px;
        border-radius: 50%;
        background: rgba(245, 124, 0, 0.92);
        color: #fff;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 16px;
        box-shadow: 0 0 0 6px rgba(255,160,0,0.3);
      }
      .reel-duration {
        position: absolute;
        top: 8px;
        right: 8px;
        background: rgba(0,0,0,0.7);
        color: #fff;
        font-size: 10px;
        font-weight: 700;
        padding: 2px 6px;
        border-radius: 6px;
      }
      .reel-caption {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        padding: 28px 9px 9px;
        background: linear-gradient(transparent, rgba(0,0,0,0.92));
        color: #fff;
      }
      .reel-caption small { font-size: 10px; color: #FFD54F; font-weight: 700; display: block; }
      .reel-caption strong { font-size: 12px; line-height: 1.25; display: block; }

      /* Reel Player & Flash Popup Modals */
      .sph-ad-modal {
        position: fixed;
        inset: 0;
        background: rgba(10, 18, 32, 0.85);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 3000;
        padding: 16px;
      }
      .sph-ad-modal.open { display: flex; }
      .flash-box {
        background: #fff;
        width: 100%;
        max-width: 390px;
        border-radius: 18px;
        overflow: hidden;
        position: relative;
        box-shadow: 0 14px 40px rgba(0,0,0,0.35);
      }
      .flash-close {
        position: absolute;
        top: 10px;
        right: 10px;
        z-index: 5;
        background: rgba(0,0,0,0.72);
        color: #fff;
        border: none;
        border-radius: 20px;
        padding: 5px 11px;
        font-size: 12px;
        font-weight: 800;
        cursor: pointer;
      }
      .reel-player-box {
        background: #000;
        width: 100%;
        max-width: 340px;
        border-radius: 18px;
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
        background: #0F1E36;
        color: #fff;
        padding: 12px;
      }
      @media (min-width: 768px) {
        .poster-slide { height: 260px; }
        .poster-overlay h3 { font-size: 22px; }
      }
    `;
    document.head.appendChild(style);
  }

  let currentSlide = 0;
  let slideTimer = null;

  function renderFrontAds() {
    const root = document.getElementById("sph-front-ads-root");
    if (!root) return;
    injectAdStyles();
    const data = getFrontAdsData();

    // 1. Ticker + Poster Slider + 10-Sec Video Reels HTML
    root.innerHTML = `
      <!-- Breaking New Launch Ticker -->
      <div class="launch-ticker">
        <span><i class="fa-solid fa-fire" style="color:#FFD54F;"></i> ${data.flashPopup.title}</span>
        <a href="${data.flashPopup.link}" onclick="trackSphAdClick('${data.flashPopup.id}')">पहा →</a>
      </div>

      <!-- Hero Launch Poster Slider -->
      <div class="poster-slider-wrap" id="sphPosterSlider">
        ${data.posters.map((p, idx) => `
          <div class="poster-slide ${idx === 0 ? 'active' : ''}">
            <img src="${p.img}" alt="${p.title}" />
            <span class="poster-tag">${p.tag}</span>
            <span class="poster-ad-label">Sponsored Ad</span>
            <div class="poster-overlay">
              <h3>${p.title}</h3>
              <p>${p.sub}</p>
              <div class="poster-cta-row">
                <a href="${p.link}" onclick="trackSphAdClick('${p.id}')" class="btn-action btn-enquire" style="padding:7px 14px;">प्रोजेक्ट पहा</a>
                <a href="https://wa.me/91${p.phone}?text=${encodeURIComponent('नमस्कार, Sangli Property Hub वर ' + p.title + ' जाहिरात पाहिली. कृपया माहिती द्या.')}"
                   target="_blank" onclick="trackSphAdClick('${p.id}')" class="btn-action btn-wa" style="padding:7px 12px;">
                  <i class="fa-brands fa-whatsapp"></i> WhatsApp
                </a>
              </div>
            </div>
          </div>
        `).join("")}
        <div class="poster-dots">
          ${data.posters.map((_, i) => `<span class="poster-dot ${i === 0 ? 'active' : ''}" onclick="goSphSlide(${i})"></span>`).join("")}
        </div>
      </div>

      <!-- 10-Second Builder Video Reels Section -->
      <section class="section-block">
        <div class="section-header">
          <h3 class="section-title"><i class="fa-solid fa-clapperboard"></i> 10-सेकंद साईट लॉन्च रील्स (Builder Reels)</h3>
          <a href="./pages/builder-plans.html" class="view-all-link">तुमची रील टाका →</a>
        </div>
        <div class="reels-scroll">
          ${data.reels.map((r, i) => `
            <div class="reel-card" onclick="openSphReel(${i})">
              <img src="${r.thumb}" alt="${r.title}" loading="lazy" />
              <span class="reel-duration"><i class="fa-solid fa-video"></i> ${r.duration}</span>
              <div class="reel-play-icon"><i class="fa-solid fa-play"></i></div>
              <div class="reel-caption">
                <small>${r.builder} • ${r.price}</small>
                <strong>${r.title}</strong>
              </div>
            </div>
          `).join("")}
          <!-- Advertise CTA Card inside Reels -->
          <a href="./pages/builder-plans.html" class="reel-card" style="display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:14px; background:linear-gradient(135deg,#0D47A1,#1565C0); color:#fff;">
            <i class="fa-solid fa-circle-plus" style="font-size:32px; color:#FFA000; margin-bottom:10px;"></i>
            <strong style="font-size:13px;">तुमची साईट रील येथे झळकवा!</strong>
            <small style="font-size:11px; color:#E3F2FD; margin-top:6px;">फक्त ₹1,999 पासून • 10-Sec Video Ad</small>
          </a>
        </div>
      </section>

      <!-- Flash Popup Modal -->
      <div class="sph-ad-modal" id="sphFlashModal">
        <div class="flash-box">
          <button class="flash-close" onclick="closeSphFlash()">✕ बंद करा</button>
          <img src="${data.flashPopup.img}" style="width:100%; height:220px; object-fit:cover; display:block;" alt="Launch Ad" />
          <div style="padding:16px;">
            <span class="badge badge-featured" style="margin-bottom:6px;">${data.flashPopup.badge}</span>
            <h3 style="font-size:17px; color:#0D47A1; margin-bottom:4px;">${data.flashPopup.title}</h3>
            <p style="font-size:12.5px; color:#5A6779; margin-bottom:14px;">${data.flashPopup.subtitle}</p>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
              <a href="${data.flashPopup.link}" onclick="trackSphAdClick('${data.flashPopup.id}')" class="btn-action btn-enquire" style="padding:10px;">${data.flashPopup.ctaText}</a>
              <a href="https://wa.me/91${data.flashPopup.phone}?text=${encodeURIComponent('नमस्कार, ' + data.flashPopup.title + ' बद्दल माहिती हवी आहे.')}"
                 target="_blank" onclick="trackSphAdClick('${data.flashPopup.id}')" class="btn-action btn-wa" style="padding:10px;">
                <i class="fa-brands fa-whatsapp"></i> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- Video Reel Player Modal -->
      <div class="sph-ad-modal" id="sphReelModal">
        <div class="reel-player-box">
          <button class="flash-close" onclick="closeSphReel()">✕</button>
          <div id="sphReelVideoHost"></div>
          <div class="reel-player-footer" id="sphReelFooter"></div>
        </div>
      </div>
    `;

    // Auto-slide posters every 4.5 seconds
    slideTimer = setInterval(() => {
      goSphSlide((currentSlide + 1) % data.posters.length);
    }, 4500);

    // Show Flash Launch Popup once per browser session (after 1.8 sec)
    if (data.flashPopup.active && !sessionStorage.getItem("sph_flash_seen")) {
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
    const data = getFrontAdsData();
    const r = data.reels[idx];
    if (!r) return;
    trackSphAdClick(r.id);

    const host = document.getElementById("sphReelVideoHost");
    if (r.videoUrl.includes("youtube.com") || r.videoUrl.includes("youtu.be")) {
      host.innerHTML = `<iframe src="${r.videoUrl}?autoplay=1" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
    } else {
      host.innerHTML = `<video src="${r.videoUrl}" autoplay loop controls playsinline></video>`;
    }

    document.getElementById("sphReelFooter").innerHTML = `
      <div style="font-size:11px; color:#FFD54F; font-weight:700;">${r.builder} • ${r.price}</div>
      <div style="font-size:14px; font-weight:800; margin-bottom:10px;">${r.title}</div>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
        <a href="${r.propLink}" class="btn-action btn-enquire" style="padding:9px;">प्रोजेक्ट पहा</a>
        <a href="https://wa.me/91${r.phone}?text=${encodeURIComponent('नमस्कार, Sangli Property Hub वर ' + r.title + ' व्हिडिओ पाहिला.')}" target="_blank" class="btn-action btn-wa" style="padding:9px;">
          <i class="fa-brands fa-whatsapp"></i> WhatsApp
        </a>
      </div>
    `;
    document.getElementById("sphReelModal").classList.add("open");
  };

  window.closeSphReel = function () {
    document.getElementById("sphReelModal")?.classList.remove("open");
    document.getElementById("sphReelVideoHost").innerHTML = "";
  };

  document.addEventListener("DOMContentLoaded", renderFrontAds);
})();
