/* =========================================================
   Sangli Property Hub - Master Firebase Config & Hybrid Data Engine
   - Central Data Bridge for ALL 18+ Pages (Demo localStorage -> Live Firestore)
   - Powers Plan Limits, Dynamic Rates, Approvals, Leads, Ads & Site Settings
   ========================================================= */
const SPH_FIREBASE_CONFIG = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// लाईव्ह गेल्यावर खऱ्या प्रॉपर्टीज आल्या की डेमो प्रॉपर्टीज बंद करण्यासाठी खाली false करा
const SPH_SHOW_DEMO_FALLBACK = true;

let sphAuth = null;
let sphDb = null;
let sphIsLive = false;

(function initSphFirebase() {
  if (
    typeof firebase !== "undefined" &&
    SPH_FIREBASE_CONFIG.apiKey &&
    SPH_FIREBASE_CONFIG.apiKey !== "YOUR_API_KEY"
  ) {
    try {
      if (!firebase.apps.length) {
        firebase.initializeApp(SPH_FIREBASE_CONFIG);
      }
      sphAuth = firebase.auth();
      sphDb = firebase.firestore();
      sphIsLive = true;
    } catch (err) {
      console.warn("Firebase init fallback to Demo Mode:", err);
    }
  }
})();

/* =========================================================
   1. MASTER DEFAULT CATALOGS (Editable via Super Admin)
   ========================================================= */

// ग्लोबल साईट सेटिंग्ज
const SPH_DEFAULT_SITE_SETTINGS = {
  waPhone: "9423151668",
  email: "support@sanglipropertyhub.com",
  announcement: "सांगली जिल्ह्यातील खात्रीशीर फ्लॅट्स व कलेक्टर NA प्लॉट्सवर खास लॉन्च ऑफर्स!",
  stampDuty: { male: 6, female: 5, joint: 5.5, regFee: 1 }
};

// बिल्डर / कन्सल्टंट प्लॅन्स व होमपेज जाहिरात दरपत्रक (Admin मधून बदलता येते)
const SPH_DEFAULT_PLAN_CATALOG = {
  subscriptions: [
    {
      id: "free_trial",
      name: "Free Launch Trial",
      badge: "मोफत सुरुवात",
      price: 0,
      days: 30,
      maxProjects: 2,
      featuredSlots: 0,
      verifiedBadge: false,
      directLeads: true,
      reelsIncluded: 0,
      desc: "नवीन बिल्डर व कन्सल्टंटसाठी मोफत चाचणी प्लॅन (कमाल 2 प्रोजेक्ट्स)"
    },
    {
      id: "starter",
      name: "Starter Builder Plan",
      badge: "लोकप्रिय सुरुवात",
      price: 999,
      days: 30,
      maxProjects: 5,
      featuredSlots: 1,
      verifiedBadge: true,
      directLeads: true,
      reelsIncluded: 0,
      desc: "5 प्रोजेक्ट्स, Verified Builder Badge आणि थेट WhatsApp बायर लीड्स"
    },
    {
      id: "growth",
      name: "Growth Builder Plan",
      badge: "बेस्ट सेलर",
      price: 2499,
      days: 90,
      maxProjects: 15,
      featuredSlots: 3,
      verifiedBadge: true,
      directLeads: true,
      reelsIncluded: 1,
      desc: "90 दिवस वैधता, 15 प्रोजेक्ट्स, 3 Featured टॅग्स आणि 1 साईट लॉन्च रील"
    },
    {
      id: "pro_vip",
      name: "Pro VIP Builder Plan",
      badge: "VIP बिल्डर",
      price: 4999,
      days: 180,
      maxProjects: 50,
      featuredSlots: 10,
      verifiedBadge: true,
      directLeads: true,
      reelsIncluded: 3,
      desc: "6 महिने वैधता, 50 प्रोजेक्ट्स, Builder Mini-Site, प्रायोरिटी Hot Leads व 3 रील्स"
    },
    {
      id: "annual_partner",
      name: "Annual Partner Plan",
      badge: "वार्षिक पार्टनर",
      price: 8999,
      days: 365,
      maxProjects: 999,
      featuredSlots: 25,
      verifiedBadge: true,
      directLeads: true,
      reelsIncluded: 6,
      desc: "संपूर्ण वर्ष अमर्याद प्रोजेक्ट्स, टॉप रँकिंग, 6 रील्स व VIP अ‍ॅडमिन सपोर्ट"
    }
  ],
  adPackages: [
    {
      id: "ad_flash",
      slot: "flashPopup",
      name: "होमपेज मेगा फ्लॅश पॉपअप + टिकर",
      price: 2999,
      days: 15,
      desc: "वेबसाईट उघडताच पहिल्या स्क्रीनवर तुमच्या नवीन साईटचा लॉन्च पॉपअप आणि टॉप टिकर"
    },
    {
      id: "ad_poster",
      slot: "posters",
      name: "होमपेज हिरो पोस्टर स्लायडर बॅनर",
      price: 1499,
      days: 15,
      desc: "होमपेजवरील मोठ्या HD स्लायडरवर थेट WhatsApp व प्रोजेक्ट लिंकसह जाहिरात"
    },
    {
      id: "ad_reel",
      slot: "reels",
      name: "10-सेकंद साईट लॉन्च व्हिडिओ रील",
      price: 1999,
      days: 30,
      desc: "सॅम्पल फ्लॅट किंवा NA लेआउटचा 10-सेकंद ड्रोन/साईट व्हिडिओ थेट होमपेजवर"
    }
  ]
};

