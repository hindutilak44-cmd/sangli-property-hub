/* =========================================================
   Sangli Property Hub - Universal Auth & Role Guard
   Connects all 9 protected Dashboard/Admin pages to auth.html
   ========================================================= */
(function () {
  const path = window.location.pathname;
  const fileName = path.substring(path.lastIndexOf("/") + 1);

  // प्रत्येक प्रोटेक्टेड पेजसाठी आवश्यक असलेले रोल्स
  const PAGE_ROLE_RULES = {
    "customer-dashboard.html": {
      needed: "customer",
      allowed: ["customer", "builder", "landowner", "admin", "super_admin"]
    },
    "builder-dashboard.html": {
      needed: "builder",
      allowed: ["builder", "admin", "super_admin"]
    },
    "builder-projects.html": {
      needed: "builder",
      allowed: ["builder", "admin", "super_admin"]
    },
    "builder-leads.html": {
      needed: "builder",
      allowed: ["builder", "admin", "super_admin"]
    },
    "builder-plans.html": {
      needed: "builder",
      allowed: ["builder", "admin", "super_admin"]
    },
    "landowner-dashboard.html": {
      needed: "landowner",
      allowed: ["landowner", "admin", "super_admin"]
    },
    "admin-dashboard.html": {
      needed: "admin",
      allowed: ["admin", "super_admin", "property_moderator", "finance_admin", "support_admin"]
    },
    "admin-approvals.html": {
      needed: "admin",
      allowed: ["admin", "super_admin", "property_moderator"]
    },
    "admin-monetization.html": {
      needed: "admin",
      allowed: ["admin", "super_admin", "finance_admin"]
    }
  };

  const rule = PAGE_ROLE_RULES[fileName];
  if (!rule) return; // Public pages साठी कोणतीही अडकाठी नाही

  const currentTarget = encodeURIComponent(fileName + window.location.search);
  const user = JSON.parse(localStorage.getItem("sph_current_user") || "null");

  // १. युजर लॉगिन नसेल तर थेट auth.html वर पाठवा
  if (!user) {
    window.location.replace(`./auth.html?role=${rule.needed}&redirect=${currentTarget}`);
    return;
  }

  // २. युजर लॉगिन आहे पण त्या पेजसाठी आवश्यक भूमिका (Role) नसेल तर
  const userRoles = user.roles || ["customer"];
  const hasAccess = userRoles.some(r => rule.allowed.includes(r));

  if (!hasAccess) {
    window.location.replace(`./auth.html?needRole=${rule.needed}&redirect=${currentTarget}`);
  }
})();
 