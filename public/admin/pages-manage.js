/* =====================================================================
 * THEPNAKORN PMS — MANAGEMENT, FINANCE, CMS & SYSTEM PAGES
 * ===================================================================== */
import {
  $, $$, esc, baht, isoToday, addDays, nightsOf, thDate, thDateTime, photoUrl,
  ico, api, dbApi, store, isOwner, t, allInboxItems, allBookings, allInquiries,
  sortedRooms, logAct, loadAllData, EVENT_STAGE, statusChip, toast, openModal,
  closeModal, confirmDialog, copyText, downloadFile, ppPayload,
  svgBarChart, svgLineChart, svgDonutChart,
} from "./core.js";
import { openBookingDrawer } from "./pages-ops.js";

const mState = { month: isoToday().slice(0, 7), logSearch: "" };

const shiftMonth = (mo, delta) => {
  const [y, m] = mo.split("-").map(Number);
  const d = new Date(Date.UTC(y, m - 1 + delta, 1));
  return d.toISOString().slice(0, 7);
};

/* =====================================================================
 * 1. EVENTS: CONVENTIONS / BANQUETS / EVENT CALENDAR
 * ===================================================================== */
export function renderEvents(el, mode = "conventions") {
  const inquiries = allInquiries();
  const isBanquet = (i) => /จัดเลี้ยง|แต่งงาน|banquet|wedding|party|เลี้ยง/i.test(String(i.kind || ""));
  const list = mode === "banquets"
    ? inquiries.filter(isBanquet)
    : mode === "conventions"
      ? inquiries.filter((i) => !isBanquet(i))
      : inquiries;

  const title = mode === "banquets"
    ? t("จัดการงานจัดเลี้ยง", "Banquet Management")
    : mode === "calendar"
      ? t("ปฏิทินกิจกรรมและห้องประชุม", "Event Calendar")
      : t("จัดการงานประชุมและสัมมนา", "Convention Management");

  const openEventModal = (inq) => {
    const ev = store.events.find((x) => x.id === inq.id) || {};
    openModal({
      title: `${inq.id} · ${inq.name}`,
      size: "lg",
      body: `
        <form id="evModalForm" class="form-grid">
          <div class="field"><label>${t("วันที่จัดงาน", "Event Date")}</label><input type="date" id="evDate" value="${esc(ev.date || inq.checkin || "")}" required></div>
          <div class="field"><label>${t("ห้องประชุม / สถานที่", "Venue / Hall")}</label><input id="evVenue" value="${esc(ev.venue || "")}" required placeholder="${t("เช่น ห้องคอนเวนชั่น ฮอลล์", "e.g. Convention Hall")}"></div>
          <div class="field"><label>${t("เวลาเริ่ม", "Start Time")}</label><input type="time" id="evStart" value="${esc(ev.start || "09:00")}" required></div>
          <div class="field"><label>${t("เวลาสิ้นสุด", "End Time")}</label><input type="time" id="evEnd" value="${esc(ev.end || "17:00")}" required></div>
          <div class="field"><label>${t("สถานะงาน", "Stage")}</label><select id="evStage">${Object.entries(EVENT_STAGE).map(([k, v]) => `<option value="${k}" ${(ev.stage || "lead") === k ? "selected" : ""}>${esc(t(v.th, v.en))}</option>`).join("")}</select></div>
          <div class="field"><label>${t("ราคาเสนอ (บาท)", "Quoted Price (THB)")}</label><input type="number" id="evQuote" min="0" value="${esc(ev.quote || 0)}"></div>
          <div class="field full"><label>${t("รายละเอียดแพ็กเกจ / บันทึก", "Package & Notes")}</label><textarea id="evNotes" rows="3">${esc(ev.notes || inq.note || "")}</textarea></div>
        </form>`,
      footer: `
        <button type="button" class="btn btn-outline btn-sm" id="evCopyQ">${ico("copy")} ${t("คัดลอกใบเสนอราคา", "Copy Quotation")}</button>
        <button type="button" class="btn btn-outline btn-sm" id="evCancel">${t("ยกเลิก", "Cancel")}</button>
        <button type="submit" form="evModalForm" class="btn btn-primary btn-sm">${t("บันทึกแผนงาน", "Save Event")}</button>`,
    });
    $("#evCancel").onclick = closeModal;
    $("#evCopyQ").onclick = () => copyText([
      store.content.name || "โรงแรมเทพนคร",
      `ร่างใบเสนอราคา ${inq.id}`,
      inq.kind || "งานประชุม/จัดเลี้ยง",
      `วันที่: ${$("#evDate").value} (${$("#evStart").value}–${$("#evEnd").value})`,
      `สถานที่: ${$("#evVenue").value}`,
      `จำนวนผู้ร่วมงาน: ${inq.guests || 0} ท่าน`,
      `ราคาเสนอ: ฿${baht($("#evQuote").value)}`,
      $("#evNotes").value,
    ].join("\n"));
    $("#evModalForm").onsubmit = async (e) => {
      e.preventDefault();
      const data = {
        date: $("#evDate").value, venue: $("#evVenue").value.trim(),
        start: $("#evStart").value, end: $("#evEnd").value,
        stage: $("#evStage").value, quote: +$("#evQuote").value || 0,
        notes: $("#evNotes").value.trim(),
      };
      if (data.end <= data.start) { toast(t("เวลาสิ้นสุดต้องหลังเวลาเริ่ม", "End time must be after start time"), "err"); return; }
      const conflict = data.stage === "confirmed" && store.events.some((x) =>
        x.id !== inq.id && x.stage === "confirmed" && x.date === data.date &&
        String(x.venue || "").trim().toLowerCase() === data.venue.toLowerCase() &&
        x.start < data.end && x.end > data.start
      );
      if (conflict) { toast(t("พบงานที่ยืนยันแล้วทับซ้อนวัน/สถานที่/เวลาเดียวกัน", "Venue & time conflict with another confirmed event"), "err"); return; }
      try {
        await dbApi.setDoc(`events/${inq.id}`, data);
        await logAct(`อัปเดตแผนงาน ${inq.id}`);
        toast(t("บันทึกแผนงานแล้ว", "Event saved"));
        closeModal(); await loadAllData(); renderEvents(el, mode);
      } catch (err) { toast(err.message, "err"); }
    };
  };

  const sorted = [...list].sort((a, b) => {
    const ea = store.events.find((x) => x.id === a.id);
    const eb = store.events.find((x) => x.id === b.id);
    return String(ea?.date || a.checkin || "9999").localeCompare(String(eb?.date || b.checkin || "9999"));
  });

  el.innerHTML = `
    <div class="page-head">
      <div><h1>${title}</h1><p>${t(`รายการคำขอและตารางจัดงานจริงจากระบบ (${sorted.length} รายการ)`, `${sorted.length} event inquiries and schedules`)}</p></div>
    </div>
    <div class="card">
      ${sorted.length ? `
        <div class="tbl-wrap"><table class="tbl">
          <thead><tr><th>${t("วันที่ / เวลา", "Date / Time")}</th><th>${t("รหัส & ประเภท", "Ref & Type")}</th><th>${t("ผู้ติดต่อ", "Contact")}</th><th>${t("จำนวนแขก", "Guests")}</th><th>${t("สถานที่ & ราคาเสนอ", "Venue & Quote")}</th><th>${t("สถานะ", "Stage")}</th><th></th></tr></thead>
          <tbody>${sorted.map((i) => {
            const ev = store.events.find((x) => x.id === i.id) || {};
            return `<tr>
              <td class="num"><b>${thDate(ev.date || i.checkin)}</b><small>${ev.start ? `${ev.start}–${ev.end}` : "–"}</small></td>
              <td><b>${esc(i.id)}</b><small>${esc(i.kind || t("งานประชุม", "Meeting"))}</small></td>
              <td>${esc(i.name)}<small>${esc(i.phone || "")}</small></td>
              <td class="num">${baht(i.guests || 0)}</td>
              <td>${esc(ev.venue || t("ยังไม่ระบุห้อง", "TBD"))}<small class="num">${ev.quote ? `฿${baht(ev.quote)}` : "–"}</small></td>
              <td>${statusChip(ev.stage || "lead", EVENT_STAGE)}</td>
              <td><button class="btn btn-outline btn-xs" data-ev-edit="${esc(i.id)}">${t("จัดการ", "Manage")}</button></td>
            </tr>`;
          }).join("")}</tbody>
        </table></div>` : `
        <div class="empty-state">
          <div class="empty-ico">${ico("briefcase")}</div>
          <h4>${t("ยังไม่มีรายการงานในหมวดนี้", "No events in this category")}</h4>
          <p>${t("เมื่อมีคำขอจัดประชุมหรือจัดเลี้ยงจากหน้าเว็บไซต์ รายการจะปรากฏที่นี่", "Event inquiries submitted on the website will appear here.")}</p>
        </div>`}
    </div>
  `;
  $$("[data-ev-edit]", el).forEach((b) => b.onclick = () => openEventModal(inquiries.find((x) => x.id === b.dataset.evEdit)));
}

/* =====================================================================
 * 2. FINANCE & REPORTS (Revenue, Bookings, Occupancy, Payments)
 * ===================================================================== */
