// GFP-Grow, Finance Prosper — Role-Based Access Control (RBAC) & User Management Module
// Powered by The OECS AI Institute · Strict role-based module gating, user provisioning, policy matrix & audit trail

function esc(val) {
  return String(val ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/**
 * Authoritative 9-Role RBAC Definition Catalog
 * Each role maps to exact platform pages, Mobile PWA tabs, MFA requirements, and data scope.
 */
export const GFP_RBAC_ROLES = [
  {
    id: "farmer",
    label: "Smallholder / Commercial Farmer",
    shortLabel: "Farmer",
    icon: "🌱",
    serverRole: "farmer",
    mfaRequired: false,
    dataScope: "Own Farm & Plots Only",
    summary: "Daily farm ERP, Digital Scale POS, double-entry own ledger, Digital Farm Passport, Marketplace, Climate GIS, Academy & Mobile PWA.",
    allowedPages: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 17, 19, 20, 21],
    allowedMobileTabs: ["home", "ask", "cash", "bluegreen", "menu"],
    permissions: {
      askjacs: "full",
      farm_pos: "full",
      blue_green: "full",
      finance: "full",
      passport: "full",
      loans_cu: "scoped",
      marketplace: "full",
      climate: "full",
      academy: "full",
      reports: "scoped",
      commercial: "none",
      admin_users: "none",
    },
  },
  {
    id: "fisher",
    label: "Fisher / Sea Moss Producer",
    shortLabel: "Fisher / Blue",
    icon: "⚓",
    serverRole: "farmer",
    mfaRequired: false,
    dataScope: "Own Vessels, Bays & Sea Moss Lots",
    summary: "Blue & Green Economy, Saint Lucia Sea Moss Traceability (10 CTEs & QR), Fisheries trips & crew splits, Water Easy Mode, Marketplace & Cash Book.",
    allowedPages: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 17, 19, 20, 21],
    allowedMobileTabs: ["home", "ask", "cash", "bluegreen", "menu"],
    permissions: {
      askjacs: "full",
      farm_pos: "full",
      blue_green: "full",
      finance: "full",
      passport: "full",
      loans_cu: "scoped",
      marketplace: "full",
      climate: "full",
      academy: "full",
      reports: "scoped",
      commercial: "none",
      admin_users: "none",
    },
  },
  {
    id: "buyer",
    label: "Commercial Buyer / Hotel / Supermarket",
    shortLabel: "Buyer / Market",
    icon: "🛒",
    serverRole: "buyer",
    mfaRequired: false,
    dataScope: "Public Listings, Own POs & Zero-PII QR Traceability",
    summary: "Agri-Marketplace procurement, harvest reservations, Boat-to-Hotel & Sea Moss Zero-PII QR verification, supplier performance & climate alerts.",
    allowedPages: [0, 2, 6, 10, 14, 17, 20, 21],
    allowedMobileTabs: ["home", "ask", "bluegreen", "menu"],
    permissions: {
      askjacs: "full",
      farm_pos: "none",
      blue_green: "read",
      finance: "none",
      passport: "read",
      loans_cu: "none",
      marketplace: "full",
      climate: "read",
      academy: "none",
      reports: "scoped",
      commercial: "scoped",
      admin_users: "none",
    },
  },
  {
    id: "student",
    label: "Agricultural / Marine Student",
    shortLabel: "Student",
    icon: "🎓",
    serverRole: "farmer",
    mfaRequired: false,
    dataScope: "Learning Sandbox & Public Knowledge Repos",
    summary: "AskJACS AI tutoring, 14-Module Academy, Sea Moss Academy & 15-Org Global Repo, 36-Species Encyclopedia, agronomy calculators & OECS Standards.",
    allowedPages: [0, 1, 6, 7, 8, 9, 14, 17, 20, 21],
    allowedMobileTabs: ["home", "ask", "bluegreen", "menu"],
    permissions: {
      askjacs: "full",
      farm_pos: "none",
      blue_green: "read",
      finance: "none",
      passport: "none",
      loans_cu: "none",
      marketplace: "none",
      climate: "read",
      academy: "full",
      reports: "none",
      commercial: "none",
      admin_users: "none",
    },
  },
  {
    id: "scientist",
    label: "Agricultural / Marine Scientist",
    shortLabel: "Scientist",
    icon: "🔬",
    serverRole: "extension_officer",
    mfaRequired: true,
    dataScope: "Research Repositories, Surveillance & Peer Contributions",
    summary: "36-Species Encyclopedia, Contributor Studio publishing, Sea Moss Global Repo, Climate GIS, OECS Standards, Research Analytics & Blue/Green MRV.",
    allowedPages: [0, 1, 6, 7, 8, 9, 10, 14, 15, 17, 20, 21],
    allowedMobileTabs: ["home", "ask", "bluegreen", "menu"],
    permissions: {
      askjacs: "full",
      farm_pos: "none",
      blue_green: "full",
      finance: "none",
      passport: "read",
      loans_cu: "none",
      marketplace: "none",
      climate: "full",
      academy: "full",
      reports: "full",
      commercial: "none",
      admin_users: "none",
    },
  },
  {
    id: "extension",
    label: "Extension / Fisheries Officer",
    shortLabel: "Extension Officer",
    icon: "📋",
    serverRole: "extension_officer",
    mfaRequired: true,
    dataScope: "Assigned Parish Producers & Verification Audits",
    summary: "Independent Farm & Blue Passport field verification, Tele-Agronomy triage, Sea Moss CTE audits, Academy facilitation, OECS Standards & Parish Reports.",
    allowedPages: [0, 1, 3, 5, 6, 7, 8, 9, 10, 11, 14, 15, 17, 19, 20, 21],
    allowedMobileTabs: ["home", "ask", "bluegreen", "menu"],
    permissions: {
      askjacs: "full",
      farm_pos: "scoped",
      blue_green: "full",
      finance: "none",
      passport: "full",
      loans_cu: "none",
      marketplace: "read",
      climate: "full",
      academy: "full",
      reports: "full",
      commercial: "none",
      admin_users: "none",
    },
  },
  {
    id: "lender",
    label: "Credit Union / Loan Officer",
    shortLabel: "Loan Officer",
    icon: "🏦",
    serverRole: "loan_officer",
    mfaRequired: true,
    dataScope: "Tenant Loan Portfolio & Consented Enterprise Passports",
    summary: "50-Farm Lender Portfolio, Laborie Credit Union Pilot (EC$1.25M), DSCR stress testing, Credit Readiness review, Consented Passports & Financial Reports.",
    allowedPages: [0, 6, 10, 11, 12, 14, 16, 18, 21],
    allowedMobileTabs: ["home", "ask", "cash", "menu"],
    permissions: {
      askjacs: "full",
      farm_pos: "none",
      blue_green: "read",
      finance: "read",
      passport: "scoped",
      loans_cu: "full",
      marketplace: "none",
      climate: "read",
      academy: "read",
      reports: "full",
      commercial: "scoped",
      admin_users: "none",
    },
  },
  {
    id: "auditor",
    label: "Credit Approver / Independent Auditor",
    shortLabel: "Approver / Auditor",
    icon: "🛡️",
    serverRole: "committee",
    mfaRequired: true,
    dataScope: "Maker-Checker Approvals & Read-Only Governance Audit",
    summary: "Credit committee Maker-Checker decisions, read-only financial reconciliation, Laborie CU audit trail, RBAC audit inspection & compliance reports.",
    allowedPages: [0, 4, 10, 11, 12, 13, 14, 16, 18, 21],
    allowedMobileTabs: ["home", "ask", "menu"],
    permissions: {
      askjacs: "read",
      farm_pos: "none",
      blue_green: "read",
      finance: "read",
      passport: "read",
      loans_cu: "scoped",
      marketplace: "none",
      climate: "read",
      academy: "none",
      reports: "full",
      commercial: "read",
      admin_users: "read",
    },
  },
  {
    id: "ministry_admin",
    label: "Ministry / System Administrator",
    shortLabel: "System Admin",
    icon: "🏛️",
    serverRole: "country_admin",
    mfaRequired: true,
    dataScope: "Full National / Platform Governance (MFA Required)",
    summary: "Full access to User Management, Role Assignment, Tenant RBAC Policy Matrix, Audit Trails, Commercial V4, Blue & Green Economy, Laborie CU & Release Center.",
    allowedPages: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21],
    allowedMobileTabs: ["home", "ask", "cash", "bluegreen", "menu"],
    permissions: {
      askjacs: "full",
      farm_pos: "full",
      blue_green: "full",
      finance: "full",
      passport: "full",
      loans_cu: "full",
      marketplace: "full",
      climate: "full",
      academy: "full",
      reports: "full",
      commercial: "full",
      admin_users: "full",
    },
  },
];

