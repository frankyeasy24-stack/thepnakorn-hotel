/* =====================================================================
 * THEPNAKORN PMS — CORE MODULE (API, Store, i18n, Icons, Charts, Modals)
 * ===================================================================== */

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

export const esc = (v) =>
  String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export const baht = (n) => Number(n || 0).toLocaleString("th-TH");
export const isoToday = () => new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10);
export const addDays = (s, n) => {
  const d = new Date(s + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};
export const nightsOf = (a, b) =>
  a && b ? Math.round((Date.parse(b + "T00:00:00Z") - Date.parse(a + "T00:00:00Z")) / 864e5) : 0;

export const thDate = (s) => {
  if (!s || !/^\d{4}-\d{2}-\d{2}/.test(s)) return "–";
  const d = new Date(s.slice(0, 10) + "T00:00:00");
  return d.toLocaleDateString(store.lang === "en" ? "en-GB" : "th-TH", { day: "numeric", month: "short", year: "2-digit" });
};
export const thDateTime = (s) => {
  if (!s) return "–";
  const d = new Date(s);
  if (isNaN(d.getTime())) return String(s);
  return d.toLocaleString(store.lang === "en" ? "en-GB" : "th-TH", { dateStyle: "short", timeStyle: "short" });
};

export const photoUrl = (id) => (id ? `/_blob/${encodeURIComponent(id)}` : "");

/* ---------- Crisp Lucide-style Inline SVG Icons ---------- */
const ICONS = {
  menu: '<line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/>',
  panelLeft: '<rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="3" x2="9" y2="21"/>',
  dashboard: '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
  bookings: '<path d="M8 2v4"/><path d="M16 2v4"/><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M3 10h18"/><path d="m9 16 2 2 4-4"/>',
  calendar: '<path d="M8 2v4"/><path d="M16 2v4"/><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M3 10h18"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
  bed: '<path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/>',
  door: '<path d="M13 4h3a2 2 0 0 1 2 2v14"/><path d="M2 20h3"/><path d="M13 20h9"/><path d="M10 12v.01"/><path d="M13 4.562v16.157a1 1 0 0 1-1.242.97L5 20V5.562a2 2 0 0 1 1.515-1.94l4-1A2 2 0 0 1 13 4.561Z"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
  sparkles: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>',
  chart: '<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/>',
  barChart: '<line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/>',
  pieChart: '<path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/>',
  creditCard: '<rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/>',
  image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
  building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/>',
  tag: '<path d="M12 2H2v10l9.3 9.3a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4Z"/><path d="M7 7h.01"/>',
  plug: '<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>',
  history: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
  chevDown: '<path d="m6 9 6 6 6-6"/>',
  chevLeft: '<path d="m15 18-6-6 6-6"/>',
  chevRight: '<path d="m9 18 6-6-6-6"/>',
  x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
  external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
  refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
  list: '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',
  qr: '<rect x="3" y="3" width="5" height="5"/><rect x="16" y="3" width="5" height="5"/><rect x="3" y="16" width="5" height="5"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/>',
  alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
  trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
};

export const ico = (name, cls = "") =>
  `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.grid}</svg>`;

/* ---------- API Client ---------- */
export async function api(path, opts = {}) {
  const headers = { "X-Requested-With": "thepnakorn", ...(opts.headers || {}) };
  let body = opts.body;
  if (body && !(body instanceof Blob) && typeof body !== "string") {
    headers["Content-Type"] = "application/json";
    body = JSON.stringify(body);
  }
  const r = await fetch(`/api/${path}`, {
    method: opts.method || "GET",
    credentials: "same-origin",
    headers,
    body,
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) {
    const err = new Error(data.error || `HTTP ${r.status}`);
    err.status = r.status;
    throw err;
  }
  return data;
}

export const dbApi = {
  getDoc: (path) => api(`doc?p=${encodeURIComponent(path)}`).then((r) => (r.exists ? r.data : null)),
  setDoc: (path, data) => api(`doc?p=${encodeURIComponent(path)}`, { method: "PUT", body: data }),
  patchDoc: (path, data) => api(`doc?p=${encodeURIComponent(path)}`, { method: "PATCH", body: data }),
  delDoc: (path) => api(`doc?p=${encodeURIComponent(path)}`, { method: "DELETE" }),
  getCol: (c) => api(`col?c=${encodeURIComponent(c)}`).then((r) => r.docs || []),
  uploadAsset: (file) =>
    api(`assets?name=${encodeURIComponent(file.name || "photo.jpg")}`, {
      method: "POST",
      headers: { "Content-Type": file.type || "image/jpeg" },
      body: file,
    }),
};

/* ---------- Global Store ---------- */
export const store = {
  user: null,
  setupNeeded: false,
  loading: true,
  error: "",
  lang: localStorage.getItem("tpn_admin_lang") || "th",
  route: "/admin/dashboard",
  content: {},
  rooms: [],
  offers: [],
  payment: { promptpay: "", depositPct: 30 },
  integrations: {},
  serverStatus: null,
  inboxDocs: [],
  inventory: [],
  events: [],
  logs: [],
  users: [],
  userNames: {},
};

export const isOwner = () => store.user?.role === "owner";
export const isAdmin = () => store.user?.role === "admin" || store.user?.role === "owner";
export const t = (th, en) => (store.lang === "en" ? en : th);

export function allInboxItems() {
  return store.inboxDocs
    .flatMap((d) => (d.data?.items || []).map((i) => ({ ...i, _doc: d.id })))
    .sort((a, b) => String(b.createdAt || "").localeCompare(String(a.createdAt || "")));
}

export function allBookings() {
  return allInboxItems().filter((i) => i.type === "booking");
}

export function allInquiries() {
  return allInboxItems().filter((i) => i.type === "inquiry");
}

export function sortedRooms() {
  return [...store.rooms].sort((a, b) => (+a.order || 0) - (+b.order || 0));
}

export function seasonFor(d) {
  return (store.content.seasons || []).find((x) => x.from && x.to && d >= x.from && d <= x.to);
}

export function nightPrice(room, d) {
  const s = seasonFor(d);
  return Math.round((+room.price || 0) * (1 + (s ? +s.pct || 0 : 0) / 100));
}

export function stayTotal(room, ci, co) {
  let sum = 0;
  for (let d = ci; d < co; d = addDays(d, 1)) sum += nightPrice(room, d);
  return sum;
}

export function bookedMap(items = allInboxItems()) {
  const HOLD = new Set(["new", "waiting", "confirmed", "checkedin"]);
  const now = Date.now();
  const m = {};
  for (const i of items) {
    if (i.type !== "booking" || !HOLD.has(i.status) || !i.checkin || !i.checkout) continue;
    if (i.status === "waiting" && i.lockExpiresAt && Date.parse(i.lockExpiresAt) < now) continue;
    const n = nightsOf(i.checkin, i.checkout);
    if (n < 1 || n > 60) continue;
    const q = +i.qty || 1;
    for (let d = i.checkin; d < i.checkout; d = addDays(d, 1)) {
      (m[d] ||= {})[i.roomId] = ((m[d] && m[d][i.roomId]) || 0) + q;
    }
  }
  return m;
}

export async function logAct(text) {
  if (!store.user?.id) return;
  try {
    const path = `logs/${store.user.id}`;
    const existing = (await dbApi.getDoc(path)) || {};
    const entries = (existing.entries || []).slice(-299);
    entries.push({ at: new Date().toISOString(), by: store.user.id, text });
    await dbApi.setDoc(path, { entries });
  } catch (_) {}
}

export async function loadAllData() {
  const jobs = [
    dbApi.getDoc("site/content").then((d) => { store.content = d || {}; }),
    dbApi.getCol("rooms").then((docs) => { store.rooms = docs.map((d) => ({ id: d.id, ...d.data })); }),
    dbApi.getCol("offers").then((docs) => { store.offers = docs.map((d) => ({ id: d.id, ...d.data })); }),
    dbApi.getDoc("payment/config").then((d) => { store.payment = { promptpay: "", depositPct: 30, ...(d || {}) }; }),
    dbApi.getCol("inbox").then((docs) => { store.inboxDocs = docs; }),
    dbApi.getCol("inventory").then((docs) => { store.inventory = docs.map((d) => ({ id: d.id, ...d.data })); }),
    dbApi.getCol("events").then((docs) => { store.events = docs.map((d) => ({ id: d.id, ...d.data })); }),
  ];
  if (isOwner()) {
    jobs.push(
      dbApi.getDoc("settings/integrations").then((d) => { store.integrations = d || {}; }).catch(() => {}),
      api("integrations/status").then((d) => { store.serverStatus = d; }).catch(() => { store.serverStatus = null; }),
      dbApi.getCol("logs").then((docs) => {
        store.logs = docs.flatMap((d) => d.data?.entries || []).sort((a, b) => String(b.at).localeCompare(String(a.at)));
      }).catch(() => {}),
      api("users").then((r) => {
        store.users = r.users || [];
        store.users.forEach((u) => { store.userNames[u.id] = u.name; });
      }).catch(() => {})
    );
  }
  await Promise.all(jobs);
}

/* ---------- Status Maps ---------- */
export const BOOKING_STATUS = {
  new: { th: "รออนุมัติ", en: "Pending", cls: "warn" },
  waiting: { th: "รอชำระมัดจำ", en: "Awaiting Payment", cls: "warn" },
  confirmed: { th: "ยืนยันแล้ว", en: "Confirmed", cls: "ok" },
  checkedin: { th: "เช็คอินแล้ว", en: "Checked-in", cls: "info" },
  checkedout: { th: "เช็คเอาท์แล้ว", en: "Checked-out", cls: "gray" },
  cancelled: { th: "ยกเลิก", en: "Cancelled", cls: "err" },
};

export const ROOM_STATUS = {
  ready: { th: "ว่างพร้อมขาย", en: "Available", cls: "ok" },
  occupied: { th: "มีผู้เข้าพัก", en: "Occupied", cls: "info" },
  reserved: { th: "จองแล้ว", en: "Reserved", cls: "purple" },
  cleaning: { th: "ทำความสะอาด", en: "Cleaning", cls: "warn" },
  maintenance: { th: "ซ่อมบำรุง", en: "Maintenance", cls: "err" },
};

export const EVENT_STAGE = {
  lead: { th: "รอติดต่อ", en: "Lead", cls: "warn" },
  quoted: { th: "เสนอราคาแล้ว", en: "Quoted", cls: "info" },
  confirmed: { th: "ยืนยันจัดงาน", en: "Confirmed", cls: "ok" },
  completed: { th: "เสร็จสิ้น", en: "Completed", cls: "gray" },
  cancelled: { th: "ยกเลิก", en: "Cancelled", cls: "err" },
};

export function statusChip(status, map = BOOKING_STATUS) {
  const s = map[status] || { th: status || "–", en: status || "–", cls: "gray" };
  return `<span class="chip ${s.cls}">${esc(store.lang === "en" ? s.en : s.th)}</span>`;
}

/* ---------- UI Utilities (Toast, Confirm, Modal, Drawer, Copy, CSV) ---------- */
export function toast(msg, type = "ok") {
  const root = $("#toast-root");
  if (!root) return;
  const el = document.createElement("div");
  el.className = `toast ${type}`;
  el.innerHTML = `${ico(type === "err" ? "alert" : type === "warn" ? "alert" : "check")}<span>${esc(msg)}</span>`;
  root.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transition = "opacity 0.2s";
    setTimeout(() => el.remove(), 220);
  }, 3400);
}

