/* ---------- default content (used until the hotel's own database answers) ---------- */
const DEF = {
  content:{
    name:"โรงแรมเทพนคร", nameEn:"Thepnakorn Hotel", stars:"3.5", roomCount:175,
    tagline:"ที่พักใจกลางเมืองบุรีรัมย์ เดินถึงศาลหลักเมือง ขับรถ 15 นาทีถึงสนามช้าง อินเตอร์เนชั่นแนล เซอร์กิต",
    about:"ห้องพัก 175 ห้อง สระว่ายน้ำ ฟิตเนส ซาวน่า นวดแผนไทย ห้องประชุมและจัดเลี้ยงกว่า 15 ห้อง และพนักงานต้อนรับตลอด 24 ชั่วโมง",
    address:"139 หมู่ 3 ต.อิสาณ อ.เมืองบุรีรัมย์ จ.บุรีรัมย์ 31000",
    phone:"", line:"", email:"", facebook:"",
    mapUrl:"https://www.google.com/maps/search/?api=1&query=Thepnakorn+Hotel+Buriram",
    checkin:"14:00", checkout:"12:00",
    breakfast:"บุฟเฟต์อาหารเช้าไทยและตะวันตก ทุกวัน 06:00–10:00 น. ผู้ใหญ่ 200 บาท เด็ก 100 บาท",
    facilities:["สระว่ายน้ำกลางแจ้ง และสระเด็ก","ฟิตเนส","ซาวน่า","นวดแผนไทย","Wi‑Fi ฟรีทุกห้องและพื้นที่ส่วนกลาง","ที่จอดรถฟรีภายในโรงแรม","ศูนย์ประชุมและจัดเลี้ยง รองรับ 50–3,000 ท่าน","รถรับส่งสนามบิน 600 บาท/คัน (ไป–กลับ)","บริการซักรีดและซักแห้ง","ร้านของฝากและมินิมาร์ท","บริการฝากกระเป๋า และตู้นิรภัย","แผนกต้อนรับ 24 ชั่วโมง","บริการจองทัวร์และตั๋ว","ทางเข้าและที่จอดรถสำหรับวีลแชร์"],
    dining:[{name:"ลานเบียร์ 139",detail:"อาหารไทย มื้อเย็น บรรยากาศสบาย ๆ"},{name:"ห้องอาหารบานเย็น",detail:"ห้องอาหารภายในโรงแรม"}],
    meetingEyebrow:"BURIRAM CONVENTION & EVENT HUB",
    meetingTitle:"ศูนย์ประชุมและจัดเลี้ยงเทพนคร\nยิ่งใหญ่และครบวงจรที่สุดในอีสานใต้",
    meeting:"ศูนย์ประชุมเทพนคร รองรับการจัดงานได้ตั้งแต่ 50 จนถึง 3,000 ท่าน ด้วยห้องจัดเลี้ยงและห้องประชุมสัมมนากว่า 15 ห้อง พร้อมด้วยอุปกรณ์ระบบภาพ แสง สี เสียง และเวทีทันสมัยมาตรฐานสากล รองรับทั้งงานประชุมวิชาการ นิทรรศการ งานแสดงสินค้า พิธีมงคลสมรส และงานเลี้ยงสังสรรค์ทุกรูปแบบ",
    venues:[{name:"Thepnakorn Convention Hall",detail:"ห้องคอนเวนชั่นฮอลล์ขนาดใหญ่ เพดานสูง โปร่งโล่ง รองรับได้ถึง 3,000 คน",cap:"Up to 3,000 Pax"},{name:"ห้องประชุมกนกกัลยา & พนมรุ้ง",detail:"ห้องประชุมขนาดกลาง เหมาะสำหรับงานสัมมนา อบรม และงานเลี้ยงมงคลสมรส",cap:"100 – 500 Pax"},{name:"บริการจัดเลี้ยงครบวงจร & โต๊ะจีนระดับพรีเมียม",detail:"โต๊ะจีน บุฟเฟต์อาหารไทย-สากล ค็อกเทล และคอฟฟี่เบรคคุณภาพ",cap:"Full Catering"}],
    meetingPhone:"044-613-400", meetingPhoto:"",
    diningEyebrow:"AUTHENTIC DINING EXPERIENCE",
    diningTitle:"รสชาติแห่งความประทับใจ\nห้องอาหารกนกกัลยา & ลานเบียร์ 139",
    diningText:"อิ่มอร่อยกับเมนูอาหารไทยรสเลิศ อาหารอีสานแท้ตำรับเมืองปราสาทหิน และอาหารนานาชาติ คัดสรรวัตถุดิบสดใหม่เพื่อรสชาติกลมกล่อม พร้อมบริการทั้งมื้อเช้า มื้อกลางวัน และมื้อค่ำในบรรยากาศสบายๆ",
    dishes:[{name:"ไก่ย่างกนกกัลยา & ส้มตำรสเด็ด",detail:"เมนูซิกเนเจอร์สูตรเฉพาะของโรงแรม หอมเครื่องเทศสมุนไพร ทานคู่ข้าวเหนียวร้อนๆ",tag:"Signature Dish"},{name:"ต้มยำกุ้งแม่น้ำทรงเครื่อง & ต้มแซ่บกระดูกอ่อน",detail:"ซุปไทยเข้มข้นรสจัดจ้าน ซดคล่องคอ สดชื่นถึงใจ",tag:"Recommended"},{name:"ร้านอาหารลานเบียร์ 139 (Lan Beer 139)",detail:"ดนตรีสด acoustic บรรยากาศเอาต์ดอร์ยามเย็น พร้อมเครื่องดื่มเย็นฉ่ำและกับแกล้ม",tag:"Evening Vibes"}],
    diningPhoto:"",
    nearby:[{name:"ศาลหลักเมืองบุรีรัมย์",dist:"1.3 กม.",time:"เดิน 15 นาที"},{name:"สถานีรถไฟบุรีรัมย์",dist:"",time:"ขับรถ 4 นาที"},{name:"มหาวิทยาลัยราชภัฏบุรีรัมย์",dist:"5.3 กม.",time:"ขับรถ 6 นาที"},{name:"ธวัชกิจ ซุปเปอร์เซ็นเตอร์",dist:"6.1 กม.",time:"ขับรถ 7 นาที"},{name:"สนามช้าง อินเตอร์เนชั่นแนล เซอร์กิต",dist:"8.7 กม.",time:"ขับรถ 15 นาที"},{name:"โรบินสัน บุรีรัมย์",dist:"9.5 กม.",time:"ขับรถ 12 นาที"},{name:"ท่าอากาศยานบุรีรัมย์",dist:"",time:"ขับรถ 31–37 นาที"}],
    policies:["เช็คอินตั้งแต่ 14:00 น. ผู้เข้าพักต้องมีอายุ 18 ปีขึ้นไป","เช็คเอาท์ก่อน 12:00 น.","แสดงบัตรประชาชนหรือพาสปอร์ต อาจมีการเก็บเงินมัดจำ","สูบบุหรี่ได้เฉพาะพื้นที่ที่จัดไว้","ไม่มีบริการเตียงเสริมและเปลเด็ก","รับบัตร Visa และ Mastercard"],
    rating:"4.0", ratingCount:"296", ratingSource:"Google",
    heroPhoto:"db60789a7e1f06b4ee0f9a1fbc5c4d9e", promptpay:"", depositPct:30, seasons:[]
  },
  rooms:[
    {id:"standard",order:1,active:true,name:"ห้องสแตนดาร์ด",nameEn:"Standard Room",price:900,size:37,beds:"เตียงใหญ่ 1 เตียง หรือ เตียงเดี่ยว 2 เตียง",maxGuests:2,units:0,desc:"ห้องปลอดบุหรี่ พร้อมตู้เย็น ทีวี 32 นิ้ว และโต๊ะทำงาน",features:["แอร์","ตู้เย็น","ทีวี 32\"","Wi‑Fi"],photo:""},
    {id:"superior-twin",order:2,active:true,name:"ห้องซุพีเรียร์ ทวิน",nameEn:"Superior Twin Room",price:1100,size:0,beds:"เตียงเดี่ยว 2 เตียง หรือ เตียงใหญ่ 1 เตียง",maxGuests:2,units:0,desc:"เหมาะกับเพื่อนร่วมทริปหรือนักธุรกิจที่เดินทางคู่กัน",features:["แอร์","อ่างอาบน้ำ","ตู้เย็น","Wi‑Fi"],photo:""},
    {id:"luxury",order:3,active:true,name:"ห้องลักชัวรี่",nameEn:"Luxury Room",price:1500,size:0,beds:"เตียงใหญ่ 1 เตียง หรือ เตียงเดี่ยว 2 เตียง",maxGuests:2,units:0,desc:"ห้องที่กว้างและตกแต่งดีที่สุดสำหรับการพักผ่อน",features:["แอร์","อ่างอาบน้ำ","ตู้เย็น","Wi‑Fi"],photo:""},
    {id:"deluxe-townhome",order:4,active:true,name:"ดีลักซ์ ทาวน์โฮม",nameEn:"Deluxe Townhome",price:3500,size:0,beds:"2 ห้องนอน · เตียงคิงไซซ์ 2 เตียง + เตียงเดี่ยว 4 เตียง",maxGuests:8,units:0,desc:"บ้านพัก 2 ห้องนอน สำหรับครอบครัวหรือกลุ่มเพื่อนที่มาเชียร์แข่งรถหรือฟุตบอล",features:["2 ห้องนอน","พักได้ 8 คน","ตู้เย็น","Wi‑Fi"],photo:""}
  ],
  offers:[]
};
const STATUS = {new:["ใหม่","c-new"],confirmed:["ยืนยันแล้ว","c-ok"],checkedin:["เช็คอินแล้ว","c-in"],waiting:["รอชำระมัดจำ","c-warn"],cancelled:["ยกเลิก","c-bad"]};
const INTEG = [
  {key:"line",name:"LINE Official Account",desc:"แจ้งเตือนคำขอจองใหม่เข้ากลุ่ม LINE ของพนักงาน และตอบลูกค้าผ่าน LINE OA",fields:[["channelId","Messaging API Channel ID"],["groupId","Group ID ที่จะรับแจ้งเตือน"]]},
  {key:"payment",name:"Payment Gateway",desc:"รับชำระด้วยบัตรเครดิตและโมบายแบงก์กิ้งออนไลน์ เช่น Omise, 2C2P, GB Prime Pay",fields:[["provider","ผู้ให้บริการ"],["publicKey","Public key (เช่น pkey_test_…)"],["mode","โหมด (test / live)"]]},
  {key:"ota",name:"Channel Manager / OTA",desc:"ซิงก์ราคาและห้องว่างกับ Agoda, Booking.com, Expedia, Traveloka ผ่าน Channel Manager",fields:[["provider","ผู้ให้บริการ (เช่น SiteMinder, HotelRunner)"],["propertyId","Property ID"],["icalUrl","iCal / ARI endpoint URL"]]},
  {key:"google",name:"Google Business Profile",desc:"ดึงคะแนนรีวิวและเวลาเปิดทำการจาก Google มาแสดงบนเว็บ",fields:[["placeId","Place ID"]]},
  {key:"analytics",name:"Google Analytics 4 / Meta Pixel",desc:"วัดจำนวนผู้เข้าชมและยอดจองจากโฆษณา",fields:[["ga4","GA4 Measurement ID (G-…)"],["pixel","Meta Pixel ID"]]},
  {key:"email",name:"อีเมลแจ้งเตือน",desc:"ส่งอีเมลยืนยันให้ลูกค้า และแจ้งพนักงานเมื่อมีการจองใหม่",fields:[["provider","ผู้ให้บริการ (SMTP / SendGrid / Resend)"],["from","อีเมลผู้ส่ง"],["notifyTo","อีเมลพนักงานที่รับแจ้งเตือน"]]},
  {key:"webhook",name:"Webhook (n8n / Make / Zapier)",desc:"ส่งข้อมูลการจองไปยังระบบอื่น เช่น Google Sheets หรือระบบบัญชี",fields:[["url","Webhook URL"],["events","เหตุการณ์ (booking.created, booking.updated)"]]}
];

/* ---------- logo ---------- */
const LOGO="/assets/logo.png";
document.querySelectorAll("[data-logo]").forEach(i=>i.src=LOGO);

/* ---------- helpers ---------- */
const SERVER=!!window.hotelAuth; // true เมื่อรันบนเซิร์ฟเวอร์จริง (Cloudflare)
const $=s=>document.querySelector(s);
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const baht=n=>Number(n||0).toLocaleString("th-TH");
const iso=d=>{const z=new Date(d.getTime()-d.getTimezoneOffset()*60000);return z.toISOString().slice(0,10)};
const addDays=(s,n)=>{const d=new Date(s+"T00:00:00");d.setDate(d.getDate()+n);return iso(d)};
const nightsOf=(a,b)=>Math.round((new Date(b+"T00:00:00")-new Date(a+"T00:00:00"))/864e5);
const thDate=s=>s?new Date(s+"T00:00:00").toLocaleDateString("th-TH",{day:"numeric",month:"short",year:"2-digit"}):"–";
const optimizedIds=new Set(["db60789a7e1f06b4ee0f9a1fbc5c4d9e", "0d29367470ecaeec10921fdad563bad5", "ea0fe4698b2258a2eaa6493f46afcd35", "a58e1a45f821c5a6d5869e6208bb8387", "5938669efeb1810c52650bd9db752568"]);
const photoUrl=id=>id?(optimizedIds.has(id)?"/optimized/"+id+".webp":"/_blob/"+encodeURIComponent(id)):"";
function toast(t){const el=$("#toast");el.textContent=t;el.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>el.hidden=true,2600)}
function lines(t){return String(t||"").split("\n").map(s=>s.trim()).filter(Boolean)}
function copyText(t,btn){const done=()=>{if(btn){const o=btn.textContent;btn.textContent="คัดลอกแล้ว";setTimeout(()=>btn.textContent=o,1600)}};
  try{navigator.clipboard.writeText(t).then(done,()=>fallback())}catch(e){fallback()}
  function fallback(){const ta=document.createElement("textarea");ta.value=t;document.body.appendChild(ta);ta.select();try{document.execCommand("copy");done()}catch(e){}ta.remove()}}

