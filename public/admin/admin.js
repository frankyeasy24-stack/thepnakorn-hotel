/* =====================================================================
 * THEPNAKORN PMS — MAIN APPLICATION SHELL & ROUTER
 * ===================================================================== */
import {
  $, $$, esc, ico, api, store, isOwner, isAdmin, t,
  allBookings, sortedRooms, loadAllData, toast, statusChip, thDate,
} from "./core.js";
import {
  renderDashboard, renderBookings, renderCalendar, renderAvailability,
  renderRoomsBoard, renderCheckinCheckout, renderGuests,
  openBookingDrawer, openManualBookingModal,
} from "./pages-ops.js";
import {
  renderEvents, renderReports, renderRoomTypes, renderGallery,
  renderHotelInfo, renderPromotions, renderIntegrations,
  renderUsers, renderLogs, renderAccount, renderSettings,
} from "./pages-manage.js";

const NAV_GROUPS = [
  {
    id: "overview", th: "ภาพรวม", en: "Overview",
    items: [
      { path: "/admin/dashboard", ico: "dashboard", th: "Dashboard", en: "Dashboard" },
    ],
  },
  {
    id: "hotel", th: "การบริหารโรงแรม", en: "Hotel Operations",
    items: [
      { path: "/admin/bookings", ico: "bookings", th: "การจองและคำขอ", en: "Bookings & Inquiries", badge: "pending" },
      { path: "/admin/calendar", ico: "calendar", th: "ปฏิทินการจอง", en: "Booking Calendar" },
      { path: "/admin/availability", ico: "grid", th: "ห้องว่าง", en: "Room Availability" },
      { path: "/admin/rooms-board", ico: "bed", th: "จัดการห้องรายหมายเลข", en: "Room Board" },
      { path: "/admin/checkin-checkout", ico: "door", th: "Check-in / Check-out", en: "Check-in / Check-out" },
      { path: "/admin/guests", ico: "users", th: "ข้อมูลผู้เข้าพัก", en: "Guests" },
    ],
  },
  {
    id: "events", th: "งานประชุมและจัดเลี้ยง", en: "Events & Banquets",
    items: [
      { path: "/admin/conventions", ico: "briefcase", th: "จัดการงานประชุม", en: "Conventions" },
      { path: "/admin/banquets", ico: "sparkles", th: "จัดการงานจัดเลี้ยง", en: "Banquets" },
      { path: "/admin/event-calendar", ico: "calendar", th: "ปฏิทินกิจกรรม", en: "Event Calendar" },
    ],
  },
  {
    id: "finance", th: "การเงินและรายงาน", en: "Finance & Reports",
    items: [
      { path: "/admin/reports/revenue", ico: "chart", th: "รายงานรายได้", en: "Revenue Report" },
      { path: "/admin/reports/bookings", ico: "barChart", th: "สถิติการจอง", en: "Booking Stats" },
      { path: "/admin/reports/occupancy", ico: "pieChart", th: "รายงานการเข้าพัก", en: "Occupancy Report" },
      { path: "/admin/payments", ico: "creditCard", th: "การชำระเงิน", en: "Payments" },
    ],
  },
  {
    id: "website", th: "จัดการเว็บไซต์", en: "Website CMS",
    items: [
      { path: "/admin/room-types", ico: "bed", th: "ห้องพักและราคา", en: "Rooms & Pricing" },
      { path: "/admin/gallery", ico: "image", th: "รูปภาพ", en: "Gallery" },
      { path: "/admin/hotel-info", ico: "building", th: "ข้อมูลโรงแรม", en: "Hotel Info" },
      { path: "/admin/promotions", ico: "tag", th: "โปรโมชั่น", en: "Promotions" },
    ],
  },
  {
    id: "system", th: "ตั้งค่าระบบ", en: "System",
    items: [
      { path: "/admin/integrations", ico: "plug", th: "เชื่อมต่อ API และการชำระเงิน", en: "API & Payments", owner: true },
      { path: "/admin/users", ico: "shield", th: "สิทธิ์ผู้ใช้งาน", en: "User Permissions", owner: true },
      { path: "/admin/logs", ico: "history", th: "ประวัติการดำเนินงาน", en: "Activity Logs", owner: true },
      { path: "/admin/account", ico: "user", th: "บัญชีของฉัน", en: "My Account" },
      { path: "/admin/settings", ico: "settings", th: "ตั้งค่าระบบ", en: "Settings" },
    ],
  },
];

