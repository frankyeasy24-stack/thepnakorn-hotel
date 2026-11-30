/* =====================================================================
 * THEPNAKORN PMS — OPERATIONS PAGES
 * Dashboard, Bookings, PMS Calendar, Availability, Room Board,
 * Check-in/Check-out Desk, Guest Directory
 * ===================================================================== */
import {
  $, $$, esc, baht, isoToday, addDays, nightsOf, thDate, thDateTime,
  ico, api, dbApi, store, isOwner, t, allInboxItems, allBookings, allInquiries,
  sortedRooms, seasonFor, stayTotal, bookedMap, logAct, loadAllData,
  BOOKING_STATUS, ROOM_STATUS, statusChip, toast, openModal, closeModal,
  confirmDialog, openDrawer, closeDrawer, copyText, downloadFile,
  svgLineChart, svgBarChart, svgDonutChart,
} from "./core.js";

const ui = {
  dashRange: "30d",
  bkSearch: "", bkStatus: "all", bkPay: "all", bkRoom: "all", bkFrom: "", bkTo: "",
  bkSort: "createdAt", bkDir: "desc", bkPage: 1,
  bkCols: { ref: true, guest: true, room: true, stay: true, total: true, payment: true, status: true },
  calStart: "", calDays: 14,
  avStart: "", avDays: 14,
  rbView: "grid", rbType: "all", rbFloor: "all", rbStatus: "all", rbSearch: "",
  guestSearch: "",
};

const CONF_ST = ["confirmed", "checkedin", "checkedout"];
const PAY_REV_ST = ["confirmed", "checkedin", "checkedout", "waiting"];

function paymentLabel(b) {
  if (b.paymentStatus === "paid") return { text: t("ชำระแล้ว", "Paid"), cls: "ok" };
  if (b.paymentStatus === "pending" || b.status === "waiting") return { text: t("รอชำระมัดจำ", "Pending"), cls: "warn" };
  if (b.paymentStatus === "expired") return { text: t("หมดเวลา", "Expired"), cls: "err" };
  return { text: t("ยังไม่ชำระ", "Unpaid"), cls: "gray" };
}

export async function updateBookingStatus(item, newStatus, onDone) {
  const st = BOOKING_STATUS[newStatus];
  const ok = await confirmDialog({
    title: t("ยืนยันการเปลี่ยนสถานะ", "Confirm Status Change"),
    message: t(`เปลี่ยนสถานะการจอง ${item.id} (${item.name}) เป็น "${st?.th || newStatus}"?`, `Change booking ${item.id} (${item.name}) to "${st?.en || newStatus}"?`),
    confirmText: t("ยืนยันเปลี่ยนสถานะ", "Update Status"),
    danger: newStatus === "cancelled",
  });
  if (!ok) return;
  try {
    await api(`bookings/${encodeURIComponent(item.id)}`, { method: "PATCH", body: { status: newStatus } });
    await logAct(`เปลี่ยนสถานะ ${item.id} เป็น "${st?.th || newStatus}"`);
    toast(t("อัปเดตสถานะแล้ว", "Status updated"));
    await loadAllData();
    if (onDone) onDone();
  } catch (e) {
    toast(e.message || t("อัปเดตสถานะไม่สำเร็จ", "Failed to update status"), "err");
  }
}

export function openBookingDrawer(item, rerender) {
  const pay = paymentLabel(item);
  const stOpts = Object.entries(BOOKING_STATUS)
    .map(([k, v]) => `<option value="${k}" ${item.status === k ? "selected" : ""}>${esc(t(v.th, v.en))}</option>`)
    .join("");
  openDrawer({
    title: `${item.id} · ${item.name || ""}`,
    body: `
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px">
        ${statusChip(item.status)}
        <span class="chip ${pay.cls}">${esc(pay.text)}</span>
        <span class="chip gray">${item.source === "line" ? "LINE LIFF" : item.source === "staff" ? t("พนักงานบันทึก", "Staff") : "Website"}</span>
      </div>
      <div class="kv-list">
        <div class="kv-row"><span>${t("ผู้เข้าพัก", "Guest")}</span><b>${esc(item.name || "–")}</b></div>
        <div class="kv-row"><span>${t("เบอร์โทร", "Phone")}</span><span class="num">${esc(item.phone || "–")}</span></div>
        <div class="kv-row"><span>${t("อีเมล", "Email")}</span><span>${esc(item.email || "–")}</span></div>
        ${item.type === "inquiry"
          ? `<div class="kv-row"><span>${t("ประเภทคำขอ", "Inquiry Type")}</span><b>${esc(item.kind || "–")}</b></div>
             <div class="kv-row"><span>${t("วันที่จัดงาน", "Event Date")}</span><span>${thDate(item.checkin)}</span></div>
             <div class="kv-row"><span>${t("จำนวนผู้ร่วมงาน", "Attendees")}</span><span class="num">${esc(item.guests || 0)}</span></div>`
          : `<div class="kv-row"><span>${t("ประเภทห้อง", "Room Type")}</span><b>${esc(item.roomName || item.roomId)} × ${esc(item.qty || 1)}</b></div>
             ${item.bedType ? `<div class="kv-row"><span>${t("ประเภทเตียง", "Bed Type")}</span><span>${esc(item.bedType)}</span></div>` : ""}
             <div class="kv-row"><span>${t("เช็คอิน – เช็คเอาท์", "Stay Dates")}</span><span class="num">${thDate(item.checkin)} → ${thDate(item.checkout)} (${item.nights || 0} ${t("คืน", "nights")})</span></div>
             <div class="kv-row"><span>${t("ผู้เข้าพัก", "Guests")}</span><span class="num">${esc(item.guests || 1)} ${t("ท่าน", "guests")}</span></div>
             <div class="kv-row"><span>${t("ยอดรวม", "Total Amount")}</span><b class="num" style="font-size:16px;color:var(--primary)">฿${baht(item.total)}</b></div>
             ${item.deposit ? `<div class="kv-row"><span>${t("ยอดมัดจำ", "Deposit")}</span><span class="num">฿${baht(item.deposit)}</span></div>` : ""}
             ${item.omiseChargeId ? `<div class="kv-row"><span>Omise Charge ID</span><code style="font-size:12px">${esc(item.omiseChargeId)}</code></div>` : ""}`
        }
        <div class="kv-row"><span>${t("สร้างเมื่อ", "Created")}</span><span class="num">${thDateTime(item.createdAt)}</span></div>
      </div>
      ${item.note ? `<div class="card" style="margin-top:14px;padding:12px;background:var(--surface-subtle)"><small style="color:var(--text-muted)">${t("หมายเหตุลูกค้า", "Guest Note")}</small><p style="margin:4px 0 0">${esc(item.note)}</p></div>` : ""}
      <div class="field" style="margin-top:16px">
        <label>${t("เปลี่ยนสถานะการจอง", "Update Booking Status")}</label>
        <div style="display:flex;gap:8px">
          <select id="drStatus">${stOpts}</select>
          <button type="button" class="btn btn-primary btn-sm" id="drSaveSt">${t("บันทึกสถานะ", "Apply")}</button>
        </div>
      </div>
      <div class="field" style="margin-top:14px">
        <label>${t("บันทึกของพนักงาน (Staff Note)", "Staff Note")}</label>
        <textarea id="drStaffNote" rows="3" placeholder="${t("บันทึกภายในสำหรับทีมงาน…", "Internal staff note…")}">${esc(item.staffNote || "")}</textarea>
        <div style="margin-top:6px"><button type="button" class="btn btn-outline btn-sm" id="drSaveNote">${t("บันทึกหมายเหตุ", "Save Note")}</button></div>
      </div>
    `,
    footer: `
      <button type="button" class="btn btn-outline btn-sm" id="drCopy">${ico("copy")} ${t("คัดลอกสรุป", "Copy Summary")}</button>
      ${item.status === "confirmed" ? `<button type="button" class="btn btn-primary btn-sm" id="drQuickIn">${t("เช็คอินทันที", "Check-in Now")}</button>` : ""}
      ${item.status === "checkedin" ? `<button type="button" class="btn btn-gold btn-sm" id="drQuickOut">${t("เช็คเอาท์ทันที", "Check-out Now")}</button>` : ""}
    `,
  });
  $("#drSaveSt").onclick = () => {
    const val = $("#drStatus").value;
    if (val === item.status) return;
    updateBookingStatus(item, val, () => { closeDrawer(); rerender(); });
  };
  $("#drSaveNote").onclick = async () => {
    try {
      await api(`bookings/${encodeURIComponent(item.id)}`, { method: "PATCH", body: { staffNote: $("#drStaffNote").value.trim() } });
      await logAct(`อัปเดตหมายเหตุ ${item.id}`);
      toast(t("บันทึกหมายเหตุแล้ว", "Staff note saved"));
      await loadAllData();
      rerender();
    } catch (e) { toast(e.message, "err"); }
  };
  $("#drCopy").onclick = () => copyText(`${item.id}\n${item.name} (${item.phone || "-"})\n${item.roomName || item.kind} × ${item.qty || 1}\n${thDate(item.checkin)} → ${thDate(item.checkout)}\nยอดรวม ฿${baht(item.total)}`);
  const qi = $("#drQuickIn");
  if (qi) qi.onclick = () => updateBookingStatus(item, "checkedin", () => { closeDrawer(); rerender(); });
  const qo = $("#drQuickOut");
  if (qo) qo.onclick = () => updateBookingStatus(item, "checkedout", () => { closeDrawer(); rerender(); });
}