/* ---------- pricing & availability ---------- */
const HOLD_ST=["new","waiting","confirmed","checkedin"], CONF_ST=["waiting","confirmed","checkedin"];
function seasonFor(d){return (C().seasons||[]).find(x=>x.from&&x.to&&d>=x.from&&d<=x.to)}
function nightPrice(r,d){const x=seasonFor(d);return Math.round((+r.price||0)*(1+(x?(+x.pct||0):0)/100))}
function stayTotal(r,a,b){let t=0;if(!a||!b||nightsOf(a,b)>60)return 0;for(let d=a;d<b;d=addDays(d,1))t+=nightPrice(r,d);return t}
function bookedMap(items){const m={};items.filter(i=>i.type==="booking"&&HOLD_ST.includes(i.status)&&i.checkin&&i.checkout&&nightsOf(i.checkin,i.checkout)<=60).forEach(i=>{for(let d=i.checkin;d<i.checkout;d=addDays(d,1)){m[d]=m[d]||{};m[d][i.roomId]=(m[d][i.roomId]||0)+(+i.qty||1)}});return m}
function maxBooked(id,a,b){let mx=0;if(!a||!b||nightsOf(a,b)>60)return 0;for(let d=a;d<b;d=addDays(d,1))mx=Math.max(mx,(S.avail[d]&&S.avail[d][id])||0);return mx}
function isFull(r,a,b,q){return !!r&&r.units>0&&maxBooked(r.id,a,b)+(q||1)>r.units}
function canon(o){return JSON.stringify(o,(k,v)=>v&&typeof v==="object"&&!Array.isArray(v)?Object.keys(v).sort().reduce((x,key)=>(x[key]=v[key],x),{}):v)}
function shiftMonth(mo,k){const [y,m]=mo.split("-").map(Number);const d=new Date(y,m-1+k,1);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")}

/* ---------- state ---------- */
const S={content:{...DEF.content},payment:{promptpay:"",depositPct:30},logs:[],names:{},avail:{},availJson:"",calStart:null,month:null,addBk:false,roomsDb:null,offersDb:null,contentLive:false,integ:{},inboxDocs:[],stay:null,tab:"overview",editRoom:null,editOffer:null,filter:"all",pendingPhoto:{}};
let db=null,user=null,assets=null,downloads=null,uid=null,canEdit=false,isOwner=false,canWrite=null;
const C=()=>S.content;
const rooms=()=>(S.contentLive?(S.roomsDb||[]):DEF.rooms).slice().sort((a,b)=>(a.order||0)-(b.order||0));
const offers=()=>(S.contentLive?(S.offersDb||[]):DEF.offers);

/* ---------- public site ---------- */
function renderSite(){
  const c=C();
  $("#heroName").innerHTML=esc(c.name)+"<span>"+esc(c.nameEn)+"</span>";
  $("#heroStars").textContent=(c.stars?"โรงแรมระดับ "+c.stars+" ดาว · ":"")+"บุรีรัมย์";
  $("#heroLead").textContent=c.tagline;
  const hp=$("#heroPhoto"); if(c.heroPhoto){hp.style.backgroundImage="url('"+photoUrl(c.heroPhoto)+"')";hp.hidden=false}else hp.hidden=true;
  document.getElementById("top").classList.toggle("has-photo",!!c.heroPhoto);
  const facts=[];
  facts.push(["เช็คอิน",c.checkin],["เช็คเอาท์",c.checkout]);
  if(c.rating)facts.push(["รีวิว "+(c.ratingSource||""),c.rating+"/5"]);
  $("#heroFacts").innerHTML=facts.map(f=>`<div>${esc(f[0])}<b>${esc(f[1])}</b></div>`).join("");
  $("#aboutText").textContent=c.about;
  $("#facGrid").innerHTML=(c.facilities||[]).map(f=>`<li>${esc(f)}</li>`).join("");
  $("#addrLine").textContent=c.address;
  const gl=c.gallery||[];$("#gallerySec").hidden=!gl.length;
  $("#gallery").innerHTML=gl.map((x,i)=>`<figure><button type="button" class="gbtn" data-gi="${i}" aria-label="ดูรูป ${esc(x.caption||"ที่ "+(i+1))}"><div class="gimg" style="background-image:url('${photoUrl(x.id)}')"></div></button>${x.caption?`<figcaption>${esc(x.caption)}</figcaption>`:""}</figure>`).join("");
  $("#breakfast").textContent=c.breakfast;
  $("#dEyebrow").textContent=c.diningEyebrow||"";
  $("#dTitle").innerHTML=esc(c.diningTitle||"ห้องอาหาร").replace(/\n/g,"<br>");
  $("#dText").textContent=c.diningText||"";
  $("#dishes").innerHTML=(c.dishes||[]).map(v=>`<div class="venue"><div><b>${esc(v.name)}</b>${v.detail?`<span>${esc(v.detail)}</span>`:""}</div>${v.tag?`<em>${esc(v.tag)}</em>`:""}</div>`).join("");
  const dp=$("#dPhoto");dp.classList.toggle("noimg",!c.diningPhoto);dp.style.backgroundImage=c.diningPhoto?`url('${photoUrl(c.diningPhoto)}')`:"";
  $("#meetingText").textContent=c.meeting;
  $("#mEyebrow").textContent=c.meetingEyebrow||"";
  $("#mTitle").innerHTML=esc(c.meetingTitle||"ศูนย์ประชุมและจัดเลี้ยง").replace(/\n/g,"<br>");
  $("#venues").innerHTML=(c.venues||[]).map(v=>`<div class="venue"><div><b>${esc(v.name)}</b>${v.detail?`<span>${esc(v.detail)}</span>`:""}</div>${v.cap?`<em>${esc(v.cap)}</em>`:""}</div>`).join("");
  const mp=$("#mPhoto");mp.classList.toggle("noimg",!c.meetingPhoto);mp.style.backgroundImage=c.meetingPhoto?`url('${photoUrl(c.meetingPhoto)}')`:"";
  const mph=c.meetingPhone||c.phone||"";$("#mtgPhone").hidden=!mph;$("#mtgPhone").href="tel:"+mph.replace(/[^\d+]/g,"");$("#mtgPhone .num").textContent=mph;
  const km=n=>parseFloat(String(n.dist||"").replace(",","")),maxKm=Math.max(1,...(c.nearby||[]).map(km).filter(v=>v>0));
  $("#nearList").innerHTML=(c.nearby||[]).map(n=>`<div class="nb"><span>${esc(n.name)}</span><span>${esc([n.dist,n.time].filter(Boolean).join(" · "))}</span>${km(n)>0?`<i style="--w:${(km(n)/maxKm*100).toFixed(1)}%"></i>`:""}</div>`).join("");
  const minP=Math.min(...rooms().filter(r=>r.active!==false).map(r=>+r.price||0));$("#bbPrice").textContent=isFinite(minP)?"฿"+baht(minP):"";
  $("#policy").innerHTML=(c.policies||[]).map(p=>`<li>${esc(p)}</li>`).join("");
  $("#cName").textContent=c.name;
  const ct=[["ที่อยู่",c.address],["โทร",c.phone],["LINE",c.line],["อีเมล",c.email],["Facebook",c.facebook]].filter(x=>x[1]);
  $("#contactList").innerHTML=ct.map(x=>`<div><dt>${x[0]}</dt><dd>${esc(x[1])}</dd></div>`).join("");
  $("#mapLink").href=c.mapUrl||DEF.content.mapUrl;
  $("#footName").textContent="© "+c.name+" ("+c.nameEn+")";
  $("#footAddr").textContent=c.address;
  $('#reviewsSec').hidden=!(Number(c.rating)>0&&Number(c.rating)<=5&&Number(c.ratingCount)>0&&c.ratingSource);
  $('#ratingValue').textContent=c.rating+' / 5';$('#ratingMeta').textContent=`${c.ratingCount} รีวิว · ข้อมูลจาก ${c.ratingSource} ที่โรงแรมบันทึกไว้ (ไม่ใช่ข้อมูลสด)`;$('#ratingLink').hidden=c.ratingSource!=='Google';$('#ratingLink').href=/^https:\/\//i.test(c.mapUrl||'')?c.mapUrl:DEF.content.mapUrl;
  const faq=[['เวลาเช็คอิน / เช็คเอาท์',`เช็คอิน ${c.checkin||'ติดต่อโรงแรม'} · เช็คเอาท์ ${c.checkout||'ติดต่อโรงแรม'}`],['อาหารเช้า',c.breakfast],['สิ่งอำนวยความสะดวก',(c.facilities||[]).join(' · ')],['ห้องประชุม',c.meeting],['วิธีติดต่อ',[c.phone,c.email,c.line].filter(Boolean).join(' · ')||'กรุณาติดต่อโรงแรมโดยตรง']];
  $('#hotelFaq').innerHTML=faq.filter(x=>x[1]).map(x=>`<details style="padding:12px;border-bottom:1px solid var(--line)"><summary>${esc(x[0])}</summary><p>${esc(x[1])}</p></details>`).join('');
  const of=offers().filter(o=>o.active&&(!o.until||o.until>=bkkDate()));
  $("#offersSec").hidden=!of.length;
  $("#offers").innerHTML=of.map(o=>`<div class="offer"><h3>${esc(o.title)}</h3><p>${esc(o.detail)}</p>${o.price?`<div class="price">${esc(o.price)}</div>`:""}${o.until?`<small>ถึง ${esc(thDate(o.until))}</small><small data-countdown="${esc(o.until)}" class="num"></small>`:""}<div><button class="btn btn-gold btn-sm" data-book="" data-offer="${esc(o.title)}">จองแพ็กเกจนี้</button></div></div>`).join("");
  renderRooms();updateCountdown();applyPublicLang();
}
let lang=localStorage.getItem('tpn_language')==='en'?'en':'th';
const isEn=()=>lang==='en';
const tx=(th,en)=>isEn()?en:th;
const LUX_ICONS={
  size:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/></svg>`,
  guests:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  bed:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/></svg>`,
  ac:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v20"/><path d="M2 12h20"/><path d="m4.93 4.93 14.14 14.14"/><path d="m19.07 4.93-14.14 14.14"/></svg>`,
  wifi:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="20" r="1"/></svg>`,
  tv:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/></svg>`,
  bath:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16a1 1 0 0 1 1 1v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-3a1 1 0 0 1 1-1z"/><path d="M6 12V5a2 2 0 0 1 2-2h3v2.25"/></svg>`,
  fridge:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="2"/><path d="M5 10h14"/><path d="M9 6v2"/><path d="M9 13v3"/></svg>`,
  home:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  clock:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 15"/></svg>`,
  check:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
  expand:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>`,
  prev:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>`,
  next:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>`,
  cal:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`
};
const FEAT_EN={"แอร์":"Air conditioning","เครื่องปรับอากาศ":"Air conditioning","ตู้เย็น":"Refrigerator","อ่างอาบน้ำ":"Bathtub","Wi‑Fi":"Free Wi‑Fi","Wi-Fi":"Free Wi‑Fi","ทีวี 32\"":"32\" Flat-screen TV","2 ห้องนอน":"2 Bedrooms","พักได้ 8 คน":"Up to 8 guests","โต๊ะทำงาน":"Work desk","น้ำอุ่น":"Hot shower","ห้องปลอดบุหรี่":"Non-smoking"};
const BEDS_EN={
  "เตียงใหญ่ 1 เตียง หรือ เตียงเดี่ยว 2 เตียง":"1 Double Bed or 2 Single Beds",
  "เตียงเดี่ยว 2 เตียง หรือ เตียงใหญ่ 1 เตียง":"2 Single Beds or 1 Double Bed",
  "เตียงเล็ก 2 เตียง":"2 Twin Single Beds",
  "เตียงเดี่ยว 2 เตียง":"2 Single Beds",
  "เตียงใหญ่ 1 เตียง":"1 Double Bed",
  "2 ห้องนอน · เตียงคิงไซซ์ 2 เตียง + เตียงเดี่ยว 4 เตียง":"2 Bedrooms · 2 King Beds + 4 Single Beds"
};
const DESC_EN={
  "ห้องปลอดบุหรี่ พร้อมตู้เย็น ทีวี 32 นิ้ว และโต๊ะทำงาน":"Non-smoking guest room equipped with refrigerator, 32-inch TV, and dedicated work desk.",
  "เหมาะกับเพื่อนร่วมทริปหรือนักธุรกิจที่เดินทางคู่กัน":"Thoughtfully arranged twin accommodation ideal for travel companions and business colleagues.",
  "ห้องที่กว้างและตกแต่งดีที่สุดสำหรับการพักผ่อน":"Spacious, refined accommodation appointed for an elevated and restful stay.",
  "บ้านพัก 2 ห้องนอน สำหรับครอบครัวหรือกลุ่มเพื่อนที่มาเชียร์แข่งรถหรือฟุตบอล":"Two-bedroom residence designed for families or groups visiting Buriram events and motorsport."
};
function featIcon(f){
  const s=String(f||"").toLowerCase();
  if(/แอร์|ปรับอากาศ|air/.test(s))return LUX_ICONS.ac;
  if(/wi[-\u2011]?fi|ไวไฟ/.test(s))return LUX_ICONS.wifi;
  if(/ทีวี|tv/.test(s))return LUX_ICONS.tv;
  if(/อ่าง|อาบน้ำ|bath/.test(s))return LUX_ICONS.bath;
  if(/ตู้เย็น|fridge|minibar/.test(s))return LUX_ICONS.fridge;
  if(/ห้องนอน|bedroom|บ้าน/.test(s))return LUX_ICONS.home;
  if(/คน|ท่าน|guest/.test(s))return LUX_ICONS.guests;
  return LUX_ICONS.check;
}
function trFeat(f){const k=String(f||"").trim();return isEn()?(FEAT_EN[k]||k):k}
function trBeds(b){const k=String(b||"").trim();return isEn()?(BEDS_EN[k]||k):k}
function trDesc(r){if(isEn()){if(r.descEn)return r.descEn;const k=String(r.desc||"").trim();return DESC_EN[k]||k}return String(r.desc||"").trim()}
function roomPhotos(r){const main=r.photo||S.pendingPhoto[r.id];return [...new Set([main,...(r.photos||[])].filter(Boolean))]}
function roomEnTitle(r,list){
  const raw=String(r.nameEn||"").trim(), nm=String(r.name||""), bd=String(r.beds||"");
  const dupStandard=/^standard\s+room$/i.test(raw)&&(list||[]).filter(x=>/^standard\s+room$/i.test(String(x.nameEn||"").trim())).length>1;
  if(!raw||dupStandard||(/^standard\s+room$/i.test(raw)&&/2\s*เตียง|ทวิน|twin/i.test(nm))){
    if(/2\s*เตียง|ทวิน|twin/i.test(nm)||(/เตียง(เล็ก|เดี่ยว)\s*2/.test(bd)&&!/เตียงใหญ่/.test(bd)))return "Standard Twin Room";
    if(/เตียงใหญ่/.test(bd)&&/เตียง(เล็ก|เดี่ยว)\s*2/.test(bd))return "Standard Double / Twin Room";
    if(/เตียงใหญ่/.test(bd))return "Standard Double Room";
  }
  return raw||nm;
}
function fmtStayDate(s){if(!s)return "–";return isEn()?new Date(s+"T00:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}):thDate(s)}
function roomPriceInfo(r,st,n){
  const base=+r.price||0;
  if(st&&n>0){
    const tot=stayTotal(r,st.in,st.out), baseTot=base*n, avg=Math.round(tot/n);
    const seasons=[];for(let d=st.in;d<st.out;d=addDays(d,1)){const x=seasonFor(d);if(x&&!seasons.includes(x))seasons.push(x)}
    return {mode:"stay",total:tot,baseTotal:baseTot,avg,nights:n,hasDiscount:baseTot>tot&&tot>0,seasons};
  }
  const today=bkkDate(), todayRate=nightPrice(r,today), sc=seasonFor(today);
  return {mode:"nightly",rate:todayRate<base&&todayRate>0?todayRate:base,baseRate:base,hasDiscount:todayRate<base&&todayRate>0,seasons:sc?[sc]:[]};
}
const roomSlideIdx={};

function renderRooms(){
  const st=S.stay, n=st?nightsOf(st.in,st.out):0;
  const list=rooms().filter(r=>r.active!==false);
  const grid=$("#roomGrid"), banner=$("#stayBanner");
  $("#roomsHeading").textContent=tx("ห้องพักของเรา","Our Rooms & Accommodations");
  $("#roomsNote").textContent=tx("พักผ่อนอย่างสะดวกสบายใจกลางเมืองบุรีรัมย์ ทุกห้องพร้อมแอร์ ทีวี ตู้เย็น น้ำดื่ม และ Wi‑Fi ฟรี","Discover a comfortable stay in the heart of Buriram — air conditioning, TV, refrigerator, complimentary drinking water, and free Wi‑Fi in every room.");
  if(st&&n>0){
    const hits=[];for(let d=st.in;d<st.out;d=addDays(d,1)){const x=seasonFor(d);if(x&&!hits.includes(x))hits.push(x)}
    banner.hidden=false;
    banner.innerHTML=`<div class="stay-banner-info">${LUX_ICONS.cal}<span><b>${esc(fmtStayDate(st.in))} → ${esc(fmtStayDate(st.out))}</b> · ${n} ${tx("คืน","night"+(n>1?"s":""))} · ${st.guests} ${tx("ท่าน","guest"+(st.guests>1?"s":""))}${hits.length?` · <span class="lux-season-pill">${esc(hits.map(x=>x.name+" ("+(x.pct>0?"+":"")+x.pct+"%)").join(", "))}</span>`:""}</span></div><button type="button" class="stay-clear" id="clearStayBtn">${tx("แสดงราคาเริ่มต้นต่อคืน","Reset dates")}</button>`;
    $("#clearStayBtn").onclick=()=>{S.stay=null;$("#sNote").textContent=tx("ราคาต่อคืนรวมภาษีแล้ว ยืนยันการจองโดยเจ้าหน้าที่","Nightly rates include taxes. Reservations confirmed by hotel staff.");renderRooms()};
  }else if(banner){banner.hidden=true;banner.innerHTML=""}

  grid.classList.toggle("single-room",list.length===1);
  if(!list.length){grid.innerHTML=`<p class="note">${tx("ยังไม่มีประเภทห้องที่เปิดจองในขณะนี้","No room categories are currently open for online booking.")}</p>`;return}

  grid.innerHTML=list.map(r=>{
    const fit=!st||st.guests<=(+r.maxGuests||2), full=st&&n>0&&isFull(r,st.in,st.out,1), avail=fit&&!full;
    const photos=roomPhotos(r), idx=photos.length?((roomSlideIdx[r.id]||0)%photos.length+photos.length)%photos.length:0;
    const curImg=photos[idx]||"", enName=roomEnTitle(r,list);
    const primaryTitle=isEn()?enName:r.name, subTitle=isEn()?r.name:enName;
    const desc=trDesc(r), pr=roomPriceInfo(r,st,n);
    const specs=[];
    if(+r.size>0)specs.push(`<li>${LUX_ICONS.size}<span>${esc(r.size)} ${tx("ตร.ม.","sq.m.")}</span></li>`);
    if(+r.maxGuests>0)specs.push(`<li>${LUX_ICONS.guests}<span>${tx("ผู้เข้าพักสูงสุด "+r.maxGuests+" ท่าน","Up to "+r.maxGuests+" guest"+(+r.maxGuests>1?"s":""))}</span></li>`);
    if(r.beds)specs.push(`<li>${LUX_ICONS.bed}<span>${esc(trBeds(r.beds))}</span></li>`);
    const feats=(r.features||[]).filter(Boolean);
    const badge=!avail?`<span class="lux-badge">${full?tx("เต็มในวันที่เลือก","Sold out for selected dates"):tx("รองรับสูงสุด "+r.maxGuests+" ท่าน","Max "+r.maxGuests+" guests")}</span>`:(photos.length>1?`<span class="lux-badge is-gold">${photos.length} ${tx("ภาพ","Photos")}</span>`:"");

    return `<article class="room lux-room${avail?"":" dim"}" data-room-card="${esc(r.id)}">
      <div class="lux-media" data-swipe-room="${esc(r.id)}">
        ${badge}
        ${curImg?`<button type="button" class="lux-photo-trigger" data-room-detail="${esc(r.id)}" aria-label="${esc(tx("ดูรายละเอียด "+r.name,"View details for "+enName))}"><img class="ph" src="${esc(photoUrl(curImg))}" alt="${esc(primaryTitle)}" loading="lazy" decoding="async" width="800" height="500"></button>
        <button type="button" class="lux-zoom" data-room-gallery="${esc(r.id)}" data-photo-idx="${idx}" aria-label="${esc(tx("ขยายดูภาพห้องพัก","View fullscreen photo"))}">${LUX_ICONS.expand}</button>`:`<div class="ph noimg" role="img" aria-label="${esc(primaryTitle)}"></div>`}
        ${photos.length>1?`<button type="button" class="lux-gnav prev" data-room-nav="${esc(r.id)}|-1" aria-label="${esc(tx("รูปก่อนหน้า","Previous photo"))}">${LUX_ICONS.prev}</button>
        <button type="button" class="lux-gnav next" data-room-nav="${esc(r.id)}|1" aria-label="${esc(tx("รูปถัดไป","Next photo"))}">${LUX_ICONS.next}</button>
        <div class="lux-gdots" role="group" aria-label="${esc(tx("เลือกรูปห้องพัก","Room photo navigation"))}">${photos.map((_,i)=>`<button type="button" class="lux-gdot" data-room-dot="${esc(r.id)}|${i}" aria-label="${esc(tx("รูปที่ "+(i+1),"Photo "+(i+1)))}" aria-current="${i===idx?"true":"false"}"></button>`).join("")}</div>`:""}
      </div>
      <div class="lux-body">
        <div class="lux-title-wrap">
          <div class="lux-en-sub">${esc(subTitle)}</div>
          <h3>${esc(primaryTitle)}</h3>
        </div>
        ${desc?`<p class="lux-desc">${esc(desc)}</p>`:""}
        ${specs.length?`<ul class="lux-specs" aria-label="${esc(tx("ข้อมูลจำเพาะห้องพัก","Room specifications"))}">${specs.join("")}</ul>`:""}
        ${feats.length?`<ul class="lux-amenities" aria-label="${esc(tx("สิ่งอำนวยความสะดวกในห้องพัก","Room amenities"))}">${feats.map(f=>`<li>${featIcon(f)}<span>${esc(trFeat(f))}</span></li>`).join("")}</ul>`:""}
        <div class="lux-foot">
          <div class="lux-price-row">
            <div class="pr lux-price-wrap">
              <span class="lux-from">${pr.mode==="stay"?tx(`ราคารวม ${pr.nights} คืน`,`Total for ${pr.nights} night${pr.nights>1?"s":""}`):tx("ราคาเริ่มต้น","From")}</span>
              <div class="lux-price-main">
                ${pr.hasDiscount?`<del class="lux-strike">฿${baht(pr.mode==="stay"?pr.baseTotal:pr.baseRate)}</del>`:""}
                <b class="lux-price num"${pr.mode==="stay"?` data-v="${pr.total}"`:""}>฿${baht(pr.mode==="stay"?pr.total:pr.rate)}</b>
                <span class="lux-unit">${pr.mode==="stay"?tx(`เฉลี่ย ฿${baht(pr.avg)} / คืน`,`avg. ฿${baht(pr.avg)} / night`):tx("/ คืน","per night")}</span>
              </div>
              <span class="lux-tax">${tx("รวมภาษีแล้ว","Taxes included")}</span>
            </div>
            ${pr.seasons.length?`<span class="lux-season-pill">${esc(pr.seasons[0].name)}</span>`:""}
          </div>
          <div class="lux-actions">
            <button class="btn-lux-outline" type="button" data-room-detail="${esc(r.id)}">${tx("ดูรายละเอียด","View Details")}</button>
            ${avail?`<button class="btn-lux-primary" type="button" data-book="${esc(r.id)}">${tx("จองห้องพัก","Book Now")}</button>`:`<button class="btn-lux-primary is-disabled" type="button" disabled>${full?tx("เต็มในวันที่เลือก","Sold out"):tx("เกินจำนวนผู้เข้าพัก","Exceeds capacity")}</button>`}
          </div>
        </div>
      </div>
    </article>`}).join("");
}

/* ---------- booking ---------- */
let bookingReturnFocus=null;
function syncBodyLock(){
  const anyOpen=["#bkModal","#inqModal","#roomDetailModal","#compareModal","#myBookingModal","#lb"].some(s=>{const el=$(s);return el&&!el.hidden});
  document.body.classList.toggle("modal-open",anyOpen);
  if(typeof onScroll==="function")onScroll();
}
function openBooking(roomId,offer,triggerEl){
  const hadV2=!$("#roomDetailModal").hidden||!$("#compareModal").hidden;
  bookingReturnFocus=(hadV2&&v2ReturnFocus)?v2ReturnFocus:(triggerEl||document.activeElement);
  if(hadV2){$("#roomDetailModal").hidden=true;$("#compareModal").hidden=true;v2ReturnFocus=null}
  const st=S.stay||{in:bkkDate(),out:addDays(bkkDate(),1),guests:2};
  const list=rooms().filter(r=>r.active!==false);
  $("#bRoom").innerHTML=list.map(r=>`<option value="${esc(r.id)}">${esc(isEn()?roomEnTitle(r,list):r.name)} · ฿${baht(r.price)}/${tx("คืน","night")}</option>`).join("");
  if(roomId)$("#bRoom").value=roomId;
  $("#bIn").value=st.in;$("#bOut").value=st.out;$("#bGuests").value=st.guests;$("#bQty").value=1;
  $("#bNote").value=offer?(isEn()?"Package inquiry: ":"สนใจแพ็กเกจ: ")+offer:"";
  $("#bkForm").hidden=false;$("#bkDone").hidden=true;$("#bErr").hidden=true;
  $("#bkModal").hidden=false;updateSum();setBookingStep(0);applyPublicLang();syncBodyLock();$("#bRoom").focus();
}
function bookingDraft(){
  const r=rooms().find(x=>x.id===$("#bRoom").value)||rooms()[0]||{};
  const a=$("#bIn").value,b=$("#bOut").value,n=a&&b?nightsOf(a,b):0,q=Math.max(1,+$("#bQty").value||1);
  return {room:r,checkin:a,checkout:b,nights:n,qty:q,guests:+$("#bGuests").value||1,total:n>0?stayTotal(r,a,b)*q:0};
}
function updateSum(){
  const d=bookingDraft();
  $("#bSum").innerHTML=`<div><span>${esc(d.room.name||"")} × ${d.qty} ห้อง</span><span class="num">฿${baht(d.room.price)}/คืน</span></div>
    <div><span>${thDate(d.checkin)} → ${thDate(d.checkout)}</span><span class="num">${d.nights>0?d.nights+" คืน":"เลือกวันให้ถูกต้อง"}</span></div>
    <div class="tot"><span>ยอดรวมโดยประมาณ</span><span class="num">฿${baht(d.total)}</span></div>`;
}
function newRef(){return "TPN-"+Date.now().toString(36).toUpperCase().slice(-6)}
async function saveInbox(item){
  if(!db||!uid||canWrite===false)return false;
  try{const ref=db.doc("inbox/"+uid);const s=await ref.get();const items=((s.exists&&s.data().items)||[]).slice(-49);
    await ref.set({items:[...items,item],updatedAt:item.createdAt});return true}
  catch(e){canWrite=false;return false}
}
function ppPayload(id,amount){
  let t=String(id||"").replace(/\D/g,""),tag;
  if(t.length===10&&t[0]==="0"){tag="01";t="0066"+t.slice(1)}else if(t.length===13)tag="02";else if(t.length===15)tag="03";else return null;
  const f=(i,v)=>i+String(v.length).padStart(2,"0")+v;
  let p=f("00","01")+f("01",amount?"12":"11")+f("29",f("00","A000000677010111")+f(tag,t))+f("53","764")+(amount?f("54",amount.toFixed(2)):"")+f("58","TH")+"6304";
  let c=0xFFFF;for(let i=0;i<p.length;i++){c^=p.charCodeAt(i)<<8;for(let j=0;j<8;j++)c=(c&0x8000)?((c<<1)^0x1021):(c<<1);c&=0xFFFF}
  return p+c.toString(16).toUpperCase().padStart(4,"0");
}
function qrSvg(payload){try{const q=qrcode(0,"M");q.addData(payload);q.make();return q.createSvgTag({cellSize:4,margin:2,scalable:true})}catch(e){return ""}}
function summaryText(it){
  return [`คำขอจอง ${it.id} – ${C().name}`,`ห้อง: ${it.roomName} × ${it.qty}`,`วันที่: ${thDate(it.checkin)} – ${thDate(it.checkout)} (${it.nights} คืน)`,`ผู้เข้าพัก: ${it.guests} คน`,`ชื่อ: ${it.name} โทร ${it.phone}`,`ยอดรวมโดยประมาณ: ${baht(it.total)} บาท`,it.note?`หมายเหตุ: ${it.note}`:""].filter(Boolean).join("\n");
}
async function submitBooking(e){
  e.preventDefault();
  if(bookingStep!==2){advanceBooking();return;}
  const d=bookingDraft(),err=$("#bErr");
  if(!(d.nights>0)){err.textContent="วันเช็คเอาท์ต้องอยู่หลังวันเช็คอิน";err.hidden=false;return}
  if(d.checkin<iso(new Date())){err.textContent="วันเช็คอินต้องไม่ใช่วันที่ผ่านมาแล้ว";err.hidden=false;return}
  if(d.nights>60){err.textContent="จองได้สูงสุด 60 คืนต่อครั้ง";err.hidden=false;return}
  if(d.guests>d.qty*(+d.room.maxGuests||2)){err.textContent="จำนวนผู้เข้าพักเกินความจุห้อง";err.hidden=false;setBookingStep(0);return}
  if(isFull(d.room,d.checkin,d.checkout,d.qty)){err.textContent="ห้องประเภทนี้เต็มในวันที่เลือก ลองเปลี่ยนวันหรือประเภทห้อง";err.hidden=false;return}
  err.hidden=true;
  let item={id:newRef(),type:"booking",source:"web",roomId:d.room.id,roomName:d.room.name,price:d.room.price,checkin:d.checkin,checkout:d.checkout,nights:d.nights,qty:d.qty,guests:d.guests,
    name:$("#bName").value.trim(),phone:$("#bPhone").value.trim(),email:$("#bEmail").value.trim(),note:$("#bNote").value.trim(),total:d.total,status:"new",createdAt:new Date().toISOString()};
  const btn=e.submitter;if(btn){btn.disabled=true;btn.textContent="กำลังส่ง…"}
  let saved=false,opay=null,accessKey=null;
  if(SERVER){try{const r=await hotelAuth.book(item);item=r.item;opay=r.payment;accessKey=r.accessKey;saved=true}catch(er){if(btn){btn.disabled=false;btn.textContent="ส่งคำขอจอง"}err.textContent=er.message;err.hidden=false;return}}
  else saved=await saveInbox(item);
  if(btn){btn.disabled=false;btn.textContent="ส่งคำขอจอง"}
  const c=C(),pay=S.payment,dep=Math.round(item.total*(+pay.depositPct||0)/100),pl=!opay&&pay.promptpay&&dep>0?ppPayload(pay.promptpay,dep):null;
  const contact=[c.phone&&("โทร "+c.phone),c.line&&("LINE "+c.line)].filter(Boolean).join(" หรือ ");
  $("#bkDone").innerHTML=`
    ${saved?`<svg class="okc" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24"/><path d="M15 27l7 7 15-16"/></svg>`:""}<p class="${saved?"ok-mark":""}">${saved?"ส่งคำขอจองแล้ว เจ้าหน้าที่จะโทรยืนยันภายในวันนี้":"คัดลอกรายละเอียดด้านล่าง แล้วส่งให้โรงแรมเพื่อยืนยันการจอง"}</p>
    <div class="sum"><div><span>หมายเลขอ้างอิง</span><b class="num">${esc(item.id)}</b></div><div><span>${esc(item.roomName)} × ${item.qty}</span><span>${item.nights} คืน</span></div><div><span>${thDate(item.checkin)} → ${thDate(item.checkout)}</span><span>${item.guests} คน</span></div><div class="tot"><span>ยอดรวมโดยประมาณ</span><span class="num">฿${baht(item.total)}</span></div></div>
    ${accessKey?`<div class="sum"><div><span>รหัสตรวจสอบส่วนตัว (เก็บไว้ ห้ามส่งต่อ)</span><b class="num" style="overflow-wrap:anywhere">${esc(accessKey)}</b></div><button id="copyAccess" class="btn btn-plain btn-sm" type="button">คัดลอกรหัสจองและรหัสส่วนตัว</button></div>`:""}
    ${pl?`<div style="display:grid;gap:8px;text-align:center"><b>ชำระมัดจำ ${esc(pay.depositPct)}% ผ่านพร้อมเพย์ <span class="num">฿${baht(dep)}</span></b><div class="qr">${qrSvg(pl)}</div><span class="note">สแกนด้วยแอปธนาคาร แล้วส่งสลิปให้โรงแรม${contact?" ทาง "+esc(contact):""}</span></div>`:""}
    ${opay&&opay.qr?`<div style="display:grid;gap:8px;text-align:center" id="opay"><b>ชำระมัดจำผ่านพร้อมเพย์ <span class="num">฿${baht(opay.amount)}</span></b><div class="qr"><img src="${esc(opay.qr)}" alt="QR พร้อมเพย์สำหรับชำระมัดจำ" width="220" height="220"></div><span class="note" id="opayNote">สแกนด้วยแอปธนาคารภายใน 60 นาที ระบบจะยืนยันการจองให้อัตโนมัติเมื่อชำระแล้ว</span></div>`:""}
    ${contact?`<p class="note">ติดต่อโรงแรม: ${esc(contact)}</p>`:""}
    <div class="toolbar"><button class="btn btn-plain btn-sm" type="button" id="copySum">คัดลอกรายละเอียด</button><button class="btn btn-gold btn-sm" type="button" data-close>เสร็จสิ้น</button></div>`;
  $("#copySum").onclick=ev=>copyText(summaryText(item),ev.target);
  if(accessKey)$("#copyAccess").onclick=ev=>copyText(item.id+"\n"+accessKey,ev.target);
  if(saved)trackHotel("booking_request_created",{currency:"THB",value:item.total});
  $("#bkForm").hidden=true;$("#bkDone").hidden=false;
  if(opay&&opay.qr){let tries=0;const poll=async()=>{if($("#bkModal").hidden||!$("#opay")||++tries>180)return;
    try{const st=await hotelAuth.paymentStatus(item.id);if(st==="successful"){if(!sessionStorage.getItem("tpn_paid_"+item.id)){trackHotel("booking_deposit_paid",{currency:"THB",value:opay.amount});sessionStorage.setItem("tpn_paid_"+item.id,"1")}$("#opay").innerHTML=`<svg class="okc" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24"/><path d="M15 27l7 7 15-16"/></svg><b class="ok-mark">ได้รับเงินมัดจำแล้ว การจองของคุณได้รับการยืนยัน</b>`;return}
      if(st==="expired"||st==="failed"){$("#opayNote").textContent="QR หมดอายุหรือชำระไม่สำเร็จ กรุณาติดต่อโรงแรมเพื่อชำระมัดจำ";return}}catch(e){}
    setTimeout(poll,5000)};setTimeout(poll,5000)}
}
async function submitInquiry(e){
  e.preventDefault();
  let item={id:newRef(),type:"inquiry",kind:$("#qType").value,name:$("#qName").value.trim(),phone:$("#qPhone").value.trim(),checkin:$("#qDate").value,guests:+$("#qPax").value||0,note:($("#qType").value+(($("#qMsg").value.trim())?" · "+$("#qMsg").value.trim():"")),status:"new",total:0,createdAt:new Date().toISOString()};
  let saved=false;const r=$("#qResult");
  if(SERVER){try{item=(await hotelAuth.book({...item,note:$("#qMsg").value.trim()})).item;saved=true}catch(er){r.textContent=er.message;r.hidden=false;return}}
  else saved=await saveInbox(item);
  const c=C(),contact=[c.phone&&("โทร "+c.phone),c.line&&("LINE "+c.line),c.email].filter(Boolean).join(" · ");
  r.textContent=saved?`ส่งคำขอแล้ว (${item.id}) ฝ่ายขายจะติดต่อกลับ`:`ยังส่งผ่านเว็บไม่ได้ กรุณาติดต่อฝ่ายขายโดยตรง${contact?": "+contact:""}`;
  r.hidden=false; if(saved)e.target.reset();
}