const collapsedGroups = new Set(JSON.parse(localStorage.getItem("tpn_admin_grp_closed") || "[]"));
let mobileDrawerOpen = false;
let activePop = "";

function normalizeRoute(p) {
  const clean = (p || "/admin/dashboard").replace(/\/+$/, "");
  if (clean === "/admin" || clean === "") return "/admin/dashboard";
  return clean;
}

function toggleTheme() {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  if (isDark) {
    document.documentElement.removeAttribute("data-theme");
    localStorage.setItem("tpn_admin_theme", "light");
    localStorage.setItem("tpn_admin_dark", "0");
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
    localStorage.setItem("tpn_admin_theme", "dark");
    localStorage.setItem("tpn_admin_dark", "1");
  }
  renderApp();
}

function toggleLang() {
  store.lang = store.lang === "th" ? "en" : "th";
  localStorage.setItem("tpn_admin_lang", store.lang);
  renderApp();
}

function navigate(path) {
  const target = normalizeRoute(path);
  store.route = target;
  mobileDrawerOpen = false;
  activePop = "";
  if (location.pathname !== target) history.pushState({}, "", target);
  renderApp();
  window.scrollTo({ top: 0, behavior: "instant" });
}

/* ---------- Auth / First-time Setup Screen ---------- */
function renderAuth() {
  const setup = store.setupNeeded;
  $("#app").innerHTML = `
    <div class="auth-screen">
      <form class="auth-card" id="authForm">
        <div class="auth-brand">
          <img src="/assets/logo.png" alt="Thepnakorn Hotel">
          <div>
            <h1>Thepnakorn Hotel PMS</h1>
            <p>${setup ? t("ตั้งค่าบัญชีเจ้าของระบบครั้งแรก", "Initial Owner Setup") : t("เข้าสู่ระบบบริหารโรงแรมเทพนคร", "Enterprise Hotel Management Sign In")}</p>
          </div>
        </div>
        <div class="form-grid" style="grid-template-columns:1fr">
          ${setup ? `
            <div class="field"><label>Setup Token (SETUP_TOKEN)</label><input id="lgToken" required autocomplete="off"></div>
            <div class="field"><label>${t("ชื่อ-นามสกุล", "Full Name")}</label><input id="lgName" required autocomplete="name"></div>` : ""}
          <div class="field"><label>${t("อีเมลผู้ดูแล", "Admin Email")}</label><input type="email" id="lgEmail" required autocomplete="username" placeholder="admin@thepnakorn.com"></div>
          <div class="field"><label>${t("รหัสผ่าน", "Password")}</label><input type="password" id="lgPw" required minlength="${setup ? 8 : 1}" autocomplete="${setup ? "new-password" : "current-password"}"></div>
          <p class="field-err" id="lgErr" hidden></p>
          <button class="btn btn-primary" type="submit" id="lgSubmit" style="width:100%;height:42px">${setup ? t("สร้างบัญชีเจ้าของ", "Create Owner Account") : t("เข้าสู่ระบบ", "Sign In")}</button>
          <div style="text-align:center;margin-top:6px"><a href="/" style="font-size:13px;color:var(--text-muted)">← ${t("กลับหน้าเว็บไซต์หลัก", "Back to Public Website")}</a></div>
        </div>
      </form>
    </div>`;

  $("#authForm").onsubmit = async (e) => {
    e.preventDefault();
    const btn = $("#lgSubmit"), err = $("#lgErr");
    btn.disabled = true; err.hidden = true;
    try {
      if (setup) {
        await api("setup", { method: "POST", body: { token: $("#lgToken").value.trim(), name: $("#lgName").value.trim(), email: $("#lgEmail").value.trim(), password: $("#lgPw").value } });
      } else {
        await api("login", { method: "POST", body: { email: $("#lgEmail").value.trim(), password: $("#lgPw").value } });
      }
      await boot();
    } catch (ex) {
      err.textContent = ex.message || t("เข้าสู่ระบบไม่สำเร็จ", "Authentication failed");
      err.hidden = false;
      btn.disabled = false;
    }
  };
}