export const GFP_RBAC_MODULE_COLUMNS = [
  { id: "askjacs", label: "AskJACS AI", pages: [0] },
  { id: "farm_pos", label: "Farm & POS", pages: [3, 5, 19] },
  { id: "blue_green", label: "Blue & Green / Sea Moss", pages: [15, 17, 20] },
  { id: "finance", label: "Finance & GL", pages: [4] },
  { id: "passport", label: "Digital Passport", pages: [11] },
  { id: "loans_cu", label: "Loans & Credit Union", pages: [12, 16] },
  { id: "marketplace", label: "Marketplace", pages: [2] },
  { id: "climate", label: "Climate GIS", pages: [6] },
  { id: "academy", label: "Academy & 36-Species", pages: [1, 7, 8, 9] },
  { id: "reports", label: "Reports", pages: [10] },
  { id: "commercial", label: "Commercial V4", pages: [18] },
  { id: "admin_users", label: "User Mgmt & Admin", pages: [13] },
];

export const PAGE_METADATA_FOR_RBAC = {
  0: { name: "AskJACS AI", moduleKey: "askjacs" },
  1: { name: "36-Species Encyclopedia", moduleKey: "academy" },
  2: { name: "Caribbean Marketplace", moduleKey: "marketplace" },
  3: { name: "Farm Management & Scale POS", moduleKey: "farm_pos" },
  4: { name: "Finance & Double-Entry Accounting", moduleKey: "finance" },
  5: { name: "Field Tasks & Crew Checklist", moduleKey: "farm_pos" },
  6: { name: "Climate Intelligence & Plot GIS", moduleKey: "climate" },
  7: { name: "OECS Agricultural Hub", moduleKey: "academy" },
  8: { name: "OECS Standards & Biosecurity", moduleKey: "academy" },
  9: { name: "Academy & Extension", moduleKey: "academy" },
  10: { name: "Reports & Analytics", moduleKey: "reports" },
  11: { name: "Digital Farm & Enterprise Passport", moduleKey: "passport" },
  12: { name: "Loans & 50-Farm Lender Portfolio", moduleKey: "loans_cu" },
  13: { name: "Administration & User Management", moduleKey: "admin_users" },
  14: { name: "Dashboard", moduleKey: "dashboard" },
  15: { name: "Production & Harvest Budgets", moduleKey: "blue_green" },
  16: { name: "Credit Union Edition · Laborie Pilot", moduleKey: "loans_cu" },
  17: { name: "Blue & Green Economy Hub", moduleKey: "blue_green" },
  18: { name: "Commercial V4 · 8 Workspaces", moduleKey: "commercial" },
  19: { name: "Zero-Effort Easy Field & Water Mode", moduleKey: "farm_pos" },
  20: { name: "Saint Lucia Sea Moss Traceability", moduleKey: "blue_green" },
  21: { name: "Mobile Phone PWA", moduleKey: "dashboard" },
};