export function closeModal() {
  const root = $("#modal-root");
  if (root) root.innerHTML = "";
}

export function openModal({ title, body, footer = "", size = "" }) {
  const root = $("#modal-root");
  if (!root) return;
  root.innerHTML = `
    <div class="overlay center" id="modalOverlay">
      <div class="modal ${size}" role="dialog" aria-modal="true">
        <div class="modal-head">
          <h3>${esc(title)}</h3>
          <button type="button" class="icon-btn" id="modalCloseBtn" aria-label="Close">${ico("x")}</button>
        </div>
        <div class="modal-body">${body}</div>
        ${footer ? `<div class="modal-foot">${footer}</div>` : ""}
      </div>
    </div>`;
  $("#modalCloseBtn").onclick = closeModal;
  $("#modalOverlay").onclick = (e) => { if (e.target.id === "modalOverlay") closeModal(); };
}

export function confirmDialog({ title, message, confirmText = t("ยืนยัน", "Confirm"), danger = false }) {
  return new Promise((resolve) => {
    openModal({
      title,
      body: `<p style="margin:0;color:var(--text-muted);line-height:1.6">${esc(message)}</p>`,
      footer: `
        <button type="button" class="btn btn-outline" id="cfCancel">${t("ยกเลิก", "Cancel")}</button>
        <button type="button" class="btn ${danger ? "btn-danger" : "btn-primary"}" id="cfOk">${esc(confirmText)}</button>`,
    });
    $("#cfCancel").onclick = () => { closeModal(); resolve(false); };
    $("#cfOk").onclick = () => { closeModal(); resolve(true); };
  });
}