/* ---------- Find Active Route Metadata ---------- */
function currentNavMeta() {
  for (const g of NAV_GROUPS) {
    for (const item of g.items) {
      if (item.path === store.route) return { group: g, item };
    }
  }
  return { group: NAV_GROUPS[0], item: NAV_GROUPS[0].items[0] };
}

/* ---------- Main App Shell Render ---------- */
function renderApp() {
  if (!isAdmin()) return renderAuth();

  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  const bookings = allBookings();
  const pendingCount = bookings.filter((b) => b.status === "new" || b.status === "waiting").length;
  const meta = currentNavMeta();
  const me = store.user || {};
  const initials = (me.name || me.email || "A").slice(0, 2).toUpperCase();

  $("#app").innerHTML = `
    <div class="shell">
      <div class="sb-backdrop ${mobileDrawerOpen ? "open" : ""}" id="sbBackdrop"></div>
      <aside class="sidebar ${mobileDrawerOpen ? "mobile-open" : ""}" id="sidebar">
        <div class="sb-head">
          <div class="sb-logo"><img src="/assets/logo.png" alt="Logo"></div>
          <div class="sb-title"><b>Thepnakorn Hotel</b><span>Enterprise PMS</span></div>
        </div>
        <nav class="sb-nav" aria-label="Admin Navigation">
          ${NAV_GROUPS.map((g) => {
            const visibleItems = g.items.filter((i) => !i.owner || isOwner());
            if (!visibleItems.length) return "";
            const isClosed = collapsedGroups.has(g.id);
            return `
              <div class="sb-group ${isClosed ? "closed" : ""}" data-grp="${g.id}">
                <button type="button" class="sb-group-btn" data-toggle-grp="${g.id}">
                  <span>${esc(t(g.th, g.en))}</span>
                  ${ico("chevDown", "chev")}
                </button>
                <div class="sb-items">
                  ${visibleItems.map((it) => `
                    <button type="button" class="sb-item ${store.route === it.path ? "active" : ""}" data-nav="${it.path}" data-tip="${esc(t(it.th, it.en))}">
                      ${ico(it.ico)}
                      <span class="lbl">${esc(t(it.th, it.en))}</span>
                      ${it.badge === "pending" && pendingCount ? `<span class="badge num">${pendingCount}</span>` : ""}
                    </button>`).join("")}
                </div>
              </div>`;
          }).join("")}
        </nav>
        <div class="sb-foot">
          <button type="button" class="sb-item" id="sbThemeBtn" data-tip="${t("สลับธีม", "Toggle Theme")}">${ico(isDark ? "sun" : "moon")}<span class="lbl">${isDark ? t("โหมดสว่าง", "Light Mode") : t("โหมดมืด", "Dark Mode")}</span></button>
          <a class="sb-item" href="/" data-tip="${t("กลับหน้าเว็บไซต์", "Public Website")}">${ico("external")}<span class="lbl">${t("กลับหน้าเว็บไซต์", "Public Website")}</span></a>
          <button type="button" class="sb-item" id="sbLogoutBtn" data-tip="${t("ออกจากระบบ", "Sign Out")}">${ico("logout")}<span class="lbl">${t("ออกจากระบบ", "Sign Out")}</span></button>
        </div>
      </aside>

      <div class="main-col">
        <header class="topbar">
          <div class="tb-left">
            <button type="button" class="icon-btn" id="sbToggle" aria-label="Toggle Sidebar">${ico("panelLeft")}</button>
            <div class="crumb">
              <span>${esc(t(meta.group.th, meta.group.en))}</span>
              <span class="sep">/</span>
              <b>${esc(t(meta.item.th, meta.item.en))}</b>
            </div>
          </div>

          <div class="tb-right">
            <div class="search-wrap">
              ${ico("search", "s-ico")}
              <input id="globalSearch" placeholder="${t("ค้นหาการจอง ห้องพัก เมนู…", "Search bookings, rooms, pages…")}" autocomplete="off">
              <div class="search-results" id="globalSearchRes" hidden></div>
            </div>

            <div class="pop-wrap">
              <button type="button" class="icon-btn" id="qaBtn" title="${t("ทางลัด", "Quick Actions")}">${ico("plus")}</button>
              ${activePop === "qa" ? `
                <div class="popover">
                  <div class="pop-head">${t("การดำเนินการด่วน", "Quick Actions")}</div>
                  <button class="pop-item" id="qaPopBk">${ico("bookings")} ${t("เพิ่มการจอง (Walk-in/โทร)", "New Walk-in Booking")}</button>
                  <button class="pop-item" data-nav="/admin/rooms-board">${ico("bed")} ${t("ดู Room Board", "Open Room Board")}</button>
                  <button class="pop-item" data-nav="/admin/calendar">${ico("calendar")} ${t("ดูปฏิทินการจอง", "Booking Timeline")}</button>
                  <button class="pop-item" data-nav="/admin/room-types">${ico("tag")} ${t("จัดการห้องพักและราคา", "Rooms & Pricing")}</button>
                </div>` : ""}
            </div>

            <div class="pop-wrap">
              <button type="button" class="icon-btn" id="notifBtn" title="${t("การแจ้งเตือน", "Notifications")}">
                ${ico("bell")}
                ${pendingCount ? `<span class="dot-cnt num">${pendingCount > 99 ? "99+" : pendingCount}</span>` : ""}
              </button>
              ${activePop === "notif" ? `
                <div class="popover wide">
                  <div class="pop-head"><span>${t("การแจ้งเตือนสำคัญ", "Notifications")}</span><span class="chip warn">${pendingCount}</span></div>
                  ${bookings.filter((b) => b.status === "new" || b.status === "waiting").slice(0, 6).map((b) => `
                    <button class="pop-item" data-notif-bk="${esc(b.id)}" style="justify-content:space-between">
                      <span><b>${esc(b.name)}</b><br><small style="color:var(--text-muted)">${esc(b.id)} · ${thDate(b.checkin)}</small></span>
                      ${statusChip(b.status)}
                    </button>`).join("") || `<div style="padding:16px;text-align:center;color:var(--text-muted);font-size:12.5px">${t("ไม่มีรายการรอดำเนินการ", "All caught up!")}</div>`}
                </div>` : ""}
            </div>

            <button type="button" class="lang-pill" id="tbLang">${store.lang === "th" ? "TH" : "EN"}</button>
            <button type="button" class="icon-btn" id="tbTheme" aria-label="Toggle Theme">${ico(isDark ? "sun" : "moon")}</button>

            <div class="pop-wrap">
              <button type="button" class="profile-btn" id="profBtn">
                <span class="avatar">${esc(initials)}</span>
                <span class="profile-meta"><b>${esc(me.name || "Admin")}</b><small>${me.role === "owner" ? "Owner" : "Admin"}</small></span>
              </button>
              ${activePop === "prof" ? `
                <div class="popover">
                  <div class="pop-head"><span>${esc(me.email || "")}</span></div>
                  <button class="pop-item" data-nav="/admin/account">${ico("user")} ${t("บัญชีของฉัน", "My Account")}</button>
                  <button class="pop-item" data-nav="/admin/settings">${ico("settings")} ${t("ตั้งค่าระบบ", "Settings")}</button>
                  <div class="pop-sep"></div>
                  <button class="pop-item danger" id="profLogout">${ico("logout")} ${t("ออกจากระบบ", "Sign Out")}</button>
                </div>` : ""}
            </div>
          </div>
        </header>

        <main class="content" id="pageContent"></main>
      </div>
    </div>`;

  // Bind Shell Controls
  $("#sbToggle").onclick = () => {
    if (window.innerWidth <= 1024) {
      mobileDrawerOpen = !mobileDrawerOpen;
      renderApp();
    } else {
      const collapsed = document.documentElement.classList.toggle("sb-collapsed");
      localStorage.setItem("tpn_admin_collapsed", collapsed ? "1" : "0");
    }
  };
  $("#sbBackdrop").onclick = () => { mobileDrawerOpen = false; renderApp(); };
  $$("[data-toggle-grp]").forEach((b) => b.onclick = () => {
    const id = b.dataset.toggleGrp;
    if (collapsedGroups.has(id)) collapsedGroups.delete(id); else collapsedGroups.add(id);
    localStorage.setItem("tpn_admin_grp_closed", JSON.stringify([...collapsedGroups]));
    b.closest(".sb-group").classList.toggle("closed");
  });
  $$("[data-nav]").forEach((b) => b.onclick = () => navigate(b.dataset.nav));
  $("#sbThemeBtn").onclick = toggleTheme;
  $("#tbTheme").onclick = toggleTheme;
  $("#tbLang").onclick = toggleLang;

  const doLogout = async () => {
    try { await api("logout", { method: "POST" }); } catch (_) {}
    store.user = null;
    renderAuth();
  };
  $("#sbLogoutBtn").onclick = doLogout;
  const pl = $("#profLogout"); if (pl) pl.onclick = doLogout;

  $("#qaBtn").onclick = (e) => { e.stopPropagation(); activePop = activePop === "qa" ? "" : "qa"; renderApp(); };
  $("#notifBtn").onclick = (e) => { e.stopPropagation(); activePop = activePop === "notif" ? "" : "notif"; renderApp(); };
  $("#profBtn").onclick = (e) => { e.stopPropagation(); activePop = activePop === "prof" ? "" : "prof"; renderApp(); };
  const qpb = $("#qaPopBk"); if (qpb) qpb.onclick = () => { activePop = ""; openManualBookingModal(() => renderPage()); };
  $$("[data-notif-bk]").forEach((b) => b.onclick = () => {
    activePop = "";
    const it = bookings.find((x) => x.id === b.dataset.notifBk);
    if (it) openBookingDrawer(it, () => renderPage());
  });

  // Global Debounced Search
  let sTimer;
  const gInp = $("#globalSearch"), gRes = $("#globalSearchRes");
  gInp.oninput = () => {
    clearTimeout(sTimer);
    sTimer = setTimeout(() => {
      const q = gInp.value.trim().toLowerCase();
      if (!q) { gRes.hidden = true; return; }
      const hits = [];
      bookings.filter((b) => `${b.id} ${b.name} ${b.phone} ${b.roomName}`.toLowerCase().includes(q)).slice(0, 5)
        .forEach((b) => hits.push({ type: "bk", id: b.id, title: `${b.id} · ${b.name}`, sub: `${b.roomName} · ${thDate(b.checkin)}`, badge: statusChip(b.status) }));
      sortedRooms().filter((r) => `${r.name} ${r.nameEn}`.toLowerCase().includes(q)).slice(0, 3)
        .forEach((r) => hits.push({ type: "nav", path: "/admin/room-types", title: r.name, sub: r.nameEn || "Room Type" }));
      NAV_GROUPS.flatMap((g) => g.items).filter((i) => (!i.owner || isOwner()) && `${i.th} ${i.en}`.toLowerCase().includes(q)).slice(0, 4)
        .forEach((i) => hits.push({ type: "nav", path: i.path, title: t(i.th, i.en), sub: t("เมนู", "Page") }));

      gRes.innerHTML = hits.length
        ? hits.map((h, idx) => `<button type="button" class="sr-item" data-sr="${idx}"><div><b>${esc(h.title)}</b><small>${esc(h.sub)}</small></div>${h.badge || ""}</button>`).join("")
        : `<div style="padding:12px;text-align:center;color:var(--text-muted);font-size:12.5px">${t("ไม่พบผลลัพธ์", "No results")}</div>`;
      gRes.hidden = false;
      $$("[data-sr]", gRes).forEach((btn) => btn.onclick = () => {
        const h = hits[+btn.dataset.sr];
        gRes.hidden = true; gInp.value = "";
        if (h.type === "nav") navigate(h.path);
        else { const it = bookings.find((x) => x.id === h.id); if (it) openBookingDrawer(it, () => renderPage()); }
      });
    }, 180);
  };

  renderPage();
}

