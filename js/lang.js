/* =========================================================
   Sangli Property Hub - Full-App Bilingual Engine (MR <-> EN)
   Translates ALL 18+ Pages, Dropdowns & Dynamic JS Automatically
   ========================================================= */
(function () {
  const SPH_DICT = {
    mr: {
      brandName: "सांगली प्रॉपर्टी हब",
      tagline: "सुवर्णनगरीतील सुवर्ण गुंतवणूक",
      postProp: "+ प्रॉपर्टी टाका",
      navHome: "होम",
      navSearch: "शोध",
      navSaved: "सेव्ह",
      navTools: "कॅल्क्युलेटर",
      navProfile: "प्रोफाइल",
      navServices: "सेवा",
      heroTitle: "सांगली जिल्ह्यातील खात्रीशीर फ्लॅट, NA प्लॉट व जमीन शोधा",
      heroSub: "थेट बिल्डर आणि जमीन मालकांकडून — शून्य गोंधळ, पारदर्शक माहिती",
      tabBuy: "खरेदी (फ्लॅट/घर)",
      tabPlot: "NA प्लॉट / जमीन",
      tabCommercial: "कमर्शियल / दुकान",
      searchPlaceholder: "विश्रामबाग, कुपवाड, मिरज, इस्लामपूर शोधा...",
      allBudget: "सर्व बजेट",
      searchBtn: "प्रॉपर्टी शोधा",
      secCategories: "प्रॉपर्टी प्रकार",
      catFlats: "फ्लॅट्स",
      catRowHouse: "रो-हाऊस / बंगले",
      catNaPlot: "NA प्लॉट्स",
      catFarmPlot: "फार्म प्लॉट्स",
      catAgriLand: "शेतजमीन",
      catShops: "दुकाने / ऑफिस",
      catResale: "रिसेल प्रॉपर्टी",
      catUpcoming: "आगामी प्रोजेक्ट्स",
      secFeatured: "फीचर्ड प्रोजेक्ट्स (Featured)",
      secVerified: "व्हेरिफाईड आणि नवीन लिस्टिंग",
      viewAll: "सर्व पहा →",
      secLocations: "सांगली जिल्ह्यातील लोकप्रिय ठिकाणे",
      secBuilders: "लोकप्रिय बिल्डर्स व डेव्हलपर्स",
      secTools: "फायनान्शियल टूल्स व कॅल्क्युलेटर्स (15 टूल्स)",
      toolEmi: "होम लोन EMI कॅल्क्युलेटर",
      toolEmiSub: "मासिक हप्ता व व्याज मोजा",
      toolStamp: "स्टॅम्प ड्युटी कॅल्क्युलेटर",
      toolStampSub: "महाराष्ट्र नोंदणी खर्च अंदाज",
      toolArea: "गुंठे / Sq.Ft. कन्व्हर्टर",
      toolAreaSub: "एकर, गुंठे व चौ.फूट रूपांतरण",
      toolAfford: "कर्ज पात्रता (Eligibility)",
      toolAffordSub: "पगारानुसार किती लोन मिळेल",
      secKnowledge: "प्रॉपर्टी खरेदी मार्गदर्शन व टिप्स",
      promoTitle: "होम लोन, इंटेरिअर किंवा कायदेशीर सल्ला हवा आहे का?",
      promoSub: "सांगलीतील विश्वासार्ह बँका, वकील, आर्किटेक्ट व इंटेरिअर डिझायनर्स एकाच ठिकाणी.",
      promoBtn: "सेवा पहा",
      btnCall: "कॉल",
      btnWa: "WhatsApp",
      btnEnquire: "चौकशी करा",
      modalTitle: "थेट बिल्डर / मालकाशी चौकशी करा",
      labelName: "तुमचे पूर्ण नाव",
      labelPhone: "मोबाईल नंबर (10 अंकी)",
      consentText: "मी या प्रॉपर्टीच्या माहितीसाठी माझा संपर्क क्रमांक संबंधित बिल्डर/मालकासोबत शेअर करण्यास संमती देतो.",
      submitEnquiry: "चौकशी पाठवा",
      footerAbout: "सांगली जिल्ह्यातील फ्लॅट्स, NA प्लॉट्स, शेतजमीन, कमर्शियल जागा आणि प्रॉपर्टी सेवांचे आधुनिक डिजिटल मार्केटप्लेस."
    },
    en: {
      brandName: "Sangli Property Hub",
      tagline: "Golden City • Golden Investment",
      postProp: "+ Post",
      navHome: "Home",
      navSearch: "Search",
      navSaved: "Saved",
      navTools: "Tools",
      navProfile: "Profile",
      navServices: "Services",
      heroTitle: "Find Verified Flats, NA Plots & Land Across Sangli District",
      heroSub: "Direct from Builders & Landowners — Transparent, Local & Trusted",
      tabBuy: "Buy Flat / Home",
      tabPlot: "NA Plot / Land",
      tabCommercial: "Commercial / Shop",
      searchPlaceholder: "Search Vishrambag, Kupwad, Miraj, Islampur...",
      allBudget: "Any Budget",
      searchBtn: "Search Properties",
      secCategories: "Property Categories",
      catFlats: "Flats",
      catRowHouse: "Row Houses",
      catNaPlot: "NA Plots",
      catFarmPlot: "Farm Plots",
      catAgriLand: "Agri Land",
      catShops: "Shops / Office",
      catResale: "Resale",
      catUpcoming: "Upcoming",
      secFeatured: "Featured Projects",
      secVerified: "Verified & Newly Added",
      viewAll: "View All →",
      secLocations: "Popular Locations in Sangli District",
      secBuilders: "Popular Builders & Developers",
      secTools: "Financial Tools & Calculators (15 Tools)",
      toolEmi: "Home Loan EMI Calculator",
      toolEmiSub: "Calculate monthly EMI & interest",
      toolStamp: "Stamp Duty Calculator",
      toolStampSub: "Maharashtra registration estimate",
      toolArea: "Guntha / Sq.Ft. Converter",
      toolAreaSub: "Convert Acre, Guntha & Sq.Ft.",
      toolAfford: "Loan Eligibility Tool",
      toolAffordSub: "Check loan capacity by income",
      secKnowledge: "Property Buying Guides & Tips",
      promoTitle: "Need Home Loan, Interior or Legal Advice?",
      promoSub: "Connect with verified banks, lawyers, architects & designers in Sangli.",
      promoBtn: "Explore Services",
      btnCall: "Call",
      btnWa: "WhatsApp",
      btnEnquire: "Enquire Now",
      modalTitle: "Send Direct Property Enquiry",
      labelName: "Your Full Name",
      labelPhone: "Mobile Number (10 Digits)",
      consentText: "I consent to share my contact details with the respective Builder/Landowner for this property enquiry.",
      submitEnquiry: "Submit Enquiry",
      footerAbout: "Sangli District's modern digital real estate ecosystem for Flats, NA Plots, Land, Commercial spaces & Property Services."
    }
  };

  // सर्व 18+ पेजेसवरील मराठी वाक्ये व शब्दकोश (Auto-Translator साठी)
  const SPH_MR_TO_EN_PHRASES = {
    // Hero Trust Stats, Talukas & Dropdowns
    "संपूर्ण सांगली जिल्हा (All Talukas)": "All Sangli District (12 Talukas)",
    "सांगली शहर (विश्रामबाग / धामणी रोड)": "Sangli City (Vishrambag / Dhamni Rd)",
    "मिरज (Miraj)": "Miraj",
    "कुपवाड (Kupwad MIDC)": "Kupwad MIDC",
    "इस्लामपूर / वाळवा": "Islampur / Walwa",
    "विटा / खानापूर": "Vita / Khanapur",
    "तासगाव (Tasgaon)": "Tasgaon",
    "पलूस (Palus)": "Palus",
    "कडेगाव (Kadegaon)": "Kadegaon",
    "कवठेमहांकाळ": "Kavathe Mahankal",
    "शिराळा (Shirala)": "Shirala",
    "आटपाडी (Atpadi)": "Atpadi",
    "जत (Jat)": "Jat",
    "12 तालुके": "12 Talukas",
    "संपूर्ण सांगली जिल्हा": "All Sangli District",
    "खात्रीशीर प्रोजेक्ट्स": "Verified Projects",
    "थेट बिल्डर": "Direct Builder",
    "पारदर्शक व्यवहार": "Transparent Deals",
    "सर्व प्रकार (BHK / गुंठे)": "All Types (BHK / Guntha)",
    "₹20 लाखांपर्यंत": "Up to ₹20 Lakh",
    "₹20 ते ₹40 लाख": "₹20 to ₹40 Lakh",
    "₹40 ते ₹75 लाख": "₹40 to ₹75 Lakh",
    "₹75 लाखांपुढे": "Above ₹75 Lakh",
    "तुमच्या बजेटमधील घर किंवा NA प्लॉट शोधायला मदत हवी आहे का?": "Need help finding a Home or NA Plot in your budget?",
    "मला घर / प्रॉपर्टी हवी आहे →": "I Need a Home / Property →",

    // VIP Builder Showcase & Popular Builders
    "सांगलीतील प्रिमियम बिल्डर व प्लॉटिंग डेव्हलपर्ससाठी डिजिटल शोकेस": "Digital Showcase for Sangli's Premium Builders & NA Developers",
    "तुमचे फ्लॅट स्कीम्स, रो-हाऊस आणि NA लेआउट्स थेट खऱ्या खरेदीदारांपर्यंत पोहोचवा — झिरो कमिशन, हाय-क्वालिटी लीड्स.": "Showcase your Flats, Row Houses & NA Layouts directly to genuine buyers — Zero Commission, High-Quality Leads.",
    "थेट बायर WhatsApp लीड्स": "Direct Buyer WhatsApp Leads",
    "स्वतंत्र बिल्डर डॅशबोर्ड": "Dedicated Builder Dashboard",
    "प्रोजेक्ट लिस्ट करा": "List Your Project",
    "बिल्डर प्लॅन्स पहा": "View Builder Plans",
    "बिल्डर नोंदणी →": "Builder Register →",
    "कृष्णा रिअॅल्टी ग्रुप": "Krishna Realty Group",
    "सुवर्णभूमी डेव्हलपर्स": "Suvarnabhumi Developers",
    "सह्याद्री कन्स्ट्रक्शन्स": "Sahyadri Constructions",
    "तुमचा ब्रँड इथे जोडा": "Add Your Brand Here",
    "सांगली प्रॉपर्टी हबवर VIP बिल्डर प्रोफाइल सुरू करा": "Start your VIP Builder Profile on Sangli Property Hub",
    "प्रोजेक्ट्स पहा": "View Projects",
    "लेआउट्स पहा": "View Layouts",
    "मोफत नोंदणी करा": "Register Free",

    // Locations & Knowledge Cards
    "विश्रामबाग": "Vishrambag",
    "धामणी रोड": "Dhamni Road",
    "विजयनगर": "Vijaynagar",
    "कुपवाड MIDC": "Kupwad MIDC",
    "मिरज": "Miraj",
    "इस्लामपूर": "Islampur",
    "विटा": "Vita",
    "तासगाव": "Tasgaon",
    "NA प्लॉट घेताना तपासायच्या 7 गोष्टी": "7 Things to Check Before Buying an NA Plot",
    "7/12 उतारा, झोन दाखला, रस्ता रुंदी व कलेक्टर NA ऑर्डर माहिती": "7/12 Extract, Zone Certificate, Road Width & Collector NA Order Guide",
    "MahaRERA क्रमांक कसा तपासायचा?": "How to Verify a MahaRERA Number?",
    "फ्लॅट बुकिंगपूर्वी प्रोजेक्टची अधिकृत वैधता तपासण्याची सोपी पद्धत": "Simple guide to verify official project authenticity before booking",
    "होम लोन व स्टॅम्प ड्युटी सवलत": "Home Loan & Stamp Duty Concession",
    "महिला खरेदीदारांसाठी सवलत आणि बँक कागदपत्रांची यादी": "Special concession for women buyers & required bank document checklist",

    // Homepage Ads & Reels
    "10-सेकंद साईट लॉन्च रील्स (Builder Reels)": "10-Sec Site Launch Reels (Builder Reels)",
    "10-सेकंद साईट लॉन्च रील्स": "10-Sec Site Launch Reels",
    "तुमची रील टाका →": "Add Your Reel →",
    "तुमची साईट रील येथे झळकवा!": "Feature Your Site Reel Here!",
    "फक्त ₹1,999 पासून • 10-Sec Video Ad": "Starting ₹1,999 • 10-Sec Video Ad",
    "प्रोजेक्ट पहा": "View Project",
    "ऑफर व ब्रोशर मिळवा": "Get Offer & Brochure",
    "✕ बंद करा": "✕ Close",
    "पहा →": "View →",
    "अंदाजे EMI:": "Est. EMI:",
    "/महिना": "/month",
    "गणना करा": "Calculate",
    "लाख": "Lakh",
    "गुंठे": "Guntha",

    // Reverse Lead Form & Price Trends (growth-features.js)
    "मोफत प्रॉपर्टी शोध मदत": "Free Property Search Assistance",
    "मला प्रॉपर्टी हवी आहे! तुमची गरज सांगा, आम्ही योग्य पर्याय देऊ": "Looking for Property? Share Your Requirement & Get Matched",
    "वेगवेगळ्या साईट्सवर शोधण्यात वेळ घालवू नका. तुमचा परिसर आणि बजेट सांगा — सांगलीतील व्हेरिफाईड बिल्डर्स व थेट मालकांचे सर्वोत्तम पर्याय मिळवा.": "Save time searching multiple sites. Share your area & budget to get verified options directly from builders & owners.",
    "फ्लॅट, रो-हाऊस, कलेक्टर NA प्लॉट किंवा शेतजमीन": "Flats, Row Houses, Collector NA Plots or Agri Land",
    "तुमच्या संमतीनेच निवडक संबंधित बिल्डर्सशी संपर्क": "Connect only with relevant verified builders with your consent",
    "होम लोन व कागदपत्र तपासणीसाठी मोफत मार्गदर्शन": "Free guidance for Home Loans & legal document verification",
    "काय हवे आहे? *": "What are you looking for? *",
    "पसंतीचा परिसर *": "Preferred Location *",
    "तुमचे बजेट *": "Your Budget *",
    "मोबाईल नंबर (10 अंकी) *": "Mobile Number (10 Digits) *",
    "तुमचे पूर्ण नाव *": "Your Full Name *",
    "खास अपेक्षा (पर्यायी)": "Specific Requirement (Optional)",
    "माझ्या गरजेनुसार योग्य प्रॉपर्टी पर्याय सुचवण्यासाठी सांगली प्रॉपर्टी हब व संबंधित बिल्डर्सनी संपर्क साधण्यास माझी संमती आहे.": "I consent to Sangli Property Hub & relevant verified builders contacting me with matching property options.",
    "माझी प्रॉपर्टी गरज नोंदवा (मोफत)": "Submit My Requirement (Free)",
    "सांगली जिल्हा सरासरी प्रॉपर्टी दर (2026)": "Sangli District Avg. Property Rates (2026)",
    "सांगली जिल्हा परिसर निहाय सरासरी प्रॉपर्टी दर (2026)": "Sangli Locality-Wise Avg. Property Rates (2026)",
    "दर कॅल्क्युलेटर →": "Rate Calculator →",
    "फ्लॅट्स (प्रति Sq.Ft. दर)": "Flats (Per Sq.Ft. Rate)",
    "NA प्लॉट्स (प्रति गुंठा दर)": "NA Plots (Per Guntha Rate)",
    "परिसर / शहर": "Locality / City",
    "अंदाजे सरासरी बाजारभाव": "Estimated Market Rate",
    "बाजारपेठ स्थिती": "Market Demand",
    "वार्षिक ट्रेंड": "Annual Trend",
    "लिस्टिंग": "Listings",
    "उच्च मागणी": "High Demand",
    "प्रीमियम झोन": "Premium Zone",
    "वेगाने वाढणारा": "Fast Growing",
    "बजेट फ्रेंडली": "Budget Friendly",
    "मेडिकल हब मागणी": "Medical Hub",
    "स्थिर वाढ": "Steady Growth",
    "हॉट गुंतवणूक": "Hot Investment",
    "बजेट NA प्लॉट्स": "Budget NA Plots",
    "उत्तम कनेक्टिव्हिटी": "Great Connectivity",
    "हायवे ग्रोथ": "Highway Growth",
    "दीर्घकालीन गुंतवणूक": "Long-Term Investment",
    "वार्षिक": "YoY",
    "गुंठा": "Guntha",
    "अस्वीकरण:": "Disclaimer:",
    "वरील दर हे स्थानिक बाजारपेठेतील केवळ मार्गदर्शक अंदाज (Estimated Market Range) आहेत. प्रत्यक्ष किंमत रस्ता रुंदी, लोकेशन, बिल्डर दर्जा, MahaRERA व NA स्थितीनुसार कमी-जास्त होऊ शकते.": "The above rates are indicative local market estimates. Actual prices vary based on road width, exact location, builder quality, MahaRERA & NA status.",

    // Shared Navigation, Footer, Concierge & Modals
    "SPH मदत केंद्र (Concierge)": "SPH Help Desk (Concierge)",
    "सांगली प्रॉपर्टी हब • थेट WhatsApp सहाय्य": "Sangli Property Hub • Direct WhatsApp Help",
    "🏡 फ्लॅट / प्लॉट शोधायला मदत हवी": "🏡 Need help finding a Flat / Plot",
    "🏗️ माझा प्रोजेक्ट / जमीन टाकायची आहे": "🏗️ Want to list my Project / Land",
    "🏦 होम लोन / जाहिरात पॅकेज माहिती": "🏦 Home Loan / Ad Package Info",
    "तुम्हाला कोणती प्रॉपर्टी टाकायची आहे?": "Which Property Would You Like to Post?",
    "बिल्डर प्रोजेक्ट / फ्लॅट / दुकान": "Builder Project / Flat / Shop",
    "फ्लॅट्स, रो-हाऊस, कमर्शियल गाळे किंवा NA प्लॉटिंग लेआउट": "Flats, Row Houses, Commercial Shops or NA Layouts",
    "स्वतःचा प्लॉट किंवा शेतजमीन": "Individual Plot or Agricultural Land",
    "कलेक्टर NA प्लॉट, फार्म प्लॉट, गुंठेवारी किंवा शेतजमीन": "Collector NA Plot, Farm Plot, Gunthewari or Agri Land",
    "अ‍ॅडमिन डॅशबोर्ड & KYC": "Admin Dashboard & KYC",
    "प्रोजेक्ट मंजुरी & Audit": "Project Approvals & Audit",
    "जाहिराती, प्लॅन्स & दर": "Ads, Plans & Rates",
    "डॅशबोर्ड & KYC": "Dashboard & KYC",
    "प्रोजेक्ट्स & युनिट्स": "Projects & Units",
    "लीड्स & साईट व्हिजिट": "Leads & Site Visits",
    "प्लॅन्स & जाहिराती": "Plans & Ads",
    "खाते स्विच": "Switch Account",
    "लाईव्ह साईट पहा": "View Live Site",
    "प्रॉपर्टी विभाग": "Property Categories",
    "पार्टनर्स व टूल्स": "Partners & Tools",
    "कायदेशीर माहिती": "Legal & Info",
    "सांगली फ्लॅट्स (1/2/3 BHK)": "Sangli Flats (1/2/3 BHK)",
    "NA प्लॉट्स व लेआउट्स": "NA Plots & Layouts",
    "शेतजमीन व फार्म प्लॉट्स": "Agri Land & Farm Plots",
    "कमर्शियल दुकाने व ऑफिस": "Commercial Shops & Offices",
    "व्हेरिफाईड बिल्डर्स डायरेक्टरी": "Verified Builders Directory",
    "बिल्डर नोंदणी (Builder Portal)": "Builder Registration",
    "जमीन मालक नोंदणी": "Landowner Registration",
    "15 फायनान्शियल कॅल्क्युलेटर्स": "15 Financial Calculators",
    "होम लोन व लोकल सेवा": "Home Loan & Local Services",
    "आमच्याबद्दल (About Us)": "About Us",
    "सबस्क्रिप्शन प्लॅन्स": "Subscription Plans",
    "संपर्क व तक्रार निवारण": "Contact & Grievance",
    "लॉगिन / प्रोफाइल": "Login / Profile",
    "सुवर्णनगरीतील सुवर्ण गुंतवणूक": "Golden City • Golden Investment",

    // Builder Dashboard & Admin
    "सध्याचा प्लॅन:": "Current Plan:",
    "प्लॅन अपग्रेड करा": "Upgrade Plan",
    "कंपनी प्रोफाइल (Company Profile)": "Company Profile",
    "प्रोफाइल पूर्णता (Profile Completion)": "Profile Completion",
    "कंपनी प्रोफाइल सेव्ह करा": "Save Company Profile",
    "बिल्डर KYC पडताळणी": "Builder KYC Verification",
    "फक्त Admin पडताळणीसाठी": "For Admin Verification Only",
    "KYC पडताळणीसाठी पाठवा": "Submit KYC for Verification",
    "माझ्या प्रोजेक्ट्सची सद्यस्थिती (Approval Status)": "My Projects Approval Status",
    "+ नवीन प्रोजेक्ट टाका": "+ Add New Project",
    "प्रोजेक्टचे नाव": "Project Name",
    "ठिकाण": "Location",
    "किंमत": "Price",
    "मंजुरी स्थिती": "Approval Status",
    "कृती": "Action",
    "व्यवस्थापन": "Manage",
    "मंजूर व लाईव्ह प्रोजेक्ट्स": "Approved & Live Projects",
    "एकूण Leads / चौकशा": "Total Leads / Enquiries",
    "संमतीने प्राप्त ग्राहक": "Consent-verified Buyers",
    "मासिक Project Views": "Monthly Project Views",
    "मागील 30 दिवसांत": "In last 30 days",
    "नियोजित प्रत्यक्ष भेटी": "Scheduled Site Visits",
    "चौकशी ते साईट व्हिजिट": "Enquiry to Site Visit",
    "वेगवान प्रतिसाद = जास्त विक्री": "Faster Response = Higher Sales",
    "फ्रंट-पेज फ्लॅश, पोस्टर्स & रील्स": "Front-Page Flash, Posters & Reels",
    "लोकल बॅनर जाहिराती": "Local Banner Ads",
    "स्टॅम्प ड्युटी दर": "Stamp Duty Rates",
    "तालुके व कूपन्स": "Locations & Coupons",
    "तक्रारी, लीड्स व महसूल": "Disputes, Leads & Revenue",
    "नवीन दर सेव्ह करा": "Save New Rates"
  };

  // लांब वाक्ये आधी बदलावीत म्हणून लांबीनुसार क्रमवारी
  const SORTED_PHRASES = Object.entries(SPH_MR_TO_EN_PHRASES)
    .sort((a, b) => b[0].length - a[0].length);

  const DEVANAGARI_REGEX = /[\u0900-\u097F]/;
  const originalTextMap = new WeakMap();

  window.SPH_LANG = localStorage.getItem("sph_lang") || "mr";

  function translateStringToEnglish(mrText) {
    if (!mrText || !DEVANAGARI_REGEX.test(mrText)) return mrText;

    const trimmed = mrText.trim();
    if (SPH_MR_TO_EN_PHRASES[trimmed]) {
      return mrText.replace(trimmed, SPH_MR_TO_EN_PHRASES[trimmed]);
    }

    let result = mrText;
    for (let i = 0; i < SORTED_PHRASES.length; i++) {
      const [mr, en] = SORTED_PHRASES[i];
      if (result.includes(mr)) {
        result = result.split(mr).join(en);
        if (!DEVANAGARI_REGEX.test(result)) break;
      }
    }
    return result;
  }

  function applyAutoTextNodes(lang) {
    if (!document.body) return;
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode: function (node) {
          if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
          const parent = node.parentElement;
          if (!parent) return NodeFilter.FILTER_REJECT;
          const tag = parent.tagName;
          if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT" || tag === "CODE") {
            return NodeFilter.FILTER_REJECT;
          }
          if (parent.closest("#langToggleBtn")) return NodeFilter.FILTER_REJECT;
          if (parent.hasAttribute("data-i18n")) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        }
      }
    );

    let node;
    while ((node = walker.nextNode())) {
      if (!originalTextMap.has(node)) {
        originalTextMap.set(node, node.nodeValue);
      }
      const orig = originalTextMap.get(node);
      if (lang === "mr") {
        if (node.nodeValue !== orig) node.nodeValue = orig;
      } else {
        const translated = translateStringToEnglish(orig);
        if (node.nodeValue !== translated) node.nodeValue = translated;
      }
    }
  }

  function updateToggleButton(lang) {
    const btn = document.getElementById("langToggleBtn");
    if (!btn) return;
    btn.innerHTML = lang === "en"
      ? '<i class="fa-solid fa-language"></i> मराठी'
      : '<i class="fa-solid fa-language"></i> EN';
  }

  window.applyLanguage = function (lang) {
    const targetLang = lang === "en" ? "en" : "mr";
    window.SPH_LANG = targetLang;
    localStorage.setItem("sph_lang", targetLang);
    document.documentElement.lang = targetLang;

    const dict = SPH_DICT[targetLang] || SPH_DICT.mr;

    // 1. data-i18n एलिमेंट्स बदला
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    // 2. Placeholder मजकूर बदला
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    // 3. इतर सर्व मजकूर व ड्रॉपडाऊन्स ऑटो-ट्रान्सलेट करा
    applyAutoTextNodes(targetLang);

    // 4. वरच्या EN / मराठी बटणाचा मजकूर अपडेट करा
    updateToggleButton(targetLang);
  };

  window.toggleLanguage = function () {
    const nextLang = window.SPH_LANG === "mr" ? "en" : "mr";
    window.applyLanguage(nextLang);
  };

  // पेज लोड झाल्यावर आणि डायनॅमिक JS सेक्शन्स लोड झाल्यावर आपोआप लागू करा
  document.addEventListener("DOMContentLoaded", () => {
    window.applyLanguage(window.SPH_LANG);
    setTimeout(() => window.applyLanguage(window.SPH_LANG), 250);
    setTimeout(() => window.applyLanguage(window.SPH_LANG), 800);
  });
})();