/* ---------- admin ---------- */
const inventoryStates={ready:'พร้อมขาย',occupied:'มีผู้เข้าพัก',cleaning:'รอทำความสะอาด',maintenance:'ปิดซ่อมบำรุง'};
let inventoryData=[],eventData=[];
function inventoryTab(P,live){
  const rs=rooms();P.innerHTML=`<div><h2>Room Management</h2>${live}</div><p class="hint">ทะเบียนห้องจริงและงานแม่บ้าน (บันทึกโดยพนักงาน) ยังไม่หักจำนวนห้องว่างจากสถานะปิดซ่อมอัตโนมัติ ให้ตรวจจำนวนห้องขายได้ในแท็บห้องพักและราคาก่อนรับจอง</p>
  <div class="stats">${Object.entries(inventoryStates).map(([k,v])=>`<div class="stat"><small>${v}</small><b>${inventoryData.filter(r=>r.status===k).length}</b></div>`).join('')}</div>
  <form class="card grid-form" id="inventoryForm"><label class="f">หมายเลขห้อง<input id="invNumber" required maxlength="30" pattern="[A-Za-z0-9_-]+"></label><label class="f">ประเภทห้อง<select id="invType" required>${rs.map(r=>`<option value="${esc(r.id)}">${esc(r.name)}</option>`).join('')}</select></label><label class="f">ชั้น<input id="invFloor" maxlength="20"></label><label class="f">สถานะ<select id="invState">${Object.entries(inventoryStates).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></label><label class="f full">หมายเหตุงานแม่บ้าน/ซ่อมบำรุง<input id="invNote" maxlength="500"></label><button class="btn btn-gold" type="submit">บันทึกห้อง</button><button class="btn btn-plain" type="button" id="invClear">ล้างฟอร์ม</button></form>
  <div class="card tbl-wrap"><table><thead><tr><th>ห้อง</th><th>ประเภท</th><th>ชั้น</th><th>สถานะ</th><th>หมายเหตุ</th><th></th></tr></thead><tbody>${inventoryData.map(r=>`<tr><td>${esc(r.id)}</td><td>${esc(rs.find(x=>x.id===r.roomId)?.name||r.roomId)}</td><td>${esc(r.floor)}</td><td>${esc(inventoryStates[r.status]||'–')}</td><td>${esc(r.note)}</td><td><button type="button" class="btn btn-plain btn-sm" data-inv-edit="${esc(r.id)}">แก้ไข</button></td></tr>`).join('')||'<tr><td colspan="6">ยังไม่มีทะเบียนห้องจริง</td></tr>'}</tbody></table></div>`;
  $('#inventoryForm').oninput=()=>S.formDirty=true;
  $('#invClear').onclick=()=>{S.formDirty=false;renderAdmin(true)};
  P.querySelectorAll('[data-inv-edit]').forEach(b=>b.onclick=()=>{const r=inventoryData.find(x=>x.id===b.dataset.invEdit);$('#invNumber').value=r.id;$('#invNumber').readOnly=true;$('#invType').value=r.roomId;$('#invFloor').value=r.floor||'';$('#invState').value=r.status;$('#invNote').value=r.note||'';S.formDirty=true;$('#invType').focus()});
  $('#inventoryForm').onsubmit=async e=>{e.preventDefault();const id=$('#invNumber').value.trim().toUpperCase();if(inventoryData.some(r=>r.id===id)&&!$('#invNumber').readOnly){toast('หมายเลขห้องมีอยู่แล้ว กรุณาเลือกแก้ไข');return}try{await db.doc('inventory/'+id).set({roomId:$('#invType').value,floor:$('#invFloor').value.trim(),status:$('#invState').value,note:$('#invNote').value.trim(),updatedAt:new Date().toISOString()});S.formDirty=false;logAct('อัปเดตทะเบียนห้อง '+id);toast('บันทึกแล้ว');renderAdmin(true)}catch(er){toast(er.message||'บันทึกไม่สำเร็จ')}};
}
const eventStates={lead:'รอติดต่อ',quoted:'เสนอราคาแล้ว',confirmed:'ยืนยันจัดงาน',completed:'เสร็จสิ้น',cancelled:'ยกเลิก'};
function eventTab(P,live,items){
 const leads=items.filter(i=>i.type==='inquiry').sort((a,b)=>String(a.checkin).localeCompare(String(b.checkin)));
 P.innerHTML=`<div><h2>Convention & Event Management</h2>${live}</div><p class="hint">ติดตามคำขอจากหน้าเว็บ จัดตารางงาน และร่างราคาโดยพนักงาน การจองสถานที่ยังต้องตรวจการใช้ห้องประชุมและยืนยันกับฝ่ายขาย</p><div class="card tbl-wrap"><h3>กำหนดการและคำขอ</h3><table><thead><tr><th>วันที่</th><th>ประเภทงาน</th><th>ผู้ติดต่อ</th><th>จำนวน</th><th>สถานที่ / สถานะ</th><th></th></tr></thead><tbody>${leads.map(i=>{const r=eventData.find(x=>x.id===i.id)||{};return `<tr><td>${esc(r.date||i.checkin||'รอระบุ')}</td><td>${esc(i.kind||'คำขอ')}</td><td>${esc(i.name)}</td><td>${esc(i.guests)}</td><td>${esc(r.venue||'ยังไม่ระบุ')} · ${esc(eventStates[r.stage]||eventStates.lead)}</td><td><button class="btn btn-plain btn-sm" type="button" data-event-edit="${esc(i.id)}">จัดการ</button></td></tr>`}).join('')||'<tr><td colspan="6">ยังไม่มีคำขอ</td></tr>'}</tbody></table></div><div id="eventEditor"></div>`;
 P.querySelectorAll('[data-event-edit]').forEach(b=>b.onclick=()=>{const i=leads.find(x=>x.id===b.dataset.eventEdit),r=eventData.find(x=>x.id===i.id)||{};$('#eventEditor').innerHTML=`<form class="card grid-form" id="eventForm"><h3 class="full">${esc(i.id)} · ${esc(i.name)}</h3><label class="f">วันที่จัดงาน<input type="date" id="evDate" required value="${esc(r.date||i.checkin)}"></label><label class="f">สถานที่ / ห้องประชุม<input id="evVenue" required maxlength="100" value="${esc(r.venue||'')}"></label><label class="f">เวลาเริ่ม<input type="time" id="evStart" required value="${esc(r.start||'09:00')}"></label><label class="f">เวลาสิ้นสุด<input type="time" id="evEnd" required value="${esc(r.end||'17:00')}"></label><label class="f">สถานะ<select id="evStage">${Object.entries(eventStates).map(([k,v])=>`<option value="${k}" ${(r.stage||'lead')===k?'selected':''}>${v}</option>`).join('')}</select></label><label class="f">ราคาเสนอ (บาท)<input id="evQuote" type="number" min="0" max="100000000" value="${esc(r.quote||0)}"></label><label class="f full">รายละเอียดแพ็กเกจ<textarea id="evNotes" maxlength="1000">${esc(r.notes||'')}</textarea></label><button class="btn btn-gold" type="submit">บันทึก</button><button class="btn btn-plain" id="evCopy" type="button">คัดลอกร่างใบเสนอราคา</button></form>`;S.formDirty=true;
 $('#evCopy').onclick=e=>copyText([C().name,'ร่างใบเสนอราคา '+i.id,i.kind,$('#evDate').value,$('#evVenue').value,$('#evStart').value+' – '+$('#evEnd').value,'จำนวนแขก '+i.guests,'ราคา '+baht($('#evQuote').value)+' บาท',$('#evNotes').value,'ราคาและรายละเอียดรอการยืนยันจากฝ่ายขาย'].join('\n'),e.target);
 $('#eventForm').onsubmit=async e=>{e.preventDefault();const data={date:$('#evDate').value,venue:$('#evVenue').value.trim(),start:$('#evStart').value,end:$('#evEnd').value,stage:$('#evStage').value,quote:+$('#evQuote').value||0,notes:$('#evNotes').value.trim()};if(data.end<=data.start){toast('เวลาสิ้นสุดต้องหลังเวลาเริ่ม');return}if(data.stage==='confirmed'&&eventData.some(x=>x.id!==i.id&&x.stage==='confirmed'&&x.date===data.date&&x.venue.trim().toLowerCase()===data.venue.toLowerCase()&&x.start<data.end&&x.end>data.start)){toast('พบงานที่อาจทับเวลา โปรดเปลี่ยนสถานที่หรือเวลา');return}try{await db.doc('events/'+i.id).set(data);S.formDirty=false;logAct('อัปเดตแผนงาน '+i.id);toast('บันทึกแล้ว');renderAdmin(true)}catch(er){toast(er.message||'บันทึกไม่สำเร็จ')}};});
}
function allItems(){return S.inboxDocs.flatMap(d=>(d.items||[]).map(i=>({...i,_doc:d.id}))).sort((a,b)=>String(b.createdAt).localeCompare(String(a.createdAt)))}
function chip(s){const x=STATUS[s]||STATUS.new;return `<span class="chip ${x[1]}">${x[0]}</span>`}
function showView(){
  const adm=location.hash==="#admin";
  if(adm&&SERVER){location.href="/admin";return}
  $("#admin").classList.toggle("dark-admin",localStorage.getItem("tpn_admin_dark")==="1");
  $("#bookbar").hidden=true;
  $("#site").hidden=adm;$("#admin").hidden=!adm;$("#nav").hidden=adm;
  $("#adminBtn").textContent=adm?"กลับหน้าเว็บ":"หลังบ้าน";
  if(adm){renderAdmin(true);scrollTo(0,0)}
}
function renderAdmin(force){
  const el=$("#admin"); if(el.hidden)return;
  if(!canEdit&&SERVER){renderLogin(el);return}
  if(!canEdit){el.innerHTML=`<div class="wrap locked"><h2>หลังบ้านสำหรับผู้ดูแลเท่านั้น</h2><p class="note">เข้าสู่ระบบด้วยบัญชีเจ้าของหรือผู้แก้ไขเพื่อจัดการข้อมูลโรงแรม</p><a class="btn btn-gold" href="#top">กลับหน้าเว็บ</a></div>`;return}
  const items=allItems(),nNew=items.filter(i=>i.status==="new").length;
  const tabs=[["overview","ภาพรวม"],["bookings","การจองและคำขอ",nNew],["calendar","ห้องว่าง"],["inventory","จัดการห้องรายหมายเลข"],["events","งานประชุมและจัดเลี้ยง"],["reports","รายงาน"],["rooms","ห้องพักและราคา"],["gallery","รูปภาพ"],["content","ข้อมูลโรงแรม"],["offers","โปรโมชั่น"]];
  if(isOwner)tabs.push(["api","เชื่อมต่อ API และการชำระเงิน"],["access","สิทธิ์และประวัติ"]);
  if(SERVER)tabs.push(["account","บัญชีของฉัน"]);
  if(!tabs.some(t=>t[0]===S.tab))S.tab="overview";
  if(SERVER)tabs.pop();
  const keep=document.activeElement&&document.activeElement.id;
  if(!force&&el.querySelector("#pane form")&&(S.formDirty||S.editRoom||S.editOffer||S.addBk))return; // don't clobber an open form
  el.innerHTML=`<div class="wrap adm"><nav class="side"><div class="role">${isOwner?"เจ้าของ · สิทธิ์เต็ม":"แอดมิน"}${SERVER&&hotelAuth.me()?`<small class="who">${esc(hotelAuth.me().name)}</small>`:""}</div>${tabs.map(t=>`<button data-tab="${t[0]}" class="${S.tab===t[0]?"on":""}"><span>${t[1]}</span>${t[2]?`<span class="cnt">${t[2]}</span>`:""}</button>`).join("")}<button type="button" id="darkAdmin">${el.classList.contains("dark-admin")?"โหมดสว่าง":"โหมดมืด"}</button>${SERVER?`<button data-tab="account" class="${S.tab==="account"?"on":""}"><span>บัญชีของฉัน</span></button><button type="button" id="logoutBtn"><span>ออกจากระบบ</span></button>`:""}</nav><div class="pane" id="pane"></div></div>`;
  $("#darkAdmin").onclick=()=>{const on=el.classList.toggle("dark-admin");localStorage.setItem("tpn_admin_dark",on?"1":"0");$("#darkAdmin").textContent=on?"โหมดสว่าง":"โหมดมืด"};
  const P=$("#pane");
  const live=`<div class="status-line"><span class="dot ${db?"live":""}"></span>${db?"เชื่อมต่อฐานข้อมูลแล้ว · ข้อมูลอัปเดตสดทุกเครื่อง":"ไม่ได้เชื่อมต่อฐานข้อมูล"}${S.contentLive?"":" · ยังใช้ข้อมูลเริ่มต้น"}</div>`;
  ({account:accountTab,overview,bookings:bookingsTab,calendar:calendarTab,inventory:inventoryTab,events:eventTab,reports:reportsTab,gallery:galleryTab,access:accessTab,rooms:roomsTab,content:contentTab,offers:offersTab,api:apiTab}[S.tab])(P,live,items);
  if(keep&&document.getElementById(keep))document.getElementById(keep).focus();
}
function overview(P,live,items){
  const bk=items.filter(i=>i.type==="booking"),today=iso(new Date()),wk=addDays(today,7);
  const conf=bk.filter(i=>["confirmed","checkedin","waiting"].includes(i.status));
  const arr=bk.filter(i=>i.status!=="cancelled"&&i.checkin>=today&&i.checkin<=wk).sort((a,b)=>a.checkin.localeCompare(b.checkin));
  P.innerHTML=`<div><h2>ภาพรวม</h2>${live}</div>
   ${S.contentLive?"":`<div class="hint">ฐานข้อมูลยังว่าง หน้าเว็บกำลังแสดงข้อมูลเริ่มต้น ${isOwner?`<button class="btn btn-gold btn-sm" id="seed">บันทึกข้อมูลเริ่มต้นลงฐานข้อมูล</button>`:"(ให้เจ้าของกดบันทึกข้อมูลเริ่มต้นก่อน)"}</div>`}
   <div class="stats">
    <div class="stat"><small>คำขอใหม่รอตอบ</small><b>${items.filter(i=>i.status==="new").length}</b></div>
    <div class="stat"><small>การจองที่ยืนยันแล้ว</small><b>${conf.length}</b></div>
    <div class="stat"><small>มูลค่าที่ยืนยันแล้ว (บาท)</small><b>${baht(conf.reduce((s,i)=>s+(+i.total||0),0))}</b></div>
    <div class="stat"><small>เข้าพักใน 7 วัน</small><b>${arr.length}</b></div>
    <div class="stat"><small>คำขอห้องประชุม</small><b>${items.filter(i=>i.type==="inquiry").length}</b></div>
   </div>
   ${(()=>{const ci=bk.filter(i=>i.status!=="cancelled"&&i.checkin===today),co=bk.filter(i=>i.status!=="cancelled"&&i.checkout===today);
     const li=a=>a.length?`<div class="list">${a.map(i=>`<div><span>${esc(i.name)} · ${esc(i.roomName)} × ${esc(i.qty||1)}</span><span>${chip(i.status)}</span></div>`).join("")}</div>`:`<p class="note">ไม่มีรายการ</p>`;
     return `<div class="two"><div class="card"><h3>เช็คอินวันนี้ (${ci.length})</h3>${li(ci)}</div><div class="card"><h3>เช็คเอาท์วันนี้ (${co.length})</h3>${li(co)}</div></div>`})()}
   <div class="card"><h3>กำลังจะเข้าพัก 7 วันข้างหน้า</h3>${arr.length?`<div class="tbl-wrap"><table><tr><th>เช็คอิน</th><th>ผู้เข้าพัก</th><th>ห้อง</th><th>สถานะ</th></tr>${arr.map(i=>`<tr><td class="num">${thDate(i.checkin)}</td><td>${esc(i.name)}<small>${esc(i.phone)}</small></td><td>${esc(i.roomName)} × ${esc(i.qty||1)}<small>${i.nights} คืน</small></td><td>${chip(i.status)}</td></tr>`).join("")}</table></div>`:`<p class="note">ยังไม่มีแขกที่จะเข้าพักในสัปดาห์นี้ คำขอจองจากหน้าเว็บจะขึ้นที่นี่ทันที</p>`}</div>`;
  const s=$("#seed"); if(s)s.onclick=seedDefaults;
}
function bookingsTab(P,live,items){
  if(S.addBk)return manualForm(P,live);
  const f=S.filter,list=items.filter(i=>f==="all"||(f==="inquiry"?i.type==="inquiry":i.status===f));
  P.innerHTML=`<div><h2>การจองและคำขอ</h2>${live}</div>
   <div class="toolbar"><select id="fSel" aria-label="กรองสถานะ"><option value="all">ทั้งหมด (${items.length})</option>${Object.entries(STATUS).map(([k,v])=>`<option value="${k}">${v[0]} (${items.filter(i=>i.status===k).length})</option>`).join("")}<option value="inquiry">เฉพาะคำขอห้องประชุม</option></select>
   <button class="btn btn-gold btn-sm" id="addBk">+ เพิ่มการจอง (โทร / Walk-in)</button>
   ${downloads?`<button class="btn btn-plain btn-sm" id="csv">ส่งออก CSV</button>`:""}</div>
   ${list.length?`<div class="tbl-wrap"><table><tr><th>อ้างอิง</th><th>ลูกค้า</th><th>รายละเอียด</th><th>ยอด (บาท)</th><th>สถานะ</th></tr>
   ${list.map(i=>`<tr><td class="num">${esc(i.id)}<small>${i.source==="staff"?"พนักงานบันทึก · ":i.source==="line"?"LINE · ":""}${new Date(i.createdAt).toLocaleString("th-TH",{dateStyle:"short",timeStyle:"short"})}</small></td>
     <td>${esc(i.name)}<small>${esc(i.phone)}${i.email?" · "+esc(i.email):""}</small></td>
     <td>${i.type==="inquiry"?`<span class="chip c-warn">${esc(i.kind||"ห้องประชุม")}</span> ${esc(i.guests)} คน · ${thDate(i.checkin)}`:`${esc(i.roomName)} × ${esc(i.qty||1)}<small>${thDate(i.checkin)} → ${thDate(i.checkout)} · ${i.nights} คืน · ${esc(i.guests)} คน</small>`}${i.note?`<small>“${esc(i.note)}”</small>`:""}</td>
     <td class="num">${i.total?baht(i.total):"–"}</td>
     <td><select data-status="${esc(i._doc)}|${esc(i.id)}" aria-label="สถานะ">${Object.entries(STATUS).map(([k,v])=>`<option value="${k}" ${i.status===k?"selected":""}>${v[0]}</option>`).join("")}</select> <button class="btn btn-plain btn-sm" data-copy="${esc(i._doc)}|${esc(i.id)}" title="คัดลอกไปส่งใน LINE">คัดลอก</button></td></tr>`).join("")}
   </table></div>`:`<div class="card"><p class="note">ยังไม่มีรายการ เมื่อลูกค้ากดจองหรือขอใบเสนอราคาจากหน้าเว็บ รายการจะขึ้นที่นี่</p></div>`}`;
  $("#fSel").value=f;$("#addBk").onclick=()=>{S.addBk=true;renderAdmin(true)};$("#fSel").onchange=e=>{S.filter=e.target.value;renderAdmin(true)};
  const cv=$("#csv"); if(cv)cv.onclick=()=>{const h=["ref","type","status","name","phone","email","room","qty","checkin","checkout","nights","guests","total","note","created"];
    const rows=items.map(i=>[i.id,i.type,i.status,i.name,i.phone,i.email,i.roomName,i.qty,i.checkin,i.checkout,i.nights,i.guests,i.total,i.note,i.createdAt].map(v=>`"${String(v??"").replace(/"/g,'""')}"`).join(","));
    downloads.save({filename:"thepnakorn-bookings.csv",data:"﻿"+[h.join(","),...rows].join("\n")}).catch(()=>{})};
}
async function setStatus(docId,itemId,status){
  const d=S.inboxDocs.find(x=>x.id===docId); if(!d)return;
  if(SERVER){try{await hotelAuth.setStatus(itemId,status);logAct(`เปลี่ยนสถานะ ${itemId} เป็น "${STATUS[status][0]}"`);toast("อัปเดตสถานะแล้ว")}catch(e){toast(e.message||"บันทึกไม่สำเร็จ")}return}
  try{await db.doc("inbox/"+docId).update({items:(d.items||[]).map(i=>i.id===itemId?{...i,status}:i)});logAct(`เปลี่ยนสถานะ ${itemId} เป็น "${STATUS[status][0]}"`);toast("อัปเดตสถานะแล้ว")}catch(e){toast("บันทึกไม่สำเร็จ ลองอีกครั้ง")}
}
function roomsTab(P,live){
  const list=rooms(),ed=S.editRoom;
  if(ed){const r=ed==="new"?{id:"",name:"",nameEn:"",price:1000,size:0,beds:"",maxGuests:2,units:0,desc:"",features:[],active:true,order:list.length+1,photo:"",photos:[]}:list.find(x=>x.id===ed);
    if(!r){S.editRoom=null;return roomsTab(P,live)}
    const ph=S.pendingPhoto.__room!==undefined?S.pendingPhoto.__room:(r.photo||"");
    const initGal=(r.photos||[]).filter(x=>/^[a-f0-9]{32}$/.test(x));
    P.innerHTML=`<div><h2>${ed==="new"?"เพิ่มประเภทห้อง":"แก้ไข "+esc(r.name)}</h2>${live}</div>
     <form class="card grid-form" id="roomForm" novalidate>
      <label class="f">ชื่อห้อง (ไทย)<input id="rName" value="${esc(r.name)}" required></label>
      <label class="f">ชื่อห้อง (อังกฤษ)<input id="rNameEn" value="${esc(r.nameEn)}"></label>
      <label class="f">ราคาต่อคืน (บาท)<input id="rPrice" type="number" min="0" step="1" value="${esc(r.price??0)}" required></label>
      <label class="f">พักได้สูงสุด (คน)<input id="rMax" type="number" min="1" step="1" value="${esc(r.maxGuests??2)}" required></label>
      <label class="f">ขนาด (ตร.ม., 0 = ไม่แสดง)<input id="rSize" type="number" min="0" step="1" value="${esc(r.size??0)}"></label>
      <label class="f">จำนวนห้องประเภทนี้ (0 = ไม่จำกัด)<input id="rUnits" type="number" min="0" step="1" value="${esc(r.units??0)}"></label>
      <label class="f full">เตียง<input id="rBeds" value="${esc(r.beds)}"></label>
      <label class="f full">คำอธิบาย<textarea id="rDesc">${esc(r.desc)}</textarea></label>
      <label class="f full">รูปเพิ่มเติม (รหัสรูปคั่นด้วยจุลภาค สูงสุด 10 รูป)<input id="rGallery" value="${esc(initGal.join(", "))}"></label>
      <div class="full" id="rGalPrev" style="display:flex;gap:8px;flex-wrap:wrap"></div>
      <label class="f full">จุดเด่นและสิ่งอำนวยความสะดวก (คั่นด้วยจุลภาค)<input id="rFeat" value="${esc((r.features||[]).join(", "))}"></label>
      <label class="f">ลำดับการแสดง<input id="rOrder" type="number" min="0" step="1" value="${esc(r.order??0)}"></label>
      <label class="switch" style="align-self:end"><input type="checkbox" id="rActive" ${r.active!==false?"checked":""}>เปิดให้จองบนหน้าเว็บ</label>
      <div class="full" style="display:flex;gap:14px;align-items:center;flex-wrap:wrap"><div class="thumb" style="width:160px;height:100px;${ph?`background-image:url('${photoUrl(ph)}')`:""}"></div>
       ${assets?`<label class="btn btn-plain btn-sm">อัปโหลดรูปห้องหลัก<input type="file" id="rPhoto" accept="image/*" hidden></label><label class="btn btn-plain btn-sm">เพิ่มรูปแกลเลอรี<input type="file" id="rPhotos" accept="image/*" multiple hidden></label>${ph?`<button type="button" class="btn btn-plain btn-sm" id="rNoPhoto">นำรูปหลักออก</button>`:""}`:`<span class="note">การอัปโหลดรูปใช้ได้เฉพาะผู้แก้ไข</span>`}</div>
      <p class="err full" id="rErr" role="alert" hidden></p>
      <div class="full toolbar"><button class="btn btn-gold" type="submit" id="rSaveBtn">บันทึก</button><button class="btn btn-plain" type="button" id="rCancel">ยกเลิก</button>
       ${ed!=="new"&&isOwner?`<span style="margin-left:auto"></span><button class="btn btn-plain btn-sm" type="button" id="rDel">ลบประเภทห้องนี้</button>`:""}</div>
     </form>`;
    const parseGalleryIds=v=>[...new Set(String(v||"").split(",").map(x=>x.trim()).filter(x=>/^[a-f0-9]{32}$/.test(x)))].slice(0,10);
    const renderGalPrev=()=>{
      const ids=parseGalleryIds($("#rGallery").value), box=$("#rGalPrev");
      if(!box)return;
      box.innerHTML=ids.map((gid,i)=>`<div style="position:relative;width:88px;height:58px;border-radius:6px;overflow:hidden;border:1px solid var(--line);background:var(--tint) center/cover;background-image:url('${photoUrl(gid)}')"><button type="button" data-rm-gal="${i}" aria-label="ลบรูปที่ ${i+1}" style="position:absolute;top:2px;right:2px;width:22px;height:22px;border:0;border-radius:50%;background:rgba(20,14,17,.78);color:#fff;font-size:13px;line-height:1;cursor:pointer">×</button></div>`).join("");
      box.querySelectorAll("[data-rm-gal]").forEach(btn=>btn.onclick=()=>{const arr=parseGalleryIds($("#rGallery").value).filter((_,idx)=>idx!==+btn.dataset.rmGal);$("#rGallery").value=arr.join(", ");S.formDirty=true;renderGalPrev()});
    };
    renderGalPrev();
    $("#roomForm").oninput=()=>{S.formDirty=true;if($("#rErr"))$("#rErr").hidden=true};
    $("#rGallery").addEventListener("input",renderGalPrev);
    $("#rCancel").onclick=()=>{S.editRoom=null;S.formDirty=false;delete S.pendingPhoto.__room;renderAdmin(true)};
    const up=$("#rPhoto"); if(up)up.onchange=async e=>{const file=e.target.files[0]; e.target.value=""; if(!file)return; toast("กำลังอัปโหลดรูปหลัก…");
      try{const a=await assets.upload(file);S.pendingPhoto.__room=a.id;S.formDirty=true;keepRoomForm();toast("อัปโหลดรูปหลักแล้ว กดบันทึกเพื่อยืนยัน")}catch(err){const m=err?.message||err?.code||"ไม่สามารถอัปโหลดได้";if($("#rErr")){$("#rErr").textContent="อัปโหลดรูปหลักไม่สำเร็จ: "+m;$("#rErr").hidden=false}toast("อัปโหลดไม่สำเร็จ: "+m)}};
    const multi=$("#rPhotos");if(multi)multi.onchange=async e=>{const files=Array.from(e.target.files||[]); e.target.value=""; if(!files.length)return;
      const ids=parseGalleryIds($("#rGallery").value); const roomLeft=10-ids.length;
      if(roomLeft<=0){toast("รูปแกลเลอรีครบ 10 รูปแล้ว");return}
      toast("กำลังอัปโหลดรูปแกลเลอรี…");
      try{for(const file of files.slice(0,roomLeft)){const a=await assets.upload(file);if(/^[a-f0-9]{32}$/.test(a.id)&&!ids.includes(a.id))ids.push(a.id)}$("#rGallery").value=ids.join(", ");S.formDirty=true;renderGalPrev();toast("เพิ่มรูปแกลเลอรีแล้ว กดบันทึกเพื่อยืนยัน")}catch(er){const m=er?.message||"อัปโหลดไม่สำเร็จ";if($("#rErr")){$("#rErr").textContent="อัปโหลดรูปเพิ่มเติมไม่สำเร็จ: "+m;$("#rErr").hidden=false}toast("อัปโหลดไม่สำเร็จ: "+m)}};
    const np=$("#rNoPhoto"); if(np)np.onclick=()=>{S.pendingPhoto.__room="";S.formDirty=true;keepRoomForm()};
    const del=$("#rDel"); if(del)del.onclick=async()=>{ if(del.dataset.armed){del.disabled=true;try{await db.doc("rooms/"+r.id).delete();if(Array.isArray(S.roomsDb))S.roomsDb=S.roomsDb.filter(x=>x.id!==r.id);logAct("ลบประเภทห้อง "+r.name);S.editRoom=null;S.formDirty=false;delete S.pendingPhoto.__room;toast("ลบประเภทห้องแล้ว");renderSite();renderAdmin(true)}catch(err){del.disabled=false;const m=err?.message||"ไม่สามารถลบได้";if($("#rErr")){$("#rErr").textContent="ลบไม่สำเร็จ: "+m;$("#rErr").hidden=false}toast("ลบไม่สำเร็จ: "+m)}}else{del.dataset.armed=1;del.textContent="กดอีกครั้งเพื่อยืนยันการลบ";del.className="btn btn-danger btn-sm"}};
    let savingRoom=false;
    $("#roomForm").onsubmit=async e=>{e.preventDefault();
      if(savingRoom)return;
      const errEl=$("#rErr"), saveBtn=$("#rSaveBtn");
      const showErr=msg=>{if(errEl){errEl.textContent=msg;errEl.hidden=false}toast(msg)};
      if(errEl)errEl.hidden=true;
      const name=$("#rName").value.trim(), nameEn=$("#rNameEn").value.trim();
      if(!name){showErr("กรุณากรอกชื่อห้อง (ไทย)");$("#rName").focus();return}
      const parseNum=(sel,min,label,defVal)=>{
        const raw=$(sel).value.trim();
        if(raw===""){if(defVal!==undefined)return defVal;throw new Error("กรุณากรอก"+label)}
        const v=Number(raw);
        if(!Number.isFinite(v)||v<min)throw new Error(`${label}ต้องเป็นตัวเลขตั้งแต่ ${min} ขึ้นไป`);
        return Math.round(v);
      };
      let price,maxGuests,size,units,order;
      try{
        price=parseNum("#rPrice",0,"ราคาต่อคืน");
        maxGuests=parseNum("#rMax",1,"จำนวนผู้เข้าพักสูงสุด",2);
        size=parseNum("#rSize",0,"ขนาดห้อง",0);
        units=parseNum("#rUnits",0,"จำนวนห้องประเภทนี้",0);
        order=parseNum("#rOrder",0,"ลำดับการแสดง",0);
      }catch(ve){showErr(ve.message);return}
      const rawGallery=$("#rGallery").value.split(",").map(x=>x.trim()).filter(Boolean);
      const invalidGal=rawGallery.filter(x=>!/^[a-f0-9]{32}$/.test(x));
      if(invalidGal.length){showErr("รหัสรูปแกลเลอรีไม่ถูกต้อง: "+invalidGal[0]);return}
      const photos=parseGalleryIds($("#rGallery").value);
      const photo=S.pendingPhoto.__room!==undefined?S.pendingPhoto.__room:(r.photo||"");
      const id=r.id||((nameEn.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"room")+"-"+Date.now().toString(36).slice(-4));
      if(!/^[A-Za-z0-9_\-.~:@+]{1,200}$/.test(id)){showErr("รหัสประเภทห้องไม่ถูกต้อง");return}
      if(!db){showErr("ยังไม่เชื่อมต่อฐานข้อมูล กรุณารีเฟรชหน้าเว็บ");return}
      const body={
        name, nameEn, price, maxGuests, size, units,
        beds:$("#rBeds").value.trim(),
        desc:$("#rDesc").value.trim(),
        ...(r.descEn?{descEn:r.descEn}:{}),
        features:$("#rFeat").value.split(",").map(s=>s.trim()).filter(Boolean),
        order,
        active:$("#rActive").checked,
        photo,
        photos,
      };
      savingRoom=true;
      const origLabel=saveBtn.textContent;
      saveBtn.disabled=true; saveBtn.textContent="กำลังบันทึก…";
      try{
        await db.doc("rooms/"+id).set(body);
        if(Array.isArray(S.roomsDb)){
          const idx=S.roomsDb.findIndex(x=>x.id===id);
          if(idx>=0)S.roomsDb[idx]={id,...body}; else S.roomsDb.push({id,...body});
        }else{
          S.roomsDb=rooms().filter(x=>x.id!==id).concat([{id,...body}]);
        }
        S.editRoom=null; S.formDirty=false; delete S.pendingPhoto.__room;
        toast("บันทึกสำเร็จ");
        renderSite(); renderAdmin(true);
        Promise.resolve(logAct(`บันทึกห้อง ${body.name} ราคา ${baht(body.price)} บาท${body.photo!==(r.photo||"")?" (เปลี่ยนรูป)":""}`)).catch(()=>{});
      }catch(err){
        console.error("saveRoom failed:",err);
        const detail=err&&err.message?err.message:"ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้ กรุณาลองใหม่อีกครั้ง";
        showErr("บันทึกไม่สำเร็จ: "+detail);
      }finally{
        savingRoom=false;
        if(saveBtn&&document.body.contains(saveBtn)){saveBtn.disabled=false;saveBtn.textContent=origLabel}
      }
    };
    return;
  }
  P.innerHTML=`<div><h2>ห้องพักและราคา</h2>${live}</div>
   ${S.contentLive?"":`<div class="hint">บันทึกข้อมูลเริ่มต้นลงฐานข้อมูลก่อน (แท็บภาพรวม) จึงจะแก้ไขห้องพักได้</div>`}
   <div class="toolbar"><button class="btn btn-gold btn-sm" id="addRoom" ${S.contentLive?"":"disabled"}>+ เพิ่มประเภทห้อง</button></div>
   <div class="items">${list.map(r=>`<div class="item"><div class="thumb" style="${r.photo?`background-image:url('${photoUrl(r.photo)}')`:""}"></div>
    <div class="meta"><b>${esc(r.name)} ${r.active===false?`<span class="chip c-bad">ปิดการจอง</span>`:""}</b><small>${esc(r.nameEn)} · พักได้ ${esc(r.maxGuests)} คน${r.units?" · "+esc(r.units)+" ห้อง":""}</small></div>
    <b class="num">฿${baht(r.price)}</b><button class="btn btn-plain btn-sm" data-edit-room="${esc(r.id)}" ${S.contentLive?"":"disabled"}>แก้ไข</button></div>`).join("")}</div>
   <p class="note">ราคาเริ่มต้นในระบบเป็นราคาประมาณการ กรุณาแก้เป็นราคาจริงของโรงแรม</p>
   <div class="card"><h3>ราคาช่วงเทศกาลและงานแข่ง</h3><p class="note">ปรับราคาทุกห้องเป็นเปอร์เซ็นต์ในช่วงวันที่กำหนด เช่น MotoGP +40% ระบบจะคิดราคารายคืนให้อัตโนมัติทั้งหน้าเว็บและหลังบ้าน</p>
    ${(C().seasons||[]).length?`<div class="list">${C().seasons.map((x,i)=>`<div><span>${esc(x.name)}<small class="note" style="display:block">${thDate(x.from)} – ${thDate(x.to)}</small></span><span><b class="num">${x.pct>0?"+":""}${esc(x.pct)}%</b> <button class="btn btn-plain btn-sm" data-del-season="${i}">ลบ</button></span></div>`).join("")}</div>`:`<p class="note">ยังไม่มีช่วงราคาพิเศษ</p>`}
    <form id="seasonForm" class="grid-form"><label class="f full">ชื่อช่วง<input id="sName" required placeholder="เช่น MotoGP Thailand"></label><label class="f">เริ่มวันที่<input type="date" id="sFrom" required></label><label class="f">ถึงวันที่ (คืนสุดท้าย)<input type="date" id="sTo" required></label><label class="f">ปรับราคา (%)<input type="number" id="sPct" value="30" required></label><div style="align-self:end"><button class="btn btn-gold btn-sm" ${S.contentLive?"":"disabled"}>เพิ่มช่วงราคา</button></div></form></div>`;
  $("#addRoom").onclick=()=>{S.editRoom="new";renderAdmin(true)};
  $("#seasonForm").oninput=()=>S.formDirty=true;
  $("#seasonForm").onsubmit=async e=>{e.preventDefault();const x={name:$("#sName").value.trim(),from:$("#sFrom").value,to:$("#sTo").value,pct:+$("#sPct").value||0};
    if(x.to<x.from){toast("วันสิ้นสุดต้องไม่ก่อนวันเริ่ม");return}
    try{await db.doc("site/content").update({seasons:[...(C().seasons||[]),x].sort((a,b)=>a.from.localeCompare(b.from))});S.formDirty=false;logAct(`เพิ่มราคาช่วง ${x.name} ${x.pct>0?"+":""}${x.pct}%`);toast("เพิ่มช่วงราคาแล้ว");renderAdmin(true)}catch(err){toast("บันทึกไม่สำเร็จ: "+(err?.message||""))}};
  P.querySelectorAll("[data-del-season]").forEach(b=>b.onclick=async()=>{const arr=(C().seasons||[]).filter((_,i)=>i!==+b.dataset.delSeason);try{await db.doc("site/content").update({seasons:arr});logAct("ลบช่วงราคาพิเศษ");toast("ลบแล้ว")}catch(err){toast("ลบไม่สำเร็จ: "+(err?.message||""))}});
}
function keepRoomForm(){ // re-render the room form without losing typed values
  const ids=["rName","rNameEn","rPrice","rMax","rSize","rUnits","rBeds","rDesc","rFeat","rOrder","rGallery"],v={};ids.forEach(i=>v[i]=$("#"+i).value);const act=$("#rActive").checked;
  renderAdmin(true);ids.forEach(i=>{if($("#"+i))$("#"+i).value=v[i]});if($("#rActive"))$("#rActive").checked=act;
  if($("#rGallery"))$("#rGallery").dispatchEvent(new Event("input"));
}
const CFIELDS=[["name","ชื่อโรงแรม (ไทย)"],["nameEn","ชื่อโรงแรม (อังกฤษ)"],["stars","ระดับดาว"],["roomCount","จำนวนห้องทั้งหมด"],["tagline","คำโปรยหน้าแรก","full"],["taglineEn","คำโปรยภาษาอังกฤษ","full"],["about","แนะนำโรงแรม","full","ta"],["aboutEn","แนะนำโรงแรมภาษาอังกฤษ","full","ta"],["address","ที่อยู่","full"],["phone","เบอร์โทร"],["line","LINE OA (เช่น @thepnakorn)"],["email","อีเมล"],["facebook","Facebook"],["mapUrl","ลิงก์ Google Maps","full"],["checkin","เวลาเช็คอิน"],["checkout","เวลาเช็คเอาท์"],["breakfast","อาหารเช้า","full"],["meetingEyebrow","ห้องประชุม: หัวข้อเล็ก"],["meetingPhone","เบอร์ฝ่ายจัดเลี้ยง"],["meetingTitle","ห้องประชุม: หัวข้อ (Enter เพื่อขึ้นบรรทัดใหม่)","full","ta"],["meeting","ห้องประชุม: คำอธิบาย","full","ta"],["meetingEn","คำอธิบายห้องประชุมภาษาอังกฤษ","full","ta"],["diningEyebrow","ห้องอาหาร: หัวข้อเล็ก","full"],["diningTitle","ห้องอาหาร: หัวข้อ (Enter เพื่อขึ้นบรรทัดใหม่)","full","ta"],["diningText","ห้องอาหาร: คำอธิบาย","full","ta"],["diningTextEn","คำอธิบายห้องอาหารภาษาอังกฤษ","full","ta"],["rating","คะแนนรีวิว"],["ratingCount","จำนวนรีวิว"],["ratingSource","แหล่งรีวิว"]];
function contentTab(P,live){
  const c=C();
  P.innerHTML=`<div><h2>ข้อมูลโรงแรม</h2>${live}</div>
   <form class="card grid-form" id="cForm">
    ${CFIELDS.map(([k,l,w,t])=>`<label class="f ${w||""}">${l}${t?`<textarea id="c_${k}">${esc(c[k])}</textarea>`:`<input id="c_${k}" value="${esc(c[k])}">`}</label>`).join("")}
    <label class="f full">สิ่งอำนวยความสะดวก (บรรทัดละ 1 รายการ)<textarea id="c_facilities" rows="8">${esc((c.facilities||[]).join("\n"))}</textarea></label>
    <label class="f full">ห้องอาหาร: เมนูและร้านแนะนำ (บรรทัดละ 1 รายการ: ชื่อ | รายละเอียด | ป้าย)<textarea id="c_dishes" rows="4">${esc((c.dishes||[]).map(v=>[v.name,v.detail,v.tag].join(" | ")).join("\n"))}</textarea></label>
    <label class="f full">ห้องประชุมและบริการ (บรรทัดละ 1 รายการ: ชื่อ | รายละเอียด | ความจุ)<textarea id="c_venues" rows="4">${esc((c.venues||[]).map(v=>[v.name,v.detail,v.cap].join(" | ")).join("\n"))}</textarea></label>
    <label class="f full">สถานที่ใกล้เคียง (ชื่อ | ระยะทาง | เวลาเดินทาง)<textarea id="c_nearby" rows="7">${esc((c.nearby||[]).map(n=>[n.name,n.dist,n.time].join(" | ")).join("\n"))}</textarea></label>
    <label class="f full">นโยบายการเข้าพัก (บรรทัดละ 1 ข้อ)<textarea id="c_policies" rows="6">${esc((c.policies||[]).join("\n"))}</textarea></label>
    <div class="full" style="display:flex;gap:14px;align-items:center;flex-wrap:wrap"><div class="thumb" style="width:200px;height:110px;${(S.pendingPhoto.__hero??c.heroPhoto)?`background-image:url('${photoUrl(S.pendingPhoto.__hero??c.heroPhoto)}')`:""}"></div>
     ${assets?`<label class="btn btn-plain btn-sm">อัปโหลดรูปหน้าแรก<input type="file" id="cHero" accept="image/*" hidden></label>`:""}</div>
    <div class="full" style="display:flex;gap:14px;align-items:center;flex-wrap:wrap"><div class="thumb" id="mtgThumb" style="width:200px;height:110px;${(S.pendingPhoto.__mtg??c.meetingPhoto)?`background-image:url('${photoUrl(S.pendingPhoto.__mtg??c.meetingPhoto)}')`:""}"></div>
     ${assets?`<label class="btn btn-plain btn-sm">อัปโหลดรูปห้องจัดเลี้ยง<input type="file" id="cMtg" accept="image/*" hidden></label>`:""}</div>
    <div class="full" style="display:flex;gap:14px;align-items:center;flex-wrap:wrap"><div class="thumb" id="dineThumb" style="width:200px;height:110px;${(S.pendingPhoto.__dine??c.diningPhoto)?`background-image:url('${photoUrl(S.pendingPhoto.__dine??c.diningPhoto)}')`:""}"></div>
     ${assets?`<label class="btn btn-plain btn-sm">อัปโหลดรูปห้องอาหาร<input type="file" id="cDine" accept="image/*" hidden></label>`:""}</div>
    <div class="full toolbar"><button class="btn btn-gold" type="submit" ${S.contentLive||db?"":"disabled"}>บันทึกข้อมูลโรงแรม</button><span class="note">หน้าเว็บอัปเดตทันทีหลังบันทึก</span></div>
   </form>`;
  $("#cForm").oninput=()=>S.formDirty=true;
  const dn=$("#cDine"); if(dn)dn.onchange=async e=>{const file=e.target.files[0];if(!file)return;toast("กำลังอัปโหลด…");
    try{const a=await assets.upload(file);S.pendingPhoto.__dine=a.id;$("#dineThumb").style.backgroundImage=`url('${photoUrl(a.id)}')`;S.formDirty=true;toast("อัปโหลดแล้ว กดบันทึกเพื่อใช้รูปนี้")}catch(err){toast("อัปโหลดไม่สำเร็จ")}};
  const mt=$("#cMtg"); if(mt)mt.onchange=async e=>{const file=e.target.files[0];if(!file)return;toast("กำลังอัปโหลด…");
    try{const a=await assets.upload(file);S.pendingPhoto.__mtg=a.id;$("#mtgThumb").style.backgroundImage=`url('${photoUrl(a.id)}')`;S.formDirty=true;toast("อัปโหลดแล้ว กดบันทึกเพื่อใช้รูปนี้")}catch(err){toast("อัปโหลดไม่สำเร็จ")}};
  const h=$("#cHero"); if(h)h.onchange=async e=>{const file=e.target.files[0];if(!file)return;toast("กำลังอัปโหลด…");
    try{const a=await assets.upload(file);S.pendingPhoto.__hero=a.id;$(".pane .thumb").style.backgroundImage=`url('${photoUrl(a.id)}')`;S.formDirty=true;toast("อัปโหลดแล้ว กดบันทึกเพื่อใช้รูปนี้")}catch(err){toast("อัปโหลดไม่สำเร็จ")}};
  $("#cForm").onsubmit=async e=>{e.preventDefault();
    const b={...C()};CFIELDS.forEach(([k])=>b[k]=$("#c_"+k).value.trim());
    b.roomCount=+b.roomCount||0;
    b.facilities=lines($("#c_facilities").value);
    b.dishes=lines($("#c_dishes").value).map(l=>{const [name,detail,tag]=l.split("|").map(x=>x.trim());return {name,detail:detail||"",tag:tag||""}});
    if(S.pendingPhoto.__dine!==undefined)b.diningPhoto=S.pendingPhoto.__dine;
    b.nearby=lines($("#c_nearby").value).map(l=>{const [name,dist,time]=l.split("|").map(s=>s.trim());return {name,dist:dist||"",time:time||""}});
    b.policies=lines($("#c_policies").value);
    if(S.pendingPhoto.__hero!==undefined)b.heroPhoto=S.pendingPhoto.__hero;
    if(S.pendingPhoto.__mtg!==undefined)b.meetingPhoto=S.pendingPhoto.__mtg;
    b.venues=lines($("#c_venues").value).map(l=>{const [name,detail,cap]=l.split("|").map(x=>x.trim());return {name,detail:detail||"",cap:cap||""}});
    try{await db.doc("site/content").set(b);S.formDirty=false;delete S.pendingPhoto.__hero;delete S.pendingPhoto.__mtg;delete S.pendingPhoto.__dine;logAct("แก้ไขข้อมูลโรงแรม");toast("บันทึกข้อมูลโรงแรมแล้ว")}catch(err){toast("บันทึกไม่สำเร็จ")}};
}
function offersTab(P,live){
  const list=offers(),ed=S.editOffer;
  if(ed){const o=ed==="new"?{title:"",detail:"",price:"",until:"",active:true}:list.find(x=>x.id===ed)||{};
    P.innerHTML=`<div><h2>${ed==="new"?"เพิ่มโปรโมชั่น":"แก้ไขโปรโมชั่น"}</h2>${live}</div>
     <form class="card grid-form" id="oForm">
      <label class="f full">ชื่อโปรโมชั่น<input id="oTitle" value="${esc(o.title)}" required></label>
      <label class="f full">รายละเอียด<textarea id="oDetail">${esc(o.detail)}</textarea></label>
      <label class="f">ราคา / ป้ายราคา<input id="oPrice" value="${esc(o.price)}" placeholder="เช่น 2,490 บาท/คืน"></label>
      <label class="f">ใช้ได้ถึงวันที่<input type="date" id="oUntil" value="${esc(o.until)}"></label>
      <label class="switch full"><input type="checkbox" id="oActive" ${o.active?"checked":""}>แสดงบนหน้าเว็บ</label>
      <div class="full toolbar"><button class="btn btn-gold" type="submit">บันทึก</button><button class="btn btn-plain" type="button" id="oCancel">ยกเลิก</button>
      ${ed!=="new"?`<span style="margin-left:auto"></span><button class="btn btn-plain btn-sm" type="button" id="oDel">ลบโปรโมชั่น</button>`:""}</div></form>`;
    $("#oCancel").onclick=()=>{S.editOffer=null;renderAdmin(true)};
    const del=$("#oDel"); if(del)del.onclick=async()=>{if(del.dataset.armed){await db.doc("offers/"+ed).delete();logAct("ลบโปรโมชั่น");S.editOffer=null;toast("ลบแล้ว");renderAdmin(true)}else{del.dataset.armed=1;del.textContent="กดอีกครั้งเพื่อยืนยันการลบ";del.className="btn btn-danger btn-sm"}};
    $("#oForm").onsubmit=async e=>{e.preventDefault();const id=ed==="new"?"offer-"+Date.now().toString(36):ed;
      try{await db.doc("offers/"+id).set({title:$("#oTitle").value.trim(),detail:$("#oDetail").value.trim(),price:$("#oPrice").value.trim(),until:$("#oUntil").value,active:$("#oActive").checked});logAct("บันทึกโปรโมชั่น "+$("#oTitle").value.trim());S.editOffer=null;toast("บันทึกโปรโมชั่นแล้ว");renderAdmin(true)}catch(err){toast("บันทึกไม่สำเร็จ")}};
    return;
  }
  P.innerHTML=`<div><h2>โปรโมชั่น</h2>${live}</div>
   <div class="toolbar"><button class="btn btn-gold btn-sm" id="addOffer" ${S.contentLive?"":"disabled"}>+ เพิ่มโปรโมชั่น</button></div>
   ${list.length?`<div class="items">${list.map(o=>`<div class="item"><div class="meta"><b>${esc(o.title)} ${o.active?`<span class="chip c-ok">แสดงอยู่</span>`:`<span class="chip c-new">ซ่อน</span>`}</b><small>${esc(o.price)}${o.until?" · ถึง "+thDate(o.until):""}</small></div><button class="btn btn-plain btn-sm" data-edit-offer="${esc(o.id)}">แก้ไข</button></div>`).join("")}</div>`:`<div class="card"><p class="note">ยังไม่มีโปรโมชั่น ส่วนโปรโมชั่นบนหน้าแรกจะแสดงเมื่อมีอย่างน้อย 1 รายการที่เปิดแสดง</p></div>`}`;
  $("#addOffer").onclick=()=>{S.editOffer="new";renderAdmin(true)};
}
function apiTab(P,live){
  const g=S.integ||{},c=C();
  const sample={event:"booking.created",hotel:c.nameEn,data:{id:"TPN-8K2Q1A",roomId:"standard",roomName:"ห้องสแตนดาร์ด",checkin:"2026-11-14",checkout:"2026-11-16",nights:2,qty:1,guests:2,name:"ชื่อลูกค้า",phone:"08x-xxx-xxxx",total:1800,status:"new"}};
  P.innerHTML=`<div><h2>เชื่อมต่อ API</h2>${live}</div>
   <p class="note" style="max-width:70ch">เก็บค่าตั้งค่าที่ไม่เป็นความลับไว้ที่นี่ (ID, public key, URL) ส่วน secret key และ access token ต้องเก็บไว้บนเซิร์ฟเวอร์ตอนติดตั้งจริงเท่านั้น ห้ามใส่ในหน้านี้</p>
   ${SERVER?`<div class="card" id="srvCard"><h3>สถานะบนเซิร์ฟเวอร์</h3><p class="note">กำลังตรวจสอบ…</p></div>`:""}
   <div class="integ">
    <form class="card" id="ppForm"><header><div><h3>พร้อมเพย์ QR</h3></div><span class="chip ${S.payment.promptpay?"c-ok":"c-new"}">${S.payment.promptpay?"ใช้งานอยู่":"ยังไม่ตั้งค่า"}</span></header>
     <p>สร้าง QR รับมัดจำอัตโนมัติหลังลูกค้าส่งคำขอจอง ทำงานในหน้าเว็บได้ทันที ไม่ต้องใช้เซิร์ฟเวอร์</p>
     <label class="f">เบอร์มือถือหรือเลขผู้เสียภาษีที่ผูกพร้อมเพย์<input id="ppId" value="${esc(S.payment.promptpay)}" inputmode="numeric"></label>
     <label class="f">มัดจำ (% ของยอดรวม)<input id="ppPct" type="number" min="0" max="100" value="${esc(S.payment.depositPct)}"></label>
     <button class="btn btn-gold btn-sm" type="submit">บันทึก</button></form>
    ${INTEG.map(x=>{const v=g[x.key]||{};return `<form class="card" data-integ="${x.key}"><header><h3>${esc(x.name)}</h3><label class="switch"><input type="checkbox" name="enabled" ${v.enabled?"checked":""}>เปิดใช้</label></header>
      <p>${esc(x.desc)}</p>${x.fields.map(([k,l])=>`<label class="f">${esc(l)}<input name="${k}" value="${esc(v[k])}"></label>`).join("")}
      <div class="toolbar"><button class="btn btn-plain btn-sm" type="submit">บันทึก</button>${v.enabled?`<span class="chip c-warn">ต้องติดตั้งบนเซิร์ฟเวอร์</span>`:""}</div></form>`}).join("")}
   </div>
   <div class="card"><h3>ข้อมูลที่ระบบส่งออก (Webhook payload)</h3><p class="note">รูปแบบข้อมูลที่จะส่งไปยัง LINE / Webhook / Channel Manager เมื่อมีการจองใหม่</p><pre class="code">${esc(JSON.stringify(sample,null,2))}</pre></div>
   <div class="card"><h3>สำรองและย้ายข้อมูล</h3><p class="note">ส่งออกข้อมูลโรงแรม ห้องพัก และโปรโมชั่นเป็น JSON เพื่อนำไปใช้กับเว็บจริงหรือระบบอื่น</p>
    <div class="toolbar">${downloads?`<button class="btn btn-plain btn-sm" id="expJson">ดาวน์โหลด JSON</button>`:""}<button class="btn btn-plain btn-sm" id="copyJson">คัดลอก JSON</button></div></div>`;
  P.oninput=()=>S.formDirty=true;
  if(SERVER)hotelAuth.integrationStatus().then(st=>{const box=$("#srvCard");if(!box)return;const ok=v=>v?`<span class="chip c-ok">พร้อม</span>`:`<span class="chip c-bad">ยังไม่ตั้งค่า</span>`;
    box.innerHTML=`<h3>สถานะบนเซิร์ฟเวอร์</h3><div class="list">
     <div><span>LINE Channel access token</span><span>${ok(st.line.token)}</span></div>
     <div><span>LINE Channel secret</span><span>${ok(st.line.secret)}</span></div>
     <div><span>กลุ่ม LINE ที่จะแจ้งเตือน</span><span>${st.line.groupId?`<span class="chip c-ok">เชื่อมแล้ว</span>`:`<span class="chip c-warn">เชิญบอทเข้ากลุ่ม แล้วพิมพ์ 1 ข้อความ</span>`}</span></div>
     <div><span>Omise secret key</span><span>${ok(st.omise.secret)}${st.omise.mode?` <span class="chip c-new">${st.omise.mode==="test"?"โหมดทดสอบ":"ใช้งานจริง"}</span>`:""}</span></div></div>
     <p class="note">Webhook URL สำหรับ LINE Developers Console:</p><pre class="code">${esc(st.webhookUrls.line)}</pre>
     <p class="note">Webhook URL สำหรับ Omise Dashboard:</p><pre class="code">${esc(st.webhookUrls.omise)}</pre>
     <div class="toolbar"><button class="btn btn-plain btn-sm" type="button" id="testLine">ส่งข้อความทดสอบเข้า LINE</button></div>`;
    $("#testLine").onclick=async()=>{try{await hotelAuth.testLine();toast("ส่งข้อความทดสอบแล้ว")}catch(e){toast(e.message)}}}).catch(()=>{});
  $("#ppForm").onsubmit=async e=>{e.preventDefault();const id=$("#ppId").value.replace(/\D/g,"");
    if(id&&!ppPayload(id,1)){toast("เลขพร้อมเพย์ต้องเป็นเบอร์มือถือ 10 หลัก หรือเลข 13 หลัก");return}
    try{await db.doc("payment/config").set({promptpay:id,depositPct:+$("#ppPct").value||0});S.formDirty=false;logAct("ตั้งค่าพร้อมเพย์");toast("บันทึกพร้อมเพย์แล้ว")}catch(err){toast("บันทึกไม่สำเร็จ")}};
  P.querySelectorAll("form[data-integ]").forEach(f=>f.onsubmit=async e=>{e.preventDefault();const k=f.dataset.integ,v={enabled:f.enabled.checked};
    INTEG.find(x=>x.key===k).fields.forEach(([n])=>v[n]=f[n].value.trim());
    if(Object.values(v).some(x=>typeof x==="string"&&/^(sk|skey)_|secret/i.test(x))){toast("ห้ามใส่ secret key ในหน้านี้");return}
    try{await db.doc("settings/integrations").set({...S.integ,[k]:v});S.formDirty=false;logAct("ตั้งค่า "+INTEG.find(x=>x.key===k).name);toast("บันทึกการตั้งค่า "+INTEG.find(x=>x.key===k).name+" แล้ว")}catch(err){toast("บันทึกไม่สำเร็จ")}});
  const dump=()=>JSON.stringify({content:C(),rooms:rooms(),offers:offers()},null,2);
  const ex=$("#expJson"); if(ex)ex.onclick=()=>downloads.save({filename:"thepnakorn-data.json",data:dump()}).catch(()=>{});
  $("#copyJson").onclick=e=>copyText(dump(),e.target);
}
function manualForm(P,live){
  const rs=rooms().filter(r=>r.active!==false),t=iso(new Date());
  P.innerHTML=`<div><h2>เพิ่มการจอง</h2>${live}</div>
   <form class="card grid-form" id="mForm">
    <label class="f full">ประเภทห้อง<select id="mRoom">${rs.map(r=>`<option value="${esc(r.id)}">${esc(r.name)} · ฿${baht(r.price)}/คืน</option>`).join("")}</select></label>
    <label class="f">เช็คอิน<input type="date" id="mIn" value="${t}" required></label>
    <label class="f">เช็คเอาท์<input type="date" id="mOut" value="${addDays(t,1)}" required></label>
    <label class="f">จำนวนห้อง<input type="number" id="mQty" min="1" value="1"></label>
    <label class="f">ผู้เข้าพัก<input type="number" id="mGuests" min="1" value="2"></label>
    <label class="f">ชื่อลูกค้า<input id="mName" required></label>
    <label class="f">เบอร์โทร<input id="mPhone" inputmode="tel"></label>
    <label class="f">สถานะ<select id="mStatus">${Object.entries(STATUS).filter(([k])=>k!=="cancelled").map(([k,v])=>`<option value="${k}" ${k==="confirmed"?"selected":""}>${v[0]}</option>`).join("")}</select></label>
    <label class="f">ยอดรวม (บาท)<input type="number" id="mTotal" min="0"></label>
    <label class="f full">หมายเหตุ<textarea id="mNote" placeholder="เช่น จองทางโทรศัพท์ / Walk-in / กรุ๊ปทัวร์"></textarea></label>
    <p class="full note" id="mInfo"></p>
    <div class="full toolbar"><button class="btn btn-gold" type="submit">บันทึกการจอง</button><button class="btn btn-plain" type="button" id="mCancel">ยกเลิก</button></div>
   </form>`;
  let touched=false;
  const calc=()=>{const r=rs.find(x=>x.id===$("#mRoom").value)||{};const a=$("#mIn").value,b=$("#mOut").value,n=a&&b?nightsOf(a,b):0,q=+$("#mQty").value||1;
    if(!touched)$("#mTotal").value=n>0?stayTotal(r,a,b)*q:0;
    const left=r.units?r.units-maxBooked(r.id,a,b):null;
    $("#mInfo").textContent=n>0?`${n} คืน`+(left!==null?` · ห้องประเภทนี้ว่างช่วงนี้ ${Math.max(0,left)} ห้อง`:` · ยังไม่ได้ระบุจำนวนห้องของประเภทนี้ ระบบจึงเช็คห้องว่างไม่ได้`):"วันเช็คเอาท์ต้องอยู่หลังวันเช็คอิน"};
  $("#mForm").oninput=e=>{S.formDirty=true;if(e.target.id==="mTotal")touched=true;calc()};calc();
  $("#mCancel").onclick=()=>{S.addBk=false;S.formDirty=false;renderAdmin(true)};
  $("#mForm").onsubmit=async e=>{e.preventDefault();
    const r=rs.find(x=>x.id===$("#mRoom").value),a=$("#mIn").value,b=$("#mOut").value,n=nightsOf(a,b),q=+$("#mQty").value||1;
    if(!r){toast("ยังไม่มีประเภทห้องที่เปิดจอง");return}
    if(!(n>0)||n>60){toast("ตรวจสอบวันเช็คอินและเช็คเอาท์อีกครั้ง");return}
    if(isFull(r,a,b,q)){toast("ห้องประเภทนี้ไม่พอในช่วงวันที่เลือก");return}
    if(!uid){toast("ไม่พบบัญชีผู้ใช้ จึงบันทึกไม่ได้");return}
    const item={id:newRef(),type:"booking",source:"staff",roomId:r.id,roomName:r.name,price:r.price,checkin:a,checkout:b,nights:n,qty:q,guests:+$("#mGuests").value||1,
      name:$("#mName").value.trim(),phone:$("#mPhone").value.trim(),email:"",note:$("#mNote").value.trim(),total:+$("#mTotal").value||0,status:$("#mStatus").value,createdAt:new Date().toISOString()};
    try{if(SERVER){const r=await hotelAuth.book({...item,source:"staff"});item.id=r.item.id}
      else{const ref=db.doc("inbox/"+uid);const sn=await ref.get();const items=(sn.exists&&sn.data().items)||[];
      await ref.set({items:[...items,item],updatedAt:item.createdAt})}S.addBk=false;S.formDirty=false;logAct("บันทึกการจอง "+item.id+" ("+item.name+")");toast("บันทึกการจอง "+item.id+" แล้ว");renderAdmin(true)}catch(err){toast(err.message||"บันทึกไม่สำเร็จ")}};
}
function calendarTab(P,live,items){
  const start=S.calStart||iso(new Date()),days=[...Array(14)].map((_,i)=>addDays(start,i)),m=bookedMap(items),rs=rooms();
  P.innerHTML=`<div><h2>ห้องว่าง</h2>${live}</div>
   <div class="toolbar"><button class="btn btn-plain btn-sm" id="calPrev">← 14 วันก่อน</button><input type="date" id="calStart" value="${start}" aria-label="เริ่มวันที่"><button class="btn btn-plain btn-sm" id="calNext">14 วันถัดไป →</button><button class="btn btn-plain btn-sm" id="calToday">วันนี้</button></div>
   ${rs.some(r=>r.units>0)?"":`<div class="hint">ใส่ "จำนวนห้องประเภทนี้" ในแท็บห้องพักและราคา เพื่อให้ระบบคำนวณห้องว่างและกันการจองเกินอัตโนมัติ</div>`}
   <div class="tbl-wrap"><table class="cal"><tr><th>ประเภทห้อง</th>${days.map(d=>{const dt=new Date(d+"T00:00:00");return `<th class="${[0,6].includes(dt.getDay())?"we":""}">${dt.toLocaleDateString("th-TH",{weekday:"short"})}<br><span class="num">${dt.getDate()}</span></th>`}).join("")}</tr>
   ${rs.map(r=>`<tr><td>${esc(r.name)}<small>${r.units?r.units+" ห้อง":"ยังไม่ระบุจำนวน"}</small></td>${days.map(d=>{const b=(m[d]&&m[d][r.id])||0,left=r.units?r.units-b:null;
     const cls=left===null?(b?"c-new":""):left<=0?"c-bad":left<=Math.ceil(r.units*.2)?"c-warn":"c-ok";return `<td class="cell ${cls}" title="จองแล้ว ${b} ห้อง">${left===null?(b||"·"):Math.max(0,left)}</td>`}).join("")}</tr>`).join("")}
   <tr class="season"><td>ราคาพิเศษ</td>${days.map(d=>{const x=seasonFor(d);return `<td class="cell" title="${x?esc(x.name):""}">${x?(x.pct>0?"+":"")+esc(x.pct)+"%":""}</td>`}).join("")}</tr>
   </table></div>
   <p class="note">ตัวเลขในช่องคือจำนวนห้องที่ยังว่าง สีแดงคือเต็ม สีส้มคือเหลือน้อย ถ้ายังไม่ระบุจำนวนห้องจะแสดงจำนวนที่ถูกจองแทน นับรวมคำขอใหม่ที่ยังไม่ยืนยันด้วยเพื่อกันการจองซ้อน</p>`;
  $("#calPrev").onclick=()=>{S.calStart=addDays(start,-14);renderAdmin(true)};
  $("#calNext").onclick=()=>{S.calStart=addDays(start,14);renderAdmin(true)};
  $("#calToday").onclick=()=>{S.calStart=null;renderAdmin(true)};
  $("#calStart").onchange=e=>{S.calStart=e.target.value||null;renderAdmin(true)};
}
function reportsTab(P,live,items){
  const mo=S.month||iso(new Date()).slice(0,7),[y,mm]=mo.split("-").map(Number),dim=new Date(y,mm,0).getDate();
  const first=mo+"-01",after=addDays(mo+"-"+String(dim).padStart(2,"0"),1);
  const bk=items.filter(i=>i.type==="booking"),act=bk.filter(i=>CONF_ST.includes(i.status)&&i.checkin&&i.checkout&&nightsOf(i.checkin,i.checkout)<=60);
  const rs=rooms(),per={};rs.forEach(r=>per[r.id]={name:r.name,nights:0,rev:0,units:+r.units||0});
  const daily=Array(dim).fill(0);let nights=0,rev=0;
  act.forEach(i=>{const q=+i.qty||1,pn=(+i.total||0)/Math.max(1,(+i.nights||1)*q);
    for(let d=i.checkin;d<i.checkout;d=addDays(d,1)){if(d>=first&&d<after){nights+=q;rev+=pn*q;daily[+d.slice(8)-1]+=q;const p=per[i.roomId]||(per[i.roomId]={name:i.roomName,nights:0,rev:0,units:0});p.nights+=q;p.rev+=pn*q}}});
  const units=rs.reduce((t,r)=>t+(+r.units||0),0),occ=units?nights/(units*dim)*100:null,adr=nights?rev/nights:0;
  const created=bk.filter(i=>String(i.createdAt).slice(0,7)===mo),canc=created.filter(i=>i.status==="cancelled").length;
  const web=created.filter(i=>i.source!=="staff").length,staff=created.length-web;
  const maxD=Math.max(1,units,...daily),maxRev=Math.max(1,...Object.values(per).map(p=>p.rev));
  const label=new Date(y,mm-1,1).toLocaleDateString("th-TH",{month:"long",year:"numeric"});
  P.innerHTML=`<div><h2>Executive Dashboard · รายงาน</h2>${live}</div>
   <div class="toolbar"><button class="btn btn-plain btn-sm" id="moPrev">← เดือนก่อน</button><b class="mo">${label}</b><button class="btn btn-plain btn-sm" id="moNext">เดือนถัดไป →</button>${downloads?`<button class="btn btn-plain btn-sm" id="repCsv">ส่งออก CSV</button>`:""}</div>
   <div class="stats">
    <div class="stat"><small>ห้อง·คืนที่ขายได้</small><b>${baht(nights)}</b></div>
    <div class="stat"><small>มูลค่าการจองห้องพัก (บาท)</small><b>${baht(Math.round(rev))}</b></div>
    <div class="stat"><small>ราคาเฉลี่ยต่อห้อง·คืน</small><b>${baht(Math.round(adr))}</b></div>
    <div class="stat"><small>อัตราการเข้าพัก</small><b>${occ===null?"–":occ.toFixed(1)+"%"}</b>${occ===null?`<small>ต้องระบุจำนวนห้อง</small>`:""}</div>
    <div class="stat"><small>RevPAR · ยอดจองต่อห้องที่มี</small><b>${units?baht(Math.round(rev/(units*dim))):"–"}</b></div>
    <div class="stat"><small>คำขอจองใหม่เดือนนี้</small><b>${created.length}</b><small>ยกเลิก ${canc} · เว็บ ${web} · พนักงาน ${staff}</small></div>
   </div>
   <div class="card"><h3>ห้องที่ขายได้รายวัน</h3><p class="note">ความสูงเต็มกรอบ = ${baht(maxD)} ห้อง${units?" (จำนวนห้องทั้งหมด)":""}</p><div class="bars">${daily.map((v,i)=>`<i style="height:${v/maxD*100}%" title="วันที่ ${i+1}: ${v} ห้อง"></i>`).join("")}</div><div class="bars-axis num"><span>1</span><span>${Math.ceil(dim/2)}</span><span>${dim}</span></div></div>
   <div class="card"><h3>แยกตามประเภทห้อง</h3><div class="tbl-wrap"><table><tr><th>ประเภทห้อง</th><th>ห้อง·คืน</th><th>รายได้ (บาท)</th><th>อัตราเข้าพัก</th><th style="width:28%"></th></tr>
    ${Object.values(per).map(p=>`<tr><td>${esc(p.name)}</td><td class="num">${baht(p.nights)}</td><td class="num">${baht(Math.round(p.rev))}</td><td class="num">${p.units?(p.nights/(p.units*dim)*100).toFixed(1)+"%":"–"}</td><td><div class="bar" style="width:${p.rev/maxRev*100}%"></div></td></tr>`).join("")}</table></div></div>
   <p class="note">นับเฉพาะการจองที่ยืนยันแล้ว รอชำระมัดจำ และเช็คอินแล้ว คิดรายได้ตามคืนที่เข้าพักจริงในเดือนนี้</p>`;
  $("#moPrev").onclick=()=>{S.month=shiftMonth(mo,-1);renderAdmin(true)};
  $("#moNext").onclick=()=>{S.month=shiftMonth(mo,1);renderAdmin(true)};
  const cv=$("#repCsv");if(cv)cv.onclick=()=>{const rows=[["ประเภทห้อง","ห้อง·คืน","รายได้"],...Object.values(per).map(p=>[p.name,p.nights,Math.round(p.rev)]),["รวม",nights,Math.round(rev)]];
    downloads.save({filename:"thepnakorn-report-"+mo+".csv",data:"﻿"+rows.map(r=>r.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(",")).join("\n")}).catch(()=>{})};
}
const PERMS=[["ดูและจัดการการจอง ห้องว่าง และรายงาน",1,1],["บันทึกการจองหน้าเคาน์เตอร์",1,1],["แก้ราคาห้อง และราคาช่วงเทศกาล",1,1],["อัปโหลดรูปห้องพักและรูปบรรยากาศ",1,1],["แก้ข้อมูลโรงแรมและโปรโมชั่น",1,1],["เพิ่มประเภทห้องพัก",1,1],["ลบประเภทห้องพัก",1,0],["ตั้งค่าพร้อมเพย์ (บัญชีรับเงินมัดจำ)",1,0],["ตั้งค่าการเชื่อมต่อ API",1,0],["สำรองและส่งออกข้อมูลทั้งหมด",1,0],["ดูประวัติการแก้ไขของทุกคน",1,0]];
async function logAct(text){
  if(!db||!uid)return;
  try{const ref=db.doc("logs/"+uid);const sn=await ref.get();const e=((sn.exists&&sn.data().entries)||[]).slice(-299);
    await ref.set({entries:[...e,{at:new Date().toISOString(),by:uid,text}]})}catch(e){}
}
async function resolveNames(ids){
  const need=[...new Set(ids)].filter(i=>i&&!(i in S.names));if(!need.length)return;
  need.forEach(i=>S.names[i]="");
  try{const ps=user&&user.profiles?await user.profiles(need):{};need.forEach(i=>S.names[i]=(ps[i]&&ps[i].name)||"")}catch(e){}
  if(S.tab==="access")renderAdmin();
}
function accessTab(P,live){
  if(SERVER)setTimeout(renderUsers,0);
  const logs=S.logs.slice(0,200);resolveNames(logs.map(l=>l.by));
  const who=id=>(S.names[id]||"แอดมิน")+(id===uid?" (คุณ)":"");
  P.innerHTML=`<div><h2>สิทธิ์และประวัติ</h2>${live}</div>
   <div class="card"><h3>ใครทำอะไรได้</h3><div class="tbl-wrap"><table><tr><th>สิ่งที่ทำได้</th><th>เจ้าของ (คุณ)</th><th>แอดมิน</th></tr>
    ${PERMS.map(r=>`<tr><td>${r[0]}</td><td class="yn ${r[1]?"y":""}">${r[1]?"ได้":"–"}</td><td class="yn ${r[2]?"y":""}">${r[2]?"ได้":"–"}</td></tr>`).join("")}</table></div>
    ${SERVER?`<p class="note">การตั้งค่าพร้อมเพย์ API บัญชีผู้ใช้ และการลบประเภทห้อง ถูกล็อกไว้ที่เซิร์ฟเวอร์ แอดมินแก้ไม่ได้แม้จะพยายามเรียกตรง</p>`:`<p class="note">เพิ่มหรือถอดแอดมินที่ปุ่ม <b>Share</b> ของหน้านี้: ตั้งเป็น <b>Editor</b> เพื่อให้เป็นแอดมิน ตั้งเป็น <b>Viewer</b> เพื่อให้ดูหน้าเว็บได้อย่างเดียว การตั้งค่าพร้อมเพย์และ API ถูกล็อกไว้ที่ฐานข้อมูล แอดมินแก้ไม่ได้แม้จะพยายามเรียกตรง</p>`}</div>
   ${SERVER?`<div class="card" id="usersCard"><h3>บัญชีผู้ใช้</h3><p class="note">กำลังโหลด…</p></div>`:""}
   <div class="card"><h3>ประวัติการแก้ไขล่าสุด</h3>${logs.length?`<div class="tbl-wrap"><table><tr><th>เวลา</th><th>ผู้แก้ไข</th><th>รายการ</th></tr>${logs.map(l=>`<tr><td class="num">${new Date(l.at).toLocaleString("th-TH",{dateStyle:"short",timeStyle:"short"})}</td><td>${esc(who(l.by))}</td><td>${esc(l.text)}</td></tr>`).join("")}</table></div>`:`<p class="note">ยังไม่มีประวัติ ทุกครั้งที่มีการบันทึกข้อมูล ระบบจะเก็บไว้ที่นี่ และแอดมินคนอื่นมองไม่เห็นหน้านี้</p>`}</div>`;
}
function renderLogin(el){
  const setup=hotelAuth.setupNeeded();
  if(el.querySelector("#loginForm")&&el.dataset.lg===String(setup))return; // อย่าล้างฟอร์มระหว่างพิมพ์
  el.dataset.lg=String(setup);
  el.innerHTML=`<div class="wrap locked"><form class="card login" id="loginForm">
    <img class="logo" src="${LOGO}" alt="" width="96" height="60" style="margin:0 auto">
    <h2>${setup?"ตั้งค่าบัญชีเจ้าของ (ครั้งแรก)":"เข้าสู่ระบบหลังบ้าน"}</h2>
    ${setup?`<label class="f">รหัสติดตั้ง (SETUP_TOKEN)<input id="lgToken" required autocomplete="off"></label><label class="f">ชื่อของคุณ<input id="lgName" required autocomplete="name"></label>`:""}
    <label class="f">อีเมล<input id="lgEmail" type="email" required autocomplete="username"></label>
    <label class="f">รหัสผ่าน${setup?" (อย่างน้อย 8 ตัวอักษร)":""}<input id="lgPw" type="password" required minlength="${setup?8:1}" autocomplete="${setup?"new-password":"current-password"}"></label>
    <p class="err" id="lgErr" hidden></p>
    <button class="btn btn-dark" type="submit">${setup?"สร้างบัญชีเจ้าของ":"เข้าสู่ระบบ"}</button>
    <a class="note" href="#top">กลับหน้าเว็บ</a></form></div>`;
  $("#loginForm").onsubmit=async e=>{e.preventDefault();const b=e.submitter;b.disabled=true;
    try{setup?await hotelAuth.setup({token:$("#lgToken").value,name:$("#lgName").value,email:$("#lgEmail").value,password:$("#lgPw").value}):await hotelAuth.login($("#lgEmail").value,$("#lgPw").value);location.reload()}
    catch(er){$("#lgErr").textContent=er.message;$("#lgErr").hidden=false;b.disabled=false}};
}
function accountTab(P,live){
  const me=hotelAuth.me()||{};
  P.innerHTML=`<div><h2>บัญชีของฉัน</h2>${live}</div>
   <div class="card"><div class="list"><div><span>ชื่อ</span><span>${esc(me.name)}</span></div><div><span>อีเมล</span><span>${esc(me.email)}</span></div><div><span>สิทธิ์</span><span>${me.role==="owner"?"เจ้าของ":"แอดมิน"}</span></div></div></div>
   <form class="card grid-form" id="pwForm"><h3 class="full">เปลี่ยนรหัสผ่าน</h3>
    <label class="f full">รหัสผ่านเดิม<input type="password" id="pwOld" required autocomplete="current-password"></label>
    <label class="f">รหัสผ่านใหม่ (อย่างน้อย 8 ตัว)<input type="password" id="pwNew" minlength="8" required autocomplete="new-password"></label>
    <label class="f">ยืนยันรหัสผ่านใหม่<input type="password" id="pwNew2" minlength="8" required autocomplete="new-password"></label>
    <div class="full"><button class="btn btn-gold btn-sm" type="submit">บันทึกรหัสผ่านใหม่</button></div></form>`;
  $("#pwForm").oninput=()=>S.formDirty=true;
  $("#pwForm").onsubmit=async e=>{e.preventDefault();if($("#pwNew").value!==$("#pwNew2").value){toast("รหัสผ่านใหม่ทั้งสองช่องไม่ตรงกัน");return}
    try{await hotelAuth.changePassword($("#pwOld").value,$("#pwNew").value);S.formDirty=false;toast("เปลี่ยนรหัสผ่านแล้ว");renderAdmin(true)}catch(er){toast(er.message)}};
}
async function renderUsers(){
  const box=document.getElementById("usersCard");if(!box)return;
  let users=[];try{users=await hotelAuth.users.list()}catch(e){box.innerHTML=`<h3>บัญชีผู้ใช้</h3><p class="err">${esc(e.message)}</p>`;return}
  const me=hotelAuth.me()||{};
  box.innerHTML=`<h3>บัญชีผู้ใช้</h3>
   <div class="tbl-wrap"><table><tr><th>ชื่อ</th><th>อีเมล</th><th>สิทธิ์</th><th>สถานะ</th><th></th></tr>
   ${users.map(x=>`<tr><td>${esc(x.name)}${x.id===me.id?" (คุณ)":""}</td><td>${esc(x.email)}</td>
     <td>${x.id===me.id?(x.role==="owner"?"เจ้าของ":"แอดมิน"):`<select data-urole="${x.id}" aria-label="สิทธิ์"><option value="admin" ${x.role==="admin"?"selected":""}>แอดมิน</option><option value="owner" ${x.role==="owner"?"selected":""}>เจ้าของ</option></select>`}</td>
     <td>${x.disabled?`<span class="chip c-bad">ระงับ</span>`:`<span class="chip c-ok">ใช้งาน</span>`}</td>
     <td>${x.id===me.id?"":`<div class="toolbar"><button class="btn btn-plain btn-sm" data-ureset="${x.id}">ตั้งรหัสผ่านใหม่</button><button class="btn btn-plain btn-sm" data-udis="${x.id}|${x.disabled?0:1}">${x.disabled?"เปิดใช้":"ระงับ"}</button><button class="btn btn-plain btn-sm" data-udel="${x.id}">ลบ</button></div>`}</td></tr>`).join("")}
   </table></div>
   <form class="grid-form" id="addUser" style="margin-top:8px"><h3 class="full" style="font-size:16px">เพิ่มแอดมิน</h3>
    <label class="f">ชื่อ<input id="nuName" required></label><label class="f">อีเมล<input id="nuEmail" type="email" required></label>
    <label class="f">รหัสผ่านเริ่มต้น (อย่างน้อย 8 ตัว)<input id="nuPw" minlength="8" required autocomplete="new-password"></label>
    <label class="f">สิทธิ์<select id="nuRole"><option value="admin">แอดมิน</option><option value="owner">เจ้าของ</option></select></label>
    <div class="full"><button class="btn btn-gold btn-sm" type="submit">เพิ่มผู้ใช้</button> <span class="note">ส่งอีเมลและรหัสผ่านเริ่มต้นให้พนักงาน แล้วให้เปลี่ยนรหัสเองที่ "บัญชีของฉัน"</span></div></form>`;
  const act=async(fn,msg)=>{try{await fn();toast(msg);logAct(msg);renderUsers()}catch(e){toast(e.message)}};
  box.querySelector("#addUser").oninput=()=>S.formDirty=true;
  box.querySelector("#addUser").onsubmit=e=>{e.preventDefault();S.formDirty=false;act(()=>hotelAuth.users.create({name:box.querySelector("#nuName").value,email:box.querySelector("#nuEmail").value,password:box.querySelector("#nuPw").value,role:box.querySelector("#nuRole").value}),"เพิ่มผู้ใช้ "+box.querySelector("#nuEmail").value)};
  box.querySelectorAll("[data-urole]").forEach(sel=>sel.onchange=()=>act(()=>hotelAuth.users.update(sel.dataset.urole,{role:sel.value}),"เปลี่ยนสิทธิ์ผู้ใช้"));
  box.querySelectorAll("[data-udis]").forEach(b=>b.onclick=()=>{const [id,v]=b.dataset.udis.split("|");act(()=>hotelAuth.users.update(id,{disabled:v==="1"}),v==="1"?"ระงับผู้ใช้":"เปิดใช้ผู้ใช้")});
  box.querySelectorAll("[data-ureset]").forEach(b=>b.onclick=()=>{
    if(!b.dataset.armed){b.dataset.armed=1;b.outerHTML=`<span class="toolbar"><input class="cap" style="width:170px" id="rp_${b.dataset.ureset}" placeholder="รหัสใหม่ 8 ตัวขึ้นไป" minlength="8"><button class="btn btn-gold btn-sm" data-usetpw="${b.dataset.ureset}">บันทึก</button></span>`;
      box.querySelectorAll("[data-usetpw]").forEach(s=>s.onclick=()=>{const v=box.querySelector("#rp_"+s.dataset.usetpw).value;act(()=>hotelAuth.users.update(s.dataset.usetpw,{password:v}),"ตั้งรหัสผ่านใหม่ให้ผู้ใช้")});}});
  box.querySelectorAll("[data-udel]").forEach(b=>b.onclick=()=>{if(!b.dataset.armed){b.dataset.armed=1;b.textContent="ยืนยันลบ";b.className="btn btn-danger btn-sm";return}act(()=>hotelAuth.users.remove(b.dataset.udel),"ลบผู้ใช้")});
}
function galleryTab(P,live){
  const g=C().gallery||[];
  P.innerHTML=`<div><h2>รูปภาพ</h2>${live}</div>
   ${assets?`<div class="toolbar"><label class="btn btn-gold btn-sm">+ อัปโหลดรูป<input type="file" id="gUp" accept="image/*" multiple hidden></label><span class="note">รูปบรรยากาศ เช่น ล็อบบี้ สระว่ายน้ำ ห้องอาหาร ห้องประชุม เลือกได้ทีละหลายรูป · รูปห้องพักอัปโหลดในแท็บห้องพักและราคา · รูปหน้าแรกอยู่ในแท็บข้อมูลโรงแรม</span></div>`:`<div class="hint">บัญชีนี้อัปโหลดรูปไม่ได้ ต้องได้รับสิทธิ์ Editor</div>`}
   ${g.length?`<div class="gal-adm">${g.map((x,i)=>`<div class="gi"><div class="gimg" style="background-image:url('${photoUrl(x.id)}')"></div>
     <input class="cap" data-cap="${i}" value="${esc(x.caption)}" placeholder="คำบรรยายภาพ เช่น สระว่ายน้ำ" aria-label="คำบรรยายภาพที่ ${i+1}">
     <div class="toolbar"><button class="btn btn-plain btn-sm" data-gmove="${i}|-1" ${i?"":"disabled"} aria-label="เลื่อนไปก่อนหน้า">←</button><button class="btn btn-plain btn-sm" data-gmove="${i}|1" ${i<g.length-1?"":"disabled"} aria-label="เลื่อนไปถัดไป">→</button><button class="btn btn-plain btn-sm" data-gdel="${i}">ลบ</button></div></div>`).join("")}</div>`
   :`<div class="card"><p class="note">ยังไม่มีรูปบรรยากาศ เมื่ออัปโหลดแล้วจะแสดงในส่วน "ภาพบรรยากาศ" บนหน้าเว็บทันที</p></div>`}`;
  const save=async(arr,msg)=>{try{await db.doc("site/content").update({gallery:arr});S.formDirty=false;logAct(msg);toast("บันทึกรูปภาพแล้ว");renderAdmin(true)}catch(e){toast("บันทึกไม่สำเร็จ")}};
  const up=$("#gUp");if(up)up.onchange=async e=>{const files=[...e.target.files];if(!files.length)return;const ids=[];
    for(const [n,f] of files.entries()){toast(`กำลังอัปโหลด ${n+1}/${files.length}…`);try{ids.push((await assets.upload(f)).id)}catch(err){toast("อัปโหลด "+f.name+" ไม่สำเร็จ")}}
    if(ids.length)save([...(C().gallery||[]),...ids.map(id=>({id,caption:""}))],`อัปโหลดรูปบรรยากาศ ${ids.length} รูป`)};
  P.querySelectorAll("[data-cap]").forEach(inp=>{inp.oninput=()=>S.formDirty=true;inp.onchange=()=>{const arr=(C().gallery||[]).map((x,i)=>i===+inp.dataset.cap?{...x,caption:inp.value.trim()}:x);save(arr,"แก้คำบรรยายภาพ")}});
  P.querySelectorAll("[data-gmove]").forEach(b=>b.onclick=()=>{const [i,d]=b.dataset.gmove.split("|").map(Number),arr=[...(C().gallery||[])];[arr[i],arr[i+d]]=[arr[i+d],arr[i]];save(arr,"จัดลำดับรูปบรรยากาศ")});
  P.querySelectorAll("[data-gdel]").forEach(b=>b.onclick=()=>{if(!b.dataset.armed){b.dataset.armed=1;b.textContent="ยืนยันลบ";b.className="btn btn-danger btn-sm";return}
    save((C().gallery||[]).filter((_,i)=>i!==+b.dataset.gdel),"ลบรูปบรรยากาศ")});
}
let availTimer=null;
function syncAvail(){
  if(SERVER){S.avail=bookedMap(allItems());return}
  if(!canEdit||!db)return;
  const m=bookedMap(allItems()),today=iso(new Date()),days={};S.avail=m;
  Object.keys(m).forEach(d=>{if(d>=today)days[d]=m[d]});
  const js=canon(days);if(js===S.availJson)return;
  clearTimeout(availTimer);availTimer=setTimeout(async()=>{if(js===S.availJson)return;try{await db.doc("availability/summary").set({days,updatedAt:new Date().toISOString()});S.availJson=js}catch(e){}},1500);
}
async function seedDefaults(){
  try{await db.doc("site/content").set(DEF.content);
    for(const r of DEF.rooms){const {id,...b}=r;await db.doc("rooms/"+id).set(b)}
    toast("บันทึกข้อมูลเริ่มต้นแล้ว")}catch(e){toast("บันทึกไม่สำเร็จ")}
}

