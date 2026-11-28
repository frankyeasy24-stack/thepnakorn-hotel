(() => {
  const $ = (s) => document.querySelector(s);
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const baht = (n) => Number(n || 0).toLocaleString("th-TH");
  const optimizedIds = new Set(["db60789a7e1f06b4ee0f9a1fbc5c4d9e", "0d29367470ecaeec10921fdad563bad5", "ea0fe4698b2258a2eaa6493f46afcd35", "a58e1a45f821c5a6d5869e6208bb8387", "5938669efeb1810c52650bd9db752568"]);
  const photoUrl = (id) => (id ? (optimizedIds.has(id) ? "/optimized/" + id + ".webp" : "/_blob/" + encodeURIComponent(id)) : "");
  const bkkToday = () => new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10);
  const addDays = (s, n) => { const d = new Date(s + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  const nightsOf = (a, b) => Math.round((Date.parse(b + "T00:00:00Z") - Date.parse(a + "T00:00:00Z")) / 864e5);
  const fmtDate = (s, short = false) => s ? new Date(s + "T00:00:00").toLocaleDateString(S.lang === "en" ? "en-GB" : "th-TH", short ? { day: "numeric", month: "short" } : { day: "numeric", month: "short", year: "numeric" }) : "–";
  const newIdem = () => (crypto.randomUUID ? crypto.randomUUID() : "idem-" + Date.now() + "-" + Math.random().toString(36).slice(2, 10));

  // Lucide-style outline SVG icons
  const IC = {
    pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
    cal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/></svg>`,
    users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    bed: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/></svg>`,
    size: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 15"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
    phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
    wifi: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="20" r="1"/></svg>`,
    ac: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v20"/><path d="M2 12h20"/><path d="m4.93 4.93 14.14 14.14"/><path d="m19.07 4.93-14.14 14.14"/></svg>`,
    tv: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/></svg>`,
    bath: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16a1 1 0 0 1 1 1v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-3a1 1 0 0 1 1-1z"/><path d="M6 12V5a2 2 0 0 1 2-2h3v2.25"/></svg>`,
    download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
    refresh: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>`,
  };
  const amenIcon = (f) => {
    const s = String(f || "").toLowerCase();
    if (/wi|ไวไฟ/.test(s)) return IC.wifi;
    if (/แอร์|air/.test(s)) return IC.ac;
    if (/ทีวี|tv/.test(s)) return IC.tv;
    if (/อ่าง|bath/.test(s)) return IC.bath;
    return IC.check;
  };

  const I18N = {
    th: {
      navHome: "หน้าแรก", navRooms: "ห้องพัก", navBookings: "การจอง", navTerms: "เงื่อนไข",
      location: "เมืองบุรีรัมย์ · ประเทศไทย", welcome: "จองห้องพักโดยตรง ราคาชัดเจน ยืนยันรวดเร็ว",
      datesLbl: "วันเช็คอิน – เช็คเอาท์", guestsLbl: "ผู้เข้าพักและจำนวนห้อง",
      tonight: "คืนนี้", tomorrow: "พรุ่งนี้", weekend: "สุดสัปดาห์นี้", twoNights: "2 คืน",
      searchBtn: "ค้นหาห้องว่าง", nights: "คืน", adults: "ผู้ใหญ่", rooms: "ห้อง",
      selectDates: "เลือกวันเข้าพัก", selectGuests: "ผู้เข้าพักและห้องพัก", clear: "ล้างค่า", confirm: "ยืนยัน",
      allRooms: "ทั้งหมด", sortRec: "แนะนำ", sortLow: "ราคาต่ำ → สูง", sortHigh: "ราคาสูง → ต่ำ",
      viewDetails: "ดูรายละเอียด", selectRoom: "เลือกห้องนี้", bookNow: "จองห้องนี้",
      soldOut: "เต็มในวันที่เลือก", overCap: "เกินความจุห้อง", perNight: "ต่อคืน", totalStay: "ราคารวม",
      deposit: "มัดจำ", balanceAtHotel: "ชำระที่โรงแรม", taxesIncl: "รวมภาษีแล้ว",
      bedPref: "รูปแบบเตียง", amenities: "สิ่งอำนวยความสะดวก", conditions: "เงื่อนไขการเข้าพักและการยกเลิก",
      priceBreak: "รายละเอียดราคา", guestInfoTitle: "ข้อมูลผู้เข้าพัก", firstName: "ชื่อ", lastName: "นามสกุล",
      phone: "เบอร์โทรศัพท์", email: "อีเมล (ไม่บังคับ)", specialReq: "คำขอพิเศษ (ไม่บังคับ)",
      autofillLine: "ใช้ชื่อจากบัญชี LINE", reviewBtn: "ตรวจสอบรายการจอง",
      reviewTitle: "ตรวจสอบข้อมูลก่อนชำระเงิน", edit: "แก้ไข", confirmAndPay: "ยืนยันและไปชำระมัดจำ",
      locking: "กำลังล็อกห้องและสร้าง QR…",
      paySecure: "ชำระเงินปลอดภัยผ่าน PromptPay", lockLeft: "เวลาชำระมัดจำคงเหลือ",
      saveQr: "บันทึกรูป QR", refreshStatus: "ตรวจสอบสถานะการชำระเงิน", cancelRes: "ยกเลิกรายการ",
      payGuide: "เปิดแอปธนาคาร สแกนหรือเลือกรูป QR พร้อมเพย์ ระบบตรวจสอบยอดชำระอัตโนมัติ",
      payStates: { awaiting: "รอชำระมัดจำ", processing: "กำลังตรวจสอบ", paid: "ชำระเงินสำเร็จ", failed: "การชำระเงินไม่สำเร็จ", expired: "หมดเวลาชำระเงิน", cancelled: "ยกเลิกรายการแล้ว" },
      voucherTitle: "บัตรกำนัลการจองดิจิทัล", bookingRef: "หมายเลขการจอง", myBookings: "การจองของฉัน",
      backHome: "กลับหน้าแรก", contactHotel: "ติดต่อโรงแรม",
      tabUpcoming: "กำลังจะมาถึง", tabPending: "รอชำระเงิน", tabCompleted: "เข้าพักแล้ว", tabCancelled: "ยกเลิก",
      emptyBookings: "ยังไม่มีรายการจองในหมวดนี้", offlineMsg: "คุณกำลังออฟไลน์ กรุณาตรวจสอบการเชื่อมต่ออินเทอร์เน็ต",
      loginPrompt: "เข้าสู่ระบบด้วย LINE เพื่อดำเนินการจองและดูประวัติการจองของคุณ", loginBtn: "เข้าสู่ระบบด้วย LINE",
      detailTitle: "รายละเอียดการจอง", resumePay: "ชำระมัดจำต่อ",
      st: { confirmed: "ยืนยันแล้ว", checkedin: "เข้าพักแล้ว", waiting: "รอชำระมัดจำ", new: "รอยืนยัน", cancelled: "ยกเลิกแล้ว" },
    },
    en: {
      navHome: "Home", navRooms: "Rooms", navBookings: "Bookings", navTerms: "Terms",
      location: "Buriram, Thailand", welcome: "Book direct with transparent rates and fast confirmation.",
      datesLbl: "Check-in – Check-out", guestsLbl: "Guests & Rooms",
      tonight: "Tonight", tomorrow: "Tomorrow", weekend: "This Weekend", twoNights: "2 Nights",
      searchBtn: "Search Availability", nights: "night(s)", adults: "Adults", rooms: "Room(s)",
      selectDates: "Select Dates", selectGuests: "Guests & Rooms", clear: "Clear", confirm: "Confirm",
      allRooms: "All", sortRec: "Recommended", sortLow: "Price: Low to High", sortHigh: "Price: High to Low",
      viewDetails: "View Details", selectRoom: "Select Room", bookNow: "Book Now",
      soldOut: "Sold out", overCap: "Exceeds capacity", perNight: "per night", totalStay: "Total stay",
      deposit: "Deposit", balanceAtHotel: "Pay at hotel", taxesIncl: "Taxes included",
      bedPref: "Bed Preference", amenities: "Amenities", conditions: "Booking & Cancellation Policy",
      priceBreak: "Price Breakdown", guestInfoTitle: "Guest Information", firstName: "First Name", lastName: "Last Name",
      phone: "Phone Number", email: "Email (optional)", specialReq: "Special Requests (optional)",
      autofillLine: "Autofill from LINE profile", reviewBtn: "Review Booking",
      reviewTitle: "Review Your Booking", edit: "Edit", confirmAndPay: "Confirm & Pay Deposit",
      locking: "Locking room & generating QR…",
      paySecure: "Secure PromptPay Payment", lockLeft: "Payment lock expires in",
      saveQr: "Save QR Image", refreshStatus: "Refresh Payment Status", cancelRes: "Cancel Reservation",
      payGuide: "Scan or import this PromptPay QR in any Thai banking app. Verification is automatic.",
      payStates: { awaiting: "Awaiting Payment", processing: "Processing", paid: "Payment Successful", failed: "Payment Failed", expired: "Expired", cancelled: "Cancelled" },
      voucherTitle: "Digital Booking Voucher", bookingRef: "Booking Reference", myBookings: "My Bookings",
      backHome: "Back to Home", contactHotel: "Contact Hotel",
      tabUpcoming: "Upcoming", tabPending: "Pending Payment", tabCompleted: "Completed", tabCancelled: "Cancelled",
      emptyBookings: "No bookings in this category.", offlineMsg: "You appear to be offline. Please check your connection.",
      loginPrompt: "Sign in with LINE to complete your reservation and access your booking history.", loginBtn: "Continue with LINE",
      detailTitle: "Booking Details", resumePay: "Continue Payment",
      st: { confirmed: "Confirmed", checkedin: "Completed", waiting: "Pending Payment", new: "Pending Confirmation", cancelled: "Cancelled" },
    },
  };

  const S = {
    lang: localStorage.getItem("tpn_line_lang") === "en" ? "en" : "th",
    cfg: null,
    user: null,
    stay: { checkin: bkkToday(), checkout: addDays(bkkToday(), 1), guests: 2, qty: 1 },
    quickTag: "tonight",
    avail: null,
    filterCat: "all",
    sortBy: "rec",
    selectedRoom: null,
    selectedBed: "",
    detailPhotoIdx: 0,
    guest: { firstName: "", lastName: "", phone: "", email: "", note: "", acceptTerms: false },
    idemKey: newIdem(),
    activeBooking: null,
    activePayment: null,
    myBookings: [],
    myTab: "upcoming",
    detailBooking: null,
    detailPayment: null,
    timers: [],
    viewerPhotos: [],
    viewerIdx: 0,
  };

  const T = (k) => (I18N[S.lang] && I18N[S.lang][k]) || I18N.th[k] || k;
  const clearTimers = () => { S.timers.forEach((id) => clearInterval(id)); S.timers = []; };
  const toast = (msg) => { const el = $("#appToast"); el.textContent = msg; el.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => (el.hidden = true), 2600); };

  async function api(method, url, body) {
    const r = await fetch(url, {
      method, credentials: "same-origin",
      headers: { "content-type": "application/json", "x-requested-with": "thepnakorn" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) { const e = new Error(d.error || `Error (${r.status})`); e.status = r.status; throw e; }
    return d;
  }

  function qrSvg(text) {
    try { if (typeof qrcode !== "function") return ""; const q = qrcode(0, "M"); q.addData(String(text)); q.make(); return q.createSvgTag({ cellSize: 4, margin: 2, scalable: true }); }
    catch { return ""; }
  }

  function routeOf() {
    const p = location.pathname.replace(/\/+$/, "");
    if (!p.startsWith("/line") || p === "/line") return "/line/booking";
    return p;
  }

  function nav(path, replace = false) {
    clearTimers();
    if (location.pathname + location.search !== path) history[replace ? "replaceState" : "pushState"]({}, "", path);
    render();
    scrollTo(0, 0);
  }

  // ---------- Bottom Sheet Engine ----------
  function openSheet(title, bodyHtml, footHtml = "") {
    $("#sheetTitle").textContent = title;
    $("#sheetBody").innerHTML = bodyHtml;
    const f = $("#sheetFoot");
    if (footHtml) { f.innerHTML = footHtml; f.hidden = false; } else { f.innerHTML = ""; f.hidden = true; }
    $("#sheetModal").hidden = false;
    document.body.classList.add("sheet-open");
  }
  function closeSheet() {
    $("#sheetModal").hidden = true;
    document.body.classList.remove("sheet-open");
  }

  // ---------- Modern Calendar Bottom Sheet ----------
  function openCalendarSheet(onConfirm) {
    let draftIn = S.stay.checkin, draftOut = S.stay.checkout;
    const today = bkkToday();
    let viewY = +draftIn.slice(0, 4), viewM = +draftIn.slice(5, 7) - 1;
    const wk = S.lang === "en" ? ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] : ["อา", "จ", "อ", "พ", "พฤ", "ศ", "ส"];

    const drawCal = () => {
      const mLabel = new Date(Date.UTC(viewY, viewM, 1)).toLocaleDateString(S.lang === "en" ? "en-US" : "th-TH", { month: "long", year: "numeric", timeZone: "UTC" });
      const firstDow = new Date(Date.UTC(viewY, viewM, 1)).getUTCDay();
      const daysInMo = new Date(Date.UTC(viewY, viewM + 1, 0)).getUTCDate();
      const cells = [];
      for (let i = 0; i < firstDow; i++) cells.push(`<div></div>`);
      for (let d = 1; d <= daysInMo; d++) {
        const ds = `${viewY}-${String(viewM + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
        const past = ds < today;
        const isStart = ds === draftIn, isEnd = ds === draftOut;
        const inRange = draftIn && draftOut && ds > draftIn && ds < draftOut;
        const cls = ["cal-day", isStart ? "start" : "", isEnd ? "end" : "", inRange ? "in-range" : ""].filter(Boolean).join(" ");
        cells.push(`<button type="button" class="${cls}" data-cday="${ds}" ${past ? "disabled" : ""}>${d}</button>`);
      }
      const n = draftIn && draftOut ? nightsOf(draftIn, draftOut) : 0;
      const body = `
        <div class="sum-row" style="background:var(--bg);padding:10px 14px;border-radius:12px;align-items:center">
          <div><small class="muted">${S.lang === "en" ? "Check-in" : "เช็คอิน"}</small><div style="font-weight:700">${esc(draftIn ? fmtDate(draftIn, true) : "–")}</div></div>
          <div class="night-pill">${n > 0 ? `${n} ${esc(T("nights"))}` : "–"}</div>
          <div style="text-align:right"><small class="muted">${S.lang === "en" ? "Check-out" : "เช็คเอาท์"}</small><div style="font-weight:700">${esc(draftOut ? fmtDate(draftOut, true) : "–")}</div></div>
        </div>
        <div class="cal-hdr">
          <button type="button" class="cal-nav" id="calPrev" aria-label="Previous month">‹</button>
          <b>${esc(mLabel)}</b>
          <button type="button" class="cal-nav" id="calNext" aria-label="Next month">›</button>
        </div>
        <div class="cal-wk">${wk.map((w) => `<span>${w}</span>`).join("")}</div>
        <div class="cal-grid">${cells.join("")}</div>`;
      const foot = `
        <button type="button" class="btn btn-outline" style="flex:.6" id="calClear">${esc(T("clear"))}</button>
        <button type="button" class="btn btn-primary" style="flex:1" id="calOk" ${n >= 1 && n <= 60 ? "" : "disabled"}>${esc(T("confirm"))}${n > 0 ? ` (${n} ${esc(T("nights"))})` : ""}</button>`;
      openSheet(T("selectDates"), body, foot);
      $("#calPrev").onclick = () => { viewM--; if (viewM < 0) { viewM = 11; viewY--; } drawCal(); };
      $("#calNext").onclick = () => { viewM++; if (viewM > 11) { viewM = 0; viewY++; } drawCal(); };
      $("#calClear").onclick = () => { draftIn = ""; draftOut = ""; drawCal(); };
      $("#calOk").onclick = () => {
        if (!draftIn || !draftOut || nightsOf(draftIn, draftOut) < 1 || nightsOf(draftIn, draftOut) > 60) return;
        S.stay.checkin = draftIn; S.stay.checkout = draftOut; S.quickTag = "";
        closeSheet();
        if (onConfirm) onConfirm();
      };
      document.querySelectorAll("[data-cday]").forEach((b) => {
        b.onclick = () => {
          const picked = b.dataset.cday;
          if (!draftIn || (draftIn && draftOut) || picked <= draftIn) { draftIn = picked; draftOut = ""; }
          else if (nightsOf(draftIn, picked) <= 60) { draftOut = picked; }
          else { toast(S.lang === "en" ? "Maximum stay is 60 nights" : "จองได้สูงสุด 60 คืน"); }
          drawCal();
        };
      });
    };
    drawCal();
  }

  // ---------- Guest & Room Selector Bottom Sheet ----------
  function openGuestSheet(onConfirm) {
    let g = S.stay.guests, q = S.stay.qty;
    const draw = () => {
      const body = `
        <div class="stepper-row">
          <div><b>${esc(T("adults"))}</b><div class="muted">${S.lang === "en" ? "Guests staying" : "จำนวนผู้เข้าพักทั้งหมด"}</div></div>
          <div class="stepper-ctl">
            <button type="button" class="step-btn" id="gDec" ${g <= 1 ? "disabled" : ""}>−</button>
            <b class="num" style="min-width:24px;text-align:center;font-size:17px">${g}</b>
            <button type="button" class="step-btn" id="gInc" ${g >= 20 ? "disabled" : ""}>+</button>
          </div>
        </div>
        <div class="stepper-row">
          <div><b>${esc(T("rooms"))}</b><div class="muted">${S.lang === "en" ? "Number of rooms" : "จำนวนห้องที่ต้องการ"}</div></div>
          <div class="stepper-ctl">
            <button type="button" class="step-btn" id="qDec" ${q <= 1 ? "disabled" : ""}>−</button>
            <b class="num" style="min-width:24px;text-align:center;font-size:17px">${q}</b>
            <button type="button" class="step-btn" id="qInc" ${q >= 10 ? "disabled" : ""}>+</button>
          </div>
        </div>
        <div class="alert info">${IC.users}<span>${S.lang === "en" ? `Searching for ${g} guest(s) in ${q} room(s). Room capacity is validated automatically.` : `ค้นหาสำหรับผู้เข้าพัก ${g} ท่าน · ${q} ห้อง (ระบบตรวจสอบความจุห้องพักให้อัตโนมัติ)`}</span></div>`;
      const foot = `<button type="button" class="btn btn-primary" id="gqOk">${esc(T("confirm"))}</button>`;
      openSheet(T("selectGuests"), body, foot);
      $("#gDec").onclick = () => { g = Math.max(1, g - 1); draw(); };
      $("#gInc").onclick = () => { g = Math.min(20, g + 1); draw(); };
      $("#qDec").onclick = () => { q = Math.max(1, q - 1); draw(); };
      $("#qInc").onclick = () => { q = Math.min(10, q + 1); draw(); };
      $("#gqOk").onclick = () => { S.stay.guests = g; S.stay.qty = q; closeSheet(); if (onConfirm) onConfirm(); };
    };
    draw();
  }

  // ---------- Policy Bottom Sheet ----------
  function openPolicySheet() {
    const h = S.cfg?.hotel || {};
    const policies = (h.policies || []).length ? h.policies : [];
    const body = `
      <div style="display:grid;gap:8px">
        <h3 class="card-title">${S.lang === "en" ? "Deposit & Cancellation Policy" : "เงื่อนไขมัดจำและการยกเลิก"}</h3>
        <ul style="margin:0;padding-left:18px;display:grid;gap:6px;font-size:14px">
          <li>${S.lang === "en" ? `Deposit required: ${S.cfg?.depositPct ?? 30}% via Omise PromptPay QR.` : `มัดจำการจอง ${S.cfg?.depositPct ?? 30}% ผ่าน PromptPay QR`}</li>
          <li>${S.lang === "en" ? `Unpaid reservation locks expire automatically after ${S.cfg?.lockMinutes ?? 15} minutes.` : `ระบบล็อกห้องพัก ${S.cfg?.lockMinutes ?? 15} นาที หากไม่ชำระจะยกเลิกและคืนห้องอัตโนมัติ`}</li>
          <li>${S.lang === "en" ? "For modifications or refunds after deposit payment, please contact the hotel directly." : "การเลื่อนวันเข้าพักหรือขอยกเลิกหลังชำระมัดจำ กรุณาติดต่อโรงแรมโดยตรง"}</li>
          ${policies.map((p) => `<li>${esc(p)}</li>`).join("")}
        </ul>
      </div>
      <div style="display:grid;gap:6px">
        <h3 class="card-title">${S.lang === "en" ? "Privacy Policy (PDPA)" : "นโยบายความเป็นส่วนตัว (PDPA)"}</h3>
        <p class="muted" style="margin:0">${S.lang === "en"
          ? "We verify your LINE login token server-side and use your profile and contact details solely to manage your hotel reservation, verify deposit payments, and send booking confirmations."
          : "โรงแรมยืนยันตัวตน LINE ที่เซิร์ฟเวอร์ และใช้ข้อมูลติดต่อของท่านเพื่อการจัดการการจอง ยืนยันการชำระมัดจำ และส่งการแจ้งเตือนการเข้าพักเท่านั้น"}</p>
      </div>`;
    openSheet(S.lang === "en" ? "Privacy & Booking Terms" : "นโยบายและเงื่อนไขการจอง", body);
  }

  // ---------- Fullscreen Image Viewer ----------
  function openViewer(photos, startIdx, caption) {
    if (!photos.length) return;
    S.viewerPhotos = photos;
    S.viewerIdx = Math.max(0, Math.min(photos.length - 1, startIdx || 0));
    const paint = () => {
      $("#viewerImg").src = photoUrl(S.viewerPhotos[S.viewerIdx]);
      $("#viewerCount").textContent = `${S.viewerIdx + 1} / ${S.viewerPhotos.length}`;
      $("#viewerCap").textContent = caption || "";
      $("#viewerPrev").hidden = S.viewerPhotos.length <= 1;
      $("#viewerNext").hidden = S.viewerPhotos.length <= 1;
    };
    paint();
    $("#viewerPrev").onclick = () => { S.viewerIdx = (S.viewerIdx - 1 + S.viewerPhotos.length) % S.viewerPhotos.length; paint(); };
    $("#viewerNext").onclick = () => { S.viewerIdx = (S.viewerIdx + 1) % S.viewerPhotos.length; paint(); };
    $("#imgViewer").hidden = false;
    document.body.classList.add("sheet-open");
  }

  // ---------- Header & Bottom Nav Sync ----------
  function syncChrome() {
    document.documentElement.lang = S.lang;
    $("#langBtn").textContent = S.lang === "en" ? "TH" : "EN";
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = T(el.dataset.i18n); });
    const h = S.cfg?.hotel || {};
    $("#hdrTitle").textContent = S.lang === "en" ? (h.nameEn || "Thepnakorn Hotel") : (h.name || "โรงแรมเทพนคร");
    $("#hdrSub").textContent = T("location");

    const r = routeOf();
    const backMap = {
      "/line/rooms": "/line/booking",
      "/line/room-detail": "/line/rooms",
      "/line/checkout": "/line/rooms",
      "/line/review": "/line/checkout",
      "/line/payment": "/line/my-bookings",
      "/line/booking-detail": "/line/my-bookings",
    };
    const backTarget = backMap[r];
    $("#hdrBack").hidden = !backTarget;
    $("#hdrBack").onclick = () => nav(backTarget || "/line/booking");

    const stepMap = { "/line/booking": [1, 4], "/line/rooms": [2, 4], "/line/room-detail": [2, 4], "/line/checkout": [3, 4], "/line/review": [3, 4], "/line/payment": [4, 4] };
    const st = stepMap[r];
    if (st) {
      $("#hdrProgress").hidden = false;
      $("#hdrProgressFill").style.width = `${(st[0] / st[1]) * 100}%`;
      $("#hdrProgressLabel").textContent = S.lang === "en" ? `Step ${st[0]} of ${st[1]}` : `ขั้นตอน ${st[0]}/${st[1]}`;
    } else {
      $("#hdrProgress").hidden = true;
    }

    // Show avatar ONLY when genuinely authenticated
    const av = $("#avatarBtn");
    if (S.user) {
      av.hidden = false;
      av.title = S.user.name;
      av.innerHTML = S.user.picture ? `<img src="${esc(S.user.picture)}" alt="${esc(S.user.name)}">` : esc((S.user.name || "G")[0].toUpperCase());
      av.onclick = () => nav("/line/my-bookings");
    } else {
      av.hidden = true;
    }

    const focusRoutes = ["/line/room-detail", "/line/checkout", "/line/review", "/line/payment"];
    const hideNav = focusRoutes.includes(r);
    $("#bottomNav").hidden = hideNav;
    $("#app").classList.toggle("has-sticky-cta", hideNav);
    $("#navHome").classList.toggle("on", r === "/line/booking");
    $("#navRooms").classList.toggle("on", r === "/line/rooms" || r === "/line/room-detail");
    $("#navBookings").classList.toggle("on", r === "/line/my-bookings" || r === "/line/booking-detail" || r === "/line/booking-success");
  }

  // ---------- Auth ----------
  async function initAuth() {
    try {
      const [cfg, me] = await Promise.all([api("GET", "/api/line/config"), api("GET", "/api/line/me").catch(() => ({ user: null }))]);
      S.cfg = cfg;
      S.user = me.user || null;
      if (cfg.liffId && window.liff) {
        try {
          await window.liff.init({ liffId: cfg.liffId });
          if (window.liff.isLoggedIn() && !S.user) {
            const idToken = window.liff.getIDToken();
            if (idToken) {
              const res = await api("POST", "/api/line/auth", { idToken });
              S.user = res.user;
            }
          }
        } catch (e) { console.warn("LIFF init:", e.message); }
      }
      return true;
    } catch (e) {
      $("#app").innerHTML = `<div class="page-pad"><div class="alert err">${esc(e.message || T("offlineMsg"))}</div></div>`;
      return false;
    }
  }

  function renderLoginGate(onSuccess) {
    const isLocal = location.hostname === "localhost" || location.hostname === "127.0.0.1";
    $("#app").innerHTML = `<div class="page-pad">
      <div class="card" style="text-align:center;padding:28px 20px">
        <div style="width:52px;height:52px;border-radius:16px;background:var(--primary-soft);color:var(--primary);display:grid;place-items:center;margin:0 auto">${IC.shield}</div>
        <h2 class="card-title">${esc(T("loginBtn"))}</h2>
        <p class="muted" style="margin:0">${esc(T("loginPrompt"))}</p>
        <button type="button" class="btn btn-line" id="gateLineBtn">${esc(T("loginBtn"))}</button>
        ${isLocal && !S.cfg?.liffId ? `<button type="button" class="btn btn-outline" id="gateLocalBtn">${S.lang === "en" ? "Continue (Local Dev)" : "ดำเนินการต่อ (ทดสอบบนเครื่อง)"}</button>` : ""}
      </div>
    </div>`;
    $("#gateLineBtn").onclick = () => {
      if (S.cfg?.liffId && window.liff) window.liff.login({ redirectUri: location.href });
      else toast(S.lang === "en" ? "LINE Login is not configured on this server yet." : "ยังไม่ได้ตั้งค่า LINE LIFF บนเซิร์ฟเวอร์");
    };
    const lb = $("#gateLocalBtn");
    if (lb) lb.onclick = async () => {
      try { const res = await api("POST", "/api/line/auth", { sandboxLocal: true }); S.user = res.user; if (onSuccess) onSuccess(); else render(); }
      catch (e) { toast(e.message); }
    };
  }

  // ---------- 1. Home Page (/line/booking) ----------
  function renderHome() {
    const h = S.cfg.hotel || {};
    const heroBg = h.heroPhoto ? `background-image:url('${photoUrl(h.heroPhoto)}')` : "";
    const n = Math.max(1, nightsOf(S.stay.checkin, S.stay.checkout));
    const hName = S.lang === "en" ? (h.nameEn || "Thepnakorn Hotel") : (h.name || "โรงแรมเทพนคร");

    $("#app").innerHTML = `
      <section class="home-hero" style="${heroBg}">
        <div class="hero-loc">${IC.pin}<span>${esc(T("location"))}</span></div>
        <h1>${esc(hName)}</h1>
        <p>${esc(T("welcome"))}</p>
      </section>

      <div class="search-box">
        <button type="button" class="picker-row" id="openCalBtn">
          <span class="picker-left">
            <span class="picker-ico">${IC.cal}</span>
            <span>
              <span class="picker-lbl">${esc(T("datesLbl"))}</span>
              <span class="picker-val">${esc(fmtDate(S.stay.checkin, true))} – ${esc(fmtDate(S.stay.checkout, true))}</span>
            </span>
          </span>
          <span class="night-pill">${n} ${esc(T("nights"))}</span>
        </button>

        <div class="chips-scroll" id="quickShortcuts">
          ${[["tonight", T("tonight")], ["tomorrow", T("tomorrow")], ["weekend", T("weekend")], ["two", T("twoNights")]].map(([k, l]) =>
            `<button type="button" class="chip ${S.quickTag === k ? "on" : ""}" data-q="${k}">${esc(l)}</button>`).join("")}
        </div>

        <button type="button" class="picker-row" id="openGuestBtn">
          <span class="picker-left">
            <span class="picker-ico">${IC.users}</span>
            <span>
              <span class="picker-lbl">${esc(T("guestsLbl"))}</span>
              <span class="picker-val">${S.stay.guests} ${esc(T("adults"))} · ${S.stay.qty} ${esc(T("rooms"))}</span>
            </span>
          </span>
        </button>

        <button type="button" class="btn btn-primary" id="homeSearchBtn">${IC.search}<span>${esc(T("searchBtn"))}</span></button>
      </div>

      <div class="page-pad" style="padding-top:16px">
        <div class="info-strip">
          <div class="info-tile">${IC.clock}<small>${S.lang === "en" ? "Check-in" : "เช็คอิน"}</small><b class="num">${esc(h.checkin || "14:00")}</b></div>
          <div class="info-tile">${IC.clock}<small>${S.lang === "en" ? "Check-out" : "เช็คเอาท์"}</small><b class="num">${esc(h.checkout || "12:00")}</b></div>
          <div class="info-tile">${IC.shield}<small>${esc(T("deposit"))}</small><b class="num">${S.cfg.depositPct}%</b></div>
        </div>
        ${h.address ? `<div class="card" style="gap:8px">
          <div style="display:flex;gap:10px;align-items:flex-start">${IC.pin}<div style="font-size:13.5px"><b style="display:block;margin-bottom:2px">${esc(hName)}</b><span class="muted">${esc(h.address)}</span></div></div>
          <div style="display:flex;gap:8px">
            ${h.mapUrl ? `<a class="btn btn-outline btn-sm" href="${esc(h.mapUrl)}" target="_blank" rel="noopener">${S.lang === "en" ? "Google Maps" : "เปิดแผนที่"}</a>` : ""}
            ${h.phone ? `<a class="btn btn-soft btn-sm" href="tel:${esc(h.phone.replace(/[^\d+]/g, ""))}">${IC.phone}<span>${esc(h.phone)}</span></a>` : ""}
          </div>
        </div>` : ""}
      </div>`;

    $("#openCalBtn").onclick = () => openCalendarSheet(() => renderHome());
    $("#openGuestBtn").onclick = () => openGuestSheet(() => renderHome());
    $("#quickShortcuts").onclick = (e) => {
      const b = e.target.closest("[data-q]"); if (!b) return;
      const t = bkkToday(), q = b.dataset.q;
      S.quickTag = q;
      if (q === "tonight") { S.stay.checkin = t; S.stay.checkout = addDays(t, 1); }
      else if (q === "tomorrow") { S.stay.checkin = addDays(t, 1); S.stay.checkout = addDays(t, 2); }
      else if (q === "two") { S.stay.checkin = t; S.stay.checkout = addDays(t, 2); }
      else if (q === "weekend") {
        const dow = new Date(t + "T00:00:00Z").getUTCDay();
        const toFri = (5 - dow + 7) % 7;
        S.stay.checkin = dow === 6 ? t : addDays(t, dow === 0 ? 0 : toFri);
        S.stay.checkout = dow === 0 ? addDays(t, 1) : addDays(S.stay.checkin, dow === 6 ? 1 : 2);
      }
      renderHome();
    };
    $("#homeSearchBtn").onclick = () => nav("/line/rooms");
  }

  // ---------- 2. Room Search Results (/line/rooms) ----------
  async function loadAvailability() {
    const qs = new URLSearchParams({ checkin: S.stay.checkin, checkout: S.stay.checkout, guests: S.stay.guests, qty: S.stay.qty });
    S.avail = await api("GET", "/api/line/availability?" + qs.toString());
  }

  async function renderRooms() {
    $("#app").innerHTML = `<div class="sk-wrap"><div class="sk-card" style="height:64px"></div><div class="sk-hero"></div><div class="sk-hero"></div></div>`;
    try { await loadAvailability(); }
    catch (e) {
      $("#app").innerHTML = `<div class="page-pad"><div class="alert err">${esc(e.message)}</div><button type="button" class="btn btn-primary" data-nav="/line/booking">${esc(T("backHome"))}</button></div>`;
      return;
    }

    const draw = () => {
      const a = S.avail;
      const cats = [...new Set(a.rooms.map((r) => (r.nameEn || r.name).split(/\s+/)[0]).filter(Boolean))];
      let list = a.rooms.slice();
      if (S.filterCat !== "all") list = list.filter((r) => (r.nameEn || r.name).toLowerCase().startsWith(S.filterCat.toLowerCase()));
      if (S.sortBy === "low") list.sort((x, y) => x.stayTotal - y.stayTotal);
      else if (S.sortBy === "high") list.sort((x, y) => y.stayTotal - x.stayTotal);

      const cards = list.map((r) => {
        const photos = [...new Set([r.photo, ...(r.photos || [])].filter(Boolean))];
        const img = photos[0] ? photoUrl(photos[0]) : "";
        const title = S.lang === "en" ? (r.nameEn || r.name) : r.name;
        const sub = S.lang === "en" ? r.name : (r.nameEn || "");
        const beds = r.bedOptions && r.bedOptions.length ? r.bedOptions : (r.beds ? [r.beds] : []);
        const availBadge = !r.canBook
          ? `<span class="avail-pill full">${esc(!r.stockOk ? T("soldOut") : T("overCap"))}</span>`
          : (r.availableUnits !== null ? `<span class="avail-pill ${r.availableUnits <= 2 ? "low" : ""}">${S.lang === "en" ? `${r.availableUnits} room(s) left` : `เหลือ ${r.availableUnits} ห้อง`}</span>` : "");

        return `<article class="room-card">
          <div class="room-media" data-open-detail="${esc(r.id)}" style="cursor:pointer">
            ${availBadge}
            ${img ? `<img src="${esc(img)}" alt="${esc(title)}" loading="lazy">` : ""}
            ${photos.length > 1 ? `<span class="media-pill">1 / ${photos.length}</span>` : ""}
          </div>
          <div class="room-body">
            <div class="room-head">
              <h3>${esc(title)}</h3>
              ${sub ? `<small>${esc(sub)}</small>` : ""}
            </div>
            <div class="room-specs">
              ${r.size > 0 ? `<span>${IC.size}${esc(r.size)} ${S.lang === "en" ? "sq.m." : "ตร.ม."}</span>` : ""}
              <span>${IC.users}${S.lang === "en" ? `Max ${r.maxGuests}` : `สูงสุด ${r.maxGuests} ท่าน`}</span>
              ${r.beds ? `<span>${IC.bed}${esc(r.beds)}</span>` : ""}
            </div>
            ${r.desc ? `<p class="muted" style="margin:0">${esc(S.lang === "en" && r.descEn ? r.descEn : r.desc)}</p>` : ""}
            ${(r.features || []).length ? `<div class="room-amenities">${r.features.slice(0, 5).map((f) => `<span class="amen-tag">${amenIcon(f)}${esc(f)}</span>`).join("")}</div>` : ""}
            ${beds.length > 1 && r.canBook ? `<div style="display:grid;gap:6px"><small class="muted" style="font-weight:600">${esc(T("bedPref"))}</small><div class="chips-scroll">${beds.map((b, i) => `<button type="button" class="chip ${i === 0 ? "on" : ""}" data-bed-r="${esc(r.id)}" data-bed-v="${esc(b)}">${esc(b)}</button>`).join("")}</div></div>` : ""}
            <div class="room-price-row">
              <div>
                <div class="price-sub">${esc(T("perNight"))} ฿${baht(r.avgNight)} · ${a.nights} ${esc(T("nights"))}</div>
                <div class="price-main num">฿${baht(r.stayTotal)}</div>
                <div class="price-sub">${esc(T("taxesIncl"))}</div>
              </div>
              ${r.depositAmount > 0 ? `<span class="dep-badge">${esc(T("deposit"))} ${r.depositPct}% · ฿${baht(r.depositAmount)}</span>` : ""}
            </div>
            <div class="room-cta-row">
              <button type="button" class="btn btn-outline" data-open-detail="${esc(r.id)}">${esc(T("viewDetails"))}</button>
              <button type="button" class="btn btn-primary" data-select-room="${esc(r.id)}" data-def-bed="${esc(beds[0] || "")}" ${r.canBook ? "" : "disabled"}>${esc(r.canBook ? T("selectRoom") : (!r.stockOk ? T("soldOut") : T("overCap")))}</button>
            </div>
          </div>
        </article>`;
      }).join("");

      $("#app").innerHTML = `<div class="page-pad">
        <div class="search-bar-compact">
          <button type="button" class="sbc-btn" id="editDatesBtn"><small>${esc(T("datesLbl"))}</small><b>${esc(fmtDate(a.checkin, true))} – ${esc(fmtDate(a.checkout, true))} (${a.nights} ${esc(T("nights"))})</b></button>
          <button type="button" class="sbc-btn" id="editGuestsBtn" style="flex:.75"><small>${esc(T("guestsLbl"))}</small><b>${a.guests} ${esc(T("adults"))} · ${a.qty} ${esc(T("rooms"))}</b></button>
        </div>

        <div class="filter-bar">
          <div class="chips-scroll" style="flex:1">
            <button type="button" class="chip ${S.filterCat === "all" ? "on" : ""}" data-cat="all">${esc(T("allRooms"))} (${a.rooms.length})</button>
            ${cats.map((c) => `<button type="button" class="chip ${S.filterCat === c ? "on" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("")}
          </div>
          <select class="sort-select" id="sortRooms" aria-label="Sort rooms">
            <option value="rec" ${S.sortBy === "rec" ? "selected" : ""}>${esc(T("sortRec"))}</option>
            <option value="low" ${S.sortBy === "low" ? "selected" : ""}>${esc(T("sortLow"))}</option>
            <option value="high" ${S.sortBy === "high" ? "selected" : ""}>${esc(T("sortHigh"))}</option>
          </select>
        </div>

        ${cards || `<div class="card" style="text-align:center;padding:28px"><p class="muted" style="margin:0">${S.lang === "en" ? "No rooms match your filter." : "ไม่พบห้องพักตามตัวกรองนี้"}</p></div>`}
      </div>`;

      $("#editDatesBtn").onclick = () => openCalendarSheet(() => renderRooms());
      $("#editGuestsBtn").onclick = () => openGuestSheet(() => renderRooms());
      $("#sortRooms").onchange = (e) => { S.sortBy = e.target.value; draw(); };
      document.querySelectorAll("[data-cat]").forEach((b) => { b.onclick = () => { S.filterCat = b.dataset.cat; draw(); }; });
      document.querySelectorAll("[data-bed-r]").forEach((b) => {
        b.onclick = () => {
          const rid = b.dataset.bedR;
          document.querySelectorAll(`[data-bed-r="${CSS.escape(rid)}"]`).forEach((x) => x.classList.toggle("on", x === b));
        };
      });
      document.querySelectorAll("[data-open-detail]").forEach((el) => {
        el.onclick = () => {
          const rid = el.dataset.openDetail;
          S.selectedRoom = S.avail.rooms.find((x) => x.id === rid) || null;
          S.detailPhotoIdx = 0;
          nav("/line/room-detail?id=" + encodeURIComponent(rid));
        };
      });
      document.querySelectorAll("[data-select-room]").forEach((btn) => {
        btn.onclick = () => {
          const rid = btn.dataset.selectRoom;
          S.selectedRoom = S.avail.rooms.find((x) => x.id === rid) || null;
          const activeBed = document.querySelector(`[data-bed-r="${CSS.escape(rid)}"].on`);
          S.selectedBed = activeBed ? activeBed.dataset.bedV : (btn.dataset.defBed || "");
          S.idemKey = newIdem();
          nav("/line/checkout");
        };
      });
    };
    draw();
  }

  // ---------- 3. Immersive Room Details (/line/room-detail) ----------
  async function renderRoomDetail() {
    const id = new URLSearchParams(location.search).get("id") || S.selectedRoom?.id;
    if (!S.avail) { try { await loadAvailability(); } catch { nav("/line/rooms", true); return; } }
    const r = S.avail.rooms.find((x) => x.id === id) || S.selectedRoom;
    if (!r) { nav("/line/rooms", true); return; }
    S.selectedRoom = r;
    const a = S.avail, h = S.cfg.hotel || {};
    const photos = [...new Set([r.photo, ...(r.photos || [])].filter(Boolean))];
    const title = S.lang === "en" ? (r.nameEn || r.name) : r.name;
    const sub = S.lang === "en" ? r.name : (r.nameEn || "");
    const beds = r.bedOptions && r.bedOptions.length ? r.bedOptions : (r.beds ? [r.beds] : []);
    if (!S.selectedBed || !beds.includes(S.selectedBed)) S.selectedBed = beds[0] || "";

    const paint = () => {
      const idx = photos.length ? ((S.detailPhotoIdx % photos.length) + photos.length) % photos.length : 0;
      S.detailPhotoIdx = idx;
      $("#app").innerHTML = `
        <div class="detail-gallery" id="rdGallery">
          ${photos[idx] ? `<img src="${esc(photoUrl(photos[idx]))}" alt="${esc(title)}" id="rdMainImg">` : ""}
          ${photos.length > 1 ? `
            <button type="button" class="gal-arrow prev" id="rdPrev" aria-label="Previous">‹</button>
            <button type="button" class="gal-arrow next" id="rdNext" aria-label="Next">›</button>
            <span class="media-pill">${idx + 1} / ${photos.length}</span>
            <div class="gal-dots">${photos.map((_, i) => `<button type="button" class="gal-dot ${i === idx ? "on" : ""}" data-gdot="${i}" aria-label="Photo ${i + 1}"></button>`).join("")}</div>` : ""}
        </div>

        <div class="page-pad">
          <div>
            <h1 style="margin:0;font-size:22px;font-weight:700">${esc(title)}</h1>
            ${sub ? `<div class="muted">${esc(sub)}</div>` : ""}
          </div>
          ${r.desc ? `<p style="margin:0;font-size:14.5px;color:var(--ink)">${esc(S.lang === "en" && r.descEn ? r.descEn : r.desc)}</p>` : ""}

          <div class="spec-grid">
            ${r.size > 0 ? `<div class="spec-box">${IC.size}<div><small>${S.lang === "en" ? "Room Size" : "ขนาดห้อง"}</small><b>${esc(r.size)} ${S.lang === "en" ? "sq.m." : "ตร.ม."}</b></div></div>` : ""}
            <div class="spec-box">${IC.users}<div><small>${S.lang === "en" ? "Max Guests" : "ผู้เข้าพักสูงสุด"}</small><b>${esc(r.maxGuests)} ${esc(T("adults"))}</b></div></div>
            ${r.beds ? `<div class="spec-box" style="grid-column:1/-1">${IC.bed}<div><small>${esc(T("bedPref"))}</small><b>${esc(r.beds)}</b></div></div>` : ""}
            <div class="spec-box">${IC.clock}<div><small>${S.lang === "en" ? "Check-in" : "เช็คอิน"}</small><b>${esc(h.checkin || "14:00")}</b></div></div>
            <div class="spec-box">${IC.clock}<div><small>${S.lang === "en" ? "Check-out" : "เช็คเอาท์"}</small><b>${esc(h.checkout || "12:00")}</b></div></div>
          </div>

          ${beds.length > 1 ? `<div class="card"><h3 class="card-title">${esc(T("bedPref"))}</h3><div class="chips-scroll">${beds.map((b) => `<button type="button" class="chip ${S.selectedBed === b ? "on" : ""}" data-rd-bed="${esc(b)}">${esc(b)}</button>`).join("")}</div></div>` : ""}

          ${(r.features || []).length ? `<div class="card"><h3 class="card-title">${esc(T("amenities"))}</h3><div class="room-amenities">${r.features.map((f) => `<span class="amen-tag">${amenIcon(f)}${esc(f)}</span>`).join("")}</div></div>` : ""}

          <div class="card">
            <h3 class="card-title">${esc(T("priceBreak"))}</h3>
            <div class="sum-list">
              <div class="sum-row"><span>${esc(title)} × ${a.qty} (${a.nights} ${esc(T("nights"))})</span><b class="num">฿${baht(r.stayTotal)}</b></div>
              <div class="sum-row blue"><span>${esc(T("deposit"))} (${r.depositPct}%)</span><b class="num">฿${baht(r.depositAmount)}</b></div>
              <div class="sum-row div"><span>${esc(T("balanceAtHotel"))}</span><b class="num">฿${baht(r.balanceAtHotel)}</b></div>
            </div>
          </div>

          <div class="card">
            <h3 class="card-title">${esc(T("conditions"))}</h3>
            <ul style="margin:0;padding-left:18px;display:grid;gap:6px;font-size:13.5px;color:var(--muted)">
              <li>${S.lang === "en" ? `Reservation lock held for ${S.cfg.lockMinutes} minutes during deposit payment.` : `ระบบล็อกห้องพัก ${S.cfg.lockMinutes} นาทีระหว่างรอชำระมัดจำ`}</li>
              ${(h.policies || []).slice(0, 4).map((p) => `<li>${esc(p)}</li>`).join("")}
            </ul>
          </div>
        </div>

        <div class="sticky-cta">
          <div>
            <div class="price-sub">฿${baht(r.avgNight)} / ${S.lang === "en" ? "night" : "คืน"}</div>
            <div class="price-main num" style="font-size:20px">฿${baht(r.stayTotal)}</div>
          </div>
          <button type="button" class="btn btn-primary" id="rdBookBtn" ${r.canBook ? "" : "disabled"}>${esc(r.canBook ? T("bookNow") : T("soldOut"))}</button>
        </div>`;

      if ($("#rdMainImg")) $("#rdMainImg").onclick = () => openViewer(photos, idx, title);
      if ($("#rdPrev")) $("#rdPrev").onclick = () => { S.detailPhotoIdx--; paint(); };
      if ($("#rdNext")) $("#rdNext").onclick = () => { S.detailPhotoIdx++; paint(); };
      document.querySelectorAll("[data-gdot]").forEach((d) => { d.onclick = () => { S.detailPhotoIdx = +d.dataset.gdot; paint(); }; });
      document.querySelectorAll("[data-rd-bed]").forEach((b) => { b.onclick = () => { S.selectedBed = b.dataset.rdBed; paint(); }; });
      $("#rdBookBtn").onclick = () => { S.idemKey = newIdem(); nav("/line/checkout"); };
    };
    paint();
  }

  // ---------- 4. Guest Information (/line/checkout) ----------
  function renderCheckout() {
    if (!S.selectedRoom || !S.avail) { nav("/line/rooms", true); return; }
    if (!S.user) { renderLoginGate(() => renderCheckout()); return; }
    const r = S.selectedRoom, a = S.avail;
    const title = S.lang === "en" ? (r.nameEn || r.name) : r.name;

    $("#app").innerHTML = `<div class="page-pad">
      <div class="card" style="padding:14px">
        <div class="sum-row" style="align-items:center">
          <div>
            <b style="font-size:15px">${esc(title)}</b>
            <div class="muted" style="font-size:12.5px">${esc(fmtDate(a.checkin, true))} – ${esc(fmtDate(a.checkout, true))} · ${a.nights} ${esc(T("nights"))} · ${a.qty} ${esc(T("rooms"))}</div>
          </div>
          <b class="num" style="color:var(--primary);font-size:17px">฿${baht(r.stayTotal)}</b>
        </div>
      </div>

      <form class="card form-grid" id="guestForm" novalidate>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
          <h2 class="card-title">${esc(T("guestInfoTitle"))}</h2>
          ${S.user?.name ? `<button type="button" class="btn btn-soft btn-sm" id="autofillBtn">${esc(T("autofillLine"))}</button>` : ""}
        </div>
        <div class="row2">
          <div class="field"><label for="gFirst">${esc(T("firstName"))} *</label><input id="gFirst" value="${esc(S.guest.firstName)}" required autocomplete="given-name"><span class="f-err" id="eFirst" hidden></span></div>
          <div class="field"><label for="gLast">${esc(T("lastName"))} *</label><input id="gLast" value="${esc(S.guest.lastName)}" required autocomplete="family-name"><span class="f-err" id="eLast" hidden></span></div>
        </div>
        <div class="field"><label for="gPhone">${esc(T("phone"))} *</label><input id="gPhone" value="${esc(S.guest.phone)}" required inputmode="tel" autocomplete="tel" placeholder="08X-XXX-XXXX"><span class="f-err" id="ePhone" hidden></span></div>
        <div class="field"><label for="gEmail">${esc(T("email"))}</label><input id="gEmail" type="email" value="${esc(S.guest.email)}" inputmode="email" autocomplete="email" placeholder="name@example.com"></div>
        <div class="field"><label for="gNote">${esc(T("specialReq"))}</label><textarea id="gNote">${esc(S.guest.note)}</textarea></div>
        <label class="check-row">
          <input type="checkbox" id="gAccept" ${S.guest.acceptTerms ? "checked" : ""}>
          <span>${S.lang === "en" ? "I agree to the " : "ข้าพเจ้ายอมรับ"}<button type="button" class="txt-link" id="coTermsBtn">${S.lang === "en" ? "Privacy Policy & Cancellation Terms" : "นโยบายความเป็นส่วนตัวและเงื่อนไขการจอง"}</button></span>
        </label>
        <div class="alert err" id="coFormErr" hidden></div>
      </form>
    </div>

    <div class="sticky-cta">
      <div>
        <div class="price-sub">${esc(T("deposit"))} (${r.depositPct}%)</div>
        <div class="price-main num" style="font-size:20px">฿${baht(r.depositAmount)}</div>
      </div>
      <button type="button" class="btn btn-primary" id="toReviewBtn">${esc(T("reviewBtn"))}</button>
    </div>`;

    if ($("#autofillBtn")) $("#autofillBtn").onclick = () => {
      const parts = String(S.user.name || "").trim().split(/\s+/);
      $("#gFirst").value = parts[0] || "";
      $("#gLast").value = parts.slice(1).join(" ") || "";
      toast(S.lang === "en" ? "Filled from LINE profile" : "กรอกชื่อจากบัญชี LINE แล้ว");
    };
    $("#coTermsBtn").onclick = openPolicySheet;
    $("#toReviewBtn").onclick = () => {
      const f = $("#gFirst").value.trim(), l = $("#gLast").value.trim(), ph = $("#gPhone").value.trim();
      const err = $("#coFormErr"); err.hidden = true;
      ["eFirst", "eLast", "ePhone"].forEach((id) => ($("#" + id).hidden = true));
      let bad = false;
      if (!f) { $("#eFirst").textContent = S.lang === "en" ? "Required" : "กรุณากรอกชื่อ"; $("#eFirst").hidden = false; bad = true; }
      if (!l) { $("#eLast").textContent = S.lang === "en" ? "Required" : "กรุณากรอกนามสกุล"; $("#eLast").hidden = false; bad = true; }
      if (ph.replace(/\D/g, "").length < 6) { $("#ePhone").textContent = S.lang === "en" ? "Enter a valid phone number" : "กรุณากรอกเบอร์โทรศัพท์ที่ถูกต้อง"; $("#ePhone").hidden = false; bad = true; }
      if (!$("#gAccept").checked) { err.textContent = S.lang === "en" ? "Please accept the Privacy Policy & Cancellation Terms." : "กรุณายอมรับนโยบายความเป็นส่วนตัวและเงื่อนไขการจอง"; err.hidden = false; bad = true; }
      if (bad) return;
      S.guest = { firstName: f, lastName: l, phone: ph, email: $("#gEmail").value.trim(), note: $("#gNote").value.trim(), acceptTerms: true };
      nav("/line/review");
    };
  }

  // ---------- 5. Booking Review (/line/review) ----------
  function renderReview() {
    if (!S.selectedRoom || !S.avail || !S.guest.firstName) { nav("/line/checkout", true); return; }
    if (!S.user) { renderLoginGate(() => renderReview()); return; }
    const r = S.selectedRoom, a = S.avail, h = S.cfg.hotel || {};
    const title = S.lang === "en" ? (r.nameEn || r.name) : r.name;
    const img = r.photo ? photoUrl(r.photo) : (h.heroPhoto ? photoUrl(h.heroPhoto) : "");
    const fullName = `${S.guest.firstName} ${S.guest.lastName}`.trim();

    $("#app").innerHTML = `<div class="page-pad">
      <h2 style="margin:0;font-size:20px;font-weight:700">${esc(T("reviewTitle"))}</h2>

      <div class="card" style="padding:12px">
        <div style="display:grid;grid-template-columns:88px 1fr;gap:12px;align-items:center">
          ${img ? `<img src="${esc(img)}" alt="${esc(title)}" style="width:88px;height:72px;border-radius:12px;object-fit:cover">` : ""}
          <div>
            <b style="font-size:15.5px;display:block">${esc(title)}</b>
            <div class="muted" style="font-size:12.5px">${a.qty} ${esc(T("rooms"))} · ${a.guests} ${esc(T("adults"))}${S.selectedBed ? " · " + esc(S.selectedBed) : ""}</div>
            <div style="font-size:13px;font-weight:600;color:var(--primary);margin-top:2px">${esc(fmtDate(a.checkin, true))} → ${esc(fmtDate(a.checkout, true))} (${a.nights} ${esc(T("nights"))})</div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="sum-row" style="align-items:center">
          <h3 class="card-title">${esc(T("guestInfoTitle"))}</h3>
          <button type="button" class="txt-link" data-nav="/line/checkout">${esc(T("edit"))}</button>
        </div>
        <div class="sum-list">
          <div class="sum-row"><span class="muted">${S.lang === "en" ? "Name" : "ชื่อผู้เข้าพัก"}</span><b>${esc(fullName)}</b></div>
          <div class="sum-row"><span class="muted">${esc(T("phone"))}</span><span>${esc(S.guest.phone)}</span></div>
          ${S.guest.email ? `<div class="sum-row"><span class="muted">${S.lang === "en" ? "Email" : "อีเมล"}</span><span>${esc(S.guest.email)}</span></div>` : ""}
          ${S.guest.note ? `<div class="sum-row"><span class="muted">${S.lang === "en" ? "Requests" : "คำขอพิเศษ"}</span><span style="text-align:right">${esc(S.guest.note)}</span></div>` : ""}
        </div>
      </div>

      <div class="card">
        <h3 class="card-title">${esc(T("priceBreak"))}</h3>
        <div class="sum-list">
          <div class="sum-row"><span>${esc(title)} × ${a.qty} (${a.nights} ${esc(T("nights"))})</span><span class="num">฿${baht(r.stayTotal)}</span></div>
          <div class="sum-row"><span class="muted">${esc(T("taxesIncl"))}</span><span class="muted">฿0</span></div>
          <div class="sum-row div strong"><span>${esc(T("totalStay"))}</span><span class="num">฿${baht(r.stayTotal)}</span></div>
          <div class="sum-row blue"><span>${esc(T("deposit"))} (${r.depositPct}%)</span><span class="num">฿${baht(r.depositAmount)}</span></div>
          <div class="sum-row"><span>${esc(T("balanceAtHotel"))}</span><span class="num">฿${baht(r.balanceAtHotel)}</span></div>
        </div>
      </div>

      <div class="alert info">${IC.shield}<span>${S.lang === "en" ? `Room inventory is locked for ${S.cfg.lockMinutes} minutes after proceeding to payment.` : `ระบบจะล็อกห้องพักให้ ${S.cfg.lockMinutes} นาทีหลังกดยืนยัน เพื่อชำระมัดจำผ่าน PromptPay`}</span></div>
      <div class="alert err" id="revErr" hidden></div>
    </div>

    <div class="sticky-cta">
      <div>
        <div class="price-sub">${esc(T("deposit"))} (${r.depositPct}%)</div>
        <div class="price-main num" style="font-size:20px">฿${baht(r.depositAmount)}</div>
      </div>
      <button type="button" class="btn btn-primary" id="confirmBookBtn">${esc(T("confirmAndPay"))}</button>
    </div>`;

    let busy = false;
    $("#confirmBookBtn").onclick = async () => {
      if (busy) return;
      const btn = $("#confirmBookBtn"), err = $("#revErr");
      busy = true; err.hidden = true; btn.disabled = true; btn.textContent = T("locking");
      try {
        const res = await api("POST", "/api/line/bookings", {
          roomId: r.id, checkin: a.checkin, checkout: a.checkout, qty: a.qty, guests: a.guests,
          bedType: S.selectedBed, name: fullName, phone: S.guest.phone, email: S.guest.email,
          note: S.guest.note, acceptTerms: true, idempotencyKey: S.idemKey,
        });
        S.activeBooking = res.booking;
        S.activePayment = res.payment;
        if (res.booking.status === "confirmed" || !res.booking.deposit || res.booking.deposit.amount <= 0) {
          nav("/line/booking-success?id=" + encodeURIComponent(res.booking.id));
        } else {
          nav("/line/payment?id=" + encodeURIComponent(res.booking.id));
        }
      } catch (ex) {
        err.textContent = ex.message || "Error"; err.hidden = false;
      } finally {
        busy = false;
        if (document.body.contains(btn)) { btn.disabled = false; btn.textContent = T("confirmAndPay"); }
      }
    };
  }

  // ---------- 6. PromptPay Payment (/line/payment) ----------
  async function renderPayment() {
    const id = new URLSearchParams(location.search).get("id") || S.activeBooking?.id;
    if (!S.user) { renderLoginGate(() => renderPayment()); return; }
    if (!id) { nav("/line/my-bookings", true); return; }
    if (!S.activeBooking || S.activeBooking.id !== id) {
      $("#app").innerHTML = `<div class="sk-wrap"><div class="sk-card"></div><div class="sk-hero"></div></div>`;
      try {
        const res = await api("GET", "/api/line/bookings/" + encodeURIComponent(id));
        S.activeBooking = res.booking; S.activePayment = res.payment;
      } catch (e) { $("#app").innerHTML = `<div class="page-pad"><div class="alert err">${esc(e.message)}</div></div>`; return; }
    }

    const bk = S.activeBooking, pay = S.activePayment;
    if (bk.status === "confirmed" || bk.deposit?.status === "paid") {
      nav("/line/booking-success?id=" + encodeURIComponent(bk.id), true);
      return;
    }

    const expMs = bk.lockExpiresAt ? Date.parse(bk.lockExpiresAt) : 0;
    const isExp = (bk.status === "cancelled" && bk.cancelReason === "expired") || (expMs > 0 && expMs <= Date.now());
    const isCancel = bk.status === "cancelled" && !isExp;
    const isFailed = pay?.status === "failed" || bk.deposit?.status === "failed";
    const payStateKey = isExp ? "expired" : isCancel ? "cancelled" : isFailed ? "failed" : "awaiting";
    const depAmt = pay?.amount || bk.deposit?.amount || 0;
    const balance = Math.max(0, (+bk.total || 0) - depAmt);

    $("#app").innerHTML = `<div class="page-pad">
      <div class="countdown-bar ${isExp || isCancel ? "exp" : ""}" id="cdBar">
        <div>
          <div style="font-size:12px;opacity:.88">${esc(T("lockLeft"))}</div>
          <div style="font-size:13px;font-weight:700">${esc(bk.id)} · ${esc(bk.roomName)}</div>
        </div>
        <div class="countdown-clock num" id="cdClock">${isExp || isCancel ? "00:00" : "15:00"}</div>
      </div>

      <div class="card">
        <div class="sum-row" style="align-items:center">
          <span style="display:inline-flex;align-items:center;gap:6px;font-weight:700;font-size:14.5px">${IC.shield}${esc(T("paySecure"))}</span>
          <span class="st-pill st-${payStateKey === "awaiting" ? "waiting" : payStateKey}" id="payStatePill">${esc(T("payStates")[payStateKey])}</span>
        </div>

        ${isExp || isCancel ? `
          <div class="alert err">${S.lang === "en" ? "This reservation is no longer active and room inventory has been released." : "รายการจองนี้หมดเวลาหรือถูกยกเลิกแล้ว ระบบได้คืนห้องพักกลับสู่สต็อกอัตโนมัติ"}</div>
          <button type="button" class="btn btn-primary" data-nav="/line/booking">${S.lang === "en" ? "Start New Booking" : "ทำรายการจองใหม่"}</button>
        ` : `
          ${pay && pay.qr ? `
            <div class="qr-card">
              <img src="${esc(pay.qr)}" alt="PromptPay QR" id="omiseQrImg">
              <div class="price-main num">฿${baht(depAmt)}</div>
              <div class="muted" style="font-size:13px">${esc(T("payGuide"))}</div>
              <a class="btn btn-soft btn-sm" href="${esc(pay.qr)}" download="promptpay-${esc(bk.id)}.png" target="_blank" rel="noopener">${IC.download}<span>${esc(T("saveQr"))}</span></a>
            </div>` : `
            <div class="alert warn">${S.lang === "en" ? "PromptPay QR gateway is not yet configured with payment credentials on the server. Your reservation lock is recorded safely." : "ระบบชำระเงิน PromptPay ยังอยู่ระหว่างตั้งค่าการเชื่อมต่อกับ Omise รายการล็อกห้องของท่านถูกบันทึกไว้เรียบร้อยแล้ว"}</div>`}

          <div class="sum-list" style="padding-top:4px">
            <div class="sum-row"><span class="muted">${esc(T("totalStay"))}</span><span class="num">฿${baht(bk.total)}</span></div>
            <div class="sum-row blue"><span>${esc(T("deposit"))} (${bk.deposit?.pct ?? S.cfg.depositPct}%)</span><span class="num">฿${baht(depAmt)}</span></div>
            <div class="sum-row"><span>${esc(T("balanceAtHotel"))}</span><span class="num">฿${baht(balance)}</span></div>
          </div>
        `}
      </div>

      ${!isExp && !isCancel ? `<button type="button" class="btn btn-danger" id="payCancelBtn">${esc(T("cancelRes"))}</button>` : ""}
    </div>

    ${!isExp && !isCancel ? `<div class="sticky-cta">
      <div><div class="price-sub">${esc(T("deposit"))}</div><div class="price-main num" style="font-size:20px">฿${baht(depAmt)}</div></div>
      <button type="button" class="btn btn-primary" id="refreshPayBtn">${IC.refresh}<span>${esc(T("refreshStatus"))}</span></button>
    </div>` : ""}`;

    if (!isExp && !isCancel && expMs > 0) {
      const tick = () => {
        const left = Math.max(0, Math.floor((expMs - Date.now()) / 1000));
        const mm = String(Math.floor(left / 60)).padStart(2, "0");
        const ss = String(left % 60).padStart(2, "0");
        if ($("#cdClock")) $("#cdClock").textContent = `${mm}:${ss}`;
        if ($("#cdBar")) $("#cdBar").classList.toggle("warn", left > 0 && left <= 300);
        if (left <= 0) { clearTimers(); bk.status = "cancelled"; bk.cancelReason = "expired"; renderPayment(); }
      };
      tick();
      S.timers.push(setInterval(tick, 1000));

      const poll = async (manual = false) => {
        if (manual && $("#payStatePill")) $("#payStatePill").textContent = T("payStates").processing;
        try {
          const res = await api("GET", "/api/line/bookings/" + encodeURIComponent(bk.id));
          S.activeBooking = res.booking; S.activePayment = res.payment;
          if (res.booking.status === "confirmed" || res.booking.deposit?.status === "paid") {
            clearTimers(); nav("/line/booking-success?id=" + encodeURIComponent(bk.id), true);
          } else if (res.booking.status === "cancelled") {
            clearTimers(); renderPayment();
          } else if (manual) {
            if ($("#payStatePill")) $("#payStatePill").textContent = T("payStates").awaiting;
            toast(S.lang === "en" ? "Awaiting PromptPay confirmation." : "ยังไม่พบยอดชำระ กรุณาสแกน QR แล้วลองอีกครั้ง");
          }
        } catch (e) { if (manual) toast(e.message); }
      };
      if (pay?.chargeId) S.timers.push(setInterval(() => poll(false), 5000));
      $("#refreshPayBtn").onclick = () => poll(true);
      $("#payCancelBtn").onclick = async () => {
        try { await api("POST", `/api/line/bookings/${encodeURIComponent(bk.id)}/cancel`, {}); toast(T("payStates").cancelled); nav("/line/my-bookings", true); }
        catch (e) { toast(e.message); }
      };
    }
  }

  // ---------- 7. Booking Success (/line/booking-success) ----------
  async function renderSuccess() {
    const id = new URLSearchParams(location.search).get("id") || S.activeBooking?.id;
    if (!S.user) { renderLoginGate(() => renderSuccess()); return; }
    if (!id) { nav("/line/my-bookings", true); return; }
    try {
      const res = await api("GET", "/api/line/bookings/" + encodeURIComponent(id));
      S.activeBooking = res.booking;
    } catch (e) { $("#app").innerHTML = `<div class="page-pad"><div class="alert err">${esc(e.message)}</div></div>`; return; }

    const bk = S.activeBooking, h = S.cfg.hotel || {};
    const verifiedPaid = bk.status === "confirmed" || bk.deposit?.status === "paid";
    const paidAmt = verifiedPaid ? (+bk.deposit?.amount || 0) : 0;
    const balance = Math.max(0, (+bk.total || 0) - paidAmt);
    const img = bk.roomPhoto ? photoUrl(bk.roomPhoto) : (h.heroPhoto ? photoUrl(h.heroPhoto) : "");

    $("#app").innerHTML = `<div class="page-pad">
      <div class="card" style="text-align:center;padding:24px 18px">
        <svg class="ok-anim" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="25"/><path d="M17 29l7 7 15-15"/></svg>
        <div class="st-pill st-${esc(bk.status)}" style="margin:0 auto">${esc(T("st")[bk.status] || bk.status)}</div>
        <h1 style="margin:2px 0 0;font-size:22px;font-weight:700">${esc(T("voucherTitle"))}</h1>
        <div class="num" style="font-size:20px;font-weight:700;color:var(--primary);letter-spacing:.06em">${esc(bk.id)}</div>
      </div>

      <div class="card" style="overflow:hidden;padding:0">
        ${img ? `<img src="${esc(img)}" alt="${esc(bk.roomName)}" style="width:100%;aspect-ratio:16/9;object-fit:cover">` : ""}
        <div style="padding:16px;display:grid;gap:14px">
          <div class="qr-card" style="padding:14px">
            ${qrSvg(bk.id)}
            <small class="muted">${esc(T("bookingRef"))}: <b class="num">${esc(bk.id)}</b></small>
          </div>
          <div class="sum-list">
            <div class="sum-row"><span class="muted">${S.lang === "en" ? "Guest" : "ผู้เข้าพัก"}</span><b>${esc(bk.name)}</b></div>
            <div class="sum-row"><span class="muted">${S.lang === "en" ? "Room" : "ห้องพัก"}</span><b>${esc(bk.roomName)} × ${bk.qty}</b></div>
            ${bk.bedType ? `<div class="sum-row"><span class="muted">${esc(T("bedPref"))}</span><span>${esc(bk.bedType)}</span></div>` : ""}
            <div class="sum-row"><span class="muted">${S.lang === "en" ? "Check-in" : "เช็คอิน"}</span><span>${esc(fmtDate(bk.checkin))} (${esc(h.checkin)})</span></div>
            <div class="sum-row"><span class="muted">${S.lang === "en" ? "Check-out" : "เช็คเอาท์"}</span><span>${esc(fmtDate(bk.checkout))} (${esc(h.checkout)})</span></div>
            <div class="sum-row div"><span>${esc(T("totalStay"))}</span><b class="num">฿${baht(bk.total)}</b></div>
            <div class="sum-row blue"><span>${S.lang === "en" ? "Deposit Paid" : "ชำระมัดจำแล้ว"}</span><b class="num">฿${baht(paidAmt)}</b></div>
            <div class="sum-row strong"><span>${esc(T("balanceAtHotel"))}</span><span class="num">฿${baht(balance)}</span></div>
          </div>
        </div>
      </div>

      <div style="display:grid;gap:10px">
        <button type="button" class="btn btn-primary" data-nav="/line/my-bookings">${esc(T("myBookings"))}</button>
        <div class="row2">
          <button type="button" class="btn btn-outline" data-nav="/line/booking">${esc(T("backHome"))}</button>
          ${h.phone ? `<a class="btn btn-soft" href="tel:${esc(h.phone.replace(/[^\d+]/g, ""))}">${IC.phone}<span>${esc(T("contactHotel"))}</span></a>` : (h.mapUrl ? `<a class="btn btn-soft" href="${esc(h.mapUrl)}" target="_blank" rel="noopener">${esc(T("contactHotel"))}</a>` : "")}
        </div>
      </div>
    </div>`;
  }

  // ---------- 8. My Bookings (/line/my-bookings) ----------
  async function renderMyBookings() {
    if (!S.user) { renderLoginGate(() => renderMyBookings()); return; }
    if (!navigator.onLine) { $("#app").innerHTML = `<div class="page-pad"><div class="alert warn">${esc(T("offlineMsg"))}</div></div>`; return; }
    $("#app").innerHTML = `<div class="sk-wrap"><div class="sk-card"></div><div class="sk-card"></div></div>`;
    try {
      const res = await api("GET", "/api/line/bookings");
      S.myBookings = res.bookings || [];
    } catch (e) {
      $("#app").innerHTML = `<div class="page-pad"><div class="alert err">${esc(e.message)}</div><button type="button" class="btn btn-outline" id="retryMine">${esc(T("refreshStatus"))}</button></div>`;
      $("#retryMine").onclick = renderMyBookings;
      return;
    }

    const draw = () => {
      const today = bkkToday(), tab = S.myTab;
      const list = S.myBookings.filter((b) => {
        if (tab === "upcoming") return (b.status === "confirmed" || b.status === "new") && (!b.checkout || b.checkout >= today);
        if (tab === "pending") return b.status === "waiting";
        if (tab === "completed") return b.status === "checkedin" || (b.status === "confirmed" && b.checkout && b.checkout < today);
        if (tab === "cancelled") return b.status === "cancelled";
        return true;
      });
      const fallbackImg = S.cfg.hotel?.heroPhoto ? photoUrl(S.cfg.hotel.heroPhoto) : "";
      $("#app").innerHTML = `<div class="page-pad">
        <h1 style="margin:0;font-size:22px;font-weight:700">${esc(T("myBookings"))}</h1>
        <div class="tab-pills">
          ${[["upcoming", T("tabUpcoming")], ["pending", T("tabPending")], ["completed", T("tabCompleted")], ["cancelled", T("tabCancelled")]].map(([k, l]) =>
            `<button type="button" class="chip ${tab === k ? "on" : ""}" data-mtab="${k}">${esc(l)}</button>`).join("")}
        </div>
        ${list.length ? list.map((b) => {
          const img = b.roomPhoto ? photoUrl(b.roomPhoto) : fallbackImg;
          return `<article class="bk-card">
            <div class="bk-card-top">
              ${img ? `<img src="${esc(img)}" alt="${esc(b.roomName)}">` : `<div style="width:104px;height:82px;border-radius:12px;background:#E2E8F0"></div>`}
              <div style="display:grid;gap:4px;min-width:0">
                <div style="display:flex;justify-content:space-between;gap:6px;align-items:center">
                  <b class="num" style="font-size:13px;color:var(--primary)">${esc(b.id)}</b>
                  <span class="st-pill st-${esc(b.status)}">${esc(T("st")[b.status] || b.status)}</span>
                </div>
                <b style="font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(b.roomName)} × ${b.qty}</b>
                <div class="muted" style="font-size:12.5px">${esc(fmtDate(b.checkin, true))} → ${esc(fmtDate(b.checkout, true))} · ${b.nights} ${esc(T("nights"))}</div>
              </div>
            </div>
            <div class="bk-card-foot">
              <div><small class="muted">${esc(T("totalStay"))}</small> <b class="num" style="font-size:16px">฿${baht(b.total)}</b></div>
              <button type="button" class="btn btn-soft btn-sm" data-open-bk="${esc(b.id)}">${esc(T("viewDetails"))}</button>
            </div>
          </article>`;
        }).join("") : `<div class="card" style="text-align:center;padding:32px 20px"><p class="muted" style="margin:0">${esc(T("emptyBookings"))}</p><button type="button" class="btn btn-primary" data-nav="/line/booking">${esc(T("searchBtn"))}</button></div>`}
      </div>`;
      document.querySelectorAll("[data-mtab]").forEach((b) => { b.onclick = () => { S.myTab = b.dataset.mtab; draw(); }; });
      document.querySelectorAll("[data-open-bk]").forEach((b) => { b.onclick = () => nav("/line/booking-detail?id=" + encodeURIComponent(b.dataset.openBk)); });
    };
    draw();
  }

  // ---------- 9. Booking Details (/line/booking-detail) ----------
  async function renderDetail() {
    if (!S.user) { renderLoginGate(() => renderDetail()); return; }
    const id = new URLSearchParams(location.search).get("id");
    if (!id) { nav("/line/my-bookings", true); return; }
    $("#app").innerHTML = `<div class="sk-wrap"><div class="sk-card"></div><div class="sk-hero"></div></div>`;
    try {
      const res = await api("GET", "/api/line/bookings/" + encodeURIComponent(id));
      S.detailBooking = res.booking; S.detailPayment = res.payment;
    } catch (e) { $("#app").innerHTML = `<div class="page-pad"><div class="alert err">${esc(e.message)}</div></div>`; return; }

    const bk = S.detailBooking, h = S.cfg.hotel || {};
    const canResume = bk.status === "waiting" && bk.lockExpiresAt && Date.parse(bk.lockExpiresAt) > Date.now();
    const canCancel = (bk.status === "waiting" || bk.status === "new") && bk.deposit?.status !== "paid";
    const paidAmt = bk.deposit?.status === "paid" ? (+bk.deposit.amount || 0) : 0;
    const balance = Math.max(0, (+bk.total || 0) - paidAmt);

    $("#app").innerHTML = `<div class="page-pad">
      <div class="card">
        <div class="sum-row" style="align-items:center">
          <div><div class="muted" style="font-size:12px">${esc(T("bookingRef"))}</div><b class="num" style="font-size:19px;color:var(--primary)">${esc(bk.id)}</b></div>
          <span class="st-pill st-${esc(bk.status)}">${esc(T("st")[bk.status] || bk.status)}</span>
        </div>
        ${bk.status === "confirmed" || bk.status === "checkedin" ? `<div class="qr-card" style="padding:12px">${qrSvg(bk.id)}<small class="muted">${esc(T("voucherTitle"))}</small></div>` : ""}
      </div>

      <div class="card">
        <h3 class="card-title">${esc(h.name)}</h3>
        <div class="sum-list">
          <div class="sum-row"><span class="muted">${S.lang === "en" ? "Room" : "ห้องพัก"}</span><b>${esc(bk.roomName)} × ${bk.qty}</b></div>
          ${bk.bedType ? `<div class="sum-row"><span class="muted">${esc(T("bedPref"))}</span><span>${esc(bk.bedType)}</span></div>` : ""}
          <div class="sum-row"><span class="muted">${S.lang === "en" ? "Check-in" : "เช็คอิน"}</span><span>${esc(fmtDate(bk.checkin))} (${esc(h.checkin)})</span></div>
          <div class="sum-row"><span class="muted">${S.lang === "en" ? "Check-out" : "เช็คเอาท์"}</span><span>${esc(fmtDate(bk.checkout))} (${esc(h.checkout)})</span></div>
          <div class="sum-row"><span class="muted">${S.lang === "en" ? "Guest" : "ผู้เข้าพัก"}</span><b>${esc(bk.name)}</b></div>
          <div class="sum-row"><span class="muted">${esc(T("phone"))}</span><span>${esc(bk.phone)}</span></div>
        </div>
      </div>

      <div class="card">
        <h3 class="card-title">${esc(T("priceBreak"))}</h3>
        <div class="sum-list">
          <div class="sum-row"><span>${esc(T("totalStay"))}</span><b class="num">฿${baht(bk.total)}</b></div>
          <div class="sum-row blue"><span>${esc(T("deposit"))} (${esc(bk.deposit?.status || "–")})</span><b class="num">฿${baht(paidAmt || bk.deposit?.amount || 0)}</b></div>
          <div class="sum-row div strong"><span>${esc(T("balanceAtHotel"))}</span><span class="num">฿${baht(balance)}</span></div>
        </div>
      </div>

      <div style="display:grid;gap:10px">
        ${canResume ? `<button type="button" class="btn btn-primary" id="detResumeBtn">${esc(T("resumePay"))}</button>` : ""}
        ${canCancel ? `<button type="button" class="btn btn-danger" id="detCancelBtn">${esc(T("cancelRes"))}</button>` : ""}
        <div class="row2">
          ${h.mapUrl ? `<a class="btn btn-outline" href="${esc(h.mapUrl)}" target="_blank" rel="noopener">${S.lang === "en" ? "Hotel Map" : "แผนที่โรงแรม"}</a>` : ""}
          ${h.phone ? `<a class="btn btn-soft" href="tel:${esc(h.phone.replace(/[^\d+]/g, ""))}">${IC.phone}<span>${esc(T("contactHotel"))}</span></a>` : ""}
        </div>
      </div>
    </div>`;

    if ($("#detResumeBtn")) $("#detResumeBtn").onclick = () => { S.activeBooking = bk; S.activePayment = S.detailPayment; nav("/line/payment?id=" + encodeURIComponent(bk.id)); };
    if ($("#detCancelBtn")) $("#detCancelBtn").onclick = async () => {
      try { await api("POST", `/api/line/bookings/${encodeURIComponent(bk.id)}/cancel`, {}); toast(T("payStates").cancelled); renderDetail(); }
      catch (e) { toast(e.message); }
    };
  }

  // ---------- Router ----------
  function render() {
    clearTimers();
    syncChrome();
    const r = routeOf();
    if (r === "/line/rooms") return renderRooms();
    if (r === "/line/room-detail") return renderRoomDetail();
    if (r === "/line/checkout") return renderCheckout();
    if (r === "/line/review") return renderReview();
    if (r === "/line/payment") return renderPayment();
    if (r === "/line/booking-success") return renderSuccess();
    if (r === "/line/my-bookings") return renderMyBookings();
    if (r === "/line/booking-detail") return renderDetail();
    return renderHome();
  }

  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-nav]");
    if (a) { e.preventDefault(); nav(a.dataset.nav); }
  });
  $("#langBtn").onclick = () => { S.lang = S.lang === "th" ? "en" : "th"; localStorage.setItem("tpn_line_lang", S.lang); render(); };
  $("#navTerms").onclick = openPolicySheet;
  $("#sheetClose").onclick = closeSheet;
  $("#sheetModal").onclick = (e) => { if (e.target.id === "sheetModal") closeSheet(); };
  $("#viewerClose").onclick = () => { $("#imgViewer").hidden = true; document.body.classList.remove("sheet-open"); };
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!$("#imgViewer").hidden) { $("#imgViewer").hidden = true; document.body.classList.remove("sheet-open"); }
      else if (!$("#sheetModal").hidden) closeSheet();
    }
  });
  window.addEventListener("popstate", render);

  initAuth().then((ok) => { if (ok) render(); });
})();