export function openManualBookingModal(rerender) {
  const rs = sortedRooms().filter((r) => r.active !== false);
  const today = isoToday();
  openModal({
    title: t("เพิ่มการจองใหม่ (โทร / Walk-in)", "New Walk-in / Phone Booking"),
    size: "lg",
    body: `
      <form id="manBkForm" class="form-grid">
        <div class="field full">
          <label>${t("ประเภทห้องพัก", "Room Type")}</label>
          <select id="mbRoom">${rs.map((r) => `<option value="${esc(r.id)}">${esc(r.name)} · ฿${baht(r.price)}/${t("คืน", "night")}</option>`).join("")}</select>
        </div>
        <div class="field"><label>${t("วันเช็คอิน", "Check-in")}</label><input type="date" id="mbIn" value="${today}" required></div>
        <div class="field"><label>${t("วันเช็คเอาท์", "Check-out")}</label><input type="date" id="mbOut" value="${addDays(today, 1)}" required></div>
        <div class="field"><label>${t("จำนวนห้อง", "Rooms")}</label><input type="number" id="mbQty" min="1" max="20" value="1" required></div>
        <div class="field"><label>${t("จำนวนผู้เข้าพัก", "Guests")}</label><input type="number" id="mbGuests" min="1" max="100" value="2" required></div>
        <div class="field"><label>${t("ชื่อผู้เข้าพัก", "Guest Name")}</label><input id="mbName" required placeholder="${t("ชื่อ-นามสกุล", "Full name")}"></div>
        <div class="field"><label>${t("เบอร์โทรศัพท์", "Phone")}</label><input id="mbPhone" inputmode="tel" placeholder="08x-xxx-xxxx"></div>
        <div class="field"><label>${t("สถานะการจอง", "Status")}</label>
          <select id="mbStatus">
            <option value="confirmed" selected>${t("ยืนยันแล้ว", "Confirmed")}</option>
            <option value="new">${t("รออนุมัติ", "Pending")}</option>
            <option value="waiting">${t("รอชำระมัดจำ", "Awaiting Payment")}</option>
            <option value="checkedin">${t("เช็คอินแล้ว", "Checked-in")}</option>
          </select>
        </div>
        <div class="field"><label>${t("ยอดรวม (บาท)", "Total (THB)")}</label><input type="number" id="mbTotal" min="0" value="0"></div>
        <div class="field full"><label>${t("หมายเหตุ", "Note")}</label><textarea id="mbNote" rows="2" placeholder="${t("Walk-in / จองทางโทรศัพท์ / กรุ๊ปทัวร์", "Walk-in / Phone / Tour group")}"></textarea></div>
        <div class="field full"><span id="mbCalc" class="field-hint"></span></div>
      </form>`,
    footer: `
      <button type="button" class="btn btn-outline" id="mbCancel">${t("ยกเลิก", "Cancel")}</button>
      <button type="submit" form="manBkForm" class="btn btn-primary" id="mbSave">${ico("check")} ${t("บันทึกการจอง", "Create Booking")}</button>`,
  });
  let totalTouched = false;
  const recalc = () => {
    const r = rs.find((x) => x.id === $("#mbRoom").value);
    const ci = $("#mbIn").value, co = $("#mbOut").value, q = +$("#mbQty").value || 1;
    const n = nightsOf(ci, co);
    if (r && n > 0 && !totalTouched) $("#mbTotal").value = stayTotal(r, ci, co) * q;
    const bm = bookedMap();
    let maxUsed = 0;
    for (let d = ci; d < co && n > 0 && n <= 60; d = addDays(d, 1)) maxUsed = Math.max(maxUsed, (bm[d] && bm[d][r?.id]) || 0);
    const left = r?.units ? Math.max(0, r.units - maxUsed) : null;
    $("#mbCalc").textContent = n > 0
      ? `${n} ${t("คืน", "nights")}${left !== null ? ` · ${t("ห้องว่างช่วงนี้", "Available")}: ${left} ${t("ห้อง", "rooms")}` : ""}`
      : t("วันเช็คเอาท์ต้องหลังวันเช็คอิน", "Check-out must be after check-in");
  };
  $("#manBkForm").oninput = (e) => { if (e.target.id === "mbTotal") totalTouched = true; recalc(); };
  recalc();
  $("#mbCancel").onclick = closeModal;
  $("#manBkForm").onsubmit = async (e) => {
    e.preventDefault();
    const btn = $("#mbSave"); btn.disabled = true;
    try {
      const res = await api("bookings", {
        method: "POST",
        body: {
          source: "staff", type: "booking",
          roomId: $("#mbRoom").value, checkin: $("#mbIn").value, checkout: $("#mbOut").value,
          qty: +$("#mbQty").value || 1, guests: +$("#mbGuests").value || 1,
          name: $("#mbName").value.trim(), phone: $("#mbPhone").value.trim(),
          status: $("#mbStatus").value, total: +$("#mbTotal").value || 0,
          note: $("#mbNote").value.trim(),
        },
      });
      await logAct(`บันทึกการจอง ${res.item?.id || ""} (${$("#mbName").value.trim()})`);
      toast(t(`บันทึกการจอง ${res.item?.id || ""} สำเร็จ`, `Booking ${res.item?.id || ""} created`));
      closeModal();
      await loadAllData();
      rerender();
    } catch (err) {
      toast(err.message || t("บันทึกไม่สำเร็จ", "Save failed"), "err");
      btn.disabled = false;
    }
  };
}

/* =====================================================================
 * 1. EXECUTIVE DASHBOARD
 * ===================================================================== */