function renderPage() {
  const el = $("#pageContent");
  if (!el) return;
  switch (store.route) {
    case "/admin/dashboard": return renderDashboard(el, navigate);
    case "/admin/bookings": return renderBookings(el);
    case "/admin/calendar": return renderCalendar(el);
    case "/admin/availability": return renderAvailability(el);
    case "/admin/rooms-board": return renderRoomsBoard(el);
    case "/admin/checkin-checkout": return renderCheckinCheckout(el);
    case "/admin/guests": return renderGuests(el);
    case "/admin/conventions": return renderEvents(el, "conventions");
    case "/admin/banquets": return renderEvents(el, "banquets");
    case "/admin/event-calendar": return renderEvents(el, "calendar");
    case "/admin/reports/revenue": return renderReports(el, "revenue");
    case "/admin/reports/bookings": return renderReports(el, "bookings");
    case "/admin/reports/occupancy": return renderReports(el, "occupancy");
    case "/admin/payments": return renderReports(el, "payments");
    case "/admin/room-types": return renderRoomTypes(el);
    case "/admin/gallery": return renderGallery(el);
    case "/admin/hotel-info": return renderHotelInfo(el);
    case "/admin/promotions": return renderPromotions(el);
    case "/admin/integrations": return renderIntegrations(el);
    case "/admin/users": return renderUsers(el);
    case "/admin/logs": return renderLogs(el);
    case "/admin/account": return renderAccount(el);
    case "/admin/settings": return renderSettings(el, toggleTheme, toggleLang);
    default: return renderDashboard(el, navigate);
  }
}

document.addEventListener("click", (e) => {
  if (activePop && !e.target.closest(".pop-wrap")) { activePop = ""; renderApp(); }
  const gRes = $("#globalSearchRes");
  if (gRes && !gRes.hidden && !e.target.closest(".search-wrap")) gRes.hidden = true;
});

window.addEventListener("popstate", () => {
  store.route = normalizeRoute(location.pathname);
  renderApp();
});

async function boot() {
  store.route = normalizeRoute(location.pathname);
  try {
    const me = await api("me");
    store.user = me.user || null;
    store.setupNeeded = !!me.setupNeeded;
    if (isAdmin()) await loadAllData();
    store.loading = false;
    renderApp();
  } catch (err) {
    $("#app").innerHTML = `<div class="auth-screen"><div class="auth-card"><h2>${t("ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์", "Connection Error")}</h2><p style="color:var(--text-muted)">${esc(err.message)}</p><button class="btn btn-primary" onclick="location.reload()">${t("ลองใหม่", "Retry")}</button></div></div>`;
  }
}

boot();