export function normalizeRbacRoleId(rawRole) {
  const r = String(rawRole || "").trim().toLowerCase();
  if (["ministry_admin", "country_admin", "platform_admin", "admin"].includes(r)) return "ministry_admin";
  if (["loan_officer", "lender", "lender_admin"].includes(r)) return "lender";
  if (["auditor", "committee", "approver", "approver_auditor"].includes(r)) return "auditor";
  if (["extension_officer", "extension", "verifier"].includes(r)) return "extension";
  if (["scientist", "researcher"].includes(r)) return "scientist";
  if (["student"].includes(r)) return "student";
  if (["buyer", "buyer_market", "supermarket", "hotel"].includes(r)) return "buyer";
  if (["fisher", "fisher_blue", "seamoss"].includes(r)) return "fisher";
  return "farmer";
}

export function getRbacRoleConfig(roleId) {
  const norm = normalizeRbacRoleId(roleId);
  return GFP_RBAC_ROLES.find((r) => r.id === norm) || GFP_RBAC_ROLES[0];
}

export function createUserManagementState() {
  // Deep copy default permission matrix so admins can inspect/customize tenant policies safely
  const policyMatrix = {};
  for (const r of GFP_RBAC_ROLES) {
    policyMatrix[r.id] = { ...r.permissions };
  }

  return {
    enforceRoleAccess: false, // Open Public Executive Review Mode (ECCB / Banks / Credit Unions / Partners) until owner instructs to lock down
    activeTestUserId: null,
    searchQuery: "",
    roleFilter: "all",
    statusBanner: "Open Public Executive Review Mode is active — all 22 banking, ECPCGC loan, Credit Union, accounting & ERP workspaces are unlocked for ECCB, Bank & Partner inspection (fictional demo data only).",
    errorBanner: "",
    policyMatrix,
    users: [
      {
        uid: "USR-SLU-001",
        name: "Andre Hippolyte",
        email: "a.hippolyte@oecs-demo.lc",
        role: "ministry_admin",
        tenantId: "slu-national-oecs",
        territory: "Saint Lucia",
        status: "active",
        mfaVerified: true,
        lastActive: "2 mins ago",
      },
      {
        uid: "USR-SLU-002",
        name: "Marcus Gabriel",
        email: "m.gabriel@greenvalley-demo.lc",
        role: "farmer",
        tenantId: "farm-green-valley",
        territory: "Saint Lucia",
        status: "active",
        mfaVerified: false,
        lastActive: "8 mins ago",
      },
      {
        uid: "USR-SLU-003",
        name: "Nadia Joseph",
        email: "n.joseph@praslin-seamoss-demo.lc",
        role: "fisher",
        tenantId: "coop-praslin-blue",
        territory: "Saint Lucia",
        status: "active",
        mfaVerified: false,
        lastActive: "14 mins ago",
      },
      {
        uid: "USR-SLU-004",
        name: "Simone Baptiste",
        email: "s.baptiste@extension-demo.lc",
        role: "extension",
        tenantId: "slu-ministry-ext",
        territory: "Saint Lucia",
        status: "active",
        mfaVerified: true,
        lastActive: "22 mins ago",
      },
      {
        uid: "USR-SLU-005",
        name: "Devon Charles",
        email: "d.charles@laboriecu-demo.lc",
        role: "lender",
        tenantId: "laborie-cu-pilot",
        territory: "Saint Lucia",
        status: "active",
        mfaVerified: true,
        lastActive: "31 mins ago",
      },
      {
        uid: "USR-SLU-006",
        name: "Grace Jn-Baptiste",
        email: "g.jnbaptiste@laboriecu-demo.lc",
        role: "auditor",
        tenantId: "laborie-cu-pilot",
        territory: "Saint Lucia",
        status: "active",
        mfaVerified: true,
        lastActive: "1 hr ago",
      },
      {
        uid: "USR-SLU-007",
        name: "Chantal Pierre",
        email: "c.pierre@rodneybay-hotels-demo.lc",
        role: "buyer",
        tenantId: "buyer-rodney-bay",
        territory: "Saint Lucia",
        status: "active",
        mfaVerified: false,
        lastActive: "2 hrs ago",
      },
      {
        uid: "USR-SLU-008",
        name: "Dr. Kenrick Antoine",
        email: "k.antoine@oecs-research-demo.lc",
        role: "scientist",
        tenantId: "oecs-science-hub",
        territory: "Saint Lucia",
        status: "active",
        mfaVerified: true,
        lastActive: "3 hrs ago",
      },
      {
        uid: "USR-SLU-009",
        name: "Kevon Mathurin",
        email: "k.mathurin@salcc-student-demo.lc",
        role: "student",
        tenantId: "salcc-agri-cohort",
        territory: "Saint Lucia",
        status: "pending",
        mfaVerified: false,
        lastActive: "Invited today",
      },
    ],
    auditLog: [
      {
        id: "RBAC-001",
        timestamp: "2026-12-22 14:10 UTC",
        actor: "Andre Hippolyte (ministry_admin · MFA)",
        action: "GRANT_ROLE",
        target: "Nadia Joseph → Fisher / Sea Moss Producer",
        result: "AUTHORIZED",
      },
      {
        id: "RBAC-002",
        timestamp: "2026-12-22 13:45 UTC",
        actor: "Devon Charles (lender · MFA)",
        action: "SELF_PROMOTE_ATTEMPT",
        target: "Attempted ministry_admin escalation",
        result: "BLOCKED (AF-SEC-001)",
      },
    ],
  };
}