/* ---------- events ---------- */
let activeDetailRoomId=null, activeDetailPhotoIdx=0, lbReturnFocus=null;

function stepRoomPhoto(roomId,delta,exactIdx){
  const r=rooms().find(x=>x.id===roomId);if(!r)return;
  const photos=roomPhotos(r);if(photos.length<=1)return;
  const cur=roomSlideIdx[roomId]||0;
  const next=exactIdx!==undefined?exactIdx:((cur+delta)%photos.length+photos.length)%photos.length;
  roomSlideIdx[roomId]=next;
  const card=document.querySelector(`[data-room-card="${CSS.escape(roomId)}"]`);
  if(card){
    const img=card.querySelector(".lux-media img.ph");
    if(img)img.src=photoUrl(photos[next]);
    const zm=card.querySelector(".lux-zoom");
    if(zm)zm.dataset.photoIdx=String(next);
    card.querySelectorAll(".lux-gdot").forEach((d,i)=>d.setAttribute("aria-current",i===next?"true":"false"));
  }
}

function renderRoomDetail(){
  const list=rooms().filter(r=>r.active!==false);
  const r=list.find(x=>x.id===activeDetailRoomId)||rooms().find(x=>x.id===activeDetailRoomId);
  if(!r)return;
  const c=C(), st=S.stay, n=st?nightsOf(st.in,st.out):0;
  const fit=!st||st.guests<=(+r.maxGuests||2), full=st&&n>0&&isFull(r,st.in,st.out,1), avail=fit&&!full;
  const photos=roomPhotos(r), idx=photos.length?((activeDetailPhotoIdx%photos.length)+photos.length)%photos.length:0;
  activeDetailPhotoIdx=idx;
  const curImg=photos[idx]||"", enName=roomEnTitle(r,list);
  const primaryTitle=isEn()?enName:r.name, subTitle=isEn()?r.name:enName;
  $("#rdTitle").textContent=primaryTitle;
  $("#rdSub").textContent=subTitle;
  $("#rdCloseBtn").setAttribute("aria-label",tx("ปิดหน้าต่าง","Close dialog"));
  const pr=roomPriceInfo(r,st,n), desc=trDesc(r), feats=(r.features||[]).filter(Boolean);
  const specItems=[];
  if(+r.size>0)specItems.push(`<div class="rd-spec-item">${LUX_ICONS.size}<div><small>${tx("ขนาดห้องพัก","Room size")}</small><b>${esc(r.size)} ${tx("ตร.ม.","sq.m.")}</b></div></div>`);
  if(+r.maxGuests>0)specItems.push(`<div class="rd-spec-item">${LUX_ICONS.guests}<div><small>${tx("จำนวนผู้เข้าพัก","Guest capacity")}</small><b>${tx("สูงสุด "+r.maxGuests+" ท่าน","Up to "+r.maxGuests+" guest"+(+r.maxGuests>1?"s":""))}</b></div></div>`);
  if(r.beds)specItems.push(`<div class="rd-spec-item">${LUX_ICONS.bed}<div><small>${tx("รูปแบบเตียง","Bed configuration")}</small><b>${esc(trBeds(r.beds))}</b></div></div>`);
  if(c.checkin||c.checkout)specItems.push(`<div class="rd-spec-item">${LUX_ICONS.clock}<div><small>${tx("เช็คอิน / เช็คเอาท์","Check-in / Check-out")}</small><b>${esc(c.checkin||"14:00")} / ${esc(c.checkout||"12:00")}</b></div></div>`);
  const conds=[...(c.breakfast?[c.breakfast]:[]),...(c.policies||[]).slice(0,4)];

  $("#rdBody").innerHTML=`<div class="rd-grid">
    <div class="rd-gallery">
      <div class="rd-stage" id="rdStage">
        ${curImg?`<img src="${esc(photoUrl(curImg))}" alt="${esc(primaryTitle)} — ${idx+1}/${photos.length}" decoding="async" width="800" height="500">
        <button type="button" class="lux-zoom" data-room-gallery="${esc(r.id)}" data-photo-idx="${idx}" aria-label="${esc(tx("ขยายดูภาพขนาดเต็ม","Open fullscreen gallery"))}">${LUX_ICONS.expand}</button>`:`<div class="ph noimg"></div>`}
        ${photos.length>1?`<button type="button" class="lux-gnav prev" data-rd-nav="-1" aria-label="${esc(tx("รูปก่อนหน้า","Previous photo"))}">${LUX_ICONS.prev}</button>
        <button type="button" class="lux-gnav next" data-rd-nav="1" aria-label="${esc(tx("รูปถัดไป","Next photo"))}">${LUX_ICONS.next}</button>
        <span class="lux-badge" style="top:auto;bottom:12px;left:12px">${idx+1} / ${photos.length}</span>`:""}
      </div>
      ${photos.length>1?`<div class="rd-thumbs" role="group" aria-label="${esc(tx("รูปภาพทั้งหมดของห้องพัก","Room photo thumbnails"))}">${photos.map((pid,i)=>`<button type="button" class="rd-thumb" data-rd-thumb="${i}" aria-current="${i===idx?"true":"false"}" aria-label="${esc(tx("รูปที่ "+(i+1),"Photo "+(i+1)))}"><img src="${esc(photoUrl(pid))}" alt="" loading="lazy" decoding="async"></button>`).join("")}</div>`:""}
    </div>
    <div class="rd-info">
      ${desc?`<p class="rd-desc">${esc(desc)}</p>`:""}
      ${specItems.length?`<div class="rd-spec-grid">${specItems.join("")}</div>`:""}
      ${feats.length?`<div><div class="rd-sec-title">${tx("สิ่งอำนวยความสะดวกในห้องพัก","Room Amenities")}</div><ul class="lux-amenities">${feats.map(f=>`<li>${featIcon(f)}<span>${esc(trFeat(f))}</span></li>`).join("")}</ul></div>`:""}
      ${conds.length?`<div><div class="rd-sec-title">${tx("เงื่อนไขและการเข้าพัก","Stay Conditions")}</div><ul class="rd-cond">${conds.map(p=>`<li><span>${esc(p)}</span></li>`).join("")}</ul></div>`:""}
    </div>
  </div>`;

  $("#rdFoot").innerHTML=`<div class="lux-price-wrap">
    <span class="lux-from">${pr.mode==="stay"?tx(`ราคารวม ${pr.nights} คืน (${fmtStayDate(st.in)} → ${fmtStayDate(st.out)})`,`Total for ${pr.nights} night${pr.nights>1?"s":""} (${fmtStayDate(st.in)} → ${fmtStayDate(st.out)})`):tx("ราคาเริ่มต้น","From")}</span>
    <div class="lux-price-main">
      ${pr.hasDiscount?`<del class="lux-strike">฿${baht(pr.mode==="stay"?pr.baseTotal:pr.baseRate)}</del>`:""}
      <b class="lux-price num" style="font-family:var(--f-mono);font-size:26px;font-weight:600;color:var(--lux-burgundy)">฿${baht(pr.mode==="stay"?pr.total:pr.rate)}</b>
      <span class="lux-unit">${pr.mode==="stay"?tx(`เฉลี่ย ฿${baht(pr.avg)} / คืน`,`avg. ฿${baht(pr.avg)} / night`):tx("/ คืน · รวมภาษีแล้ว","per night · taxes included")}</span>
    </div>
  </div>
  ${avail?`<button class="btn-lux-primary" type="button" data-book="${esc(r.id)}">${tx("จองห้องพักนี้","Book This Room")}</button>`:`<button class="btn-lux-primary is-disabled" type="button" disabled>${full?tx("เต็มในวันที่เลือก","Sold out for selected dates"):tx("รองรับสูงสุด "+r.maxGuests+" ท่าน","Max "+r.maxGuests+" guests")}</button>`}`;
}