// सांगली जिल्ह्याचा नमुना डेटा
const SPH_DEMO_PROPERTIES = [
  {
    id: "SPH-SGL-101",
    formType: "flat_project",
    type: "flat",
    ownerRole: "builder",
    approvalStatus: "approved",
    views: 248,
    title: "कृष्णा हाइट्स — 2 BHK लक्झरी फ्लॅट्स",
    location: "विश्रामबाग, सांगली",
    taluka: "Sangli",
    village: "Vishrambag",
    price: 4200000,
    priceText: "₹42 लाख",
    negotiable: "Negotiable (चर्चेस योग्य)",
    areaSqft: 980,
    areaText: "980 Sq.Ft. (Carpet)",
    pricePerSqft: "₹4,285 / Sq.Ft.",
    bhk: "2BHK",
    bathrooms: 2,
    floor: "3 रा मजला (एकूण 5 मजले)",
    possession: "Ready Possession",
    facing: "पूर्वमुखी (East Facing)",
    parking: "कव्हर कार पार्किंग उपलब्ध",
    maintenance: "₹1,200 / महिना",
    reraNo: "P53100048210",
    verified: true,
    verificationNote: "बिल्डर KYC व MahaRERA क्रमांक प्राथमिक पडताळणी पूर्ण. प्रत्यक्ष खरेदीपूर्वी अधिकृत कागदपत्रे तपासावीत.",
    featured: true,
    availability: "Available (4 फ्लॅट्स शिल्लक)",
    postedDate: "15 Nov 2026",
    updatedDate: "28 Nov 2026",
    expiryDate: "28 Feb 2027",
    lat: 16.8457,
    lng: 74.6012,
    builderName: "कृष्णा रिअॅल्टी ग्रुप, सांगली",
    phone: "9822000001",
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=85"
    ],
    amenities: ["लिफ्ट (बॅकअपसह)", "कव्हर पार्किंग", "सोलर वॉटर", "24x7 पाणी", "CCTV सुरक्षा", "रेन वॉटर हार्वेस्टिंग"],
    nearby: [
      { label: "वालचंद कॉलेज", dist: "0.8 किमी" },
      { label: "विश्रामबाग रेल्वे स्टेशन", dist: "1.2 किमी" },
      { label: "भारती हॉस्पिटल", dist: "2.4 किमी" },
      { label: "सांगली बस स्टँड", dist: "3.5 किमी" }
    ],
    units: [
      { unitNo: "F-201", bhk: "2 BHK", area: "960 Sq.Ft.", price: "₹41 लाख", status: "Available" },
      { unitNo: "F-302", bhk: "2 BHK", area: "980 Sq.Ft.", price: "₹42 लाख", status: "Available" },
      { unitNo: "F-401", bhk: "2 BHK", area: "980 Sq.Ft.", price: "₹43 लाख", status: "Booked" },
      { unitNo: "F-502", bhk: "3 BHK", area: "1240 Sq.Ft.", price: "₹54 लाख", status: "Sold" }
    ],
    description: "विश्रामबागच्या मुख्य निवासी भागात हवेशीर आणि वास्तुशास्त्रानुसार बांधलेले आधुनिक 2 BHK फ्लॅट्स. कॉलेज, हॉस्पिटल आणि मुख्य बाजारपेठेपासून अगदी जवळ."
  },
  {
    id: "SPH-SGL-102",
    formType: "plot_land",
    type: "plot",
    ownerRole: "builder",
    approvalStatus: "approved",
    views: 194,
    title: "सुवर्णनगरी कलेक्टर NA प्लॉटिंग लेआउट",
    location: "धामणी रोड, सांगली",
    taluka: "Sangli",
    village: "Dhamni",
    price: 1850000,
    priceText: "₹18.5 लाख",
    negotiable: "Fixed Price",
    areaSqft: 2178,
    areaText: "2 गुंठे (2,178 Sq.Ft.)",
    pricePerSqft: "₹849 / Sq.Ft.",
    bhk: "NA",
    possession: "Ready for Registration",
    zone: "Collector NA (R-Zone)",
    roadWidth: "30 फूट अंतर्गत डांबरी रस्ता",
    waterElectricity: "महावितरण वीज व महानगरपालिका पाणी लाईन उपलब्ध",
    docStatus: "NA ऑर्डर व 7/12 अपलोड (Admin Review पूर्ण)",
    reraNo: "लागू नाही (NA Plot Layout)",
    verified: true,
    verificationNote: "मालकी कागदपत्रे अपलोड केलेली आहेत; खरेदीपूर्वी वकिलामार्फत टायटल सर्च (Search Report) करून घेणे आवश्यक आहे.",
    featured: true,
    availability: "Available (7 प्लॉट्स शिल्लक)",
    postedDate: "10 Nov 2026",
    updatedDate: "27 Nov 2026",
    expiryDate: "27 Feb 2027",
    lat: 16.8672,
    lng: 74.6145,
    builderName: "सुवर्णभूमी डेव्हलपर्स",
    phone: "9822000002",
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&w=900&q=85"
    ],
    amenities: ["30 फूट रस्ता", "डीमार्केशन खांब", "स्ट्रीट लाईट", "ड्रेनेज लाईन", "ओपन गार्डन स्पेस", "बँक लोन उपलब्ध"],
    nearby: [
      { label: "धामणी मेन रोड", dist: "0.4 किमी" },
      { label: "विजयनगर चौक", dist: "2.1 किमी" },
      { label: "शांतिनिकेतन शाळा", dist: "1.5 किमी" },
      { label: "सांगली-मिरज रोड", dist: "3.0 किमी" }
    ],
    units: [],
    description: "बंगला किंवा गुंतवणुकीसाठी उत्तम कलेक्टर NA मंजूर प्लॉट्स. स्वतंत्र 7/12 उतारा आणि सर्व प्रमुख राष्ट्रीयकृत बँकांकडून प्लॉट लोन उपलब्ध."
  },
  {
    id: "SPH-MRJ-103",
    formType: "flat_project",
    type: "rowhouse",
    ownerRole: "builder",
    approvalStatus: "approved",
    views: 162,
    title: "शांतीवन 3 BHK डुप्लेक्स रो-हाऊस",
    location: "मिरज-कुपवाड रोड, मिरज",
    taluka: "Miraj",
    village: "Miraj",
    price: 5600000,
    priceText: "₹56 लाख",
    negotiable: "Negotiable (चर्चेस योग्य)",
    areaSqft: 1350,
    areaText: "1,350 Sq.Ft. (Built-up)",
    pricePerSqft: "₹4,148 / Sq.Ft.",
    bhk: "3BHK",
    bathrooms: 3,
    floor: "G + 1 (स्वतंत्र टेरेससह)",
    possession: "Under Construction (Dec 2026)",
    facing: "उत्तरमुखी (North Facing)",
    parking: "स्वतंत्र अंगण व कार पार्किंग",
    maintenance: "₹600 / महिना",
    reraNo: "P53100051904",
    verified: true,
    verificationNote: "MahaRERA नोंदणीकृत प्रोजेक्ट. साईट व्हिजिटनंतरच अंतिम बुकिंग करावे.",
    featured: false,
    availability: "Available (2 युनिट्स)",
    postedDate: "18 Nov 2026",
    updatedDate: "26 Nov 2026",
    expiryDate: "26 Feb 2027",
    lat: 16.8222,
    lng: 74.6509,
    builderName: "सह्याद्री कन्स्ट्रक्शन्स",
    phone: "9822000003",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=85"
    ],
    amenities: ["स्वतंत्र टेरेस", "मॉड्युलर किचन सेटअप", "सुरक्षा भिंत", "बोअरवेल व नळ पाणी", "कार पार्किंग"],
    nearby: [
      { label: "मिरज मिशन हॉस्पिटल", dist: "1.8 किमी" },
      { label: "मिरज रेल्वे जंक्शन", dist: "2.5 किमी" },
      { label: "कुपवाड MIDC", dist: "3.2 किमी" }
    ],
    units: [
      { unitNo: "RH-04", bhk: "3 BHK", area: "1350 Sq.Ft.", price: "₹56 लाख", status: "Available" },
      { unitNo: "RH-05", bhk: "3 BHK", area: "1400 Sq.Ft.", price: "₹58 लाख", status: "Available" }
    ],
    description: "मिरज मेडिकल हब आणि कुपवाड MIDC ला जोडणाऱ्या मुख्य रस्त्याजवळ शांत परिसरातील स्वतंत्र 3 BHK रो-हाऊस."
  },
  {
    id: "SPH-KPD-104",
    formType: "flat_project",
    type: "commercial",
    ownerRole: "builder",
    approvalStatus: "approved",
    views: 138,
    title: "गोल्डन प्लाझा — रोड टच कमर्शियल शॉप्स",
    location: "कुपवाड फाटा, कुपवाड",
    taluka: "Kupwad",
    village: "Kupwad",
    price: 2900000,
    priceText: "₹29 लाख",
    negotiable: "Negotiable",
    areaSqft: 380,
    areaText: "380 Sq.Ft. (Carpet)",
    pricePerSqft: "₹7,631 / Sq.Ft.",
    bhk: "Shop",
    bathrooms: 1,
    floor: "ग्राउंड फ्लोअर (मेन रोड टच)",
    possession: "Ready Possession",
    facing: "पूर्वमुखी (Main Road)",
    parking: "ग्राहकांसाठी मोकळे पार्किंग",
    maintenance: "₹800 / महिना",
    reraNo: "P53100049912",
    verified: true,
    verificationNote: "बिल्डर KYC व प्रोजेक्ट तपशील तपासलेले आहेत.",
    featured: true,
    availability: "Available (3 गाळे)",
    postedDate: "20 Nov 2026",
    updatedDate: "28 Nov 2026",
    expiryDate: "28 Feb 2027",
    lat: 16.8850,
    lng: 74.6311,
    builderName: "कृष्णा रिअॅल्टी ग्रुप, सांगली",
    phone: "9822000001",
    images: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85"
    ],
    amenities: ["मेन रोड फ्रंट", "रोलिंग शटर", "थ्री-फेज वीज कनेक्शन", "पार्किंग झोन", "CCTV"],
    nearby: [
      { label: "कुपवाड MIDC गेट", dist: "0.9 किमी" },
      { label: "सांगली-तासगाव रोड", dist: "0.2 किमी" }
    ],
    units: [],
    description: "मेडिकल, बँक, शोरूम किंवा ऑफिससाठी कुपवाडच्या गजबजलेल्या चौकातील रोड-टच कमर्शियल गाळे."
  },
  {
    id: "SPH-ISL-105",
    formType: "plot_land",
    type: "land",
    ownerRole: "landowner",
    approvalStatus: "approved",
    views: 115,
    title: "हायवे टच बागायती शेतजमीन (2 एकर)",
    location: "पुणे-बेंगळुरू हायवे जवळ, इस्लामपूर",
    taluka: "Islampur",
    village: "Islampur",
    price: 9000000,
    priceText: "₹90 लाख",
    negotiable: "Negotiable (प्रत्यक्ष भेटीत)",
    areaSqft: 87120,
    areaText: "2 एकर (80 गुंठे)",
    pricePerSqft: "₹1.12 लाख / गुंठा",
    bhk: "Land",
    possession: "Immediate",
    zone: "Agricultural Zone (बागायती)",
    roadWidth: "20 फूट शेतरस्ता (हायवेपासून 1.5 किमी)",
    waterElectricity: "विहीर, ठिबक सिंचन व कृषी पंप कनेक्शन",
    docStatus: "अद्ययावत 7/12 व 8A मालकाकडे उपलब्ध (खाजगी पडताळणी)",
    reraNo: "लागू नाही (शेतजमीन)",
    verified: false,
    verificationNote: "थेट जमीन मालकाची जाहिरात. व्यवहारापूर्वी 7/12, फेरफार व मोजणी तपासणे आवश्यक आहे.",
    featured: false,
    availability: "Available",
    postedDate: "22 Nov 2026",
    updatedDate: "27 Nov 2026",
    expiryDate: "27 Feb 2027",
    lat: 17.0489,
    lng: 74.2651,
    builderName: "सुनील देशमुख (जमीन मालक)",
    phone: "9822000004",
    images: [
      "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=900&q=85"
    ],
    amenities: ["विहीर व बोरवेल", "कृषी वीज पंप", "20 फूट रस्ता", "सपाट काळी कसदार जमीन"],
    nearby: [
      { label: "NH-48 महामार्ग", dist: "1.5 किमी" },
      { label: "इस्लामपूर शहर", dist: "4.0 किमी" }
    ],
    units: [],
    description: "इस्लामपूर जवळ NH-48 महामार्गाला लागून थेट मालकाची 2 एकर काळी कसदार शेतजमीन. फार्महाऊस किंवा शेतीसाठी उत्तम गुंतवणूक."
  }
];