/**
 * Evaluates whether a given role can access a platform page under the current policy matrix.
 */
export function evaluateRolePageAccess(userMgmtState, roleId, pageIdx) {
  const normRole = normalizeRbacRoleId(roleId);
  const roleCfg = getRbacRoleConfig(normRole);
  const pageInfo = PAGE_METADATA_FOR_RBAC[pageIdx] || { name: `Workspace #${pageIdx}`, moduleKey: "dashboard" };

  // Dashboard (14), Public AskJACS AI (0), and Mobile PWA shell (21) are always entry-accessible
  if (pageIdx === 14 || pageIdx === 0 || pageIdx === 21) {
    return { allowed: true, level: "full", roleCfg, pageInfo };
  }

  if (userMgmtState && userMgmtState.enforceRoleAccess === false) {
    return { allowed: true, level: "unrestricted_preview", roleCfg, pageInfo };
  }

  const matrix = userMgmtState?.policyMatrix?.[normRole] || roleCfg.permissions;
  const level = matrix[pageInfo.moduleKey] || "none";
  const allowed = level !== "none";

  const requiredRoles = GFP_RBAC_ROLES.filter((r) => {
    const m = userMgmtState?.policyMatrix?.[r.id] || r.permissions;
    return (m[pageInfo.moduleKey] || "none") !== "none";
  }).map((r) => `${r.icon} ${r.shortLabel}`);

  return {
    allowed,
    level,
    roleCfg,
    pageInfo,
    requiredRoles,
  };
}

/**
 * Updates a user's role or status in the User Management directory with Last-Admin protection & Audit Logging.
 */
export function applyUserRoleUpdate(umState, { targetUid, newRole, newStatus, actorName = "Andre Hippolyte (Ministry Admin · MFA)" }) {
  const user = umState.users.find((u) => u.uid === targetUid);
  if (!user) {
    return { ok: false, code: "USER_NOT_FOUND", message: "User record not found." };
  }

  const nextRole = newRole ? normalizeRbacRoleId(newRole) : user.role;
  const nextStatus = newStatus || user.status;

  // Last active admin protection (mirrors server evaluateUserRoleAssignment)
  const activeAdmins = umState.users.filter((u) => u.status === "active" && u.role === "ministry_admin");
  const removingLastAdmin =
    user.role === "ministry_admin" &&
    user.status === "active" &&
    (nextRole !== "ministry_admin" || nextStatus !== "active") &&
    activeAdmins.length <= 1;

  if (removingLastAdmin) {
    umState.auditLog.unshift({
      id: `RBAC-${String(umState.auditLog.length + 1).padStart(3, "0")}`,
      timestamp: new Date().toISOString().slice(0, 16).replace("T", " ") + " UTC",
      actor: actorName,
      action: "DEMOTE_OR_SUSPEND_BLOCKED",
      target: `${user.name} (Last Active Admin)`,
      result: "BLOCKED (LAST_ADMIN_PROTECTED)",
    });
    return {
      ok: false,
      code: "LAST_ADMIN_PROTECTED",
      message: "Cannot demote or suspend the last active System / Ministry Administrator.",
    };
  }

  const prevRole = user.role;
  const prevStatus = user.status;
  user.role = nextRole;
  user.status = nextStatus;
  user.lastActive = "Updated just now";
  const nextRoleCfg = getRbacRoleConfig(nextRole);

  umState.auditLog.unshift({
    id: `RBAC-${String(umState.auditLog.length + 1).padStart(3, "0")}`,
    timestamp: new Date().toISOString().slice(0, 16).replace("T", " ") + " UTC",
    actor: actorName,
    action: prevRole !== nextRole ? "ROLE_GRANTED" : "STATUS_CHANGED",
    target: `${user.name}: ${prevRole} (${prevStatus}) → ${nextRole} (${nextStatus})`,
    result: "AUTHORIZED",
  });

  return {
    ok: true,
    code: "ROLE_UPDATED",
    message: `Updated ${user.name} to ${nextRoleCfg.icon} ${nextRoleCfg.label} (${nextStatus.toUpperCase()}). Access updated immediately.`,
  };
}