function openRoomDetail(roomId,triggerEl){
  const r=rooms().find(x=>x.id===roomId);if(!r)return;
  activeDetailRoomId=roomId;
  activeDetailPhotoIdx=roomSlideIdx[roomId]||0;
  renderRoomDetail();
  v2Open("#roomDetailModal",triggerEl);
}

function renderCompareModal(){
  const rs=rooms().filter(r=>r.active!==false), st=S.stay, n=st?nightsOf(st.in,st.out):0;
  $("#compareTitle").textContent=tx("เปรียบเทียบห้องพัก","Compare Rooms");
  $("#cmpCloseBtn").setAttribute("aria-label",tx("ปิดหน้าต่าง","Close dialog"));
  if(!rs.length){$("#compareResult").innerHTML=`<p class="note">${tx("ยังไม่มีห้องพักสำหรับเปรียบเทียบ","No rooms available to compare.")}</p>`;return}
  const tableHtml=`<div class="cmp-table-wrap"><table class="cmp-table"><thead><tr>
    <th>${tx("ประเภทห้องพัก","Room Type")}</th>
    <th>${tx("ขนาด","Size")}</th>
    <th>${tx("เตียง","Bed Configuration")}</th>
    <th>${tx("ผู้เข้าพัก","Guests")}</th>
    <th>${tx("สิ่งอำนวยความสะดวก","Amenities")}</th>
    <th>${st&&n>0?tx(`ราคารวม (${n} คืน)`,`Total (${n} nights)`):tx("ราคา / คืน","Rate / Night")}</th>
    <th></th>
  </tr></thead><tbody>${rs.map(r=>{
    const img=roomPhotos(r)[0]||"", enName=roomEnTitle(r,rs), primary=isEn()?enName:r.name, sub=isEn()?r.name:enName;
    const pr=roomPriceInfo(r,st,n), fit=!st||st.guests<=(+r.maxGuests||2), full=st&&n>0&&isFull(r,st.in,st.out,1), avail=fit&&!full;
    return `<tr>
      <td><div class="cmp-room-cell">${img?`<img class="cmp-thumb" src="${esc(photoUrl(img))}" alt="${esc(primary)}" loading="lazy" decoding="async" width="160" height="100">`:`<div class="cmp-thumb"></div>`}<div><b>${esc(primary)}</b><small>${esc(sub)}</small></div></div></td>
      <td>${+r.size>0?`${esc(r.size)} ${tx("ตร.ม.","sq.m.")}`:"–"}</td>
      <td>${r.beds?esc(trBeds(r.beds)):"–"}</td>
      <td>${+r.maxGuests>0?`${esc(r.maxGuests)} ${tx("ท่าน","guests")}`:"–"}</td>
      <td><ul class="lux-amenities">${(r.features||[]).map(f=>`<li>${featIcon(f)}<span>${esc(trFeat(f))}</span></li>`).join("")||"–"}</ul></td>
      <td><div class="cmp-price">฿${baht(pr.mode==="stay"?pr.total:pr.rate)}</div><small style="color:var(--lux-muted)">${pr.mode==="stay"?tx(`เฉลี่ย ฿${baht(pr.avg)}/คืน`,`avg. ฿${baht(pr.avg)}/night`):tx("ต่อคืน","per night")}</small></td>
      <td>${avail?`<button class="btn-lux-primary" style="min-height:40px;padding:8px 14px;font-size:13.5px;white-space:nowrap" type="button" data-book="${esc(r.id)}">${tx("จองห้องพัก","Book Now")}</button>`:`<span class="note">${full?tx("เต็ม","Sold out"):tx("เกินจำนวนคน","Over capacity")}</span>`}</td>
    </tr>`}).join("")}</tbody></table></div>`;

  const cardsHtml=`<div class="cmp-cards">${rs.map(r=>{
    const img=roomPhotos(r)[0]||"", enName=roomEnTitle(r,rs), primary=isEn()?enName:r.name, sub=isEn()?r.name:enName;
    const pr=roomPriceInfo(r,st,n), fit=!st||st.guests<=(+r.maxGuests||2), full=st&&n>0&&isFull(r,st.in,st.out,1), avail=fit&&!full;
    return `<div class="cmp-card">
      <div class="cmp-card-top">${img?`<img src="${esc(photoUrl(img))}" alt="${esc(primary)}" loading="lazy" decoding="async">`:`<div class="cmp-thumb"></div>`}<div><div class="lux-en-sub">${esc(sub)}</div><b style="font-family:var(--f-display);font-size:17px">${esc(primary)}</b><div class="cmp-price" style="margin-top:4px">฿${baht(pr.mode==="stay"?pr.total:pr.rate)} <small style="font-family:var(--f-body);font-size:12px;font-weight:400;color:var(--lux-muted)">${pr.mode==="stay"?tx(`/ ${n} คืน`,`/ ${n} nights`):tx("/ คืน","/ night")}</small></div></div></div>
      <dl class="cmp-dl">
        ${+r.size>0?`<div><dt>${tx("ขนาดห้อง","Room size")}</dt><dd>${esc(r.size)} ${tx("ตร.ม.","sq.m.")}</dd></div>`:""}
        ${r.beds?`<div><dt>${tx("รูปแบบเตียง","Beds")}</dt><dd>${esc(trBeds(r.beds))}</dd></div>`:""}
        <div><dt>${tx("ผู้เข้าพักสูงสุด","Guests")}</dt><dd>${esc(r.maxGuests||2)} ${tx("ท่าน","guests")}</dd></div>
      </dl>
      ${(r.features||[]).length?`<ul class="lux-amenities">${r.features.map(f=>`<li>${featIcon(f)}<span>${esc(trFeat(f))}</span></li>`).join("")}</ul>`:""}
      ${avail?`<button class="btn-lux-primary" type="button" data-book="${esc(r.id)}">${tx("จองห้องพัก","Book Now")}</button>`:`<button class="btn-lux-primary is-disabled" type="button" disabled>${full?tx("เต็มในวันที่เลือก","Sold out"):tx("เกินจำนวนผู้เข้าพัก","Exceeds capacity")}</button>`}
    </div>`}).join("")}</div>`;
  $("#compareResult").innerHTML=tableHtml+cardsHtml;
}