window.SPH_DEMO_PROPERTIES = SPH_DEMO_PROPERTIES;
window.SPH_DEFAULT_PLAN_CATALOG = SPH_DEFAULT_PLAN_CATALOG;
window.SPH_DEFAULT_SITE_SETTINGS = SPH_DEFAULT_SITE_SETTINGS;

/* =========================================================
   2. SAFE LOCAL STORAGE HELPERS & NORMALIZERS
   ========================================================= */
function sphReadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function sphWriteJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn("Storage write warning:", key, e);
  }
}

function sphFormatPriceINR(num) {
  const n = Number(num) || 0;
  if (n >= 10000000) return "₹" + (n / 10000000).toFixed(2).replace(/\.00$/, "") + " कोटी";
  if (n >= 100000) return "₹" + (n / 100000).toFixed(2).replace(/\.00$/, "").replace(/\.0$/, "") + " लाख";
  return "₹" + n.toLocaleString("en-IN");
}

function sphNormalizeProperty(p) {
  const priceNum = Number(p.price) || 0;
  const imgs = Array.isArray(p.images) && p.images.length
    ? p.images
    : [p.img || "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=85"];
  const todayStr = new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
  return {
    ...p,
    id: p.id || ("SPH-" + Math.floor(1000 + Math.random() * 8999)),
    type: p.type || "flat",
    taluka: p.taluka || "Sangli",
    price: priceNum,
    priceText: p.priceText || sphFormatPriceINR(priceNum),
    img: imgs[0],
    images: imgs,
    areaText: p.areaText || p.area || "तपशील पहा",
    approvalStatus: p.approvalStatus || "approved",
    verified: Boolean(p.verified),
    featured: Boolean(p.featured),
    sold: Boolean(p.sold),
    views: Number(p.views) || 0,
    updatedDate: p.updatedDate || p.updated || todayStr,
    updated: p.updated || p.updatedDate || todayStr,
    phone: p.phone || SPH_DEFAULT_SITE_SETTINGS.waPhone,
    amenities: Array.isArray(p.amenities) ? p.amenities : [],
    nearby: Array.isArray(p.nearby) ? p.nearby : [],
    units: Array.isArray(p.units) ? p.units : []
  };
}