export function renderDashboard(el, navigate) {
  const items = allInboxItems();
  const bookings = allBookings();
  const inquiries = allInquiries();
  const rooms = sortedRooms();
  const inv = store.inventory;
  const today = isoToday();
  const monthPrefix = today.slice(0, 7);

  const rangeDays = ui.dashRange === "7d" ? 7 : ui.dashRange === "today" ? 1 : ui.dashRange === "all" ? 365 : 30;
  const startDay = addDays(today, -(rangeDays - 1));

  const validBk = bookings.filter((b) => PAY_REV_ST.includes(b.status));
  const revToday = validBk.filter((b) => String(b.createdAt).slice(0, 10) === today || b.checkin === today).reduce((s, b) => s + (+b.total || 0), 0);
  const revMonth = validBk.filter((b) => String(b.checkin || b.createdAt).slice(0, 7) === monthPrefix).reduce((s, b) => s + (+b.total || 0), 0);
  const revTotal = validBk.reduce((s, b) => s + (+b.total || 0), 0);

  const totalUnits = rooms.reduce((s, r) => s + (+r.units || 0), 0) || inv.length;
  const bm = bookedMap(items);
  const bookedToday = Object.values(bm[today] || {}).reduce((s, v) => s + v, 0);
  const occupiedCount = inv.length ? inv.filter((r) => r.status === "occupied").length : bookedToday;
  const availCount = Math.max(0, totalUnits - occupiedCount);
  const occRate = totalUnits > 0 ? Math.min(100, (occupiedCount / totalUnits) * 100) : 0;

  const todayCreated = bookings.filter((b) => String(b.createdAt).slice(0, 10) === today).length;
  const pendingApproval = bookings.filter((b) => b.status === "new").length;
  const checkinToday = bookings.filter((b) => b.status !== "cancelled" && b.checkin === today);
  const checkoutToday = bookings.filter((b) => b.status !== "cancelled" && b.checkout === today);
  const pendingPayAmt = bookings.filter((b) => b.status === "waiting" || b.paymentStatus === "pending").reduce((s, b) => s + (+b.deposit || +b.total || 0), 0);
  const upcomingEvents = inquiries.filter((i) => i.status !== "cancelled" && (!i.checkin || i.checkin >= today)).length;

  // Daily Revenue & Occupancy (last 14 days)
  const chartDays = Array.from({ length: 14 }, (_, i) => addDays(today, i - 13));
  const dailyRev = chartDays.map((d) =>
    validBk.filter((b) => b.checkin <= d && b.checkout > d).reduce((s, b) => s + Math.round((+b.total || 0) / Math.max(1, +b.nights || 1)), 0)
  );
  const dailyOcc = chartDays.map((d) => {
    const used = Object.values(bm[d] || {}).reduce((s, v) => s + v, 0);
    return totalUnits ? Math.min(100, Math.round((used / totalUnits) * 100)) : used;
  });
  const dayLabels = chartDays.map((d) => d.slice(8) + "/" + d.slice(5, 7));

  // Monthly Revenue (6 months)
  const months = [];
  for (let i = 5; i >= 0; i--) {
    const dt = new Date(Date.now() + 7 * 3600e3);
    dt.setUTCMonth(dt.getUTCMonth() - i, 1);
    months.push(dt.toISOString().slice(0, 7));
  }
  const monthlyRev = months.map((mo) => validBk.filter((b) => String(b.checkin || b.createdAt).slice(0, 7) === mo).reduce((s, b) => s + (+b.total || 0), 0));

  // Room Status Donut
  const roomStatusSlices = inv.length
    ? [
        { label: t("ว่าง", "Available"), value: inv.filter((r) => r.status === "ready").length, color: "#16A34A" },
        { label: t("มีผู้เข้าพัก", "Occupied"), value: inv.filter((r) => r.status === "occupied").length, color: "#2563EB" },
        { label: t("จองแล้ว", "Reserved"), value: inv.filter((r) => r.status === "reserved").length, color: "#7C3AED" },
        { label: t("ทำความสะอาด", "Cleaning"), value: inv.filter((r) => r.status === "cleaning").length, color: "#F59E0B" },
        { label: t("ซ่อมบำรุง", "Maintenance"), value: inv.filter((r) => r.status === "maintenance").length, color: "#DC2626" },
      ]
    : [
        { label: t("ห้องว่างวันนี้", "Available Today"), value: availCount, color: "#16A34A" },
        { label: t("ถูกจองวันนี้", "Booked Today"), value: bookedToday, color: "#2563EB" },
      ];

  // Channel & Payment distribution
  const chSlices = [
    { label: "Website", value: bookings.filter((b) => b.source === "web" || !b.source).length, color: "#8B2635" },
    { label: "LINE LIFF", value: bookings.filter((b) => b.source === "line").length, color: "#16A34A" },
    { label: t("พนักงาน/Walk-in", "Staff"), value: bookings.filter((b) => b.source === "staff").length, color: "#C9A76B" },
  ];
  const paySlices = [
    { label: t("ชำระแล้ว", "Paid"), value: bookings.filter((b) => b.paymentStatus === "paid").length, color: "#16A34A" },
    { label: t("รอชำระมัดจำ", "Pending"), value: bookings.filter((b) => b.status === "waiting" || b.paymentStatus === "pending").length, color: "#F59E0B" },
    { label: t("ชำระที่โรงแรม/อื่น ๆ", "Pay at Hotel"), value: bookings.filter((b) => b.paymentStatus !== "paid" && b.status !== "waiting" && b.paymentStatus !== "pending" && b.status !== "cancelled").length, color: "#2563EB" },
  ];

  // Room Type Performance
  const rtPerf = rooms.map((r) => {
    const rbk = validBk.filter((b) => b.roomId === r.id && (ui.dashRange === "all" || String(b.createdAt).slice(0, 10) >= startDay));
    return { name: r.name, count: rbk.length, rev: rbk.reduce((s, b) => s + (+b.total || 0), 0) };
  }).sort((a, b) => b.rev - a.rev);
  const maxRtRev = Math.max(1, ...rtPerf.map((x) => x.rev));

  const kpis = [
    { lbl: t("รายได้วันนี้", "Today's Revenue"), val: `฿${baht(revToday)}`, sub: t("บาท (รวมจอง/เช็คอินวันนี้)", "THB today"), ico: "creditCard", tone: "" },
    { lbl: t("รายได้เดือนนี้", "Monthly Revenue"), val: `฿${baht(revMonth)}`, sub: monthPrefix, ico: "chart", tone: "gold" },
    { lbl: t("รายได้ทั้งหมด", "Total Revenue"), val: `฿${baht(revTotal)}`, sub: `${validBk.length} ${t("รายการ", "bookings")}`, ico: "barChart", tone: "ok" },
    { lbl: t("อัตราการเข้าพัก", "Occupancy Rate"), val: `${occRate.toFixed(1)}%`, sub: `${occupiedCount}/${totalUnits || "–"} ${t("ห้อง", "rooms")}`, ico: "pieChart", tone: "info" },
    { lbl: t("ห้องว่าง", "Available Rooms"), val: baht(availCount), sub: t("พร้อมขายวันนี้", "Ready today"), ico: "bed", tone: "ok" },
    { lbl: t("ห้องที่มีผู้เข้าพัก", "Occupied Rooms"), val: baht(occupiedCount), sub: t("กำลังเข้าพัก", "Currently occupied"), ico: "door", tone: "info" },
    { lbl: t("จำนวนการจองวันนี้", "Bookings Today"), val: baht(todayCreated), sub: t("รายการสร้างใหม่วันนี้", "Created today"), ico: "bookings", tone: "" },
    { lbl: t("การจองรออนุมัติ", "Pending Approval"), val: baht(pendingApproval), sub: t("ต้องตรวจสอบ", "Action needed"), ico: "alert", tone: "warn" },
    { lbl: t("Check-in วันนี้", "Check-ins Today"), val: baht(checkinToday.length), sub: thDate(today), ico: "door", tone: "info" },
    { lbl: t("Check-out วันนี้", "Check-outs Today"), val: baht(checkoutToday.length), sub: thDate(today), ico: "logout", tone: "gold" },
    { lbl: t("ยอดชำระรอตรวจสอบ", "Pending Payments"), val: `฿${baht(pendingPayAmt)}`, sub: t("รอชำระมัดจำ", "Awaiting deposit"), ico: "qr", tone: "warn" },
    { lbl: t("งานประชุมที่จะมาถึง", "Upcoming Events"), val: baht(upcomingEvents), sub: t("คำขอและงานจัดเลี้ยง", "Inquiries & events"), ico: "briefcase", tone: "" },
  ];

  el.innerHTML = `
    <div class="page-head">
      <div>
        <h1>${t("ภาพรวมผู้บริหาร (Executive Dashboard)", "Executive Dashboard")}</h1>
        <p>${t("ข้อมูลภาพรวมการดำเนินงาน รายได้ อัตราการเข้าพัก และสถานะห้องพักแบบเรียลไทม์", "Real-time hotel operations, revenue, occupancy and room status overview")}</p>
      </div>
      <div class="page-actions">
        <select class="filter-select" id="dashRange">
          <option value="today" ${ui.dashRange === "today" ? "selected" : ""}>${t("วันนี้", "Today")}</option>
          <option value="7d" ${ui.dashRange === "7d" ? "selected" : ""}>${t("7 วันล่าสุด", "Last 7 Days")}</option>
          <option value="30d" ${ui.dashRange === "30d" ? "selected" : ""}>${t("30 วันล่าสุด", "Last 30 Days")}</option>
          <option value="all" ${ui.dashRange === "all" ? "selected" : ""}>${t("ทั้งหมด", "All Time")}</option>
        </select>
        <button class="btn btn-outline btn-sm" id="qaRefresh">${ico("refresh")} ${t("รีเฟรช", "Refresh")}</button>
        <button class="btn btn-primary btn-sm" id="qaNewBk">${ico("plus")} ${t("เพิ่มการจอง", "New Booking")}</button>
      </div>
    </div>

    ${pendingApproval > 0 || pendingPayAmt > 0 ? `
      <div class="banner warn">
        <div style="display:flex;align-items:center;gap:8px">${ico("alert")} <span><b>${t("แจ้งเตือนสำคัญ:", "Attention:")}</b> ${pendingApproval ? `${t("มีการจองรออนุมัติ", "Pending bookings")}: ${pendingApproval}` : ""} ${pendingPayAmt ? `· ${t("ยอดรอชำระมัดจำ", "Pending deposits")}: ฿${baht(pendingPayAmt)}` : ""}</span></div>
        <button class="btn btn-outline btn-xs" id="goPending">${t("ตรวจสอบรายการ", "Review Now")}</button>
      </div>` : ""}

    <div class="grid-kpi">
      ${kpis.map((k) => `
        <div class="kpi">
          <div class="kpi-top"><span class="kpi-lbl">${esc(k.lbl)}</span><span class="kpi-ico ${k.tone}">${ico(k.ico)}</span></div>
          <div class="kpi-val num">${esc(k.val)}</div>
          <div class="kpi-foot">${esc(k.sub)}</div>
        </div>`).join("")}
    </div>

    <div class="grid-2">
      <div class="card">
        <div class="card-head"><div><h3>${t("แนวโน้มรายได้รายวัน (14 วัน)", "Daily Revenue Trend (14 Days)")}</h3><p class="card-sub">${t("คำนวณจากยอดเข้าพักจริงต่อคืน", "Calculated from confirmed room nights")}</p></div></div>
        ${svgLineChart({ labels: dayLabels, values: dailyRev, color: "var(--primary)", unit: " ฿" })}
      </div>
      <div class="card">
        <div class="card-head"><div><h3>${t("รายได้รายเดือน (6 เดือนล่าสุด)", "Monthly Revenue (Last 6 Months)")}</h3><p class="card-sub">${t("มูลค่าการจองที่ยืนยัน/เข้าพักแล้ว", "Confirmed & active booking value")}</p></div></div>
        ${svgBarChart({ labels: months, values: monthlyRev, color: "var(--gold)", unit: " ฿" })}
      </div>
    </div>

    <div class="grid-3">
      <div class="card">
        <div class="card-head"><h3>${t("อัตราการเข้าพัก (14 วัน)", "Occupancy Rate (14 Days)")}</h3></div>
        ${svgLineChart({ labels: dayLabels, values: dailyOcc, color: "var(--info)", height: 165, unit: totalUnits ? "%" : " rms" })}
      </div>
      <div class="card">
        <div class="card-head"><h3>${t("สถานะห้องพัก", "Room Status")}</h3></div>
        ${svgDonutChart({ slices: roomStatusSlices, centerLabel: inv.length || totalUnits, centerSub: t("ห้องทั้งหมด", "Total Rooms") })}
      </div>
      <div class="card">
        <div class="card-head"><h3>${t("ช่องทางการจอง & การชำระเงิน", "Booking Channels & Payment")}</h3></div>
        ${svgDonutChart({ slices: chSlices, centerLabel: bookings.length, centerSub: t("การจอง", "Bookings") })}
        <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--border)" class="chart-legend">
          ${paySlices.map((p) => `<span><i style="background:${p.color}"></i>${esc(p.label)} <b class="num">${p.value}</b></span>`).join("")}
        </div>
      </div>
    </div>

    <div class="grid-2-1">
      <div class="card">
        <div class="card-head">
          <h3>${t("การจองล่าสุด", "Recent Bookings")}</h3>
          <button class="btn btn-outline btn-xs" id="viewAllBk">${t("ดูทั้งหมด", "View All")}</button>
        </div>
        ${bookings.length ? `
          <div class="tbl-wrap"><table class="tbl">
            <thead><tr><th>${t("รหัส", "Ref")}</th><th>${t("ผู้เข้าพัก", "Guest")}</th><th>${t("ห้องพัก", "Room")}</th><th>${t("ยอดรวม", "Total")}</th><th>${t("สถานะ", "Status")}</th></tr></thead>
            <tbody>${bookings.slice(0, 6).map((b) => `
              <tr style="cursor:pointer" data-open-bk="${esc(b.id)}">
                <td class="num"><b>${esc(b.id)}</b><small>${b.source === "line" ? "LINE" : b.source === "staff" ? "Staff" : "Web"}</small></td>
                <td>${esc(b.name)}<small>${esc(b.phone || "")}</small></td>
                <td>${esc(b.roomName)} × ${b.qty || 1}<small>${thDate(b.checkin)} → ${thDate(b.checkout)}</small></td>
                <td class="num"><b>฿${baht(b.total)}</b></td>
                <td>${statusChip(b.status)}</td>
              </tr>`).join("")}</tbody>
          </table></div>` : `<div class="empty-state"><h4>${t("ยังไม่มีรายการจอง", "No bookings yet")}</h4><p>${t("เมื่อมีลูกค้าจองจากหน้าเว็บหรือ LINE รายการจะปรากฏที่นี่ทันที", "New bookings from website or LINE will appear here.")}</p></div>`}
      </div>

      <div class="card">
        <div class="card-head"><h3>${t("ประสิทธิภาพแยกตามประเภทห้อง", "Room Type Performance")}</h3></div>
        ${rtPerf.length ? rtPerf.map((x) => `
          <div style="margin-bottom:12px">
            <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:4px">
              <span>${esc(x.name)}</span><b class="num">฿${baht(x.rev)} <small style="color:var(--text-muted)">(${x.count})</small></b>
            </div>
            <div style="height:7px;background:var(--surface-subtle);border-radius:99px;overflow:hidden">
              <div style="height:100%;width:${(x.rev / maxRtRev) * 100}%;background:var(--primary);border-radius:99px"></div>
            </div>
          </div>`).join("") : `<div class="empty-state"><p>${t("ยังไม่มีข้อมูลห้องพัก", "No room types")}</p></div>`}
      </div>
    </div>

    <div class="grid-3">
      <div class="card">
        <div class="card-head"><h3>${t("Check-in วันนี้", "Check-ins Today")} (${checkinToday.length})</h3></div>
        ${checkinToday.length ? `<div class="kv-list">${checkinToday.map((b) => `<div class="kv-row"><span><b>${esc(b.name)}</b><br><small>${esc(b.roomName)} × ${b.qty || 1}</small></span>${statusChip(b.status)}</div>`).join("")}</div>` : `<p class="card-sub">${t("ไม่มีรายการเช็คอินวันนี้", "No check-ins today")}</p>`}
      </div>
      <div class="card">
        <div class="card-head"><h3>${t("Check-out วันนี้", "Check-outs Today")} (${checkoutToday.length})</h3></div>
        ${checkoutToday.length ? `<div class="kv-list">${checkoutToday.map((b) => `<div class="kv-row"><span><b>${esc(b.name)}</b><br><small>${esc(b.roomName)} × ${b.qty || 1}</small></span>${statusChip(b.status)}</div>`).join("")}</div>` : `<p class="card-sub">${t("ไม่มีรายการเช็คเอาท์วันนี้", "No check-outs today")}</p>`}
      </div>
      <div class="card">
        <div class="card-head"><h3>${t("กิจกรรมล่าสุด", "Recent Activity")}</h3></div>
        ${store.logs.length ? `<div class="kv-list">${store.logs.slice(0, 5).map((l) => `<div class="kv-row"><span style="color:var(--text)">${esc(l.text)}</span><small class="num" style="white-space:nowrap">${thDateTime(l.at)}</small></div>`).join("")}</div>` : `<p class="card-sub">${isOwner() ? t("ยังไม่มีประวัติการแก้ไข", "No activity logs yet") : t("ดูได้เฉพาะสิทธิ์เจ้าของ", "Owner access only")}</p>`}
      </div>
    </div>
  `;

  $("#dashRange").onchange = (e) => { ui.dashRange = e.target.value; renderDashboard(el, navigate); };
  $("#qaRefresh").onclick = async () => { await loadAllData(); toast(t("อัปเดตข้อมูลล่าสุดแล้ว", "Data refreshed")); renderDashboard(el, navigate); };
  $("#qaNewBk").onclick = () => openManualBookingModal(() => renderDashboard(el, navigate));
  $("#viewAllBk").onclick = () => navigate("/admin/bookings");
  const gp = $("#goPending"); if (gp) gp.onclick = () => { ui.bkStatus = "new"; navigate("/admin/bookings"); };
  $$("[data-open-bk]", el).forEach((tr) => tr.onclick = () => {
    const it = bookings.find((x) => x.id === tr.dataset.openBk);
    if (it) openBookingDrawer(it, () => renderDashboard(el, navigate));
  });
}