document.addEventListener("click",e=>{
  const rn=e.target.closest("[data-room-nav]"); if(rn){const [id,d]=rn.dataset.roomNav.split("|");stepRoomPhoto(id,+d);return}
  const rdot=e.target.closest("[data-room-dot]"); if(rdot){const [id,i]=rdot.dataset.roomDot.split("|");stepRoomPhoto(id,0,+i);return}
  const rdet=e.target.closest("[data-room-detail]"); if(rdet){openRoomDetail(rdet.dataset.roomDetail,rdet);return}
  const rdn=e.target.closest("[data-rd-nav]"); if(rdn){activeDetailPhotoIdx+=+rdn.dataset.rdNav;renderRoomDetail();return}
  const rdt=e.target.closest("[data-rd-thumb]"); if(rdt){activeDetailPhotoIdx=+rdt.dataset.rdThumb;renderRoomDetail();return}
  const b=e.target.closest("[data-book]"); if(b){openBooking(b.dataset.book,b.dataset.offer,b);return}
  if(e.target.closest("[data-close]")||e.target.id==="bkModal"||e.target.id==="inqModal"){$("#bkModal").hidden=true;$("#inqModal").hidden=true;syncBodyLock();bookingReturnFocus?.focus();bookingReturnFocus=null;return}
  if(e.target.closest("#logoutBtn")){hotelAuth.logout().then(()=>{location.hash="top";location.reload()});return}
  const io=e.target.closest("#inqOpen,#tableOpen");if(io){const t=io.id==="tableOpen";bookingReturnFocus=io;
    $("#inqTitle").textContent=t?"สำรองโต๊ะอาหาร":"ขอใบเสนอราคา";$("#qType").value=t?"สำรองโต๊ะอาหาร":"ประชุม / สัมมนา";$("#qPax").value=t?4:100;
    $("#qResult").hidden=true;$("#inqModal").hidden=false;applyPublicLang();syncBodyLock();$("#qName").focus();return}
  const t=e.target.closest("[data-tab]"); if(t){S.tab=t.dataset.tab;S.editRoom=null;S.editOffer=null;S.formDirty=false;renderAdmin(true);return}
  const er=e.target.closest("[data-edit-room]"); if(er){S.editRoom=er.dataset.editRoom;renderAdmin(true);return}
  const cp=e.target.closest("[data-copy]"); if(cp){const [d,id]=cp.dataset.copy.split("|");const it=allItems().find(x=>x._doc===d&&x.id===id);if(it)copyText(it.type==="inquiry"?`คำขอห้องประชุม ${it.id}\nชื่อ: ${it.name} โทร ${it.phone}\nวันที่: ${thDate(it.checkin)} · ${it.guests} คน\n${it.note||""}`:summaryText(it),cp);return}
  const eo=e.target.closest("[data-edit-offer]"); if(eo){S.editOffer=eo.dataset.editOffer;renderAdmin(true);return}
});
document.addEventListener("change",e=>{const s=e.target.closest("[data-status]");if(s){const [d,i]=s.dataset.status.split("|");setStatus(d,i,s.value)}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){const wasOpen=!$("#bkModal").hidden||!$("#inqModal").hidden;$("#bkModal").hidden=true;$("#inqModal").hidden=true;if(wasOpen){syncBodyLock();bookingReturnFocus?.focus();bookingReturnFocus=null}}});
$("#bookTop").onclick=()=>openBooking("");
$("#adminBtn").onclick=()=>{if(SERVER){location.href="/admin";return}location.hash=location.hash==="#admin"?"top":"admin"};
window.addEventListener("hashchange",showView);
["bRoom","bIn","bOut","bQty"].forEach(i=>$("#"+i).addEventListener("input",updateSum));
$("#bkForm").onsubmit=submitBooking;
$("#inqForm").onsubmit=submitInquiry;
(function initSearch(){const t=iso(new Date());$("#sIn").value=t;$("#sIn").min=t;$("#sOut").value=addDays(t,1);$("#bIn").min=t})();
$("#sIn").onchange=()=>{if($("#sOut").value<=$("#sIn").value)$("#sOut").value=addDays($("#sIn").value,1)};
$("#searchForm").onsubmit=e=>{e.preventDefault();const a=$("#sIn").value,b=$("#sOut").value;
  if(!a||!b||nightsOf(a,b)<1||nightsOf(a,b)>60||a<bkkDate()){$("#sNote").textContent=tx("เลือกวันเข้าพักตั้งแต่วันนี้ และระยะเวลา 1–60 คืน","Please select a check-in date from today for 1–60 nights.");return}
  S.stay={in:a,out:b,guests:+$("#sGuests").value};
  const hits=[];for(let d=a;d<b;d=addDays(d,1)){const x=seasonFor(d);if(x&&!hits.includes(x))hits.push(x)}
  $("#sNote").textContent=isEn()?`${nightsOf(a,b)} night(s) · ${S.stay.guests} guest(s) — stay totals shown below`+(hits.length?` · includes ${hits.map(x=>x.name+" ("+(x.pct>0?"+":"")+x.pct+"%)").join(", ")}`:""):`${nightsOf(a,b)} คืน · ${S.stay.guests} คน — ราคารวมแสดงในแต่ละห้องด้านล่าง`+(hits.length?` · รวมราคาช่วง${hits.map(x=>" "+x.name+" ("+(x.pct>0?"+":"")+x.pct+"%)").join(",")}`:"");
  renderRooms();applyPublicLang();countUp();document.getElementById("rooms").scrollIntoView({behavior:calm?"auto":"smooth"})};

