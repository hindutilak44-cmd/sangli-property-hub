/* =========================================================
   Sangli Property Hub - Universal Auth & Strict Role Guard
   - Locks Super Admin strictly to authorized Gmail ID(s)
   - Supports Customer, Builder, Landowner, Consultant & Staff
   - Auto-blocks Suspended users & verifies Live Firebase Auth
   ========================================================= */
(function () {
  // 🔒 येथे फक्त तुमचा स्वतःचा अधिकृत सुपर अ‍ॅडमिन Gmail आयडी टाका
  const SUPER_ADMIN_EMAILS = [
    "YOUR_ADMIN_EMAIL@gmail.com"
  ];

  const ADMIN_PAGES = [
    "admin-dashboard.html",
    "admin-approvals.html",
    "admin-monetization.html"
  ];

  // प्रत्येक प्रोटेक्टेड पेजसाठी आवश्यक असलेले रोल्स
  const PAGE_ROLE_RULES = {
    "customer-dashboard.html": {
      needed: "customer",
      allowed: ["customer", "builder", "landowner", "consultant", "admin", "super_admin"]
    },
    "builder-dashboard.html": {
      needed: "builder",
      allowed: ["builder", "consultant", "admin", "super_admin"]
    },
    "builder-projects.html": {
      needed: "builder",
      allowed: ["builder", "consultant", "admin", "super_admin"]
    },
    "builder-leads.html": {
      needed: "builder",
      allowed: ["builder", "consultant", "admin", "super_admin"]
    },
    "builder-plans.html": {
      needed: "builder",
      allowed: ["builder", "consultant", "admin", "super_admin"]
    },
    "landowner-dashboard.html": {
      needed: "landowner",
      allowed: ["landowner", "consultant", "admin", "super_admin"]
    },
    "admin-dashboard.html": {
      needed: "admin",
      allowed: ["super_admin", "property_moderator", "finance_admin", "support_admin"]
    },
    "admin-approvals.html": {
      needed: "admin",
      allowed: ["super_admin", "property_moderator"]
    },
    "admin-monetization.html": {
      needed: "admin",
      allowed: ["super_admin", "finance_admin"]
    }
  };

  function isSuperAdminEmail(email) {
    if (!email || typeof email !== "string") return false;
    const clean = email.trim().toLowerCase();
    if (!clean || clean.includes("your_admin_email")) return false;
    return SUPER_ADMIN_EMAILS.some(e => e.trim().toLowerCase() === clean);
  }

  function getApprovedStaffRecord(email) {
    if (!email) return null;
    try {
      const staffList = JSON.parse(localStorage.getItem("sph_admin_users") || "[]");
      const clean = email.trim().toLowerCase();
      return staffList.find(u => (u.email || "").trim().toLowerCase() === clean) || null;
    } catch (e) {
      return null;
    }
  }

  function sanitizeUserRoles(user) {
    if (!user) return null;
    const staffRec = getApprovedStaffRecord(user.email);
    const baseRoles = Array.isArray(user.roles) ? [...user.roles] : ["customer"];

    // अनधिकृत युजरकडून super_admin / admin रोल नेहमी काढून टाका
    let safeRoles = baseRoles.filter(r => r !== "super_admin" && r !== "admin");

    if (isSuperAdminEmail(user.email)) {
      safeRoles.push("super_admin");
    } else if (staffRec && staffRec.status === "Active" && Array.isArray(staffRec.roles)) {
      const allowedStaff = ["property_moderator", "finance_admin", "support_admin"];
      staffRec.roles.forEach(r => {
        if (allowedStaff.includes(r) && !safeRoles.includes(r)) {
          safeRoles.push(r);
        }
      });
    }

    user.roles = Array.from(new Set(safeRoles.length ? safeRoles : ["customer"]));
    return user;
  }

  function isUserSuspended(user) {
    if (!user) return false;
    if (user.status === "Suspended") return true;
    const rec = getApprovedStaffRecord(user.email);
    return Boolean(rec && rec.status === "Suspended");
  }

  // संपूर्ण पोर्टलसाठी शेअर्ड Auth Helper
  window.SPH_AUTH = {
    SUPER_ADMIN_EMAILS,
    isSuperAdminEmail,
    getCurrentUser: function () {
      try {
        const raw = JSON.parse(localStorage.getItem("sph_current_user") || "null");
        if (!raw) return null;
        const clean = sanitizeUserRoles(raw);
        localStorage.setItem("sph_current_user", JSON.stringify(clean));
        return clean;
      } catch (e) {
        return null;
      }
    },
    hasRole: function (role) {
      const u = this.getCurrentUser();
      return Boolean(u && Array.isArray(u.roles) && u.roles.includes(role));
    }
  };

  const path = window.location.pathname;
  const fileName = path.substring(path.lastIndexOf("/") + 1);
  const rule = PAGE_ROLE_RULES[fileName];
  if (!rule) return; // Public pages (index, search, property, tools इ.) साठी कोणतीही अडकाठी नाही

  const currentTarget = encodeURIComponent(fileName + window.location.search);
  const user = window.SPH_AUTH.getCurrentUser();

  // १. युजर लॉगिन नसेल तर थेट auth.html वर पाठवा
  if (!user) {
    window.location.replace(`./auth.html?role=${rule.needed}&redirect=${currentTarget}`);
    return;
  }

  // २. अ‍ॅडमिनने Suspend केलेला युजर असल्यास लगेच लॉगआउट करून बाहेर काढा
  if (isUserSuspended(user)) {
    localStorage.removeItem("sph_current_user");
    alert("तुमचे खाते अ‍ॅडमिनकडून तात्पुरते स्थगित (Suspended) करण्यात आले आहे. कृपया सपोर्टशी संपर्क साधा.");
    window.location.replace(`./auth.html`);
    return;
  }

  // ३. अ‍ॅडमिन पेजेससाठी कडक ईमेल व रोल पडताळणी
  const userRoles = user.roles || ["customer"];
  const hasAccess = userRoles.some(r => rule.allowed.includes(r));

  if (!hasAccess) {
    if (ADMIN_PAGES.includes(fileName)) {
      alert("प्रवेश नाकारला: हे पॅनेल फक्त अधिकृत सांगली प्रॉपर्टी हब अ‍ॅडमिनसाठी राखीव आहे.");
      window.location.replace(`../index.html`);
    } else {
      window.location.replace(`./auth.html?needRole=${rule.needed}&redirect=${currentTarget}`);
    }
    return;
  }

  // ४. Firebase Live जोडल्यानंतर सर्व्हर-साईड खऱ्या लॉगिनचीही खात्री करा
  document.addEventListener("DOMContentLoaded", () => {
    const isLive = Boolean(window.SPH_DB && typeof window.SPH_DB.isLive === "function" && window.SPH_DB.isLive());
    if (!isLive || typeof firebase === "undefined" || !firebase.auth) return;

    firebase.auth().onAuthStateChanged((fbUser) => {
      if (!fbUser) {
        localStorage.removeItem("sph_current_user");
        window.location.replace(`./auth.html?role=${rule.needed}&redirect=${currentTarget}`);
        return;
      }
      if (ADMIN_PAGES.includes(fileName) && !isSuperAdminEmail(fbUser.email)) {
        const staff = getApprovedStaffRecord(fbUser.email);
        const staffAllowed = staff && staff.status === "Active" && (staff.roles || []).some(r => rule.allowed.includes(r));
        if (!staffAllowed) {
          alert("प्रवेश नाकारला: अनधिकृत अ‍ॅडमिन प्रवेश.");
          window.location.replace(`../index.html`);
        }
      }
    });
  });
})();