/**
 * Provisions a new user with an explicitly granted role and writes an RBAC audit record.
 */
export function provisionManagedUser(umState, { name, email, role, territory = "Saint Lucia", tenantId = "slu-pilot-org", mfaVerified = false }) {
  const cleanName = String(name || "").trim();
  const cleanEmail = String(email || "").trim().toLowerCase();
  if (!cleanName || !cleanEmail.includes("@")) {
    return { ok: false, code: "INVALID_INPUT", message: "Enter a valid full name and email address." };
  }
  if (umState.users.some((u) => u.email.toLowerCase() === cleanEmail)) {
    return { ok: false, code: "DUPLICATE_EMAIL", message: `A user with email ${cleanEmail} already exists.` };
  }
  const normRole = normalizeRbacRoleId(role);
  const roleCfg = getRbacRoleConfig(normRole);
  const uid = `USR-SLU-${String(umState.users.length + 1).padStart(3, "0")}`;

  const created = {
    uid,
    name: cleanName,
    email: cleanEmail,
    role: normRole,
    tenantId: String(tenantId || "slu-pilot-org").trim(),
    territory: String(territory || "Saint Lucia").trim(),
    status: "active",
    mfaVerified: Boolean(mfaVerified),
    lastActive: "Provisioned just now",
  };
  umState.users.unshift(created);
  umState.auditLog.unshift({
    id: `RBAC-${String(umState.auditLog.length + 1).padStart(3, "0")}`,
    timestamp: new Date().toISOString().slice(0, 16).replace("T", " ") + " UTC",
    actor: "Andre Hippolyte (Ministry Admin · MFA)",
    action: "PROVISION_USER",
    target: `${cleanName} (${cleanEmail}) → ${roleCfg.shortLabel}`,
    result: "AUTHORIZED",
  });

  return {
    ok: true,
    user: created,
    message: `Provisioned ${cleanName} (${uid}) with ${roleCfg.icon} ${roleCfg.label} access.`,
  };
}

/**
 * Toggles a module permission level for a role in the RBAC Policy Matrix (non-admins can never be granted admin_users).
 */
export function cycleRoleModulePermission(umState, roleId, moduleKey) {
  const normRole = normalizeRbacRoleId(roleId);
  if (moduleKey === "admin_users" && normRole !== "ministry_admin" && normRole !== "auditor") {
    umState.auditLog.unshift({
      id: `RBAC-${String(umState.auditLog.length + 1).padStart(3, "0")}`,
      timestamp: new Date().toISOString().slice(0, 16).replace("T", " ") + " UTC",
      actor: "RBAC Policy Guard (AF-SEC-001)",
      action: "POLICY_ESCALATION_BLOCKED",
      target: `Blocked granting User Management to role '${normRole}'`,
      result: "BLOCKED (PRIVILEGE_GUARD)",
    });
    return {
      ok: false,
      message: "Security Guard (AF-SEC-001): Non-administrative roles cannot be granted User Management & Admin privileges.",
    };
  }
  if (normRole === "ministry_admin" && moduleKey === "admin_users") {
    return { ok: false, message: "System Administrators must retain User Management access to prevent lockout." };
  }

  const order = ["none", "read", "scoped", "full"];
  const cur = umState.policyMatrix?.[normRole]?.[moduleKey] || "none";
  const next = order[(order.indexOf(cur) + 1) % order.length];
  umState.policyMatrix[normRole][moduleKey] = next;

  umState.auditLog.unshift({
    id: `RBAC-${String(umState.auditLog.length + 1).padStart(3, "0")}`,
    timestamp: new Date().toISOString().slice(0, 16).replace("T", " ") + " UTC",
    actor: "Andre Hippolyte (Ministry Admin · MFA)",
    action: "POLICY_UPDATED",
    target: `${normRole}.${moduleKey}: ${cur.toUpperCase()} → ${next.toUpperCase()}`,
    result: "AUTHORIZED",
  });

  return {
    ok: true,
    nextLevel: next,
    message: `Updated ${getRbacRoleConfig(normRole).shortLabel} access for ${moduleKey} to ${next.toUpperCase()}.`,
  };
}

/**
 * Renders the Access Restricted Gate when a user's active role does not have permission for a workspace.
 */