/* V2 & V3 localization and modal interactions */
const originalText=new WeakMap();
const dictionary={
'ข้อมูลโรงแรม':'Hotel','ห้องพัก':'Rooms','ห้องพักของเรา':'Our Rooms & Accommodations','ศูนย์ประชุม & จัดเลี้ยง':'Meetings & Events','ห้องอาหาร':'Dining','ติดต่อ':'Contact','ติดต่อ & แผนที่':'Contact & Map','ติดต่อเรา':'Contact us','สำรองห้องพัก':'Book a room','เช็คราคาห้องพัก':'Check availability & rates','เช็คอิน':'Check-in','เช็คเอาท์':'Check-out','จำนวนผู้เข้าพัก':'Guests','คืนนี้':'Tonight','สุดสัปดาห์นี้':'This weekend','2 คืน':'2 nights','ดูห้องพักและราคา':'See rooms & rates','ราคาต่อคืนรวมภาษีแล้ว ยืนยันการจองโดยเจ้าหน้าที่':'Nightly rates include taxes. Reservations confirmed by hotel staff.','เลือกห้องที่ใช่':'Find your room','เปรียบเทียบห้องพัก':'Compare Rooms','ตรวจสอบการจอง':'My Booking','โปรโมชั่น':'Offers','ข้อเสนอพิเศษ':'Special offers','สิ่งอำนวยความสะดวก':'Facilities','ครบในที่เดียว':'Everything in one place','ภาพบรรยากาศ':'Gallery','บรรยากาศในโรงแรม':'Hotel gallery','ศูนย์ประชุมและจัดเลี้ยงเทพนคร':'Thepnakorn Convention & Events','ติดต่อฝ่ายจัดเลี้ยง & ขอใบเสนอราคา':'Request an event quote','สำรองโต๊ะอาหารล่วงหน้า':'Reserve a table','ทำเลที่ตั้ง':'Location','ใกล้สนามช้างฯ และใจกลางเมือง':'Near Chang Circuit & city centre','เปิดแผนที่':'Open map','ข้อมูลการเข้าพัก':'Stay information','นโยบาย':'Policies','เริ่มต้น/คืน':'From / night','จอง':'Book','จองห้องพัก':'Book Now','ดูรายละเอียด':'View Details','ต่อคืน':'per night','ราคาเริ่มต้น':'From','รวมภาษีแล้ว':'Taxes included','คำขอจองห้องพัก':'Booking request','ประเภทห้อง':'Room type','ผู้เข้าพัก':'Guests','จำนวนห้อง':'Rooms','ชื่อ–นามสกุล':'Full name','เบอร์โทร':'Phone','อีเมล (ไม่บังคับ)':'Email (optional)','คำขอพิเศษ':'Special requests','ย้อนกลับ':'Back','ถัดไป':'Next','ส่งคำขอจอง':'Submit booking request','1. ห้องและวันพัก':'1. Room & dates','2. ข้อมูลผู้เข้าพัก':'2. Guest details','3. ตรวจสอบ':'3. Review','4. ชำระเงิน':'4. Payment','การจองของฉัน':'My Booking','รหัสจอง':'Booking reference','รหัสตรวจสอบส่วนตัว':'Private access key','ตรวจสอบสถานะ':'Check status','ใช้รหัสส่วนตัวที่แสดงเมื่อจองสำเร็จ สำหรับการจองเดิมกรุณาติดต่อโรงแรม':'Enter the private key shown after booking. For earlier bookings, please contact the hotel.','ประเภท':'Room type','ราคา/คืน':'Rate / night','ขนาด':'Size','ดูรูปห้องเพิ่มเติม':'More room photos','รายละเอียดห้องพัก':'Room Details','เสียงจากผู้เข้าพัก':'Guest reviews','ดูรีวิวบน Google Maps':'Read reviews on Google Maps','ผู้ช่วยข้อมูลโรงแรม':'Hotel information assistant','คำตอบจากข้อมูลที่โรงแรมบันทึกไว้':'Answers from hotel-provided information','ถามผู้ช่วย AI':'Ask AI assistant','ยินยอมส่งคำถามไปยังบริการ AI (ห้ามใส่ข้อมูลส่วนตัว)':'I agree to send this question to the AI service (do not enter personal data)','ข้ามไปยังห้องพัก':'Skip to rooms','สำรองโต๊ะอาหาร':'Reserve a table','ขอใบเสนอราคา':'Request a quote','ฝ่ายจัดเลี้ยงและห้องประชุม':'Events & Conventions','ชื่อผู้ติดต่อ / บริษัท':'Contact / company','วันที่จัดงาน':'Event date','จำนวนแขก':'Number of guests','ประเภทงาน':'Event type','รายละเอียดเพิ่มเติม':'Additional details','ส่งคำขอใบเสนอราคา':'Send quote request','เสร็จสิ้น':'Done','คัดลอกรายละเอียด':'Copy details','สำหรับพนักงาน':'Staff portal'};
function applyPublicLang(){document.documentElement.lang=lang;$('#langToggle').textContent=lang==='en'?'TH':'EN';$('#langToggle').setAttribute('aria-label',lang==='en'?'เปลี่ยนเป็นภาษาไทย':'Switch to English');
  for(const root of [$('#site'),$('.top'),$('#bkModal'),$('#inqModal'),$('#myBookingModal'),$('#compareModal'),$('#roomDetailModal'),$('#bookbar'),$('footer')]){if(!root)continue;const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>['SCRIPT','STYLE','TEXTAREA'].includes(n.parentElement?.tagName)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});let node;while(node=walker.nextNode()){let source=originalText.get(node);if(source===undefined){source=node.nodeValue;originalText.set(node,source)}const tr=dictionary[source.trim()];if(tr)node.nodeValue=lang==='en'?source.replace(source.trim(),tr):source;}}
  const c=C();if(lang==='en'){for(const [id,k] of [['heroLead','tagline'],['aboutText','about'],['meetingText','meeting'],['dText','diningText']]){if(c[k+'En'])$( '#'+id).textContent=c[k+'En'];}$('#heroName').innerHTML=esc(c.nameEn)+'<span>'+esc(c.name)+'</span>';}
  if(!$('#roomDetailModal').hidden&&activeDetailRoomId)renderRoomDetail();
  if(!$('#compareModal').hidden)renderCompareModal();
}
$('#langToggle').onclick=()=>{lang=lang==='th'?'en':'th';localStorage.setItem('tpn_language',lang);renderSite();applyPublicLang()};
const bkkDate=()=>new Date(Date.now()+7*3600000).toISOString().slice(0,10);
let bookingStep=0;
function setBookingStep(n){bookingStep=n;document.querySelectorAll('[data-bstep]').forEach(f=>f.hidden=+f.dataset.bstep!==n);document.querySelectorAll('.booking-steps li').forEach((li,i)=>{if(i===n)li.setAttribute('aria-current','step');else li.removeAttribute('aria-current')});$('#bkBack').hidden=n===0;$('#bkNext').hidden=n===2;$('#bkSubmit').hidden=n!==2;if(n===2){$('#bReview').textContent=$('#bName').value+' · '+$('#bPhone').value;updateSum()}}
function advanceBooking(){const f=document.querySelector('[data-bstep="'+bookingStep+'"]');for(const el of f.querySelectorAll('input,select,textarea'))if(!el.reportValidity())return;const d=bookingDraft(),err=$('#bErr');if(bookingStep===0&&(!(d.nights>=1&&d.nights<=60)||d.checkin<bkkDate()||d.guests>d.qty*(+d.room.maxGuests||2)||isFull(d.room,d.checkin,d.checkout,d.qty))){err.textContent=tx('กรุณาตรวจสอบวันเข้าพัก จำนวนห้องและจำนวนผู้เข้าพัก','Please check your dates, room quantity, and guest capacity.');err.hidden=false;return}err.hidden=true;setBookingStep(Math.min(2,bookingStep+1));document.querySelector('[data-bstep="'+bookingStep+'"] input')?.focus()}
$('#bkNext').onclick=advanceBooking;$('#bkBack').onclick=()=>setBookingStep(Math.max(0,bookingStep-1));
let v2ReturnFocus=null;
function v2Open(id,triggerEl){v2ReturnFocus=triggerEl||document.activeElement;$(id).hidden=false;syncBodyLock();$(id).querySelector('input,button')?.focus();}
function v2Close(){document.querySelectorAll('#compareModal,#myBookingModal,#roomDetailModal').forEach(x=>x.hidden=true);syncBodyLock();v2ReturnFocus?.focus();v2ReturnFocus=null;}
$('#compareRooms').onclick=e=>{renderCompareModal();v2Open('#compareModal',e.currentTarget);};
$('#myBookingOpen').onclick=e=>{ $('#myBookingResult').textContent='';v2Open('#myBookingModal',e.currentTarget);applyPublicLang();};
$('#myBookingForm').onsubmit=async e=>{e.preventDefault();const res=$('#myBookingResult');res.textContent=tx('กำลังตรวจสอบ…','Checking booking…');try{if(!SERVER)throw Error(tx('ระบบตรวจสอบต้องเชื่อมต่อเซิร์ฟเวอร์','Lookup requires server connection'));const d=await hotelAuth.lookupBooking($('#myRef').value.trim().toUpperCase(),$('#myKey').value.trim());res.innerHTML=`<div class="sum"><div><span>${tx("หมายเลขจอง","Reference")}</span><b>${esc(d.id)}</b></div><div><span>${tx("สถานะ","Status")}</span>${chip(d.status)}</div><div><span>${esc(d.roomName)}</span><span>${esc(d.qty)} ${tx("ห้อง","room(s)")}</span></div><div><span>${esc(d.checkin)} – ${esc(d.checkout)}</span><span>${esc(d.nights)} ${tx("คืน","night(s)")}</span></div><div><span>${tx("ยอดจอง","Total")}</span><b>฿${baht(d.total)}</b></div><div><span>${tx("มัดจำ","Deposit")}</span><span>${esc(d.depositStatus||'–')}</span></div></div><button class="btn btn-plain" type="button" id="copyMyBooking">${tx("คัดลอกรายละเอียดยืนยัน","Copy booking summary")}</button>`;$('#copyMyBooking').onclick=ev=>copyText([d.id,STATUS[d.status]?.[0],d.roomName,d.checkin+' – '+d.checkout,'฿'+baht(d.total)].join('\n'),ev.target);}catch(er){res.textContent=er.message||tx('ไม่พบการจอง','Booking not found')}};
document.addEventListener('click',e=>{if(e.target.closest('[data-v2close]')||['compareModal','myBookingModal','roomDetailModal'].includes(e.target.id))v2Close()});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&(!$('#compareModal').hidden||!$('#myBookingModal').hidden||!$('#roomDetailModal').hidden)){if(!$('#lb').hidden)return;v2Close();return}
  if(!$('#roomDetailModal').hidden&&$('#lb').hidden&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){activeDetailPhotoIdx+=e.key==='ArrowLeft'?-1:1;renderRoomDetail()}
});
document.addEventListener('keydown',e=>{if(e.key!=='Tab')return;const modal=[...document.querySelectorAll('.modal:not([hidden]),#lb:not([hidden])')].at(-1);if(!modal)return;const focusable=[...modal.querySelectorAll('button,input,textarea,select,a[href],[tabindex="0"]')].filter(x=>!x.disabled&&x.getClientRects().length);if(!focusable.length)return;const first=focusable[0],last=focusable.at(-1);if(e.shiftKey&&(document.activeElement===first||!modal.contains(document.activeElement))){e.preventDefault();last.focus()}else if(!e.shiftKey&&(document.activeElement===last||!modal.contains(document.activeElement))){e.preventDefault();first.focus()}});
function updateCountdown(){document.querySelectorAll('[data-countdown]').forEach(el=>{const ms=Date.parse(el.dataset.countdown+'T23:59:59+07:00')-Date.now();if(!Number.isFinite(ms)||ms<=0){el.textContent=tx('สิ้นสุดโปรโมชั่น','Offer ended');el.closest('.offer')?.querySelector('button')?.setAttribute('disabled','');return}const h=Math.floor(ms/3600000);el.textContent=isEn()?`${Math.floor(h/24)}d ${h%24}h ${Math.floor(ms/60000)%60}m left`:`เหลือ ${Math.floor(h/24)} วัน ${h%24} ชม. ${Math.floor(ms/60000)%60} นาที`})}setInterval(updateCountdown,15000);
function trackHotel(name,params){if(typeof window.gtag==='function'&&localStorage.getItem('tpn_analytics_consent')==='yes')window.gtag('event',name,params)}
$('#conciergeForm').onsubmit=async e=>{e.preventDefault();const btn=e.submitter,res=$('#conciergeResult');btn.disabled=true;res.textContent=tx('กำลังค้นหาคำตอบ…','Finding an answer…');try{const r=await fetch('/api/concierge',{method:'POST',headers:{'content-type':'application/json','x-requested-with':'thepnakorn'},body:JSON.stringify({question:$('#conciergeQuestion').value,consent:$('#conciergeConsent').checked})});const data=await r.json();if(!r.ok)throw Error(data.error||tx('ผู้ช่วยยังไม่พร้อม','Assistant unavailable'));res.textContent=data.answer}catch(er){res.textContent=er.message||tx('ผู้ช่วยยังไม่พร้อม กรุณาอ่านคำถามที่พบบ่อยด้านล่าง','Assistant is currently unavailable. Please see the FAQ below.')}finally{btn.disabled=false}};
renderSite();showView();updateCountdown();
if(SERVER)$("#staffLink").hidden=false;