export function closeDrawer() {
  const root = $("#drawer-root");
  if (root) root.innerHTML = "";
}

export function openDrawer({ title, body, footer = "" }) {
  const root = $("#drawer-root");
  if (!root) return;
  root.innerHTML = `
    <div class="overlay" id="drawerOverlay">
      <div class="drawer" role="dialog" aria-modal="true">
        <div class="drawer-head">
          <h3>${esc(title)}</h3>
          <button type="button" class="icon-btn" id="drawerCloseBtn" aria-label="Close">${ico("x")}</button>
        </div>
        <div class="drawer-body">${body}</div>
        ${footer ? `<div class="drawer-foot">${footer}</div>` : ""}
      </div>
    </div>`;
  $("#drawerCloseBtn").onclick = closeDrawer;
  $("#drawerOverlay").onclick = (e) => { if (e.target.id === "drawerOverlay") closeDrawer(); };
}

export async function copyText(str) {
  try {
    await navigator.clipboard.writeText(str);
    toast(t("คัดลอกแล้ว", "Copied to clipboard"));
  } catch {
    toast(t("ไม่สามารถคัดลอกได้", "Copy failed"), "err");
  }
}

export function downloadFile(filename, content, mime = "text/csv;charset=utf-8") {
  const blob = new Blob(["\uFEFF" + content], { type: mime });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/* ---------- PromptPay EMVCo Payload Generator ---------- */
function crc16(str) {
  let crc = 0xffff;
  for (let i = 0; i < str.length; i++) {
    crc ^= str.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}
const tlv = (id, val) => id + String(val.length).padStart(2, "0") + val;
export function ppPayload(id, amount) {
  const d = String(id || "").replace(/\D/g, "");
  let target = "";
  if (d.length === 10 && d.startsWith("0")) target = tlv("01", "0066" + d.slice(1));
  else if (d.length === 13) target = tlv("02", d);
  else return "";
  const mai = tlv("29", tlv("00", "A000000677010111") + target);
  const amt = amount > 0 ? tlv("54", Number(amount).toFixed(2)) : "";
  const body = tlv("00", "01") + tlv("01", amt ? "12" : "11") + mai + tlv("53", "764") + amt + tlv("58", "TH") + "6304";
  return body + crc16(body);
}

/* ---------- Enterprise SVG Charts (Responsive + Dark Mode) ---------- */
export function svgLineChart({ labels, values, color = "var(--primary)", height = 190, unit = "" }) {
  if (!values.length || values.every((v) => v === 0)) {
    return `<div class="empty-state" style="padding:26px 12px"><p>${t("ยังไม่มีข้อมูลในช่วงเวลานี้", "No data in selected period")}</p></div>`;
  }
  const w = 520, h = height, pl = 42, pr = 14, pt = 14, pb = 26;
  const max = Math.max(1, ...values);
  const stepX = values.length > 1 ? (w - pl - pr) / (values.length - 1) : 0;
  const pts = values.map((v, i) => [pl + i * stepX, pt + (1 - v / max) * (h - pt - pb)]);
  const line = pts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const area = `${line} L${pts[pts.length - 1][0].toFixed(1)},${h - pb} L${pts[0][0].toFixed(1)},${h - pb} Z`;
  const grid = [0, 0.5, 1].map((f) => {
    const y = pt + (1 - f) * (h - pt - pb);
    const val = Math.round(max * f);
    return `<line x1="${pl}" y1="${y}" x2="${w - pr}" y2="${y}" stroke="var(--border)" stroke-dasharray="3 3"/>
      <text x="${pl - 6}" y="${y + 4}" text-anchor="end" font-size="10" fill="var(--text-muted)">${val >= 1000 ? (val / 1000).toFixed(1) + "k" : val}</text>`;
  }).join("");
  const xEvery = Math.max(1, Math.ceil(labels.length / 7));
  const xLabels = labels.map((l, i) =>
    i % xEvery === 0 || i === labels.length - 1
      ? `<text x="${pts[i][0].toFixed(1)}" y="${h - 6}" text-anchor="middle" font-size="10" fill="var(--text-muted)">${esc(l)}</text>`
      : ""
  ).join("");
  const dots = pts.map(([x, y], i) =>
    `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.2" fill="${color}"><title>${esc(labels[i])}: ${baht(values[i])}${unit}</title></circle>`
  ).join("");
  return `<div class="chart-box"><svg class="chart-svg" viewBox="0 0 ${w} ${h}">${grid}<path d="${area}" fill="${color}" opacity="0.12"/><path d="${line}" fill="none" stroke="${color}" stroke-width="2.2" stroke-linejoin="round"/>${dots}${xLabels}</svg></div>`;
}

export function svgBarChart({ labels, values, color = "var(--gold)", height = 190, unit = "" }) {
  if (!values.length || values.every((v) => v === 0)) {
    return `<div class="empty-state" style="padding:26px 12px"><p>${t("ยังไม่มีข้อมูลในช่วงเวลานี้", "No data in selected period")}</p></div>`;
  }
  const w = 520, h = height, pl = 44, pr = 12, pt = 14, pb = 26;
  const max = Math.max(1, ...values);
  const bw = (w - pl - pr) / values.length;
  const grid = [0, 0.5, 1].map((f) => {
    const y = pt + (1 - f) * (h - pt - pb);
    const val = Math.round(max * f);
    return `<line x1="${pl}" y1="${y}" x2="${w - pr}" y2="${y}" stroke="var(--border)" stroke-dasharray="3 3"/>
      <text x="${pl - 6}" y="${y + 4}" text-anchor="end" font-size="10" fill="var(--text-muted)">${val >= 1000 ? (val / 1000).toFixed(1) + "k" : val}</text>`;
  }).join("");
  const bars = values.map((v, i) => {
    const bh = (v / max) * (h - pt - pb);
    const x = pl + i * bw + bw * 0.18;
    const y = h - pb - bh;
    const rw = Math.max(6, bw * 0.64);
    return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${rw.toFixed(1)}" height="${bh.toFixed(1)}" rx="4" fill="${color}"><title>${esc(labels[i])}: ${baht(v)}${unit}</title></rect>
      <text x="${(x + rw / 2).toFixed(1)}" y="${h - 6}" text-anchor="middle" font-size="10" fill="var(--text-muted)">${esc(labels[i])}</text>`;
  }).join("");
  return `<div class="chart-box"><svg class="chart-svg" viewBox="0 0 ${w} ${h}">${grid}${bars}</svg></div>`;
}

export function svgDonutChart({ slices, centerLabel = "", centerSub = "" }) {
  const total = slices.reduce((s, x) => s + (+x.value || 0), 0);
  if (!total) {
    return `<div class="empty-state" style="padding:24px 12px"><p>${t("ยังไม่มีข้อมูล", "No data yet")}</p></div>`;
  }
  const r = 56, cx = 74, cy = 74, C = 2 * Math.PI * r;
  let offset = 0;
  const arcs = slices.filter((x) => x.value > 0).map((s) => {
    const frac = s.value / total;
    const dash = `${(frac * C).toFixed(2)} ${C.toFixed(2)}`;
    const el = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${s.color}" stroke-width="18" stroke-dasharray="${dash}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 ${cx} ${cy})"><title>${esc(s.label)}: ${s.value}</title></circle>`;
    offset += frac * C;
    return el;
  }).join("");
  const legend = slices.map((s) => `<span><i style="background:${s.color}"></i>${esc(s.label)} <b class="num">${s.value}</b></span>`).join("");
  return `
    <div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap">
      <svg width="148" height="148" viewBox="0 0 148 148" style="flex:none">
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--border)" stroke-width="18" opacity="0.4"/>
        ${arcs}
        <text x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="18" font-weight="700" fill="var(--text)">${esc(centerLabel || total)}</text>
        <text x="${cx}" y="${cy + 14}" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">${esc(centerSub)}</text>
      </svg>
      <div class="chart-legend" style="flex-direction:column;gap:8px;margin:0">${legend}</div>
    </div>`;
}
