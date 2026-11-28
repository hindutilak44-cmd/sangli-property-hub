/* =========================================================
   Sangli Property Hub - Firebase Config & Hybrid Data Layer
   Works in Demo Mode automatically until Firebase keys are added
   ========================================================= */
const SPH_FIREBASE_CONFIG = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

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

// सांगली जिल्ह्याचा नमुना डेटा (Live Firestore सुरू झाल्यावर आपोआप तिथून डेटा येईल)
const SPH_DEMO_PROPERTIES = [
  {
    id: "SPH-SGL-101",
    formType: "flat_project",
    type: "flat",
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
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=75",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=75",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=75"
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
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=75",
      "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&w=900&q=75"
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
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=75",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=75"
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
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=75"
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
      "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=900&q=75"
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

window.SPH_DB = {
  isLive: () => sphIsLive,

  async getProperties() {
    if (sphIsLive && sphDb) {
      try {
        const snap = await sphDb
          .collection("properties")
          .where("approvalStatus", "==", "approved")
          .get();
        if (!snap.empty) {
          return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        }
      } catch (e) {
        console.warn("Firestore read fallback:", e);
      }
    }
    return SPH_DEMO_PROPERTIES;
  },

  async getPropertyById(id) {
    const all = await this.getProperties();
    return all.find(p => p.id === id) || all[0];
  },

  async saveLead(payload) {
    const record = {
      ...payload,
      status: "New",
      createdAt: new Date().toISOString()
    };
    if (sphIsLive && sphDb) {
      await sphDb.collection("leads").add(record);
    } else {
      const list = JSON.parse(localStorage.getItem("sph_leads") || "[]");
      list.unshift(record);
      localStorage.setItem("sph_leads", JSON.stringify(list));
    }
    return true;
  },

  async saveSiteVisit(payload) {
    const record = {
      ...payload,
      status: "Requested",
      createdAt: new Date().toISOString()
    };
    if (sphIsLive && sphDb) {
      await sphDb.collection("site_visits").add(record);
    } else {
      const list = JSON.parse(localStorage.getItem("sph_visits") || "[]");
      list.unshift(record);
      localStorage.setItem("sph_visits", JSON.stringify(list));
    }
    return true;
  },

  async saveReport(payload) {
    const record = { ...payload, createdAt: new Date().toISOString() };
    if (sphIsLive && sphDb) {
      await sphDb.collection("reports").add(record);
    } else {
      const list = JSON.parse(localStorage.getItem("sph_reports") || "[]");
      list.unshift(record);
      localStorage.setItem("sph_reports", JSON.stringify(list));
    }
    return true;
  }
};