/* ---------- motion & small interactions ---------- */
const calm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
function countUp(){
  if(calm)return;
  document.querySelectorAll(".room .pr b[data-v]").forEach(el=>{const v=+el.dataset.v,t0=performance.now();
    const step=t=>{const k=Math.min(1,(t-t0)/700),e=1-Math.pow(1-k,3);el.textContent="฿"+baht(Math.round(v*e));if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)});
}
// quick date picks
$("#quick").onclick=e=>{const b=e.target.closest("[data-q]");if(!b)return;const t=iso(new Date());let a=t,o=addDays(t,1);
  if(b.dataset.q==="two")o=addDays(t,2);
  if(b.dataset.q==="weekend"){const dow=new Date(t+"T00:00:00").getDay(),toFri=(5-dow+7)%7;a=dow===6?t:addDays(t,dow===0?0:toFri);o=dow===0?addDays(t,1):addDays(a,dow===6?1:2)}
  $("#sIn").value=a;$("#sOut").value=o;$("#quick").querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));$("#searchForm").requestSubmit()};
// header state, scroll-spy, back-to-top, mobile book bar
const navLinks=[...document.querySelectorAll("#nav a")];
let ticking=false;
function onScroll(){ticking=false;const y=scrollY;
  $(".top").classList.toggle("scrolled",y>24);
  const adm=location.hash==="#admin";
  $("#totop").hidden=adm||y<700;
  const modalOpen=["#bkModal","#inqModal","#roomDetailModal","#compareModal","#myBookingModal","#lb"].some(s=>{const el=$(s);return el&&!el.hidden});
  const rr=document.getElementById("rooms")?.getBoundingClientRect();
  const inRooms=rr&&rr.top<innerHeight*.75&&rr.bottom>innerHeight*.25;
  $("#bookbar").hidden=adm||y<window.innerHeight*.6||modalOpen||inRooms;
  let cur=null,best=-1e9;navLinks.forEach(a=>{const t=document.querySelector(a.getAttribute("href"));if(!t)return;const tp=t.getBoundingClientRect().top;if(tp<140&&tp>best){best=tp;cur=a}});
  navLinks.forEach(a=>a.classList.toggle("on",a===cur&&y>200));
}
addEventListener("scroll",()=>{if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});
$("#totop").onclick=()=>scrollTo({top:0,behavior:calm?"auto":"smooth"});
onScroll();
// reveal sections that start below the fold (content stays visible without JS or with reduced motion)
if(!calm&&"IntersectionObserver" in window){
  const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target)}}),{rootMargin:"0px 0px -8% 0px"});
  document.querySelectorAll("#site section.s .wrap > *, #site section.s .split > *").forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add("reveal");io.observe(el)}});
}
// gallery lightbox + touch swipe gestures
let lbI=0,roomGallery=null,touchStartX=0,touchStartY=0,touchTarget=null;
function lbClose(){$("#lb").hidden=true;syncBodyLock();lbReturnFocus?.focus();lbReturnFocus=null;}
function lbShow(i){const g=roomGallery||C().gallery||[];if(!g.length)return;if($("#lb").hidden)lbReturnFocus=document.activeElement;lbI=(i+g.length)%g.length;const x=g[lbI];
  $("#lbImg").style.backgroundImage=`url('${photoUrl(x.id)}')`;$("#lbCap").textContent=(x.caption||"")+(g.length>1?`  ${lbI+1} / ${g.length}`:"");
  $("#lbPrev").hidden=g.length<=1;$("#lbNext").hidden=g.length<=1;
  $("#lb").hidden=false;syncBodyLock();$("#lbX").focus()}
document.addEventListener("click",e=>{const g=e.target.closest("[data-gi]");if(g){roomGallery=null;lbShow(+g.dataset.gi)}const b=e.target.closest("[data-room-gallery]");if(b){const r=rooms().find(x=>x.id===b.dataset.roomGallery);if(r){const list=rooms().filter(x=>x.active!==false);const title=isEn()?roomEnTitle(r,list):r.name;roomGallery=roomPhotos(r).map(id=>({id,caption:title}));lbShow(+(b.dataset.photoIdx||0))}}});
$("#lbX").onclick=lbClose;$("#lbPrev").onclick=()=>lbShow(lbI-1);$("#lbNext").onclick=()=>lbShow(lbI+1);
$("#lb").addEventListener("click",e=>{if(e.target.id==="lb")lbClose()});
document.addEventListener("keydown",e=>{if($("#lb").hidden)return;if(e.key==="Escape")lbClose();if(e.key==="ArrowLeft")lbShow(lbI-1);if(e.key==="ArrowRight")lbShow(lbI+1)});
document.addEventListener("touchstart",e=>{const t=e.touches?.[0];if(!t)return;touchStartX=t.clientX;touchStartY=t.clientY;touchTarget=e.target},{passive:true});
document.addEventListener("touchend",e=>{const t=e.changedTouches?.[0];if(!t||!touchTarget)return;const dx=t.clientX-touchStartX,dy=t.clientY-touchStartY;if(Math.abs(dx)<42||Math.abs(dx)<Math.abs(dy)*1.3)return;
  const dir=dx<0?1:-1;
  if(!$("#lb").hidden){lbShow(lbI+dir);return}
  if(touchTarget.closest?.("#rdStage")){activeDetailPhotoIdx+=dir;renderRoomDetail();return}
  const sw=touchTarget.closest?.("[data-swipe-room]");if(sw)stepRoomPhoto(sw.dataset.swipeRoom,dir);
},{passive:true});

/* ---------- live data ---------- */
(async()=>{
  const cl=window.claude; if(!cl||!cl.use)return;
  [db,user]=await Promise.all([cl.use("db"),cl.use("user")]);
  if(user){canEdit=user.canEdit?!!(await user.canEdit()):false;try{isOwner=!!(await user.isOwner())}catch(e){};try{uid=await user.id()}catch(e){};try{canWrite=await user.can("data.write")}catch(e){};canWrite=canWrite===false?false:null}
  $("#adminBtn").hidden=!canEdit;
  if(canEdit){[assets,downloads]=await Promise.all([cl.use("assets"),cl.use("downloads")])}
  if(!db){renderAdmin();return}
  db.doc("site/content").onSnapshot(s=>{S.contentLive=s.exists;S.content=s.exists?{...DEF.content,...s.data()}:{...DEF.content};renderSite();renderAdmin()},()=>{});
  db.collection("rooms").onSnapshot(q=>{S.roomsDb=q.docs.map(d=>({id:d.id,...d.data()}));renderSite();renderAdmin()},()=>{});
  db.collection("offers").onSnapshot(q=>{S.offersDb=q.docs.map(d=>({id:d.id,...d.data()}));renderSite();renderAdmin()},()=>{});
  db.doc("payment/config").onSnapshot(s=>{S.payment=s.exists?{promptpay:"",depositPct:30,...s.data()}:{promptpay:"",depositPct:30};if(S.tab==="api")renderAdmin()},()=>{});
  if(isOwner)db.collection("logs").onSnapshot(q=>{S.logs=q.docs.flatMap(d=>d.data().entries||[]).sort((a,b)=>String(b.at).localeCompare(String(a.at)));if(S.tab==="access")renderAdmin()},()=>{});
  db.doc("availability/summary").onSnapshot(s=>{const d=s.exists?(s.data().days||{}):{};S.availJson=canon(d);if(!canEdit){S.avail=d;renderRooms();applyPublicLang()}},()=>{});
  if(isOwner){
    db.doc("settings/integrations").onSnapshot(s=>{S.integ=s.exists?{...s.data()}:{};renderAdmin()},()=>{});
  }
  if(canEdit){
    db.collection("inventory").onSnapshot(q=>{inventoryData=q.docs.map(d=>({id:d.id,...d.data()}));if(S.tab==="inventory")renderAdmin()},()=>{});
    db.collection("events").onSnapshot(q=>{eventData=q.docs.map(d=>({id:d.id,...d.data()}));if(S.tab==="events")renderAdmin()},()=>{});
    db.collection("inbox").onSnapshot(q=>{S.inboxDocs=q.docs.map(d=>({id:d.id,...d.data()}));syncAvail();renderAdmin();renderRooms();applyPublicLang()},()=>{});
  }
  renderAdmin();
})();

/* ---------- Concept A: Marriott Contemporary UI Controller ---------- */
(()=>{
  const nav=$("#nav"), mobBtn=$("#navMobBtn");
  if(mobBtn&&nav){
    mobBtn.onclick=()=>{ nav.classList.toggle("mob-open"); };
    nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("mob-open")));
  }
  const fab=$("#conciergeFab"), panel=$("#conciergePanel"), closeC=$("#conciergeClose");
  if(fab&&panel){
    const toggleC=open=>{ panel.hidden=!open; fab.setAttribute("aria-expanded", String(open)); if(open) $("#conciergeQuestion")?.focus(); };
    fab.onclick=()=>toggleC(panel.hidden);
    if(closeC) closeC.onclick=()=>toggleC(false);
    document.querySelectorAll("[data-cq]").forEach(b=>b.onclick=()=>{ const q=$("#conciergeQuestion"); if(q){ q.value=b.dataset.cq; q.focus(); } });
  }
  const fbar=$("#roomFilterBar"), grid=$("#roomGrid");
  let activeFilter="all";
  const applyRoomFilter=()=>{
    if(!grid)return;
    grid.querySelectorAll("[data-room-card],[data-swipe-room],.lux-card,.room-card").forEach(card=>{
      const id=card.dataset.roomCard||card.dataset.swipeRoom||card.querySelector("[data-detail-room]")?.dataset.detailRoom||"";
      card.style.display=(activeFilter==="all"||id===activeFilter)?"":"none";
    });
  };
  const buildFilterBar=()=>{
    if(!fbar||typeof rooms!=="function")return;
    const list=rooms().filter(r=>r.active!==false);
    if(list.length<2){ fbar.innerHTML=""; return; }
    fbar.innerHTML=`<button type="button" class="rf-pill ${activeFilter==="all"?"active":""}" data-rf="all">${tx("ห้องพักทั้งหมด","All Rooms")}</button>`
      +list.map(r=>`<button type="button" class="rf-pill ${activeFilter===r.id?"active":""}" data-rf="${esc(r.id)}">${esc(LANG==="en"&&r.nameEn?r.nameEn:r.name)}</button>`).join("");
    fbar.querySelectorAll("[data-rf]").forEach(b=>b.onclick=()=>{ activeFilter=b.dataset.rf; buildFilterBar(); applyRoomFilter(); });
    applyRoomFilter();
  };
  if(grid){
    new MutationObserver(()=>{ buildFilterBar(); }).observe(grid, {childList:true});
    buildFilterBar();
    setTimeout(buildFilterBar, 500);
  }
  const sl=$("#staffLink"); if(sl){ sl.hidden=false; sl.href="/admin"; }
})();