export function renderRoleAccessDeniedScreen(accessResult, ctx = {}) {
  const { roleCfg, pageInfo, requiredRoles = [] } = accessResult;
  const isAuth = Boolean(ctx.isAuthenticated);
  const quickTargetRole = pageInfo.moduleKey === "loans_cu" ? "lender" : pageInfo.moduleKey === "admin_users" ? "ministry_admin" : "ministry_admin";
  const quickTargetLabel = quickTargetRole === "lender" ? "🏦 Loan Officer" : "🏛️ System Admin";

  return `
    <section class="surface-card" role="alert" style="max-width:740px;margin:24px auto;padding:26px;border:2px solid #D97706;background:linear-gradient(180deg,#FFFBEB 0%,#FFFFFF 100%);">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
        <span style="font-size:34px;line-height:1;" aria-hidden="true">🔒</span>
        <div>
          <span class="pill" style="background:#92400E;color:#fff;border-color:#92400E;font-size:11px;">ROLE-BASED ACCESS CONTROL (RBAC)</span>
          <h2 style="margin:5px 0 0;color:#78350F;">Access Restricted for Current Role</h2>
        </div>
      </div>

      <p style="font-size:14px;color:#451A03;margin:8px 0 14px;line-height:1.55;">
        Your active role <strong>${roleCfg.icon} ${esc(roleCfg.label)}</strong> does not have permission to access <strong>${esc(pageInfo.name)}</strong>.
        Access across <strong>GFP-Grow, Finance Prosper</strong> is granted strictly according to your assigned role and verified server credentials (<code>AF-SEC-001</code>).
      </p>

      <div style="padding:12px 14px;border-radius:12px;background:#FEF3C7;border:1px solid #FCD34D;margin-bottom:16px;font-size:13px;color:#78350F;">
        <strong>Authorized Role(s) for ${esc(pageInfo.name)}:</strong><br>
        ${requiredRoles.length ? requiredRoles.map((r) => `<span class="pill" style="margin:4px 4px 0 0;background:#fff;">${esc(r)}</span>`).join("") : "🏛️ System / Ministry Administrator"}
      </div>

      <div class="row" style="gap:10px;flex-wrap:wrap;">
        <button type="button" class="go" onclick="__AF.go(14)">← Return to My Dashboard</button>
        <button type="button" class="ghost" onclick="__AF.go(0)">✦ Open Public AskJACS AI</button>
        ${
          !isAuth
            ? `<button type="button" class="ghost" style="border-color:#0E4D64;color:#0E4D64;font-weight:800;" onclick="__AF.umDemoSwitchRole('${quickTargetRole}', ${ctx.requestedPage ?? 13})">🧪 Demo Sandbox: Preview as ${quickTargetLabel} →</button>`
            : `<button type="button" class="ghost" onclick="__AF.openContactOrRequestAccess()">📩 Request Role Upgrade from Admin</button>`
        }
      </div>
      ${
        !isAuth
          ? `<small style="display:block;margin-top:12px;color:#78350F;"><strong>Demo Notice:</strong> Role switching is enabled only in the isolated fictional sandbox. In live production, roles are granted exclusively by MFA-verified Administrators via the server-side <code>manageUserRoleAccess</code> Cloud Function.</small>`
          : ""
      }
    </section>
  `;
}

/**
 * Renders the Complete User Management & Role-Based Access Control (RBAC) Studio inside Administration (Page 13)
 */