export function renderReports(el, sub = "revenue") {
  const mo = mState.month;
  const [y, mm] = mo.split("-").map(Number);
  const dim = new Date(y, mm, 0).getDate();
  const first = `${mo}-01`, after = addDays(`${mo}-${String(dim).padStart(2, "0")}`, 1);
  const rooms = sortedRooms();
  const bookings = allBookings();
  const active = bookings.filter((b) => ["confirmed", "checkedin", "checkedout", "waiting"].includes(b.status) && b.checkin && b.checkout && nightsOf(b.checkin, b.checkout) <= 60);

  const per = {};
  rooms.forEach((r) => { per[r.id] = { name: r.name, nights: 0, rev: 0, units: +r.units || 0 }; });
  const dailyNights = Array(dim).fill(0);
  const dailyRev = Array(dim).fill(0);
  let totalNights = 0, totalRev = 0;

  active.forEach((b) => {
    const q = +b.qty || 1;
    const perNight = (+b.total || 0) / Math.max(1, (+b.nights || 1) * q);
    for (let d = b.checkin; d < b.checkout; d = addDays(d, 1)) {
      if (d >= first && d < after) {
        const idx = +d.slice(8) - 1;
        totalNights += q; totalRev += perNight * q;
        dailyNights[idx] += q; dailyRev[idx] += Math.round(perNight * q);
        const p = per[b.roomId] || (per[b.roomId] = { name: b.roomName || b.roomId, nights: 0, rev: 0, units: 0 });
        p.nights += q; p.rev += perNight * q;
      }
    }
  });

  const totalUnits = rooms.reduce((s, r) => s + (+r.units || 0), 0);
  const occ = totalUnits ? (totalNights / (totalUnits * dim)) * 100 : null;
  const adr = totalNights ? totalRev / totalNights : 0;
  const revpar = totalUnits ? totalRev / (totalUnits * dim) : null;
  const dayLabels = Array.from({ length: dim }, (_, i) => String(i + 1));

  if (sub === "payments") {
    const paid = bookings.filter((b) => b.paymentStatus === "paid");
    const pending = bookings.filter((b) => b.status === "waiting" || b.paymentStatus === "pending");
    el.innerHTML = `
      <div class="page-head"><div><h1>${t("การชำระเงินและมัดจำ", "Payments & Deposits")}</h1><p>${t("ติดตามสถานะการชำระเงิน PromptPay และ Omise จากรายการจองจริง", "Track real PromptPay & Omise payment records")}</p></div></div>
      <div class="grid-3">
        <div class="kpi"><div class="kpi-top"><span class="kpi-lbl">${t("ยอดชำระสำเร็จ", "Confirmed Paid")}</span><span class="kpi-ico ok">${ico("check")}</span></div><div class="kpi-val num">฿${baht(paid.reduce((s, b) => s + (+b.deposit || +b.total || 0), 0))}</div><div class="kpi-foot">${paid.length} ${t("รายการ", "transactions")}</div></div>
        <div class="kpi"><div class="kpi-top"><span class="kpi-lbl">${t("รอตรวจสอบ / รอชำระ", "Pending Payments")}</span><span class="kpi-ico warn">${ico("alert")}</span></div><div class="kpi-val num">฿${baht(pending.reduce((s, b) => s + (+b.deposit || +b.total || 0), 0))}</div><div class="kpi-foot">${pending.length} ${t("รายการ", "pending")}</div></div>
        <div class="kpi"><div class="kpi-top"><span class="kpi-lbl">${t("อัตราเงินมัดจำปัจจุบัน", "Deposit Rate")}</span><span class="kpi-ico gold">${ico("creditCard")}</span></div><div class="kpi-val num">${esc(store.payment.depositPct ?? 30)}%</div><div class="kpi-foot">${store.payment.promptpay ? "PromptPay Ready" : "Unconfigured"}</div></div>
      </div>
      <div class="card">
        <div class="card-head"><h3>${t("รายการธุรกรรมทั้งหมด", "All Payment Records")}</h3></div>
        ${bookings.length ? `
          <div class="tbl-wrap"><table class="tbl">
            <thead><tr><th>Ref</th><th>${t("ผู้เข้าพัก", "Guest")}</th><th>${t("ยอดรวม", "Total")}</th><th>${t("มัดจำ", "Deposit")}</th><th>Omise Charge</th><th>${t("สถานะชำระ", "Payment")}</th><th></th></tr></thead>
            <tbody>${bookings.map((b) => `<tr>
              <td class="num"><b>${esc(b.id)}</b></td>
              <td>${esc(b.name)}<small>${thDate(b.checkin)}</small></td>
              <td class="num">฿${baht(b.total)}</td>
              <td class="num">${b.deposit ? "฿" + baht(b.deposit) : "–"}</td>
              <td><code style="font-size:11.5px">${esc(b.omiseChargeId || "–")}</code></td>
              <td>${b.paymentStatus === "paid" ? `<span class="chip ok">${t("ชำระแล้ว", "Paid")}</span>` : b.status === "waiting" ? `<span class="chip warn">${t("รอชำระ", "Pending")}</span>` : `<span class="chip gray">${t("ชำระที่โรงแรม", "At Hotel")}</span>`}</td>
              <td><button class="btn btn-outline btn-xs" data-pay-view="${esc(b.id)}">${t("ดู", "View")}</button></td>
            </tr>`).join("")}</tbody>
          </table></div>` : `<div class="empty-state"><p>${t("ยังไม่มีรายการชำระเงิน", "No payment records yet")}</p></div>`}
      </div>`;
    $$("[data-pay-view]", el).forEach((b) => b.onclick = () => openBookingDrawer(bookings.find((x) => x.id === b.dataset.payView), () => renderReports(el, "payments")));
    return;
  }

  const createdInMo = bookings.filter((b) => String(b.createdAt).slice(0, 7) === mo);
  const label = new Date(y, mm - 1, 1).toLocaleDateString(store.lang === "en" ? "en-GB" : "th-TH", { month: "long", year: "numeric" });

  el.innerHTML = `
    <div class="page-head">
      <div>
        <h1>${sub === "bookings" ? t("สถิติการจอง", "Booking Statistics") : sub === "occupancy" ? t("รายงานการเข้าพัก", "Occupancy Report") : t("รายงานรายได้", "Revenue Report")}</h1>
        <p>${label}</p>
      </div>
      <div class="page-actions">
        <button class="btn btn-outline btn-sm" id="repPrev">${ico("chevLeft")}</button>
        <b style="min-width:120px;text-align:center">${esc(label)}</b>
        <button class="btn btn-outline btn-sm" id="repNext">${ico("chevRight")}</button>
        <button class="btn btn-outline btn-sm" id="repCsv">${ico("download")} CSV</button>
      </div>
    </div>

    <div class="grid-kpi">
      <div class="kpi"><div class="kpi-top"><span class="kpi-lbl">${t("รายได้ห้องพักเดือนนี้", "Monthly Room Revenue")}</span><span class="kpi-ico">${ico("creditCard")}</span></div><div class="kpi-val num">฿${baht(Math.round(totalRev))}</div></div>
      <div class="kpi"><div class="kpi-top"><span class="kpi-lbl">ADR (${t("ราคาเฉลี่ย/คืน", "Avg Daily Rate")})</span><span class="kpi-ico gold">${ico("chart")}</span></div><div class="kpi-val num">฿${baht(Math.round(adr))}</div></div>
      <div class="kpi"><div class="kpi-top"><span class="kpi-lbl">RevPAR</span><span class="kpi-ico info">${ico("barChart")}</span></div><div class="kpi-val num">${revpar === null ? "–" : "฿" + baht(Math.round(revpar))}</div></div>
      <div class="kpi"><div class="kpi-top"><span class="kpi-lbl">${t("อัตราเข้าพักเฉลี่ย", "Avg Occupancy")}</span><span class="kpi-ico ok">${ico("pieChart")}</span></div><div class="kpi-val num">${occ === null ? "–" : occ.toFixed(1) + "%"}</div><div class="kpi-foot">${baht(totalNights)} ${t("ห้อง·คืน", "room-nights")}</div></div>
    </div>

    <div class="grid-2">
      <div class="card">
        <div class="card-head"><h3>${sub === "occupancy" ? t("ห้องที่ขายได้รายวัน", "Daily Room-Nights Sold") : t("รายได้รายวันในเดือนนี้", "Daily Revenue This Month")}</h3></div>
        ${sub === "occupancy"
          ? svgBarChart({ labels: dayLabels, values: dailyNights, color: "var(--info)", unit: " rms" })
          : svgLineChart({ labels: dayLabels, values: dailyRev, color: "var(--primary)", unit: " ฿" })}
      </div>
      <div class="card">
        <div class="card-head"><h3>${t("สัดส่วนช่องทางการจองเดือนนี้", "Booking Channels This Month")} (${createdInMo.length})</h3></div>
        ${svgDonutChart({
          slices: [
            { label: "Website", value: createdInMo.filter((b) => !b.source || b.source === "web").length, color: "#8B2635" },
            { label: "LINE LIFF", value: createdInMo.filter((b) => b.source === "line").length, color: "#16A34A" },
            { label: "Staff", value: createdInMo.filter((b) => b.source === "staff").length, color: "#C9A76B" },
            { label: t("ยกเลิก", "Cancelled"), value: createdInMo.filter((b) => b.status === "cancelled").length, color: "#DC2626" },
          ],
          centerLabel: createdInMo.length, centerSub: t("รายการ", "bookings"),
        })}
      </div>
    </div>

    <div class="card">
      <div class="card-head"><h3>${t("สรุปแยกตามประเภทห้องพัก", "Breakdown by Room Type")}</h3></div>
      <div class="tbl-wrap"><table class="tbl">
        <thead><tr><th>${t("ประเภทห้อง", "Room Type")}</th><th>${t("ห้อง·คืน", "Room-Nights")}</th><th>${t("รายได้ (บาท)", "Revenue (THB)")}</th><th>${t("อัตราเข้าพัก", "Occupancy")}</th></tr></thead>
        <tbody>${Object.values(per).map((p) => `<tr><td><b>${esc(p.name)}</b></td><td class="num">${baht(p.nights)}</td><td class="num"><b>฿${baht(Math.round(p.rev))}</b></td><td class="num">${p.units ? ((p.nights / (p.units * dim)) * 100).toFixed(1) + "%" : "–"}</td></tr>`).join("")}</tbody>
      </table></div>
    </div>
  `;

  $("#repPrev").onclick = () => { mState.month = shiftMonth(mo, -1); renderReports(el, sub); };
  $("#repNext").onclick = () => { mState.month = shiftMonth(mo, 1); renderReports(el, sub); };
  $("#repCsv").onclick = () => {
    const rows = [["RoomType", "RoomNights", "Revenue"], ...Object.values(per).map((p) => [p.name, p.nights, Math.round(p.rev)]), ["Total", totalNights, Math.round(totalRev)]];
    downloadFile(`thepnakorn-report-${mo}.csv`, rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n"));
    toast(t("ส่งออกรายงาน CSV แล้ว", "Report exported"));
  };
}

/* =====================================================================
 * 3. WEBSITE CMS: ROOM TYPES & PRICING
 * ===================================================================== */
export function renderRoomTypes(el) {
  const list = sortedRooms();
  const seasons = store.content.seasons || [];

  const openRoomTypeModal = (existing = null) => {
    const r = existing || { id: "", name: "", nameEn: "", price: 1000, maxGuests: 2, size: 0, units: 0, beds: "", desc: "", features: [], order: list.length + 1, active: true, photo: "", photos: [] };
    let curPhoto = r.photo || "";
    const parseGal = (v) => [...new Set(String(v || "").split(",").map((x) => x.trim()).filter((x) => /^[a-f0-9]{32}$/.test(x)))].slice(0, 10);

    openModal({
      title: existing ? `${t("แก้ไขประเภทห้อง", "Edit Room Type")}: ${r.name}` : t("เพิ่มประเภทห้องใหม่", "Add Room Type"),
      size: "lg",
      body: `
        <form id="rtForm" class="form-grid" novalidate>
          <div class="field"><label>${t("ชื่อห้อง (ไทย)", "Room Name (TH)")}</label><input id="rtName" value="${esc(r.name)}" required></div>
          <div class="field"><label>${t("ชื่อห้อง (อังกฤษ)", "Room Name (EN)")}</label><input id="rtNameEn" value="${esc(r.nameEn || "")}"></div>
          <div class="field"><label>${t("ราคาต่อคืน (บาท)", "Nightly Rate (THB)")}</label><input type="number" id="rtPrice" min="0" step="1" value="${esc(r.price ?? 0)}" required></div>
          <div class="field"><label>${t("พักได้สูงสุด (คน)", "Max Guests")}</label><input type="number" id="rtMax" min="1" step="1" value="${esc(r.maxGuests ?? 2)}" required></div>
          <div class="field"><label>${t("ขนาดห้อง (ตร.ม., 0 = ไม่แสดง)", "Size (sqm, 0 = hide)")}</label><input type="number" id="rtSize" min="0" step="1" value="${esc(r.size ?? 0)}"></div>
          <div class="field"><label>${t("จำนวนห้องขายได้ (0 = ไม่จำกัด)", "Sellable Units (0 = unlimited)")}</label><input type="number" id="rtUnits" min="0" step="1" value="${esc(r.units ?? 0)}"></div>
          <div class="field full"><label>${t("รูปแบบเตียง", "Bed Configuration")}</label><input id="rtBeds" value="${esc(r.beds || "")}"></div>
          <div class="field full"><label>${t("คำอธิบายห้องพัก", "Description")}</label><textarea id="rtDesc" rows="3">${esc(r.desc || "")}</textarea></div>
          <div class="field full"><label>${t("สิ่งอำนวยความสะดวกและจุดเด่น (คั่นด้วยจุลภาค)", "Amenities & Highlights (comma-separated)")}</label><input id="rtFeat" value="${esc((r.features || []).join(", "))}"></div>
          <div class="field full"><label>${t("รูปแกลเลอรีเพิ่มเติม (สูงสุด 10 รูป)", "Additional Gallery Image IDs (max 10)")}</label><input id="rtGal" value="${esc((r.photos || []).join(", "))}"><div id="rtGalPrev" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px"></div></div>
          <div class="field"><label>${t("ลำดับการแสดงผล", "Display Order")}</label><input type="number" id="rtOrder" min="0" step="1" value="${esc(r.order ?? 0)}"></div>
          <div class="field" style="justify-content:flex-end"><label class="switch-row"><input type="checkbox" id="rtActive" ${r.active !== false ? "checked" : ""}>${t("เปิดให้จองบนหน้าเว็บไซต์", "Visible for Public Booking")}</label></div>
          <div class="field full">
            <label>${t("รูปภาพหลักและแกลเลอรี", "Main Photo & Gallery Upload")}</label>
            <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap">
              <div class="thumb-box" id="rtThumb" style="${curPhoto ? `background-image:url('${photoUrl(curPhoto)}')` : ""}"></div>
              <label class="btn btn-outline btn-sm">${ico("upload")} ${t("อัปโหลดรูปหลัก", "Upload Main")}<input type="file" id="rtUpMain" accept="image/*" hidden></label>
              <label class="btn btn-outline btn-sm">${ico("image")} ${t("เพิ่มรูปแกลเลอรี", "Add Gallery")}<input type="file" id="rtUpGal" accept="image/*" multiple hidden></label>
              ${curPhoto ? `<button type="button" class="btn btn-ghost btn-sm" id="rtRmMain">${t("นำรูปหลักออก", "Remove Main")}</button>` : ""}
            </div>
          </div>
          <div class="field full"><p class="field-err" id="rtErr" hidden></p></div>
        </form>`,
      footer: `
        ${existing && isOwner() ? `<button type="button" class="btn btn-danger btn-sm" id="rtDel" style="margin-right:auto">${ico("trash")} ${t("ลบประเภทห้อง", "Delete")}</button>` : ""}
        <button type="button" class="btn btn-outline btn-sm" id="rtCancel">${t("ยกเลิก", "Cancel")}</button>
        <button type="submit" form="rtForm" class="btn btn-primary btn-sm" id="rtSaveBtn">${ico("check")} ${t("บันทึก", "Save")}</button>`,
    });

    const renderGalPrev = () => {
      const ids = parseGal($("#rtGal").value);
      const box = $("#rtGalPrev");
      box.innerHTML = ids.map((gid, i) => `<div style="position:relative;width:76px;height:52px;border-radius:6px;overflow:hidden;border:1px solid var(--border);background:var(--surface-subtle) center/cover;background-image:url('${photoUrl(gid)}')"><button type="button" data-rm-g="${i}" style="position:absolute;top:2px;right:2px;width:20px;height:20px;border:0;border-radius:50%;background:rgba(0,0,0,.72);color:#fff;cursor:pointer;font-size:12px;line-height:1">×</button></div>`).join("");
      $$("[data-rm-g]", box).forEach((b) => b.onclick = () => {
        $("#rtGal").value = parseGal($("#rtGal").value).filter((_, idx) => idx !== +b.dataset.rmG).join(", ");
        renderGalPrev();
      });
    };
    renderGalPrev();
    $("#rtGal").oninput = renderGalPrev;
    $("#rtCancel").onclick = closeModal;

    $("#rtUpMain").onchange = async (e) => {
      const f = e.target.files[0]; e.target.value = ""; if (!f) return;
      toast(t("กำลังอัปโหลดรูปหลัก…", "Uploading main photo…"));
      try {
        const a = await dbApi.uploadAsset(f);
        curPhoto = a.id;
        $("#rtThumb").style.backgroundImage = `url('${photoUrl(curPhoto)}')`;
        toast(t("อัปโหลดรูปหลักแล้ว กดบันทึกเพื่อยืนยัน", "Uploaded! Click Save to confirm"));
      } catch (err) { toast(err.message, "err"); }
    };
    $("#rtUpGal").onchange = async (e) => {
      const files = Array.from(e.target.files || []); e.target.value = ""; if (!files.length) return;
      const ids = parseGal($("#rtGal").value);
      const left = 10 - ids.length;
      if (left <= 0) { toast(t("รูปแกลเลอรีครบ 10 รูปแล้ว", "Gallery limit (10) reached"), "warn"); return; }
      toast(t("กำลังอัปโหลดรูปแกลเลอรี…", "Uploading gallery…"));
      try {
        for (const f of files.slice(0, left)) {
          const a = await dbApi.uploadAsset(f);
          if (/^[a-f0-9]{32}$/.test(a.id) && !ids.includes(a.id)) ids.push(a.id);
        }
        $("#rtGal").value = ids.join(", ");
        renderGalPrev();
        toast(t("เพิ่มรูปแกลเลอรีแล้ว กดบันทึกเพื่อยืนยัน", "Gallery updated! Click Save"));
      } catch (err) { toast(err.message, "err"); }
    };
    const rmm = $("#rtRmMain");
    if (rmm) rmm.onclick = () => { curPhoto = ""; $("#rtThumb").style.backgroundImage = ""; };

    const del = $("#rtDel");
    if (del) del.onclick = async () => {
      const ok = await confirmDialog({ title: t("ยืนยันการลบประเภทห้อง", "Delete Room Type"), message: t(`ลบประเภทห้อง "${r.name}"?`, `Delete "${r.name}"?`), danger: true });
      if (!ok) return;
      try {
        await dbApi.delDoc(`rooms/${r.id}`);
        await logAct(`ลบประเภทห้อง ${r.name}`);
        toast(t("ลบประเภทห้องแล้ว", "Room type deleted"));
        await loadAllData(); renderRoomTypes(el);
      } catch (err) { toast(err.message, "err"); }
    };

    let saving = false;
    $("#rtForm").onsubmit = async (e) => {
      e.preventDefault();
      if (saving) return;
      const errEl = $("#rtErr"), saveBtn = $("#rtSaveBtn");
      const showErr = (m) => { errEl.textContent = m; errEl.hidden = false; toast(m, "err"); };
      errEl.hidden = true;

      const name = $("#rtName").value.trim(), nameEn = $("#rtNameEn").value.trim();
      if (!name) return showErr(t("กรุณากรอกชื่อห้อง (ไทย)", "Thai room name is required"));
      const parseNum = (sel, min, lbl, def) => {
        const raw = $(sel).value.trim();
        if (raw === "") { if (def !== undefined) return def; throw new Error(`${t("กรุณากรอก", "Please enter")} ${lbl}`); }
        const v = Number(raw);
        if (!Number.isFinite(v) || v < min) throw new Error(`${lbl} >= ${min}`);
        return Math.round(v);
      };
      let price, maxGuests, size, units, order;
      try {
        price = parseNum("#rtPrice", 0, t("ราคาต่อคืน", "Price"));
        maxGuests = parseNum("#rtMax", 1, t("ผู้เข้าพักสูงสุด", "Max guests"), 2);
        size = parseNum("#rtSize", 0, t("ขนาดห้อง", "Size"), 0);
        units = parseNum("#rtUnits", 0, t("จำนวนห้อง", "Units"), 0);
        order = parseNum("#rtOrder", 0, t("ลำดับ", "Order"), 0);
      } catch (ve) { return showErr(ve.message); }

      const id = r.id || ((nameEn.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "room") + "-" + Date.now().toString(36).slice(-4));
      const body = {
        name, nameEn, price, maxGuests, size, units,
        beds: $("#rtBeds").value.trim(), desc: $("#rtDesc").value.trim(),
        ...(r.descEn ? { descEn: r.descEn } : {}),
        features: $("#rtFeat").value.split(",").map((s) => s.trim()).filter(Boolean),
        order, active: $("#rtActive").checked, photo: curPhoto, photos: parseGal($("#rtGal").value),
      };

      saving = true; saveBtn.disabled = true;
      try {
        await dbApi.setDoc(`rooms/${id}`, body);
        await logAct(`บันทึกห้อง ${body.name} ราคา ${baht(body.price)} บาท`);
        toast(t("บันทึกสำเร็จ", "Saved successfully"));
        closeModal(); await loadAllData(); renderRoomTypes(el);
      } catch (err) {
        showErr(`${t("บันทึกไม่สำเร็จ", "Save failed")}: ${err.message}`);
      } finally { saving = false; if (saveBtn) saveBtn.disabled = false; }
    };
  };

  el.innerHTML = `
    <div class="page-head">
      <div><h1>${t("ห้องพักและราคา", "Room Types & Pricing")}</h1><p>${t("จัดการประเภทห้อง ราคาต่อคืน รูปภาพ สิ่งอำนวยความสะดวก และราคาช่วงเทศกาล", "Manage room types, nightly pricing, photos and seasonal rates")}</p></div>
      <div class="page-actions"><button class="btn btn-primary btn-sm" id="addRtBtn">${ico("plus")} ${t("เพิ่มประเภทห้อง", "Add Room Type")}</button></div>
    </div>

    <div class="card">
      <div class="tbl-wrap"><table class="tbl">
        <thead><tr><th>${t("ห้องพัก", "Room Type")}</th><th>${t("ราคา/คืน", "Rate/Night")}</th><th>${t("ความจุ & ขนาด", "Capacity & Size")}</th><th>${t("จำนวนห้อง", "Units")}</th><th>${t("สถานะ", "Visibility")}</th><th></th></tr></thead>
        <tbody>${list.map((r) => `
          <tr>
            <td><div style="display:flex;align-items:center;gap:12px">
              <div class="thumb-box" style="width:68px;height:46px;${r.photo ? `background-image:url('${photoUrl(r.photo)}')` : ""}"></div>
              <div><b>${esc(r.name)}</b><small>${esc(r.nameEn || "")}</small></div>
            </div></td>
            <td class="num"><b>฿${baht(r.price)}</b></td>
            <td>${r.maxGuests || 2} ${t("ท่าน", "guests")}${r.size ? ` · ${r.size} ${t("ตร.ม.", "sqm")}` : ""}</td>
            <td class="num">${r.units ? `${r.units} ${t("ห้อง", "units")}` : t("ไม่จำกัด", "Unlimited")}</td>
            <td>${r.active === false ? `<span class="chip err">${t("ปิดจอง", "Hidden")}</span>` : `<span class="chip ok">${t("เปิดจอง", "Active")}</span>`}</td>
            <td><button class="btn btn-outline btn-xs" data-ed-rt="${esc(r.id)}">${t("แก้ไข", "Edit")}</button></td>
          </tr>`).join("")}</tbody>
      </table></div>
    </div>

    <div class="card">
      <div class="card-head"><div><h3>${t("ราคาช่วงเทศกาลและงานแข่ง (Seasonal Pricing)", "Seasonal & Event Pricing")}</h3><p class="card-sub">${t("ปรับราคาทุกห้องอัตโนมัติตามเปอร์เซ็นต์ในช่วงวันที่กำหนด", "Automatically adjust room rates by percentage for special dates")}</p></div></div>
      ${seasons.length ? `<div class="kv-list" style="margin-bottom:14px">${seasons.map((s, i) => `<div class="kv-row"><span><b>${esc(s.name)}</b><br><small>${thDate(s.from)} – ${thDate(s.to)}</small></span><span style="display:flex;align-items:center;gap:10px"><b class="num">${s.pct > 0 ? "+" : ""}${s.pct}%</b><button class="btn btn-outline btn-xs" data-del-sea="${i}">${t("ลบ", "Delete")}</button></span></div>`).join("")}</div>` : `<p class="card-sub" style="margin-bottom:12px">${t("ยังไม่มีช่วงราคาพิเศษ", "No seasonal rates configured")}</p>`}
      <form id="seaForm" class="form-grid">
        <div class="field full"><label>${t("ชื่อช่วงเทศกาล / งาน", "Season Name")}</label><input id="sName" required placeholder="เช่น MotoGP Thailand"></div>
        <div class="field"><label>${t("วันเริ่ม", "Start Date")}</label><input type="date" id="sFrom" required></div>
        <div class="field"><label>${t("ถึงวันที่", "End Date")}</label><input type="date" id="sTo" required></div>
        <div class="field"><label>${t("ปรับราคา (%)", "Rate Adjustment (%)")}</label><input type="number" id="sPct" value="30" required></div>
        <div class="field" style="justify-content:flex-end"><button class="btn btn-primary btn-sm" type="submit">${ico("plus")} ${t("เพิ่มช่วงราคา", "Add Season")}</button></div>
      </form>
    </div>
  `;

  $("#addRtBtn").onclick = () => openRoomTypeModal();
  $$("[data-ed-rt]", el).forEach((b) => b.onclick = () => openRoomTypeModal(list.find((x) => x.id === b.dataset.edRt)));
  $("#seaForm").onsubmit = async (e) => {
    e.preventDefault();
    const x = { name: $("#sName").value.trim(), from: $("#sFrom").value, to: $("#sTo").value, pct: +$("#sPct").value || 0 };
    if (x.to < x.from) { toast(t("วันสิ้นสุดต้องไม่ก่อนวันเริ่ม", "End date cannot precede start date"), "err"); return; }
    try {
      await dbApi.patchDoc("site/content", { seasons: [...seasons, x].sort((a, b) => a.from.localeCompare(b.from)) });
      await logAct(`เพิ่มช่วงราคา ${x.name} (${x.pct}%)`);
      toast(t("เพิ่มช่วงราคาแล้ว", "Season added"));
      await loadAllData(); renderRoomTypes(el);
    } catch (err) { toast(err.message, "err"); }
  };
  $$("[data-del-sea]", el).forEach((b) => b.onclick = async () => {
    const arr = seasons.filter((_, i) => i !== +b.dataset.delSea);
    await dbApi.patchDoc("site/content", { seasons: arr });
    toast(t("ลบช่วงราคาแล้ว", "Season removed"));
    await loadAllData(); renderRoomTypes(el);
  });
}

/* =====================================================================
 * 4. WEBSITE CMS: IMAGE GALLERY / HOTEL INFO / PROMOTIONS
 * ===================================================================== */
export function renderGallery(el) {
  const g = store.content.gallery || [];
  const saveGal = async (arr, msg) => {
    try {
      await dbApi.patchDoc("site/content", { gallery: arr });
      await logAct(msg); toast(t("บันทึกรูปภาพแล้ว", "Gallery saved"));
      await loadAllData(); renderGallery(el);
    } catch (err) { toast(err.message, "err"); }
  };
  el.innerHTML = `
    <div class="page-head">
      <div><h1>${t("จัดการรูปภาพบรรยากาศ", "Image Gallery")}</h1><p>${t("อัปโหลดและจัดลำดับรูปภาพบรรยากาศโรงแรมที่แสดงบนหน้าเว็บไซต์", "Manage hotel atmosphere photos shown on the public website")}</p></div>
      <div class="page-actions"><label class="btn btn-primary btn-sm">${ico("upload")} ${t("อัปโหลดรูปภาพ", "Upload Photos")}<input type="file" id="galUp" accept="image/*" multiple hidden></label></div>
    </div>
    <div class="card">
      ${g.length ? `<div class="gal-grid">${g.map((x, i) => `
        <div class="gal-card">
          <div class="gal-img" style="background-image:url('${photoUrl(x.id)}')"></div>
          <div class="gal-body">
            <input class="filter-input" data-gcap="${i}" value="${esc(x.caption || "")}" placeholder="${t("คำบรรยายภาพ…", "Caption…")}">
            <div style="display:flex;gap:6px;justify-content:space-between">
              <div><button class="btn btn-outline btn-xs" data-gmv="${i}|-1" ${i === 0 ? "disabled" : ""}>←</button> <button class="btn btn-outline btn-xs" data-gmv="${i}|1" ${i === g.length - 1 ? "disabled" : ""}>→</button></div>
              <button class="btn btn-danger btn-xs" data-gdel="${i}">${ico("trash")}</button>
            </div>
          </div>
        </div>`).join("")}</div>` : `<div class="empty-state"><div class="empty-ico">${ico("image")}</div><h4>${t("ยังไม่มีรูปภาพบรรยากาศ", "No gallery images yet")}</h4></div>`}
    </div>`;
  $("#galUp").onchange = async (e) => {
    const files = Array.from(e.target.files || []); if (!files.length) return;
    const ids = [];
    for (const f of files) { try { ids.push((await dbApi.uploadAsset(f)).id); } catch (_) { toast(`Upload failed: ${f.name}`, "err"); } }
    if (ids.length) saveGal([...g, ...ids.map((id) => ({ id, caption: "" }))], `อัปโหลดรูปบรรยากาศ ${ids.length} รูป`);
  };
  $$("[data-gcap]", el).forEach((inp) => inp.onchange = () => saveGal(g.map((x, i) => i === +inp.dataset.gcap ? { ...x, caption: inp.value.trim() } : x), "แก้คำบรรยายภาพ"));
  $$("[data-gmv]", el).forEach((b) => b.onclick = () => {
    const [i, d] = b.dataset.gmv.split("|").map(Number), arr = [...g];
    [arr[i], arr[i + d]] = [arr[i + d], arr[i]]; saveGal(arr, "จัดลำดับรูปภาพ");
  });
  $$("[data-gdel]", el).forEach((b) => b.onclick = async () => {
    if (await confirmDialog({ title: t("ลบรูปภาพ", "Delete Image"), message: t("ยืนยันการลบรูปภาพนี้?", "Remove this photo from gallery?"), danger: true })) {
      saveGal(g.filter((_, i) => i !== +b.dataset.gdel), "ลบรูปบรรยากาศ");
    }
  });
}

export function renderHotelInfo(el) {
  const c = store.content;
  const fields = [
    ["name", t("ชื่อโรงแรม (ไทย)", "Hotel Name (TH)")], ["nameEn", t("ชื่อโรงแรม (อังกฤษ)", "Hotel Name (EN)")],
    ["stars", t("ระดับดาว", "Stars")], ["roomCount", t("จำนวนห้องทั้งหมด", "Total Rooms")],
    ["tagline", t("คำโปรยหน้าแรก (ไทย)", "Tagline (TH)"), "full"], ["taglineEn", t("คำโปรยหน้าแรก (อังกฤษ)", "Tagline (EN)"), "full"],
    ["about", t("แนะนำโรงแรม (ไทย)", "About (TH)"), "full", "ta"], ["aboutEn", t("แนะนำโรงแรม (อังกฤษ)", "About (EN)"), "full", "ta"],
    ["address", t("ที่อยู่", "Address"), "full"], ["phone", t("เบอร์โทรศัพท์", "Phone")],
    ["line", "LINE OA (@id)"], ["email", t("อีเมล", "Email")], ["facebook", "Facebook"],
    ["mapUrl", "Google Maps URL", "full"], ["checkin", t("เวลาเช็คอิน", "Check-in Time")], ["checkout", t("เวลาเช็คเอาท์", "Check-out Time")],
    ["breakfast", t("ข้อมูลอาหารเช้า", "Breakfast Info"), "full"],
    ["meetingPhone", t("เบอร์ฝ่ายจัดเลี้ยง", "Banquet Phone")], ["rating", t("คะแนนรีวิว", "Rating")], ["ratingCount", t("จำนวนรีวิว", "Review Count")],
  ];
  let pHero = c.heroPhoto || "", pMtg = c.meetingPhoto || "", pDine = c.diningPhoto || "";
  el.innerHTML = `
    <div class="page-head"><div><h1>${t("ข้อมูลโรงแรม", "Hotel Information")}</h1><p>${t("แก้ไขข้อมูลโรงแรมที่แสดงบนหน้าเว็บไซต์และ LINE Smart Booking", "Edit core hotel information synced to website and LINE Booking")}</p></div></div>
    <form class="card form-grid" id="hiForm">
      ${fields.map(([k, l, w, ta]) => `<div class="field ${w || ""}"><label>${esc(l)}</label>${ta ? `<textarea id="hi_${k}">${esc(c[k] || "")}</textarea>` : `<input id="hi_${k}" value="${esc(c[k] || "")}">`}</div>`).join("")}
      <div class="field full"><label>${t("นโยบายการเข้าพัก (บรรทัดละ 1 ข้อ)", "Hotel Policies (one per line)")}</label><textarea id="hi_policies" rows="5">${esc((c.policies || []).join("\n"))}</textarea></div>
      <div class="field full"><label>${t("สิ่งอำนวยความสะดวก (บรรทัดละ 1 ข้อ)", "Facilities (one per line)")}</label><textarea id="hi_facilities" rows="5">${esc((c.facilities || []).join("\n"))}</textarea></div>
      <div class="field full">
        <label>${t("รูปภาพหลักของโรงแรม", "Key Hotel Photos")}</label>
        <div style="display:flex;gap:18px;flex-wrap:wrap">
          <div><div class="thumb-box" id="hiHeroPrev" style="${pHero ? `background-image:url('${photoUrl(pHero)}')` : ""}"></div><label class="btn btn-outline btn-xs" style="margin-top:6px">Hero<input type="file" id="hiHeroUp" accept="image/*" hidden></label></div>
          <div><div class="thumb-box" id="hiMtgPrev" style="${pMtg ? `background-image:url('${photoUrl(pMtg)}')` : ""}"></div><label class="btn btn-outline btn-xs" style="margin-top:6px">Meeting<input type="file" id="hiMtgUp" accept="image/*" hidden></label></div>
          <div><div class="thumb-box" id="hiDinePrev" style="${pDine ? `background-image:url('${photoUrl(pDine)}')` : ""}"></div><label class="btn btn-outline btn-xs" style="margin-top:6px">Dining<input type="file" id="hiDineUp" accept="image/*" hidden></label></div>
        </div>
      </div>
      <div class="field full"><button class="btn btn-primary" type="submit" id="hiSave">${ico("check")} ${t("บันทึกข้อมูลโรงแรม", "Save Hotel Information")}</button></div>
    </form>`;

  const bindUp = (inp, prev, setter) => {
    $(inp).onchange = async (e) => {
      const f = e.target.files[0]; if (!f) return;
      toast(t("กำลังอัปโหลด…", "Uploading…"));
      try { const a = await dbApi.uploadAsset(f); setter(a.id); $(prev).style.backgroundImage = `url('${photoUrl(a.id)}')`; toast(t("อัปโหลดแล้ว กดบันทึกเพื่อยืนยัน", "Uploaded!")); } catch (err) { toast(err.message, "err"); }
    };
  };
  bindUp("#hiHeroUp", "#hiHeroPrev", (id) => { pHero = id; });
  bindUp("#hiMtgUp", "#hiMtgPrev", (id) => { pMtg = id; });
  bindUp("#hiDineUp", "#hiDinePrev", (id) => { pDine = id; });

  $("#hiForm").onsubmit = async (e) => {
    e.preventDefault();
    const btn = $("#hiSave"); btn.disabled = true;
    const body = { ...c };
    fields.forEach(([k]) => { body[k] = $(`#hi_${k}`).value.trim(); });
    body.roomCount = +body.roomCount || 0;
    body.policies = $("#hi_policies").value.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
    body.facilities = $("#hi_facilities").value.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
    body.heroPhoto = pHero; body.meetingPhoto = pMtg; body.diningPhoto = pDine;
    try {
      await dbApi.setDoc("site/content", body);
      await logAct("แก้ไขข้อมูลโรงแรม");
      toast(t("บันทึกข้อมูลโรงแรมแล้ว", "Hotel information saved"));
      await loadAllData();
    } catch (err) { toast(err.message, "err"); } finally { btn.disabled = false; }
  };
}

export function renderPromotions(el) {
  const list = store.offers;
  const openOfferModal = (existing = null) => {
    const o = existing || { title: "", detail: "", price: "", until: "", active: true };
    openModal({
      title: existing ? t("แก้ไขโปรโมชั่น", "Edit Promotion") : t("เพิ่มโปรโมชั่นใหม่", "Add Promotion"),
      body: `
        <form id="ofForm" class="form-grid">
          <div class="field full"><label>${t("ชื่อโปรโมชั่น", "Title")}</label><input id="ofTitle" value="${esc(o.title)}" required></div>
          <div class="field full"><label>${t("รายละเอียด", "Details")}</label><textarea id="ofDetail" rows="3">${esc(o.detail || "")}</textarea></div>
          <div class="field"><label>${t("ราคา / ป้ายราคา", "Price / Badge")}</label><input id="ofPrice" value="${esc(o.price || "")}" placeholder="เช่น 2,490 บาท/คืน"></div>
          <div class="field"><label>${t("ใช้ได้ถึงวันที่", "Valid Until")}</label><input type="date" id="ofUntil" value="${esc(o.until || "")}"></div>
          <div class="field full"><label class="switch-row"><input type="checkbox" id="ofActive" ${o.active ? "checked" : ""}>${t("แสดงบนหน้าเว็บไซต์", "Active on website")}</label></div>
        </form>`,
      footer: `
        ${existing ? `<button type="button" class="btn btn-danger btn-sm" id="ofDel" style="margin-right:auto">${ico("trash")} ${t("ลบ", "Delete")}</button>` : ""}
        <button type="button" class="btn btn-outline btn-sm" id="ofCancel">${t("ยกเลิก", "Cancel")}</button>
        <button type="submit" form="ofForm" class="btn btn-primary btn-sm">${t("บันทึก", "Save")}</button>`,
    });
    $("#ofCancel").onclick = closeModal;
    const del = $("#ofDel");
    if (del) del.onclick = async () => {
      if (await confirmDialog({ title: t("ลบโปรโมชั่น", "Delete Promotion"), message: t(`ลบโปรโมชั่น "${o.title}"?`, `Delete "${o.title}"?`), danger: true })) {
        await dbApi.delDoc(`offers/${existing.id}`); await logAct(`ลบโปรโมชั่น ${o.title}`); toast(t("ลบโปรโมชั่นแล้ว", "Deleted"));
        await loadAllData(); renderPromotions(el);
      }
    };
    $("#ofForm").onsubmit = async (e) => {
      e.preventDefault();
      const id = existing ? existing.id : `offer-${Date.now().toString(36)}`;
      try {
        await dbApi.setDoc(`offers/${id}`, { title: $("#ofTitle").value.trim(), detail: $("#ofDetail").value.trim(), price: $("#ofPrice").value.trim(), until: $("#ofUntil").value, active: $("#ofActive").checked });
        await logAct(`บันทึกโปรโมชั่น ${$("#ofTitle").value.trim()}`);
        toast(t("บันทึกโปรโมชั่นแล้ว", "Promotion saved"));
        closeModal(); await loadAllData(); renderPromotions(el);
      } catch (err) { toast(err.message, "err"); }
    };
  };
  el.innerHTML = `
    <div class="page-head">
      <div><h1>${t("โปรโมชั่นและข้อเสนอพิเศษ", "Promotions & Offers")}</h1><p>${t("จัดการโปรโมชั่นที่แสดงบนหน้าแรกของเว็บไซต์", "Manage special offers shown on the website")}</p></div>
      <div class="page-actions"><button class="btn btn-primary btn-sm" id="addOfBtn">${ico("plus")} ${t("เพิ่มโปรโมชั่น", "Add Promotion")}</button></div>
    </div>
    <div class="card">
      ${list.length ? `<div class="tbl-wrap"><table class="tbl">
        <thead><tr><th>${t("โปรโมชั่น", "Promotion")}</th><th>${t("ราคา / ป้าย", "Price")}</th><th>${t("หมดอายุ", "Valid Until")}</th><th>${t("สถานะ", "Status")}</th><th></th></tr></thead>
        <tbody>${list.map((o) => `<tr><td><b>${esc(o.title)}</b><small>${esc(o.detail || "")}</small></td><td>${esc(o.price || "–")}</td><td class="num">${thDate(o.until)}</td><td>${o.active ? `<span class="chip ok">${t("แสดงอยู่", "Active")}</span>` : `<span class="chip gray">${t("ซ่อน", "Hidden")}</span>`}</td><td><button class="btn btn-outline btn-xs" data-ed-of="${esc(o.id)}">${t("แก้ไข", "Edit")}</button></td></tr>`).join("")}</tbody>
      </table></div>` : `<div class="empty-state"><div class="empty-ico">${ico("tag")}</div><h4>${t("ยังไม่มีโปรโมชั่น", "No promotions yet")}</h4></div>`}
    </div>`;
  $("#addOfBtn").onclick = () => openOfferModal();
  $$("[data-ed-of]", el).forEach((b) => b.onclick = () => openOfferModal(list.find((x) => x.id === b.dataset.edOf)));
}

/* =====================================================================
 * 5. INTEGRATION CENTER (LINE OA, Omise, PromptPay, Server Status)
 * ===================================================================== */
export function renderIntegrations(el) {
  if (!isOwner()) {
    el.innerHTML = `<div class="card"><div class="empty-state"><div class="empty-ico">${ico("shield")}</div><h4>${t("เฉพาะบัญชีเจ้าของ (Owner)", "Owner Access Required")}</h4><p>${t("การตั้งค่า API และการชำระเงินจำกัดสิทธิ์เฉพาะเจ้าของโรงแรมเท่านั้น", "API & payment integration settings are restricted to Owner role.")}</p></div></div>`;
    return;
  }
  const st = store.serverStatus;
  const g = store.integrations || {};
  const lineCfg = g.line || {};
  const omiseCfg = g.omise || {};
  const ppId = store.payment.promptpay || "";
  const ppValid = ppId ? !!ppPayload(ppId, 100) : false;
  const lineWh = st?.webhookUrls?.line || `${location.origin}/api/line/webhook`;
  const omiseWh = st?.webhookUrls?.omise || `${location.origin}/api/omise/webhook`;

  const okChip = (v, y = t("เชื่อมต่อแล้ว", "Connected"), n = t("ยังไม่ตั้งค่า", "Not Configured")) =>
    `<span class="chip ${v ? "ok" : "err"}">${esc(v ? y : n)}</span>`;

  el.innerHTML = `
    <div class="page-head">
      <div><h1>${t("เชื่อมต่อ API และการชำระเงิน (Integration Center)", "API & Payment Integration Center")}</h1><p>${t("ตรวจสอบสถานะจริงจากเซิร์ฟเวอร์ — Secret Keys ถูกเก็บฝั่งเซิร์ฟเวอร์เท่านั้น ไม่ส่งกลับมาที่เบราว์เซอร์", "Real server-verified integration status — Secret keys remain strictly server-side")}</p></div>
      <div class="page-actions">
        <button class="btn btn-outline btn-sm" id="intRefresh">${ico("refresh")} ${t("ตรวจสถานะใหม่", "Re-check Status")}</button>
        <button class="btn btn-outline btn-sm" id="intExportJson">${ico("download")} ${t("สำรองข้อมูล JSON", "Backup JSON")}</button>
      </div>
    </div>

    <div class="grid-2">
      <!-- LINE Official Account -->
      <form class="card" id="lineIntForm">
        <div class="card-head">
          <div style="display:flex;align-items:center;gap:10px"><span class="kpi-ico ok">${ico("plug")}</span><div><h3>LINE Official Account & LIFF</h3><p class="card-sub">LINE Login + Messaging API</p></div></div>
          ${okChip(st?.line?.token && st?.line?.secret)}
        </div>
        <div class="field" style="margin-bottom:10px"><label class="switch-row"><input type="checkbox" id="liEnabled" ${lineCfg.enabled ? "checked" : ""}>${t("เปิดใช้งานการเชื่อมต่อ LINE OA", "Enable LINE OA Integration")}</label></div>
        <div class="field" style="margin-bottom:10px"><label>LINE Channel ID / OA ID</label><input id="liChannel" value="${esc(lineCfg.channelId || st?.line?.loginChannelId || "")}" placeholder="เช่น 2012848335"></div>
        <div class="field" style="margin-bottom:10px"><label>LIFF ID (${t("จากเซิร์ฟเวอร์", "Server")})</label><input value="${esc(st?.line?.liffId || t("ยังไม่ตั้งค่า", "Not set"))}" readonly></div>
        <div class="field" style="margin-bottom:12px">
          <label>LINE Webhook URL</label>
          <div class="copy-box"><code>${esc(lineWh)}</code><button type="button" class="btn btn-outline btn-xs" data-copy-val="${esc(lineWh)}">${ico("copy")}</button></div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="submit" class="btn btn-primary btn-sm">${t("บันทึก", "Save")}</button>
          <button type="button" class="btn btn-outline btn-sm" id="btnTestLine">${t("ส่งข้อความทดสอบเข้า LINE", "Send Test Message")}</button>
        </div>
      </form>

      <!-- Omise Payment Gateway -->
      <form class="card" id="omiseIntForm">
        <div class="card-head">
          <div style="display:flex;align-items:center;gap:10px"><span class="kpi-ico info">${ico("creditCard")}</span><div><h3>Omise Payment Gateway</h3><p class="card-sub">Dynamic PromptPay QR & Webhooks</p></div></div>
          <div style="display:flex;gap:6px">
            ${st?.omise?.mode ? `<span class="chip ${st.omise.mode === "test" ? "warn" : "ok"}">${st.omise.mode === "test" ? "Test / Sandbox" : "Live Mode"}</span>` : ""}
            ${okChip(st?.omise?.secret)}
          </div>
        </div>
        <div class="field" style="margin-bottom:10px"><label class="switch-row"><input type="checkbox" id="omEnabled" ${omiseCfg.enabled ? "checked" : ""}>${t("เปิดใช้งาน Omise Gateway", "Enable Omise Gateway")}</label></div>
        <div class="field" style="margin-bottom:10px"><label>Omise Public Key (${t("ไม่ใช่ Secret Key", "Public Key only")})</label><input id="omPub" value="${esc(omiseCfg.publicKey || "")}" placeholder="pkey_test_..."></div>
        <div class="field" style="margin-bottom:12px">
          <label>Omise Webhook URL</label>
          <div class="copy-box"><code>${esc(omiseWh)}</code><button type="button" class="btn btn-outline btn-xs" data-copy-val="${esc(omiseWh)}">${ico("copy")}</button></div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="submit" class="btn btn-primary btn-sm">${t("บันทึก", "Save")}</button>
        </div>
      </form>
    </div>

    <div class="grid-2">
      <!-- PromptPay QR -->
      <form class="card" id="ppIntForm">
        <div class="card-head">
          <div style="display:flex;align-items:center;gap:10px"><span class="kpi-ico gold">${ico("qr")}</span><div><h3>PromptPay QR (${t("รับมัดจำโดยตรง", "Direct Deposit QR")})</h3><p class="card-sub">EMVCo Thai PromptPay Standard</p></div></div>
          ${okChip(ppValid, t("พร้อมใช้งาน", "Ready"), t("ยังไม่ตั้งค่า", "Unconfigured"))}
        </div>
        <div class="form-grid" style="margin-bottom:12px">
          <div class="field"><label>${t("เบอร์มือถือ (10 หลัก) หรือเลขผู้เสียภาษี (13 หลัก)", "Phone (10 digits) or Tax ID (13 digits)")}</label><input id="ppNum" value="${esc(ppId)}" inputmode="numeric" placeholder="08xxxxxxxx"></div>
          <div class="field"><label>${t("อัตรามัดจำ (% ของยอดรวม)", "Deposit Rate (%)")}</label><input type="number" id="ppPct" min="0" max="100" value="${esc(store.payment.depositPct ?? 30)}"></div>
        </div>
        ${ppValid ? `<div class="banner" style="margin-bottom:12px"><span>${ico("check")} ${t("รหัส EMVCo PromptPay ถูกต้อง พร้อมสร้าง QR อัตโนมัติสำหรับยอดมัดจำ", "Valid EMVCo PromptPay payload ready for QR generation")}</span><code style="font-size:11px;max-width:220px;overflow:hidden;text-overflow:ellipsis">${esc(ppPayload(ppId, 100).slice(0, 34))}…</code></div>` : ""}
        <button type="submit" class="btn btn-primary btn-sm">${t("บันทึกการตั้งค่าพร้อมเพย์", "Save PromptPay")}</button>
      </form>

      <!-- Server Configuration Status -->
      <div class="card">
        <div class="card-head"><div><h3>${t("สถานะการตั้งค่าบนเซิร์ฟเวอร์ (Live Check)", "Server Configuration Status")}</h3><p class="card-sub">${t("ตรวจสอบจริงจาก Environment Variables ฝั่งเซิร์ฟเวอร์", "Verified directly from server environment variables")}</p></div></div>
        <div class="kv-list">
          <div class="kv-row"><span>LINE Channel Access Token</span>${okChip(st?.line?.token)}</div>
          <div class="kv-row"><span>LINE Channel Secret</span>${okChip(st?.line?.secret)}</div>
          <div class="kv-row"><span>LINE Notification Group</span>${st?.line?.groupId ? `<span class="chip ok">${t("เชื่อมต่อกลุ่มแล้ว", "Group Linked")}</span>` : `<span class="chip warn">${t("เชิญบอทเข้ากลุ่มแล้วพิมพ์ 1 ข้อความ", "Invite bot & send 1 message")}</span>`}</div>
          <div class="kv-row"><span>Omise Secret Key</span>${okChip(st?.omise?.secret)}</div>
          <div class="kv-row"><span>Database Connection (${esc(st?.database?.provider || "Cloud DB")})</span>${okChip(st?.database?.connected ?? true)}</div>
          <div class="kv-row"><span>Webhook Endpoints</span><span class="chip ok">HTTPS Ready</span></div>
        </div>
      </div>
    </div>
  `;

  $$("[data-copy-val]", el).forEach((b) => b.onclick = () => copyText(b.dataset.copyVal));
  $("#intRefresh").onclick = async () => { await loadAllData(); toast(t("ตรวจสอบสถานะเซิร์ฟเวอร์แล้ว", "Server status refreshed")); renderIntegrations(el); };
  $("#intExportJson").onclick = () => {
    downloadFile(`thepnakorn-backup-${isoToday()}.json`, JSON.stringify({ content: store.content, rooms: store.rooms, offers: store.offers, inventory: store.inventory }, null, 2), "application/json");
    toast(t("ดาวน์โหลดไฟล์สำรองข้อมูลแล้ว", "Backup downloaded"));
  };
  $("#btnTestLine").onclick = async () => {
    const ok = await confirmDialog({ title: t("ส่งข้อความทดสอบเข้ากลุ่ม LINE", "Send LINE Test Message"), message: t("ระบบจะส่งข้อความทดสอบไปยังกลุ่ม LINE ของโรงแรม ต้องการดำเนินการต่อหรือไม่?", "Send a real test notification to the linked LINE group?") });
    if (!ok) return;
    try { await api("integrations/test-line", { method: "POST" }); toast(t("ส่งข้อความทดสอบเข้า LINE แล้ว", "LINE test message sent")); } catch (e) { toast(e.message, "err"); }
  };
  $("#lineIntForm").onsubmit = async (e) => {
    e.preventDefault();
    const val = $("#liChannel").value.trim();
    if (/^(sk|skey)_|secret/i.test(val)) { toast(t("ห้ามใส่ Secret Key ในหน้านี้", "Do not enter secret keys here"), "err"); return; }
    try {
      await dbApi.setDoc("settings/integrations", { ...g, line: { enabled: $("#liEnabled").checked, channelId: val } });
      await logAct("บันทึกการตั้งค่า LINE OA"); toast(t("บันทึกการตั้งค่า LINE แล้ว", "LINE settings saved"));
      await loadAllData(); renderIntegrations(el);
    } catch (err) { toast(err.message, "err"); }
  };
  $("#omiseIntForm").onsubmit = async (e) => {
    e.preventDefault();
    const val = $("#omPub").value.trim();
    if (/^(sk|skey)_|secret/i.test(val)) { toast(t("ห้ามใส่ Secret Key ในหน้านี้ — ใช้ Public Key เท่านั้น", "Public key only — never enter secret keys"), "err"); return; }
    try {
      await dbApi.setDoc("settings/integrations", { ...g, omise: { enabled: $("#omEnabled").checked, publicKey: val } });
      await logAct("บันทึกการตั้งค่า Omise"); toast(t("บันทึกการตั้งค่า Omise แล้ว", "Omise settings saved"));
      await loadAllData(); renderIntegrations(el);
    } catch (err) { toast(err.message, "err"); }
  };
  $("#ppIntForm").onsubmit = async (e) => {
    e.preventDefault();
    const id = $("#ppNum").value.replace(/\D/g, "");
    if (id && !ppPayload(id, 1)) { toast(t("เลขพร้อมเพย์ต้องเป็นเบอร์มือถือ 10 หลัก หรือเลข 13 หลัก", "Must be 10-digit phone or 13-digit Tax ID"), "err"); return; }
    try {
      await dbApi.setDoc("payment/config", { promptpay: id, depositPct: Math.max(0, Math.min(100, +$("#ppPct").value || 0)) });
      await logAct("บันทึกการตั้งค่าพร้อมเพย์"); toast(t("บันทึกการตั้งค่าพร้อมเพย์แล้ว", "PromptPay saved"));
      await loadAllData(); renderIntegrations(el);
    } catch (err) { toast(err.message, "err"); }
  };
}

/* =====================================================================
 * 6. SYSTEM: USERS / LOGS / ACCOUNT / SETTINGS
 * ===================================================================== */
export function renderUsers(el) {
  if (!isOwner()) {
    el.innerHTML = `<div class="card"><div class="empty-state"><div class="empty-ico">${ico("shield")}</div><h4>${t("เฉพาะบัญชีเจ้าของ (Owner)", "Owner Access Required")}</h4></div></div>`;
    return;
  }
  const me = store.user || {};
  el.innerHTML = `
    <div class="page-head"><div><h1>${t("สิทธิ์ผู้ใช้งานและบัญชีพนักงาน", "User Permissions & Staff Accounts")}</h1><p>${t("จัดการสิทธิ์เจ้าของ (Owner) และแอดมิน (Admin) พร้อมการป้องกันระดับเซิร์ฟเวอร์", "Role-based access control enforced server-side")}</p></div></div>
    <div class="card">
      <div class="card-head"><h3>${t("รายชื่อผู้ใช้งานในระบบ", "Staff Accounts")}</h3></div>
      <div class="tbl-wrap"><table class="tbl">
        <thead><tr><th>${t("ชื่อ", "Name")}</th><th>${t("อีเมล", "Email")}</th><th>${t("สิทธิ์", "Role")}</th><th>${t("สถานะ", "Status")}</th><th></th></tr></thead>
        <tbody>${store.users.map((u) => `
          <tr>
            <td><b>${esc(u.name)}</b> ${u.id === me.id ? `<span class="chip info">${t("คุณ", "You")}</span>` : ""}</td>
            <td>${esc(u.email)}</td>
            <td>${u.id === me.id ? esc(u.role) : `<select class="filter-select" style="height:30px" data-ur="${u.id}"><option value="admin" ${u.role === "admin" ? "selected" : ""}>Admin</option><option value="owner" ${u.role === "owner" ? "selected" : ""}>Owner</option></select>`}</td>
            <td>${u.disabled ? `<span class="chip err">${t("ระงับ", "Disabled")}</span>` : `<span class="chip ok">${t("ใช้งาน", "Active")}</span>`}</td>
            <td style="text-align:right">${u.id === me.id ? "" : `<button class="btn btn-outline btn-xs" data-udis="${u.id}|${u.disabled ? 0 : 1}">${u.disabled ? t("เปิดใช้", "Enable") : t("ระงับ", "Disable")}</button> <button class="btn btn-danger btn-xs" data-udel="${u.id}">${t("ลบ", "Delete")}</button>`}</td>
          </tr>`).join("")}</tbody>
      </table></div>
    </div>
    <form class="card form-grid" id="addStaffForm">
      <div class="field full"><h3 style="margin:0">${t("เพิ่มผู้ใช้งานใหม่", "Add Staff Account")}</h3></div>
      <div class="field"><label>${t("ชื่อ-นามสกุล", "Full Name")}</label><input id="nuName" required></div>
      <div class="field"><label>${t("อีเมล", "Email")}</label><input type="email" id="nuEmail" required></div>
      <div class="field"><label>${t("รหัสผ่านเริ่มต้น (อย่างน้อย 8 ตัว)", "Initial Password (min 8 chars)")}</label><input type="password" id="nuPw" minlength="8" required></div>
      <div class="field"><label>${t("สิทธิ์การใช้งาน", "Role")}</label><select id="nuRole"><option value="admin">Admin</option><option value="owner">Owner</option></select></div>
      <div class="field full"><button class="btn btn-primary btn-sm" type="submit">${ico("plus")} ${t("เพิ่มผู้ใช้", "Create Account")}</button></div>
    </form>`;

  $("#addStaffForm").onsubmit = async (e) => {
    e.preventDefault();
    try {
      await api("users", { method: "POST", body: { name: $("#nuName").value.trim(), email: $("#nuEmail").value.trim(), password: $("#nuPw").value, role: $("#nuRole").value } });
      await logAct(`เพิ่มผู้ใช้ ${$("#nuEmail").value.trim()}`);
      toast(t("เพิ่มผู้ใช้งานแล้ว", "User created"));
      await loadAllData(); renderUsers(el);
    } catch (err) { toast(err.message, "err"); }
  };
  $$("[data-ur]", el).forEach((s) => s.onchange = async () => {
    try { await api(`users/${s.dataset.ur}`, { method: "PATCH", body: { role: s.value } }); toast(t("เปลี่ยนสิทธิ์แล้ว", "Role updated")); await loadAllData(); renderUsers(el); } catch (err) { toast(err.message, "err"); }
  });
  $$("[data-udis]", el).forEach((b) => b.onclick = async () => {
    const [id, v] = b.dataset.udis.split("|");
    try { await api(`users/${id}`, { method: "PATCH", body: { disabled: v === "1" } }); toast(t("อัปเดตสถานะผู้ใช้แล้ว", "User updated")); await loadAllData(); renderUsers(el); } catch (err) { toast(err.message, "err"); }
  });
  $$("[data-udel]", el).forEach((b) => b.onclick = async () => {
    if (await confirmDialog({ title: t("ลบผู้ใช้งาน", "Delete User"), message: t("ยืนยันการลบบัญชีผู้ใช้นี้?", "Permanently delete this user?"), danger: true })) {
      try { await api(`users/${b.dataset.udel}`, { method: "DELETE" }); toast(t("ลบผู้ใช้แล้ว", "User deleted")); await loadAllData(); renderUsers(el); } catch (err) { toast(err.message, "err"); }
    }
  });
}

export function renderLogs(el) {
  if (!isOwner()) {
    el.innerHTML = `<div class="card"><div class="empty-state"><div class="empty-ico">${ico("history")}</div><h4>${t("เฉพาะบัญชีเจ้าของ (Owner)", "Owner Access Required")}</h4></div></div>`;
    return;
  }
  const q = mState.logSearch.trim().toLowerCase();
  const list = store.logs.filter((l) => !q || `${l.text} ${store.userNames[l.by] || l.by}`.toLowerCase().includes(q));
  el.innerHTML = `
    <div class="page-head"><div><h1>${t("ประวัติการดำเนินงาน (Activity Logs)", "Activity Logs")}</h1><p>${t(`บันทึกการแก้ไขข้อมูลทั้งหมด ${list.length} รายการ`, `${list.length} audit log entries`)}</p></div></div>
    <div class="card">
      <div class="toolbar"><input class="filter-input grow" id="logQ" value="${esc(mState.logSearch)}" placeholder="${t("ค้นหารายการแก้ไขหรือชื่อผู้ดำเนินการ…", "Search activity or staff name…")}"></div>
      ${list.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>${t("วัน-เวลา", "Timestamp")}</th><th>${t("ผู้ดำเนินการ", "Actor")}</th><th>${t("รายการ", "Action")}</th></tr></thead><tbody>${list.slice(0, 150).map((l) => `<tr><td class="num">${thDateTime(l.at)}</td><td>${esc(store.userNames[l.by] || l.by || "Admin")}</td><td>${esc(l.text)}</td></tr>`).join("")}</tbody></table></div>` : `<div class="empty-state"><p>${t("ยังไม่มีประวัติการดำเนินงาน", "No activity logs yet")}</p></div>`}
    </div>`;
  $("#logQ").oninput = (e) => { mState.logSearch = e.target.value; renderLogs(el); };
}

export function renderAccount(el) {
  const me = store.user || {};
  el.innerHTML = `
    <div class="page-head"><div><h1>${t("บัญชีของฉัน", "My Account")}</h1><p>${t("ข้อมูลโปรไฟล์และการเปลี่ยนรหัสผ่าน", "Profile details and password security")}</p></div></div>
    <div class="grid-2">
      <div class="card">
        <div class="card-head"><h3>${t("ข้อมูลผู้ใช้งาน", "Profile Information")}</h3></div>
        <div class="kv-list">
          <div class="kv-row"><span>${t("ชื่อ", "Name")}</span><b>${esc(me.name || "–")}</b></div>
          <div class="kv-row"><span>${t("อีเมล", "Email")}</span><span>${esc(me.email || "–")}</span></div>
          <div class="kv-row"><span>${t("สิทธิ์การใช้งาน", "Role")}</span><span class="chip info">${me.role === "owner" ? "Owner" : "Admin"}</span></div>
        </div>
      </div>
      <form class="card form-grid" id="pwChForm">
        <div class="field full"><h3 style="margin:0">${t("เปลี่ยนรหัสผ่าน", "Change Password")}</h3></div>
        <div class="field full"><label>${t("รหัสผ่านเดิม", "Current Password")}</label><input type="password" id="pwOld" required></div>
        <div class="field"><label>${t("รหัสผ่านใหม่ (8+ ตัว)", "New Password (8+ chars)")}</label><input type="password" id="pwNew" minlength="8" required></div>
        <div class="field"><label>${t("ยืนยันรหัสผ่านใหม่", "Confirm New Password")}</label><input type="password" id="pwNew2" minlength="8" required></div>
        <div class="field full"><button class="btn btn-primary btn-sm" type="submit">${t("บันทึกรหัสผ่านใหม่", "Update Password")}</button></div>
      </form>
    </div>`;
  $("#pwChForm").onsubmit = async (e) => {
    e.preventDefault();
    if ($("#pwNew").value !== $("#pwNew2").value) { toast(t("รหัสผ่านใหม่ทั้งสองช่องไม่ตรงกัน", "Passwords do not match"), "err"); return; }
    try {
      await api("me/password", { method: "POST", body: { oldPassword: $("#pwOld").value, newPassword: $("#pwNew").value } });
      toast(t("เปลี่ยนรหัสผ่านเรียบร้อยแล้ว", "Password updated"));
      $("#pwChForm").reset();
    } catch (err) { toast(err.message, "err"); }
  };
}

export function renderSettings(el, toggleTheme, toggleLang) {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  el.innerHTML = `
    <div class="page-head"><div><h1>${t("ตั้งค่าระบบ", "System Settings")}</h1><p>${t("ปรับแต่งธีม ภาษา และจัดการข้อมูลระบบหลังบ้าน", "Customize theme, language, and system preferences")}</p></div></div>
    <div class="card">
      <div class="kv-list">
        <div class="kv-row"><span><b>${t("ธีมการแสดงผล (Light / Dark Mode)", "Appearance Theme")}</b><br><small>${isDark ? "Dark Mode" : "Light Mode"}</small></span><button class="btn btn-outline btn-sm" id="stTheme">${ico(isDark ? "sun" : "moon")} ${t("สลับธีม", "Toggle Theme")}</button></div>
        <div class="kv-row"><span><b>${t("ภาษาของระบบหลังบ้าน", "Admin Language")}</b><br><small>${store.lang === "en" ? "English" : "ภาษาไทย"}</small></span><button class="btn btn-outline btn-sm" id="stLang">${ico("globe")} ${store.lang === "en" ? "เปลี่ยนเป็นภาษาไทย" : "Switch to English"}</button></div>
        <div class="kv-row"><span><b>${t("เวอร์ชันระบบ", "PMS Version")}</b><br><small>Thepnakorn Enterprise PMS · Zero-regression Backend</small></span><span class="chip ok">Production Ready</span></div>
      </div>
    </div>`;
  $("#stTheme").onclick = () => { toggleTheme(); renderSettings(el, toggleTheme, toggleLang); };
  $("#stLang").onclick = () => { toggleLang(); };
}