function getAllLocalPropertiesRaw() {
  const builderProps = sphReadJSON("sph_builder_projects", []);
  const ownerProps = sphReadJSON("sph_landowner_listings", []);
  const adminProps = sphReadJSON("sph_all_properties", []);
  const map = new Map();

  // डेमो प्रॉपर्टीज आधी टाका (जेणेकरून युजर/अ‍ॅडमिन अपडेट्स त्यांना ओव्हरराईट करू शकतील)
  if (SPH_SHOW_DEMO_FALLBACK) {
    SPH_DEMO_PROPERTIES.forEach(p => map.set(p.id, sphNormalizeProperty(p)));
  }
  [...builderProps, ...ownerProps, ...adminProps].forEach(p => {
    if (p && p.id) {
      map.set(p.id, sphNormalizeProperty(p));
    }
  });
  return Array.from(map.values());
}

/* =========================================================
   3. CENTRAL HYBRID API (window.SPH_DB)
   ========================================================= */
window.SPH_DB = {
  isLive: () => sphIsLive,
  formatPrice: sphFormatPriceINR,

  /* --- A. PROPERTIES (Public Approved + Admin All + Save/Update) --- */
  async getProperties() {
    if (sphIsLive && sphDb) {
      try {
        const snap = await sphDb
          .collection("properties")
          .where("approvalStatus", "==", "approved")
          .get();
        if (!snap.empty) {
          return snap.docs.map(doc => sphNormalizeProperty({ id: doc.id, ...doc.data() }));
        }
      } catch (e) {
        console.warn("Firestore getProperties fallback:", e);
      }
    }
    const all = getAllLocalPropertiesRaw();
    return all.filter(p => p.approvalStatus === "approved" && !p.deleted);
  },

  async getAllPropertiesForAdmin() {
    if (sphIsLive && sphDb) {
      try {
        const snap = await sphDb.collection("properties").get();
        if (!snap.empty) {
          return snap.docs.map(doc => sphNormalizeProperty({ id: doc.id, ...doc.data() }));
        }
      } catch (e) {
        console.warn("Firestore getAllPropertiesForAdmin fallback:", e);
      }
    }
    return getAllLocalPropertiesRaw().filter(p => !p.deleted);
  },

  async getPropertyById(id) {
    const all = await this.getAllPropertiesForAdmin();
    return all.find(p => p.id === id) || all[0] || sphNormalizeProperty(SPH_DEMO_PROPERTIES[0]);
  },

  async saveProperty(propData) {
    const record = sphNormalizeProperty({
      ...propData,
      updatedAt: new Date().toISOString()
    });

    if (sphIsLive && sphDb) {
      await sphDb.collection("properties").doc(record.id).set(record, { merge: true });
    }

    // लोकल स्टोरेजमध्येही त्वरित सिंक ठेवा
    const master = sphReadJSON("sph_all_properties", []);
    const idx = master.findIndex(x => x.id === record.id);
    if (idx >= 0) master[idx] = record;
    else master.unshift(record);
    sphWriteJSON("sph_all_properties", master);

    // बिल्डर/कन्सल्टंट किंवा जमीन मालकाच्या यादीतही सिंक करा
    const targetKey = record.ownerRole === "landowner" ? "sph_landowner_listings" : "sph_builder_projects";
    const subList = sphReadJSON(targetKey, []);
    const sIdx = subList.findIndex(x => x.id === record.id);
    if (sIdx >= 0) subList[sIdx] = record;
    else subList.unshift(record);
    sphWriteJSON(targetKey, subList);

    return record;
  },

  async updatePropertyFields(id, patch) {
    const all = await this.getAllPropertiesForAdmin();
    const existing = all.find(p => p.id === id);
    if (!existing) return null;
    const updated = { ...existing, ...patch, updatedAt: new Date().toISOString() };
    return this.saveProperty(updated);
  },

  async incrementPropertyViews(id) {
    if (!id) return;
    const key = "sph_viewed_" + id;
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");

    const all = getAllLocalPropertiesRaw();
    const item = all.find(p => p.id === id);
    if (item) {
      await this.updatePropertyFields(id, { views: (Number(item.views) || 0) + 1 });
    }
  },

  /* --- B. DYNAMIC PLAN CATALOG & ACTUAL FEATURE LIMIT CHECK --- */
  getPlanCatalog() {
    const saved = sphReadJSON("sph_plan_catalog", null);
    if (saved && Array.isArray(saved.subscriptions) && Array.isArray(saved.adPackages)) {
      return saved;
    }
    sphWriteJSON("sph_plan_catalog", SPH_DEFAULT_PLAN_CATALOG);
    return JSON.parse(JSON.stringify(SPH_DEFAULT_PLAN_CATALOG));
  },

  async savePlanCatalog(catalog) {
    sphWriteJSON("sph_plan_catalog", catalog);
    if (sphIsLive && sphDb) {
      try {
        await sphDb.collection("site_config").doc("plan_catalog").set(catalog, { merge: true });
      } catch (e) {
        console.warn("Firestore plan_catalog save warning:", e);
      }
    }
    return true;
  },

  getActiveBuilderPlan() {
    const catalog = this.getPlanCatalog();
    const saved = sphReadJSON("sph_builder_plan", null);
    if (saved && saved.name) {
      const matched = catalog.subscriptions.find(s => s.id === saved.planId || s.name === saved.name);
      return {
        planId: saved.planId || matched?.id || "growth",
        name: saved.name,
        maxProjects: Number(saved.maxProjects ?? matched?.maxProjects ?? 15),
        featuredSlots: Number(saved.featuredSlots ?? matched?.featuredSlots ?? 3),
        verifiedBadge: Boolean(saved.verifiedBadge ?? matched?.verifiedBadge ?? true),
        reelsIncluded: Number(saved.reelsIncluded ?? matched?.reelsIncluded ?? 0),
        days: Number(saved.days) || 30,
        expiryISO: saved.expiryISO || null,
        expiryDate: saved.expiryDate || "-",
        status: saved.status || "Active"
      };
    }
    // नवीन युजरसाठी डिफॉल्ट Free Launch Trial
    const freePlan = catalog.subscriptions[0];
    const defaultExp = new Date();
    defaultExp.setDate(defaultExp.getDate() + (freePlan.days || 30));
    return {
      planId: freePlan.id,
      name: freePlan.name,
      maxProjects: freePlan.maxProjects,
      featuredSlots: freePlan.featuredSlots,
      verifiedBadge: freePlan.verifiedBadge,
      reelsIncluded: freePlan.reelsIncluded,
      days: freePlan.days,
      expiryISO: defaultExp.toISOString(),
      expiryDate: defaultExp.toLocaleDateString("en-IN"),
      status: "Active"
    };
  },

  // बिल्डर/कन्सल्टंटला नवीन प्रोजेक्ट टाकण्याची परवानगी आहे का ते तपासणे
  checkUploadEligibility(currentProjectCount) {
    const plan = this.getActiveBuilderPlan();
    let isExpired = false;
    let daysLeft = plan.days || 30;

    if (plan.expiryISO) {
      const diffMs = new Date(plan.expiryISO).getTime() - Date.now();
      daysLeft = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
      if (daysLeft <= 0) {
        isExpired = true;
        daysLeft = 0;
      }
    }

    if (isExpired) {
      return {
        allowed: false,
        isExpired: true,
        daysLeft: 0,
        plan,
        reason: `तुमचा '${plan.name}' प्लॅन संपला आहे. नवीन प्रोजेक्ट टाकण्यासाठी कृपया प्लॅन रिन्यू करा.`
      };
    }

    if (currentProjectCount >= plan.maxProjects) {
      return {
        allowed: false,
        isExpired: false,
        daysLeft,
        plan,
        reason: `तुमच्या '${plan.name}' ची कमाल मर्यादा (${plan.maxProjects} प्रोजेक्ट्स) पूर्ण झाली आहे. अधिक प्रोजेक्ट्ससाठी प्लॅन अपग्रेड करा.`
      };
    }

    return {
      allowed: true,
      isExpired: false,
      daysLeft,
      plan,
      remainingSlots: plan.maxProjects - currentProjectCount,
      reason: ""
    };
  },

  /* --- C. LEADS, REVERSE LEADS, VISITS, REPORTS & AD BOOKINGS --- */
  async saveLead(payload) {
    const record = {
      id: payload.id || ("LD-" + Math.floor(1000 + Math.random() * 8999)),
      ...payload,
      status: payload.status || "New",
      createdAt: new Date().toISOString()
    };
    if (sphIsLive && sphDb) {
      await sphDb.collection("leads").add(record);
    }
    const list = sphReadJSON("sph_leads", []);
    list.unshift(record);
    sphWriteJSON("sph_leads", list);
    return record;
  },

  async saveReverseLead(payload) {
    const record = {
      id: payload.id || ("REQ-" + Math.floor(1000 + Math.random() * 8999)),
      ...payload,
      status: payload.status || "Hot Buyer Lead",
      createdAt: new Date().toISOString()
    };
    if (sphIsLive && sphDb) {
      await sphDb.collection("reverse_leads").add(record);
    }
    const list = sphReadJSON("sph_reverse_leads", []);
    list.unshift(record);
    sphWriteJSON("sph_reverse_leads", list);
    return record;
  },

  async saveSiteVisit(payload) {
    const record = {
      id: "SV-" + Math.floor(1000 + Math.random() * 8999),
      ...payload,
      status: "Requested",
      createdAt: new Date().toISOString()
    };
    if (sphIsLive && sphDb) {
      await sphDb.collection("site_visits").add(record);
    }
    const list = sphReadJSON("sph_visits", []);
    list.unshift(record);
    sphWriteJSON("sph_visits", list);
    return record;
  },

  async saveReport(payload) {
    const record = {
      id: "RP-" + Math.floor(1000 + Math.random() * 8999),
      ...payload,
      status: "Open",
      createdAt: new Date().toISOString()
    };
    if (sphIsLive && sphDb) {
      await sphDb.collection("reports").add(record);
    }
    const list = sphReadJSON("sph_reports", []);
    list.unshift(record);
    sphWriteJSON("sph_reports", list);
    return record;
  },

  async saveAdBooking(payload) {
    const record = {
      id: "ADBK-" + Math.floor(1000 + Math.random() * 8999),
      ...payload,
      status: "Pending Verification",
      createdAt: new Date().toISOString()
    };
    if (sphIsLive && sphDb) {
      await sphDb.collection("ad_bookings").add(record);
    }
    const list = sphReadJSON("sph_ad_bookings", []);
    list.unshift(record);
    sphWriteJSON("sph_ad_bookings", list);
    return record;
  },

  /* --- D. GLOBAL SITE SETTINGS & APPROVED SERVICE PARTNERS --- */
  getSiteSettings() {
    const saved = sphReadJSON("sph_site_settings", null);
    return { ...SPH_DEFAULT_SITE_SETTINGS, ...(saved || {}) };
  },

  async saveSiteSettings(patch) {
    const merged = { ...this.getSiteSettings(), ...patch, updatedAt: new Date().toISOString() };
    sphWriteJSON("sph_site_settings", merged);
    if (sphIsLive && sphDb) {
      try {
        await sphDb.collection("site_config").doc("global_settings").set(merged, { merge: true });
      } catch (e) {
        console.warn("Firestore site_settings save warning:", e);
      }
    }
    return merged;
  },

  getApprovedPartners() {
    const list = sphReadJSON("sph_partner_requests", []);
    return list.filter(p => p.status === "Approved");
  },

  /* --- E. AUDIT LOGS --- */
  logAudit(action, target, details, adminRole) {
    const logs = sphReadJSON("sph_audit_logs", []);
    logs.unshift({
      time: new Date().toLocaleString("en-IN"),
      adminRole: adminRole || "super_admin",
      action,
      target,
      details
    });
    sphWriteJSON("sph_audit_logs", logs.slice(0, 150));
  }
};