export function renderUserManagementStudio(umState, ctx = {}) {
  const st = umState || createUserManagementState();
  const activeRoleId = normalizeRbacRoleId(ctx.activeRole || "ministry_admin");
  const q = (st.searchQuery || "").trim().toLowerCase();
  const rf = st.roleFilter || "all";

  const filteredUsers = st.users.filter((u) => {
    if (rf !== "all" && u.role !== rf) return false;
    if (!q) return true;
    return `${u.uid} ${u.name} ${u.email} ${u.role} ${u.tenantId} ${u.territory}`.toLowerCase().includes(q);
  });

  const activeCount = st.users.filter((u) => u.status === "active").length;
  const pendingCount = st.users.filter((u) => u.status === "pending").length;
  const mfaCount = st.users.filter((u) => u.mfaVerified).length;

  const permBadge = (lvl) => {
    if (lvl === "full") return `<span style="padding:3px 7px;border-radius:999px;font-size:10.5px;font-weight:800;background:#DCFCE7;color:#166534;">Full R/W</span>`;
    if (lvl === "scoped") return `<span style="padding:3px 7px;border-radius:999px;font-size:10.5px;font-weight:800;background:#E0F2FE;color:#075985;">Scoped</span>`;
    if (lvl === "read") return `<span style="padding:3px 7px;border-radius:999px;font-size:10.5px;font-weight:800;background:#FEF9C3;color:#854D0E;">Read</span>`;
    return `<span style="padding:3px 7px;border-radius:999px;font-size:10.5px;font-weight:800;background:#FEE2E2;color:#991B1B;">🔒 Blocked</span>`;
  };

  return `
    <div style="display:grid;gap:14px;">
      <!-- RBAC Enforcement Status & KPI Bar -->
      <section class="surface-card" style="padding:16px;border:1px solid #C5DFDA;background:linear-gradient(135deg,#F2FAF7 0%,#F7FBFD 100%);">
        <div class="row between" style="align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:12px;">
          <div>
            <b class="tag" style="margin-bottom:4px">Server-Enforced RBAC · AF-SEC-001 · manageUserRoleAccess Cloud Function</b>
            <h3 style="margin:0;color:#103D30;">👥 User Management &amp; Role-Based Access Control (9 Roles · 12 Module Scopes)</h3>
            <small style="color:#355260;">Access across Desktop &amp; Mobile PWA is granted strictly by assigned role. Server rules block client-side self-promotion and enforce cryptographic MFA for privileged roles.</small>
          </div>
          <div class="row" style="gap:8px;flex-wrap:wrap;">
            <button type="button" class="${st.enforceRoleAccess ? "go" : "ghost"}" onclick="__AF.umToggleEnforcement()">
              ${st.enforceRoleAccess ? "🔒 Role Access Enforcement: ON" : "🔓 Role Access Enforcement: OFF"}
            </button>
            <button type="button" class="ghost" onclick="__AF.umSetActiveRole('ministry_admin')">🏛️ Active Role: ${esc(getRbacRoleConfig(activeRoleId).shortLabel)}</button>
          </div>
        </div>

        <div class="kpi-grid">
          <div class="kpi-tile"><small>Managed Users (Demo)</small><div class="num">${st.users.length}</div></div>
          <div class="kpi-tile highlight"><small>Active / Pending</small><div class="num">${activeCount} / ${pendingCount}</div></div>
          <div class="kpi-tile"><small>MFA-Verified Accounts</small><div class="num">${mfaCount}</div></div>
          <div class="kpi-tile"><small>RBAC Audit Events</small><div class="num">${st.auditLog.length}</div></div>
        </div>
      </section>

      ${
        st.statusBanner
          ? `<div class="banner info" role="status"><div>✅ ${esc(st.statusBanner)}</div></div>`
          : ""
      }
      ${
        st.errorBanner
          ? `<div class="banner warn" role="alert"><div>🛡️ ${esc(st.errorBanner)}</div></div>`
          : ""
      }

      <!-- Provision New User & User Directory -->
      <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:14px;">
        <section class="surface-card" style="padding:16px;grid-column:span 2;">
          <div class="row between" style="gap:10px;flex-wrap:wrap;margin-bottom:10px;">
            <h3 style="margin:0;color:#103D30;">📋 User Directory &amp; Live Role Grants (${filteredUsers.length})</h3>
            <div class="row" style="gap:6px;flex-wrap:wrap;">
              <input type="search" aria-label="Search users" placeholder="Search name, email, tenant…" value="${esc(st.searchQuery)}" oninput="__AF.umSetSearch(this.value)" style="min-width:190px;padding:7px 10px;" />
              <select aria-label="Filter by role" onchange="__AF.umSetRoleFilter(this.value)" style="padding:7px 10px;">
                <option value="all" ${rf === "all" ? "selected" : ""}>All 9 Roles</option>
                ${GFP_RBAC_ROLES.map((r) => `<option value="${r.id}" ${rf === r.id ? "selected" : ""}>${r.icon} ${esc(r.shortLabel)}</option>`).join("")}
              </select>
            </div>
          </div>

          <div style="overflow-x:auto;">
            <table class="af-stmt-table" style="width:100%;font-size:12.5px;">
              <thead>
                <tr>
                  <th>User &amp; Tenant</th>
                  <th>Assigned Role (Live Grant)</th>
                  <th>MFA / Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                ${filteredUsers
                  .map((u) => {
                    const rCfg = getRbacRoleConfig(u.role);
                    const isTesting = st.activeTestUserId === u.uid;
                    return `<tr style="${isTesting ? "background:#EEF8F3;" : ""}">
                      <td>
                        <strong>${esc(u.name)}</strong> <code style="font-size:10.5px;">${esc(u.uid)}</code><br>
                        <small style="color:var(--muted);">${esc(u.email)} · ${esc(u.tenantId)} · ${esc(u.territory)}</small>
                      </td>
                      <td>
                        <select aria-label="Change role for ${esc(u.name)}" onchange="__AF.umChangeUserRole('${esc(u.uid)}', this.value)" style="padding:5px 8px;font-size:12px;max-width:210px;">
                          ${GFP_RBAC_ROLES.map(
                            (r) => `<option value="${r.id}" ${u.role === r.id ? "selected" : ""}>${r.icon} ${esc(r.shortLabel)}</option>`
                          ).join("")}
                        </select>
                        <small style="display:block;color:#355260;margin-top:2px;">${esc(rCfg.dataScope)}</small>
                      </td>
                      <td>
                        <span class="af-status-chip ${u.status === "active" ? "verified" : u.status === "pending" ? "pending" : "alert"}">${esc(u.status.toUpperCase())}</span>
                        <small style="display:block;margin-top:3px;">${u.mfaVerified ? "🔐 MFA Verified" : rCfg.mfaRequired ? "⚠️ MFA Req." : "Standard Auth"}</small>
                      </td>
                      <td>
                        <div class="row" style="gap:5px;flex-wrap:wrap;">
                          <button type="button" class="${isTesting ? "go" : "ghost"}" style="padding:4px 8px;font-size:11px;" title="Simulate platform access as this user's granted role" onclick="__AF.umTestAsUser('${esc(u.uid)}')">👁️ Test Access</button>
                          ${
                            u.status === "pending"
                              ? `<button type="button" class="go" style="padding:4px 8px;font-size:11px;" onclick="__AF.umChangeUserStatus('${esc(u.uid)}', 'active')">✓ Approve</button>`
                              : u.status === "active"
                                ? `<button type="button" class="ghost" style="padding:4px 8px;font-size:11px;color:#991B1B;" onclick="__AF.umChangeUserStatus('${esc(u.uid)}', 'suspended')">Suspend</button>`
                                : `<button type="button" class="go" style="padding:4px 8px;font-size:11px;" onclick="__AF.umChangeUserStatus('${esc(u.uid)}', 'active')">Reactivate</button>`
                          }
                        </div>
                      </td>
                    </tr>`;
                  })
                  .join("")}
              </tbody>
            </table>
          </div>
        </section>

        <section class="surface-card" style="padding:16px;">
          <b class="tag">Admin Provisioning</b>
          <h3 style="margin:4px 0 8px;color:#0E4D64;">+ Provision User &amp; Grant Role</h3>
          <p style="font-size:12.5px;color:var(--muted);margin:0 0 10px;">Creates a scoped user membership and assigns exact role permissions (audited automatically).</p>
          <div style="display:grid;gap:8px;">
            <label style="font-size:12px;font-weight:700;">Full Name
              <input id="umNewName" type="text" placeholder="e.g. Carla Jn-Pierre" style="width:100%;margin-top:3px;" />
            </label>
            <label style="font-size:12px;font-weight:700;">Email Address
              <input id="umNewEmail" type="email" placeholder="c.jnpierre@ministry.lc" style="width:100%;margin-top:3px;" />
            </label>
            <label style="font-size:12px;font-weight:700;">Grant Role (Determines Platform Access)
              <select id="umNewRole" style="width:100%;margin-top:3px;">
                ${GFP_RBAC_ROLES.map((r) => `<option value="${r.id}">${r.icon} ${esc(r.label)}</option>`).join("")}
              </select>
            </label>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
              <label style="font-size:12px;font-weight:700;">Organization / Tenant
                <input id="umNewTenant" type="text" value="slu-national-oecs" style="width:100%;margin-top:3px;" />
              </label>
              <label style="font-size:12px;font-weight:700;">Territory
                <input id="umNewTerritory" type="text" value="Saint Lucia" style="width:100%;margin-top:3px;" />
              </label>
            </div>
            <label style="display:flex;align-items:center;gap:7px;font-size:12px;font-weight:700;">
              <input id="umNewMfa" type="checkbox" style="width:16px;height:16px;" /> Require MFA Verification on Sign-In
            </label>
            <button type="button" class="go" style="margin-top:4px;" onclick="__AF.umProvisionUser()">✅ Provision User &amp; Grant Access</button>
          </div>
        </section>
      </div>

      <!-- Interactive Role-Based Module Access Matrix (9 Roles × 12 Modules) -->
      <section class="surface-card" style="padding:16px;">
        <div class="row between" style="gap:10px;flex-wrap:wrap;margin-bottom:8px;">
          <div>
            <b class="tag">Interactive Tenant Access Policy Matrix</b>
            <h3 style="margin:4px 0 2px;color:#103D30;">🔐 Role-to-Module Access Permissions (Click Any Cell to Cycle Policy)</h3>
            <small style="color:var(--muted);">Controls which modules each role can open on Desktop &amp; Mobile PWA. Non-admins are hard-blocked from User Management (AF-SEC-001).</small>
          </div>
        </div>
        <div style="overflow-x:auto;">
          <table class="af-stmt-table" style="width:100%;font-size:11.5px;">
            <thead>
              <tr>
                <th style="min-width:155px;">Role</th>
                ${GFP_RBAC_MODULE_COLUMNS.map((c) => `<th style="text-align:center;">${esc(c.label)}</th>`).join("")}
              </tr>
            </thead>
            <tbody>
              ${GFP_RBAC_ROLES.map((r) => {
                const perms = st.policyMatrix[r.id] || r.permissions;
                return `<tr>
                  <td><strong>${r.icon} ${esc(r.shortLabel)}</strong><br><small style="color:var(--muted);">${r.mfaRequired ? "MFA Req." : "Standard"}</small></td>
                  ${GFP_RBAC_MODULE_COLUMNS.map((col) => {
                    const lvl = perms[col.id] || "none";
                    return `<td style="text-align:center;">
                      <button type="button" style="border:none;background:transparent;padding:2px;cursor:pointer;" title="Click to toggle ${esc(r.shortLabel)} access for ${esc(col.label)}" onclick="__AF.umCyclePermission('${r.id}', '${col.id}')">${permBadge(lvl)}</button>
                    </td>`;
                  }).join("")}
                </tr>`;
              }).join("")}
            </tbody>
          </table>
        </div>
      </section>

      <!-- Immutable RBAC Audit Trail -->
      <section class="surface-card" style="padding:16px;">
        <b class="tag">Tamper-Evident Security Trail</b>
        <h3 style="margin:4px 0 8px;color:#0E4D64;">📜 Recent RBAC Role Grants, Policy Changes &amp; Blocked Escalations (${st.auditLog.length})</h3>
        <div style="overflow-x:auto;">
          <table class="af-stmt-table" style="width:100%;font-size:12px;">
            <thead><tr><th>Audit ID</th><th>Timestamp</th><th>Actor</th><th>Action</th><th>Target / Detail</th><th>Result</th></tr></thead>
            <tbody>
              ${st.auditLog
                .slice(0, 10)
                .map(
                  (a) => `<tr>
                    <td><code>${esc(a.id)}</code></td>
                    <td style="white-space:nowrap;">${esc(a.timestamp)}</td>
                    <td>${esc(a.actor)}</td>
                    <td><code>${esc(a.action)}</code></td>
                    <td>${esc(a.target)}</td>
                    <td><span class="af-status-chip ${String(a.result).startsWith("BLOCKED") ? "alert" : "verified"}">${esc(a.result)}</span></td>
                  </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  `;
}