/* =====================================================================
 * 2. BOOKING MANAGEMENT (Data Table + Drawer + Export)
 * ===================================================================== */
export function renderBookings(el) {
  const items = allInboxItems();
  const rooms = sortedRooms();
  const q = ui.bkSearch.trim().toLowerCase();

  let list = items.filter((i) => {
    if (ui.bkStatus !== "all") {
      if (ui.bkStatus === "inquiry") { if (i.type !== "inquiry") return false; }
      else if (i.status !== ui.bkStatus) return false;
    }
    if (ui.bkPay !== "all") {
      const p = i.paymentStatus === "paid" ? "paid" : (i.status === "waiting" || i.paymentStatus === "pending") ? "pending" : "unpaid";
      if (p !== ui.bkPay) return false;
    }
    if (ui.bkRoom !== "all" && i.roomId !== ui.bkRoom) return false;
    if (ui.bkFrom && (i.checkin || "") < ui.bkFrom) return false;
    if (ui.bkTo && (i.checkin || "") > ui.bkTo) return false;
    if (q) {
      const hay = `${i.id} ${i.name} ${i.phone} ${i.email} ${i.roomName} ${i.note}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const dir = ui.bkDir === "asc" ? 1 : -1;
  list.sort((a, b) => {
    if (ui.bkSort === "total") return ((+a.total || 0) - (+b.total || 0)) * dir;
    return String(a[ui.bkSort] || "").localeCompare(String(b[ui.bkSort] || "")) * dir;
  });

  const perPage = 12;
  const totalPages = Math.max(1, Math.ceil(list.length / perPage));
  if (ui.bkPage > totalPages) ui.bkPage = totalPages;
  const pageItems = list.slice((ui.bkPage - 1) * perPage, ui.bkPage * perPage);
  const c = ui.bkCols;

  el.innerHTML = `
    <div class="page-head">
      <div>
        <h1>${t("การจองและคำขอ", "Booking Management")}</h1>
        <p>${t(`แสดง ${list.length} จากทั้งหมด ${items.length} รายการ`, `Showing ${list.length} of ${items.length} records`)}</p>
      </div>
      <div class="page-actions">
        <button class="btn btn-outline btn-sm" id="bkColsBtn">${ico("list")} ${t("คอลัมน์", "Columns")}</button>
        <button class="btn btn-outline btn-sm" id="bkCsvBtn">${ico("download")} ${t("ส่งออก CSV", "Export CSV")}</button>
        <button class="btn btn-primary btn-sm" id="bkAddBtn">${ico("plus")} ${t("เพิ่มการจอง", "New Booking")}</button>
      </div>
    </div>

    <div class="card">
      <div class="toolbar">
        <input class="filter-input grow" id="bkSearch" value="${esc(ui.bkSearch)}" placeholder="${t("ค้นหารหัสจอง ชื่อลูกค้า เบอร์โทร ห้องพัก…", "Search ref, guest, phone, room…")}">
        <select class="filter-select" id="bkStatus">
          <option value="all">${t("ทุกสถานะ", "All Statuses")}</option>
          ${Object.entries(BOOKING_STATUS).map(([k, v]) => `<option value="${k}" ${ui.bkStatus === k ? "selected" : ""}>${esc(t(v.th, v.en))}</option>`).join("")}
          <option value="inquiry" ${ui.bkStatus === "inquiry" ? "selected" : ""}>${t("คำขอห้องประชุม/จัดเลี้ยง", "Event Inquiries")}</option>
        </select>
        <select class="filter-select" id="bkPay">
          <option value="all">${t("การชำระเงินทั้งหมด", "All Payments")}</option>
          <option value="paid" ${ui.bkPay === "paid" ? "selected" : ""}>${t("ชำระแล้ว", "Paid")}</option>
          <option value="pending" ${ui.bkPay === "pending" ? "selected" : ""}>${t("รอชำระมัดจำ", "Pending")}</option>
          <option value="unpaid" ${ui.bkPay === "unpaid" ? "selected" : ""}>${t("ยังไม่ชำระ", "Unpaid")}</option>
        </select>
        <select class="filter-select" id="bkRoom">
          <option value="all">${t("ทุกประเภทห้อง", "All Room Types")}</option>
          ${rooms.map((r) => `<option value="${esc(r.id)}" ${ui.bkRoom === r.id ? "selected" : ""}>${esc(r.name)}</option>`).join("")}
        </select>
        <input type="date" class="filter-input" id="bkFrom" value="${esc(ui.bkFrom)}" title="${t("เช็คอินตั้งแต่", "Check-in from")}">
        <input type="date" class="filter-input" id="bkTo" value="${esc(ui.bkTo)}" title="${t("เช็คอินถึง", "Check-in to")}">
        ${(ui.bkSearch || ui.bkStatus !== "all" || ui.bkPay !== "all" || ui.bkRoom !== "all" || ui.bkFrom || ui.bkTo) ? `<button class="btn btn-ghost btn-sm" id="bkReset">${t("ล้างตัวกรอง", "Reset")}</button>` : ""}
      </div>

      ${pageItems.length ? `
        <div class="tbl-wrap"><table class="tbl">
          <thead><tr>
            ${c.ref ? `<th class="sortable" data-sort="createdAt">${t("รหัสอ้างอิง", "Reference")}</th>` : ""}
            ${c.guest ? `<th class="sortable" data-sort="name">${t("ลูกค้า", "Guest")}</th>` : ""}
            ${c.room ? `<th>${t("ห้องพัก / รายละเอียด", "Room / Details")}</th>` : ""}
            ${c.stay ? `<th class="sortable" data-sort="checkin">${t("วันเข้าพัก", "Stay Dates")}</th>` : ""}
            ${c.total ? `<th class="sortable" data-sort="total">${t("ยอดรวม", "Total")}</th>` : ""}
            ${c.payment ? `<th>${t("การชำระเงิน", "Payment")}</th>` : ""}
            ${c.status ? `<th class="sortable" data-sort="status">${t("สถานะ", "Status")}</th>` : ""}
            <th></th>
          </tr></thead>
          <tbody>${pageItems.map((i) => {
            const p = paymentLabel(i);
            return `<tr>
              ${c.ref ? `<td class="num"><b>${esc(i.id)}</b><small>${i.source === "line" ? "LINE · " : i.source === "staff" ? "Staff · " : "Web · "}${thDateTime(i.createdAt)}</small></td>` : ""}
              ${c.guest ? `<td><b>${esc(i.name)}</b><small>${esc(i.phone || "–")}</small></td>` : ""}
              ${c.room ? `<td>${i.type === "inquiry" ? `<span class="chip warn">${esc(i.kind || "Inquiry")}</span>` : `${esc(i.roomName || i.roomId)} × ${esc(i.qty || 1)}`}<small>${esc(i.guests || 1)} ${t("ท่าน", "guests")}</small></td>` : ""}
              ${c.stay ? `<td class="num">${thDate(i.checkin)}${i.checkout ? ` → ${thDate(i.checkout)}` : ""}${i.nights ? `<small>${i.nights} ${t("คืน", "nights")}</small>` : ""}</td>` : ""}
              ${c.total ? `<td class="num"><b>${i.total ? "฿" + baht(i.total) : "–"}</b></td>` : ""}
              ${c.payment ? `<td><span class="chip ${p.cls}">${esc(p.text)}</span></td>` : ""}
              ${c.status ? `<td>${statusChip(i.status)}</td>` : ""}
              <td><button class="btn btn-outline btn-xs" data-view-bk="${esc(i.id)}">${t("รายละเอียด", "Details")}</button></td>
            </tr>`;
          }).join("")}</tbody>
        </table></div>
        <div class="pagination">
          <span>${t(`หน้า ${ui.bkPage} จาก ${totalPages} (${list.length} รายการ)`, `Page ${ui.bkPage} of ${totalPages} (${list.length} records)`)}</span>
          <div style="display:flex;gap:6px">
            <button class="btn btn-outline btn-xs" id="pgPrev" ${ui.bkPage <= 1 ? "disabled" : ""}>${ico("chevLeft")} ${t("ก่อนหน้า", "Prev")}</button>
            <button class="btn btn-outline btn-xs" id="pgNext" ${ui.bkPage >= totalPages ? "disabled" : ""}>${t("ถัดไป", "Next")} ${ico("chevRight")}</button>
          </div>
        </div>` : `
        <div class="empty-state">
          <div class="empty-ico">${ico("bookings")}</div>
          <h4>${t("ไม่พบรายการจองตามเงื่อนไข", "No matching bookings")}</h4>
          <p>${t("ลองเปลี่ยนคำค้นหาหรือล้างตัวกรองเพื่อดูรายการทั้งหมด", "Try adjusting your filters or create a new booking.")}</p>
        </div>`}
    </div>
  `;

  let debounce;
  $("#bkSearch").oninput = (e) => {
    ui.bkSearch = e.target.value; ui.bkPage = 1;
    clearTimeout(debounce); debounce = setTimeout(() => renderBookings(el), 220);
  };
  $("#bkStatus").onchange = (e) => { ui.bkStatus = e.target.value; ui.bkPage = 1; renderBookings(el); };
  $("#bkPay").onchange = (e) => { ui.bkPay = e.target.value; ui.bkPage = 1; renderBookings(el); };
  $("#bkRoom").onchange = (e) => { ui.bkRoom = e.target.value; ui.bkPage = 1; renderBookings(el); };
  $("#bkFrom").onchange = (e) => { ui.bkFrom = e.target.value; ui.bkPage = 1; renderBookings(el); };
  $("#bkTo").onchange = (e) => { ui.bkTo = e.target.value; ui.bkPage = 1; renderBookings(el); };
  const rst = $("#bkReset"); if (rst) rst.onclick = () => { Object.assign(ui, { bkSearch: "", bkStatus: "all", bkPay: "all", bkRoom: "all", bkFrom: "", bkTo: "", bkPage: 1 }); renderBookings(el); };
  $$("[data-sort]", el).forEach((th) => th.onclick = () => {
    const k = th.dataset.sort;
    ui.bkDir = ui.bkSort === k && ui.bkDir === "desc" ? "asc" : "desc";
    ui.bkSort = k; renderBookings(el);
  });
  $$("[data-view-bk]", el).forEach((b) => b.onclick = () => {
    const it = items.find((x) => x.id === b.dataset.viewBk);
    if (it) openBookingDrawer(it, () => renderBookings(el));
  });
  const pp = $("#pgPrev"); if (pp) pp.onclick = () => { ui.bkPage--; renderBookings(el); };
  const pn = $("#pgNext"); if (pn) pn.onclick = () => { ui.bkPage++; renderBookings(el); };
  $("#bkAddBtn").onclick = () => openManualBookingModal(() => renderBookings(el));
  $("#bkCsvBtn").onclick = () => {
    const header = ["Ref", "Source", "Type", "Status", "Payment", "Guest", "Phone", "Email", "Room", "Qty", "Checkin", "Checkout", "Nights", "Guests", "Total", "Note", "CreatedAt"];
    const rows = list.map((i) => [i.id, i.source, i.type, i.status, i.paymentStatus || "", i.name, i.phone, i.email, i.roomName, i.qty, i.checkin, i.checkout, i.nights, i.guests, i.total, i.note, i.createdAt].map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(","));
    downloadFile(`thepnakorn-bookings-${isoToday()}.csv`, [header.join(","), ...rows].join("\n"));
    toast(t("ส่งออกไฟล์ CSV แล้ว", "CSV exported"));
  };
  $("#bkColsBtn").onclick = () => {
    openModal({
      title: t("เลือกคอลัมน์ที่แสดง", "Toggle Table Columns"),
      body: `<div style="display:flex;flex-direction:column;gap:10px">${Object.entries({ ref: t("รหัสอ้างอิง", "Reference"), guest: t("ลูกค้า", "Guest"), room: t("ห้องพัก", "Room"), stay: t("วันเข้าพัก", "Stay Dates"), total: t("ยอดรวม", "Total"), payment: t("การชำระเงิน", "Payment"), status: t("สถานะ", "Status") }).map(([k, l]) => `<label class="switch-row"><input type="checkbox" data-col-k="${k}" ${ui.bkCols[k] ? "checked" : ""}>${esc(l)}</label>`).join("")}</div>`,
      footer: `<button class="btn btn-primary btn-sm" id="bkColsDone">${t("เสร็จสิ้น", "Done")}</button>`,
    });
    $$("[data-col-k]").forEach((cb) => cb.onchange = () => { ui.bkCols[cb.dataset.colK] = cb.checked; });
    $("#bkColsDone").onclick = () => { closeModal(); renderBookings(el); };
  };
}

/* =====================================================================
 * 3. ROOM CALENDAR (Hotel PMS Timeline)
 * ===================================================================== */
export function renderCalendar(el) {
  const today = isoToday();
  const start = ui.calStart || addDays(today, -2);
  const days = Array.from({ length: ui.calDays }, (_, i) => addDays(start, i));
  const rooms = sortedRooms();
  const inv = store.inventory;
  const bookings = allBookings().filter((b) => b.status !== "cancelled" && b.checkin && b.checkout);

  // Build rows: physical rooms from inventory grouped by type, or room types if inventory empty
  const rows = inv.length
    ? inv.map((r) => ({ id: r.id, label: r.id, sub: rooms.find((x) => x.id === r.roomId)?.name || r.roomId, roomId: r.roomId, isPhysical: true }))
    : rooms.map((r) => ({ id: r.id, label: r.name, sub: r.units ? `${r.units} ${t("ห้อง", "units")}` : "", roomId: r.id, isPhysical: false }));

  el.innerHTML = `
    <div class="page-head">
      <div>
        <h1>${t("ปฏิทินการจอง (PMS Timeline)", "Booking Calendar Timeline")}</h1>
        <p>${t("มุมมองไทม์ไลน์ห้องพักรายวัน พร้อมแถบสถานะการจองและตัวชี้วัดวันนี้", "Hotel PMS room timeline with booking bars and today indicator")}</p>
      </div>
      <div class="page-actions">
        <button class="btn btn-outline btn-sm" id="calPrev">${ico("chevLeft")}</button>
        <input type="date" class="filter-input" id="calDate" value="${start}">
        <button class="btn btn-outline btn-sm" id="calNext">${ico("chevRight")}</button>
        <button class="btn btn-outline btn-sm" id="calToday">${t("วันนี้", "Today")}</button>
        <select class="filter-select" id="calRange">
          <option value="7" ${ui.calDays === 7 ? "selected" : ""}>${t("รายสัปดาห์ (7 วัน)", "Weekly (7d)")}</option>
          <option value="14" ${ui.calDays === 14 ? "selected" : ""}>${t("14 วัน", "14 Days")}</option>
          <option value="30" ${ui.calDays === 30 ? "selected" : ""}>${t("รายเดือน (30 วัน)", "Monthly (30d)")}</option>
        </select>
        <button class="btn btn-primary btn-sm" id="calNewBk">${ico("plus")} ${t("เพิ่มการจอง", "New Booking")}</button>
      </div>
    </div>

    <div class="card" style="padding:14px">
      <div class="chart-legend" style="margin:0 0 12px">
        <span><i style="background:var(--success)"></i>${t("ยืนยันแล้ว", "Confirmed")}</span>
        <span><i style="background:var(--info)"></i>${t("เช็คอินแล้ว", "Checked-in")}</span>
        <span><i style="background:var(--warning)"></i>${t("รออนุมัติ / รอชำระ", "Pending")}</span>
        <span><i style="background:#64748B"></i>${t("เช็คเอาท์แล้ว", "Checked-out")}</span>
      </div>
      <div class="pms-cal-wrap">
        <table class="pms-cal">
          <thead>
            <tr>
              <th class="sticky-col">${inv.length ? t("หมายเลขห้อง", "Room #") : t("ประเภทห้อง", "Room Type")}</th>
              ${days.map((d) => {
                const dt = new Date(d + "T00:00:00");
                const isWe = [0, 6].includes(dt.getDay());
                return `<th class="${d === today ? "today" : isWe ? "we" : ""}"><div>${dt.toLocaleDateString(store.lang === "en" ? "en-GB" : "th-TH", { weekday: "short" })}</div><b class="num">${dt.getDate()}</b></th>`;
              }).join("")}
            </tr>
          </thead>
          <tbody>
            ${rows.map((row) => {
              const rowBookings = bookings.filter((b) => row.isPhysical ? (b.assignedRoom === row.id || (!b.assignedRoom && b.roomId === row.roomId)) : b.roomId === row.roomId);
              const cells = [];
              for (let i = 0; i < days.length; i++) {
                const d = days[i];
                const match = rowBookings.find((b) => (b.checkin === d) || (i === 0 && b.checkin < d && b.checkout > d));
                if (match && !row.isPhysical) {
                  // For room-type rows, show bar on start cell spanning nights
                  const spanEnd = days.findIndex((x) => x >= match.checkout);
                  const span = (spanEnd === -1 ? days.length : spanEnd) - i;
                  const safeSpan = Math.max(1, span);
                  cells.push(`<td colspan="${safeSpan}" class="${d === today ? "today-col" : ""}"><button type="button" class="pms-bar st-${esc(match.status)}" data-cal-bk="${esc(match.id)}" title="${esc(match.name)} (${match.id})">${esc(match.name)} · ${match.id}</button></td>`);
                  i += safeSpan - 1;
                } else if (match && row.isPhysical && match.assignedRoom === row.id) {
                  const spanEnd = days.findIndex((x) => x >= match.checkout);
                  const span = Math.max(1, (spanEnd === -1 ? days.length : spanEnd) - i);
                  cells.push(`<td colspan="${span}" class="${d === today ? "today-col" : ""}"><button type="button" class="pms-bar st-${esc(match.status)}" data-cal-bk="${esc(match.id)}">${esc(match.name)}</button></td>`);
                  i += span - 1;
                } else {
                  cells.push(`<td class="${d === today ? "today-col" : ""}"></td>`);
                }
              }
              return `<tr><td class="sticky-col"><div>${esc(row.label)}</div><small style="color:var(--text-muted);font-weight:400">${esc(row.sub)}</small></td>${cells.join("")}</tr>`;
            }).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;

  $("#calPrev").onclick = () => { ui.calStart = addDays(start, -ui.calDays); renderCalendar(el); };
  $("#calNext").onclick = () => { ui.calStart = addDays(start, ui.calDays); renderCalendar(el); };
  $("#calToday").onclick = () => { ui.calStart = ""; renderCalendar(el); };
  $("#calDate").onchange = (e) => { ui.calStart = e.target.value; renderCalendar(el); };
  $("#calRange").onchange = (e) => { ui.calDays = +e.target.value; renderCalendar(el); };
  $("#calNewBk").onclick = () => openManualBookingModal(() => renderCalendar(el));
  $$("[data-cal-bk]", el).forEach((b) => b.onclick = () => {
    const it = bookings.find((x) => x.id === b.dataset.calBk);
    if (it) openBookingDrawer(it, () => renderCalendar(el));
  });
}

/* =====================================================================
 * 4. ROOM AVAILABILITY MATRIX
 * ===================================================================== */
export function renderAvailability(el) {
  const today = isoToday();
  const start = ui.avStart || today;
  const days = Array.from({ length: ui.avDays }, (_, i) => addDays(start, i));
  const rooms = sortedRooms();
  const bm = bookedMap();

  el.innerHTML = `
    <div class="page-head">
      <div>
        <h1>${t("ห้องว่างและโควต้าการขาย", "Room Availability Matrix")}</h1>
        <p>${t("ตรวจสอบจำนวนห้องว่างคงเหลือรายวันและช่วงราคาพิเศษอัตโนมัติ", "Real-time daily room availability and seasonal pricing calendar")}</p>
      </div>
      <div class="page-actions">
        <button class="btn btn-outline btn-sm" id="avPrev">${ico("chevLeft")} ${ui.avDays}d</button>
        <input type="date" class="filter-input" id="avDate" value="${start}">
        <button class="btn btn-outline btn-sm" id="avNext">${ui.avDays}d ${ico("chevRight")}</button>
        <button class="btn btn-outline btn-sm" id="avToday">${t("วันนี้", "Today")}</button>
      </div>
    </div>
    <div class="card" style="padding:14px">
      <div class="pms-cal-wrap">
        <table class="pms-cal">
          <thead>
            <tr>
              <th class="sticky-col">${t("ประเภทห้อง", "Room Type")}</th>
              ${days.map((d) => {
                const dt = new Date(d + "T00:00:00");
                return `<th class="${d === today ? "today" : [0, 6].includes(dt.getDay()) ? "we" : ""}"><div>${dt.toLocaleDateString(store.lang === "en" ? "en-GB" : "th-TH", { weekday: "short" })}</div><b class="num">${dt.getDate()}</b></th>`;
              }).join("")}
            </tr>
          </thead>
          <tbody>
            ${rooms.map((r) => `
              <tr>
                <td class="sticky-col"><div>${esc(r.name)}</div><small style="color:var(--text-muted);font-weight:400">${r.units ? `${r.units} ${t("ห้อง", "units")}` : t("ไม่จำกัด", "Unlimited")} · ฿${baht(r.price)}</small></td>
                ${days.map((d) => {
                  const used = (bm[d] && bm[d][r.id]) || 0;
                  const left = r.units ? Math.max(0, r.units - used) : null;
                  const cls = left === null ? (used ? "info" : "") : left === 0 ? "bad" : left <= Math.ceil(r.units * 0.2) ? "warn" : "ok";
                  return `<td class="av-cell num ${cls}" title="${t("จองแล้ว", "Booked")}: ${used}">${left === null ? (used || "·") : left}</td>`;
                }).join("")}
              </tr>`).join("")}
            <tr>
              <td class="sticky-col" style="background:var(--surface-subtle)">${t("ราคาพิเศษ / เทศกาล", "Seasonal Rate")}</td>
              ${days.map((d) => {
                const s = seasonFor(d);
                return `<td class="num" style="font-size:11px;font-weight:600;color:var(--primary)" title="${s ? esc(s.name) : ""}">${s ? `${s.pct > 0 ? "+" : ""}${s.pct}%` : "–"}</td>`;
              }).join("")}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `;
  $("#avPrev").onclick = () => { ui.avStart = addDays(start, -ui.avDays); renderAvailability(el); };
  $("#avNext").onclick = () => { ui.avStart = addDays(start, ui.avDays); renderAvailability(el); };
  $("#avToday").onclick = () => { ui.avStart = ""; renderAvailability(el); };
  $("#avDate").onchange = (e) => { ui.avStart = e.target.value; renderAvailability(el); };
}

/* =====================================================================
 * 5. ROOM BOARD (Hotel Room Board — Grid & List Views)
 * ===================================================================== */
export function renderRoomsBoard(el) {
  const rooms = sortedRooms();
  const inv = store.inventory;
  const floors = [...new Set(inv.map((r) => r.floor).filter(Boolean))].sort();
  const q = ui.rbSearch.trim().toLowerCase();
  const filtered = inv.filter((r) => {
    if (ui.rbType !== "all" && r.roomId !== ui.rbType) return false;
    if (ui.rbFloor !== "all" && r.floor !== ui.rbFloor) return false;
    if (ui.rbStatus !== "all" && r.status !== ui.rbStatus) return false;
    if (q && !`${r.id} ${r.floor} ${r.note} ${r.guestName || ""}`.toLowerCase().includes(q)) return false;
    return true;
  });

  const openRoomModal = (existing = null) => {
    openModal({
      title: existing ? `${t("แก้ไขห้อง", "Edit Room")} ${existing.id}` : t("เพิ่มหมายเลขห้องใหม่", "Add Physical Room"),
      body: `
        <form id="invModalForm" class="form-grid">
          <div class="field"><label>${t("หมายเลขห้อง", "Room Number")}</label><input id="imNum" value="${esc(existing?.id || "")}" ${existing ? "readonly" : ""} required maxlength="30" placeholder="เช่น 201"></div>
          <div class="field"><label>${t("ประเภทห้อง", "Room Type")}</label><select id="imType">${rooms.map((r) => `<option value="${esc(r.id)}" ${existing?.roomId === r.id ? "selected" : ""}>${esc(r.name)}</option>`).join("")}</select></div>
          <div class="field"><label>${t("ชั้น", "Floor")}</label><input id="imFloor" value="${esc(existing?.floor || "")}" placeholder="เช่น 2"></div>
          <div class="field"><label>${t("สถานะห้อง", "Room Status")}</label><select id="imStatus">${Object.entries(ROOM_STATUS).map(([k, v]) => `<option value="${k}" ${(existing?.status || "ready") === k ? "selected" : ""}>${esc(t(v.th, v.en))}</option>`).join("")}</select></div>
          <div class="field"><label>${t("ชื่อผู้เข้าพัก (ถ้ามี)", "Guest Name (Optional)")}</label><input id="imGuest" value="${esc(existing?.guestName || "")}"></div>
          <div class="field"><label>${t("วันเช็คเอาท์ (ถ้ามี)", "Check-out Date")}</label><input type="date" id="imOut" value="${esc(existing?.checkout || "")}"></div>
          <div class="field full"><label>${t("หมายเหตุงานแม่บ้าน / ซ่อมบำรุง", "Housekeeping / Maintenance Note")}</label><textarea id="imNote" rows="2">${esc(existing?.note || "")}</textarea></div>
        </form>`,
      footer: `
        ${existing ? `<button type="button" class="btn btn-danger btn-sm" id="imDel" style="margin-right:auto">${ico("trash")} ${t("ลบห้อง", "Delete")}</button>` : ""}
        <button type="button" class="btn btn-outline btn-sm" id="imCancel">${t("ยกเลิก", "Cancel")}</button>
        <button type="submit" form="invModalForm" class="btn btn-primary btn-sm">${t("บันทึก", "Save")}</button>`,
    });
    $("#imCancel").onclick = closeModal;
    const del = $("#imDel");
    if (del) del.onclick = async () => {
      const ok = await confirmDialog({ title: t("ยืนยันการลบห้อง", "Delete Room"), message: t(`ลบหมายเลขห้อง ${existing.id}?`, `Delete room ${existing.id}?`), danger: true });
      if (!ok) return;
      await dbApi.delDoc(`inventory/${existing.id}`);
      await logAct(`ลบหมายเลขห้อง ${existing.id}`);
      toast(t("ลบห้องแล้ว", "Room deleted"));
      await loadAllData(); renderRoomsBoard(el);
    };
    $("#invModalForm").onsubmit = async (e) => {
      e.preventDefault();
      const id = $("#imNum").value.trim().toUpperCase();
      if (!/^[A-Za-z0-9_-]{1,30}$/.test(id)) { toast(t("หมายเลขห้องต้องเป็นตัวอักษร/ตัวเลขเท่านั้น", "Invalid room number"), "err"); return; }
      try {
        await dbApi.setDoc(`inventory/${id}`, {
          roomId: $("#imType").value, floor: $("#imFloor").value.trim(),
          status: $("#imStatus").value, guestName: $("#imGuest").value.trim(),
          checkout: $("#imOut").value, note: $("#imNote").value.trim(),
          updatedAt: new Date().toISOString(),
        });
        await logAct(`อัปเดตทะเบียนห้อง ${id}`);
        toast(t("บันทึกข้อมูลห้องแล้ว", "Room saved"));
        closeModal(); await loadAllData(); renderRoomsBoard(el);
      } catch (err) { toast(err.message, "err"); }
    };
  };

  el.innerHTML = `
    <div class="page-head">
      <div>
        <h1>${t("จัดการห้องรายหมายเลข (Room Board)", "Hotel Room Board")}</h1>
        <p>${t("ติดตามสถานะห้องพักจริง แม่บ้าน และงานซ่อมบำรุงแบบเรียลไทม์", "Real-time physical room status, housekeeping and maintenance board")}</p>
      </div>
      <div class="page-actions">
        <button class="btn ${ui.rbView === "grid" ? "btn-primary" : "btn-outline"} btn-sm" id="rbGrid">${ico("grid")} Grid</button>
        <button class="btn ${ui.rbView === "list" ? "btn-primary" : "btn-outline"} btn-sm" id="rbList">${ico("list")} List</button>
        <button class="btn btn-primary btn-sm" id="rbAdd">${ico("plus")} ${t("เพิ่มห้อง", "Add Room")}</button>
      </div>
    </div>

    <div class="grid-kpi" style="grid-template-columns:repeat(5,minmax(0,1fr))">
      ${Object.entries(ROOM_STATUS).map(([k, v]) => `
        <div class="kpi" style="cursor:pointer" data-rb-stat="${k}">
          <div class="kpi-top"><span class="kpi-lbl">${esc(t(v.th, v.en))}</span>${statusChip(k, ROOM_STATUS)}</div>
          <div class="kpi-val num">${inv.filter((r) => r.status === k).length}</div>
        </div>`).join("")}
    </div>

    <div class="card">
      <div class="toolbar">
        <input class="filter-input grow" id="rbSearch" value="${esc(ui.rbSearch)}" placeholder="${t("ค้นหาหมายเลขห้อง ชื่อผู้เข้าพัก หมายเหตุ…", "Search room number, guest, note…")}">
        <select class="filter-select" id="rbType"><option value="all">${t("ทุกประเภทห้อง", "All Types")}</option>${rooms.map((r) => `<option value="${esc(r.id)}" ${ui.rbType === r.id ? "selected" : ""}>${esc(r.name)}</option>`).join("")}</select>
        <select class="filter-select" id="rbFloor"><option value="all">${t("ทุกชั้น", "All Floors")}</option>${floors.map((f) => `<option value="${esc(f)}" ${ui.rbFloor === f ? "selected" : ""}>${t("ชั้น", "Floor")} ${esc(f)}</option>`).join("")}</select>
        <select class="filter-select" id="rbStatus"><option value="all">${t("ทุกสถานะ", "All Status")}</option>${Object.entries(ROOM_STATUS).map(([k, v]) => `<option value="${k}" ${ui.rbStatus === k ? "selected" : ""}>${esc(t(v.th, v.en))}</option>`).join("")}</select>
      </div>

      ${filtered.length ? (ui.rbView === "grid" ? `
        <div class="grid-rooms">
          ${filtered.map((r) => {
            const rt = rooms.find((x) => x.id === r.roomId);
            return `
              <div class="room-card st-${esc(r.status || "ready")}">
                <div class="room-card-top">
                  <div>
                    <div class="room-num">${esc(r.id)}</div>
                    <div class="room-meta">${esc(rt?.name || r.roomId)} ${r.floor ? `· ${t("ชั้น", "Fl.")} ${esc(r.floor)}` : ""}</div>
                  </div>
                  ${statusChip(r.status, ROOM_STATUS)}
                </div>
                ${r.guestName ? `<div class="room-guest"><b>${esc(r.guestName)}</b>${r.checkout ? `<div style="color:var(--text-muted)">${t("เช็คเอาท์", "Out")}: ${thDate(r.checkout)}</div>` : ""}</div>` : ""}
                ${r.note ? `<div style="font-size:12px;color:var(--text-muted)">${esc(r.note)}</div>` : ""}
                <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;padding-top:8px;border-top:1px solid var(--border)">
                  <b class="num" style="font-size:13px">฿${baht(rt?.price || 0)}</b>
                  <div style="display:flex;gap:6px">
                    <select class="filter-select" style="height:28px;font-size:11.5px;padding:0 6px" data-quick-room="${esc(r.id)}">
                      ${Object.entries(ROOM_STATUS).map(([k, v]) => `<option value="${k}" ${r.status === k ? "selected" : ""}>${esc(t(v.th, v.en))}</option>`).join("")}
                    </select>
                    <button class="btn btn-outline btn-xs" data-edit-inv="${esc(r.id)}">${t("แก้", "Edit")}</button>
                  </div>
                </div>
              </div>`;
          }).join("")}
        </div>` : `
        <div class="tbl-wrap"><table class="tbl">
          <thead><tr><th>${t("ห้อง", "Room")}</th><th>${t("ประเภท", "Type")}</th><th>${t("ชั้น", "Floor")}</th><th>${t("สถานะ", "Status")}</th><th>${t("ผู้เข้าพัก", "Guest")}</th><th>${t("ราคา", "Rate")}</th><th></th></tr></thead>
          <tbody>${filtered.map((r) => {
            const rt = rooms.find((x) => x.id === r.roomId);
            return `<tr><td><b>${esc(r.id)}</b></td><td>${esc(rt?.name || r.roomId)}</td><td>${esc(r.floor || "–")}</td><td>${statusChip(r.status, ROOM_STATUS)}</td><td>${esc(r.guestName || "–")}</td><td class="num">฿${baht(rt?.price || 0)}</td><td><button class="btn btn-outline btn-xs" data-edit-inv="${esc(r.id)}">${t("แก้ไข", "Edit")}</button></td></tr>`;
          }).join("")}</tbody>
        </table></div>`) : `
        <div class="empty-state">
          <div class="empty-ico">${ico("bed")}</div>
          <h4>${t("ยังไม่มีทะเบียนห้องรายหมายเลข", "No physical rooms registered")}</h4>
          <p>${t("เพิ่มหมายเลขห้องพักจริงเพื่อติดตามสถานะแม่บ้าน การเข้าพัก และซ่อมบำรุง", "Add physical room numbers to track housekeeping, occupancy, and maintenance.")}</p>
          <button class="btn btn-primary btn-sm" id="rbAddEmpty">${ico("plus")} ${t("เพิ่มห้องแรก", "Add First Room")}</button>
        </div>`}
    </div>
  `;

  $("#rbGrid").onclick = () => { ui.rbView = "grid"; renderRoomsBoard(el); };
  $("#rbList").onclick = () => { ui.rbView = "list"; renderRoomsBoard(el); };
  $("#rbAdd").onclick = () => openRoomModal();
  const ae = $("#rbAddEmpty"); if (ae) ae.onclick = () => openRoomModal();
  $("#rbSearch").oninput = (e) => { ui.rbSearch = e.target.value; renderRoomsBoard(el); };
  $("#rbType").onchange = (e) => { ui.rbType = e.target.value; renderRoomsBoard(el); };
  $("#rbFloor").onchange = (e) => { ui.rbFloor = e.target.value; renderRoomsBoard(el); };
  $("#rbStatus").onchange = (e) => { ui.rbStatus = e.target.value; renderRoomsBoard(el); };
  $$("[data-rb-stat]", el).forEach((c) => c.onclick = () => { ui.rbStatus = ui.rbStatus === c.dataset.rbStat ? "all" : c.dataset.rbStat; renderRoomsBoard(el); });
  $$("[data-edit-inv]", el).forEach((b) => b.onclick = () => openRoomModal(inv.find((x) => x.id === b.dataset.editInv)));
  $$("[data-quick-room]", el).forEach((sel) => sel.onchange = async () => {
    const r = inv.find((x) => x.id === sel.dataset.quickRoom);
    if (!r) return;
    try {
      await dbApi.setDoc(`inventory/${r.id}`, { ...r, status: sel.value, updatedAt: new Date().toISOString() });
      await logAct(`เปลี่ยนสถานะห้อง ${r.id} เป็น ${ROOM_STATUS[sel.value]?.th || sel.value}`);
      toast(t(`อัปเดตห้อง ${r.id} แล้ว`, `Room ${r.id} updated`));
      await loadAllData(); renderRoomsBoard(el);
    } catch (e) { toast(e.message, "err"); }
  });
}

/* =====================================================================
 * 6. CHECK-IN / CHECK-OUT DESK
 * ===================================================================== */
export function renderCheckinCheckout(el) {
  const today = isoToday();
  const bookings = allBookings().filter((b) => b.status !== "cancelled");
  const arrivals = bookings.filter((b) => b.checkin === today);
  const departures = bookings.filter((b) => b.checkout === today);
  const inHouse = bookings.filter((b) => b.status === "checkedin");

  const row = (b, action) => `
    <tr>
      <td class="num"><b>${esc(b.id)}</b></td>
      <td><b>${esc(b.name)}</b><small>${esc(b.phone || "")}</small></td>
      <td>${esc(b.roomName)} × ${b.qty || 1}<small>${thDate(b.checkin)} → ${thDate(b.checkout)}</small></td>
      <td>${statusChip(b.status)}</td>
      <td style="text-align:right">
        ${action === "in" && b.status !== "checkedin" ? `<button class="btn btn-primary btn-xs" data-desk-in="${esc(b.id)}">${t("เช็คอิน", "Check-in")}</button>` : ""}
        ${action === "out" && b.status !== "checkedout" ? `<button class="btn btn-gold btn-xs" data-desk-out="${esc(b.id)}">${t("เช็คเอาท์", "Check-out")}</button>` : ""}
        <button class="btn btn-outline btn-xs" data-desk-view="${esc(b.id)}">${t("ดู", "View")}</button>
      </td>
    </tr>`;

  el.innerHTML = `
    <div class="page-head">
      <div>
        <h1>${t("เคาน์เตอร์ Check-in / Check-out", "Front Desk Check-in / Check-out")}</h1>
        <p>${t(`ประจำวันที่ ${thDate(today)}`, `Operations for ${thDate(today)}`)}</p>
      </div>
    </div>
    <div class="grid-3">
      <div class="kpi"><div class="kpi-top"><span class="kpi-lbl">${t("รอเช็คอินวันนี้", "Arrivals Today")}</span><span class="kpi-ico info">${ico("door")}</span></div><div class="kpi-val num">${arrivals.length}</div></div>
      <div class="kpi"><div class="kpi-top"><span class="kpi-lbl">${t("รอเช็คเอาท์วันนี้", "Departures Today")}</span><span class="kpi-ico gold">${ico("logout")}</span></div><div class="kpi-val num">${departures.length}</div></div>
      <div class="kpi"><div class="kpi-top"><span class="kpi-lbl">${t("กำลังเข้าพัก (In-House)", "In-House Guests")}</span><span class="kpi-ico ok">${ico("users")}</span></div><div class="kpi-val num">${inHouse.length}</div></div>
    </div>
    <div class="grid-2">
      <div class="card">
        <div class="card-head"><h3>${t("รายการเช็คอินวันนี้", "Today's Arrivals")}</h3></div>
        ${arrivals.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Ref</th><th>${t("ผู้เข้าพัก", "Guest")}</th><th>${t("ห้อง", "Room")}</th><th>${t("สถานะ", "Status")}</th><th></th></tr></thead><tbody>${arrivals.map((b) => row(b, "in")).join("")}</tbody></table></div>` : `<div class="empty-state"><p>${t("ไม่มีรายการเช็คอินวันนี้", "No arrivals today")}</p></div>`}
      </div>
      <div class="card">
        <div class="card-head"><h3>${t("รายการเช็คเอาท์วันนี้", "Today's Departures")}</h3></div>
        ${departures.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Ref</th><th>${t("ผู้เข้าพัก", "Guest")}</th><th>${t("ห้อง", "Room")}</th><th>${t("สถานะ", "Status")}</th><th></th></tr></thead><tbody>${departures.map((b) => row(b, "out")).join("")}</tbody></table></div>` : `<div class="empty-state"><p>${t("ไม่มีรายการเช็คเอาท์วันนี้", "No departures today")}</p></div>`}
      </div>
    </div>
  `;
  $$("[data-desk-in]", el).forEach((btn) => btn.onclick = () => updateBookingStatus(bookings.find((x) => x.id === btn.dataset.deskIn), "checkedin", () => renderCheckinCheckout(el)));
  $$("[data-desk-out]", el).forEach((btn) => btn.onclick = () => updateBookingStatus(bookings.find((x) => x.id === btn.dataset.deskOut), "checkedout", () => renderCheckinCheckout(el)));
  $$("[data-desk-view]", el).forEach((btn) => btn.onclick = () => openBookingDrawer(bookings.find((x) => x.id === btn.dataset.deskView), () => renderCheckinCheckout(el)));
}

/* =====================================================================
 * 7. GUEST DIRECTORY
 * ===================================================================== */
export function renderGuests(el) {
  const bookings = allBookings();
  const map = new Map();
  bookings.forEach((b) => {
    const key = (b.phone || b.email || b.name || b.id).trim().toLowerCase();
    const g = map.get(key) || { key, name: b.name || "–", phone: b.phone || "–", email: b.email || "–", stays: 0, spend: 0, lastStay: "", items: [] };
    g.stays++;
    if (b.status !== "cancelled") g.spend += +b.total || 0;
    if ((b.checkin || "") > g.lastStay) g.lastStay = b.checkin || "";
    g.items.push(b);
    map.set(key, g);
  });
  const q = ui.guestSearch.trim().toLowerCase();
  const list = [...map.values()]
    .filter((g) => !q || `${g.name} ${g.phone} ${g.email}`.toLowerCase().includes(q))
    .sort((a, b) => b.spend - a.spend);

  el.innerHTML = `
    <div class="page-head">
      <div><h1>${t("ข้อมูลผู้เข้าพัก (Guest Directory)", "Guest Directory")}</h1><p>${t(`รวบรวมจากประวัติการจองจริงทั้งหมด ${list.length} ท่าน`, `${list.length} unique guests from real booking records`)}</p></div>
    </div>
    <div class="card">
      <div class="toolbar"><input class="filter-input grow" id="gSearch" value="${esc(ui.guestSearch)}" placeholder="${t("ค้นหาชื่อ เบอร์โทร อีเมลผู้เข้าพัก…", "Search guest name, phone, email…")}"></div>
      ${list.length ? `
        <div class="tbl-wrap"><table class="tbl">
          <thead><tr><th>${t("ชื่อผู้เข้าพัก", "Guest Name")}</th><th>${t("ติดต่อ", "Contact")}</th><th>${t("จำนวนการจอง", "Bookings")}</th><th>${t("ยอดใช้จ่ายรวม", "Total Spend")}</th><th>${t("เข้าพักล่าสุด", "Last Stay")}</th><th></th></tr></thead>
          <tbody>${list.map((g, idx) => `
            <tr>
              <td><b>${esc(g.name)}</b></td>
              <td><span class="num">${esc(g.phone)}</span><small>${esc(g.email)}</small></td>
              <td class="num">${g.stays}</td>
              <td class="num"><b>฿${baht(g.spend)}</b></td>
              <td class="num">${thDate(g.lastStay)}</td>
              <td><button class="btn btn-outline btn-xs" data-g-idx="${idx}">${t("ประวัติ", "History")}</button></td>
            </tr>`).join("")}</tbody>
        </table></div>` : `<div class="empty-state"><h4>${t("ยังไม่มีข้อมูลผู้เข้าพัก", "No guests yet")}</h4></div>`}
    </div>
  `;
  $("#gSearch").oninput = (e) => { ui.guestSearch = e.target.value; renderGuests(el); };
  $$("[data-g-idx]", el).forEach((b) => b.onclick = () => {
    const g = list[+b.dataset.gIdx];
    openDrawer({
      title: `${g.name} · ${t("ประวัติการเข้าพัก", "Stay History")}`,
      body: `<div class="kv-list">${g.items.map((x) => `<div class="kv-row"><span><b>${esc(x.id)}</b> · ${esc(x.roomName)}<br><small>${thDate(x.checkin)} → ${thDate(x.checkout)}</small></span><span style="text-align:right"><b>฿${baht(x.total)}</b><br>${statusChip(x.status)}</span></div>`).join("")}</div>`,
    });
  });
}
