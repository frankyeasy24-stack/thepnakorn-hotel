// Generate valid HTML head, separated assets, and environment-dependent SEO metadata.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
const root = new URL('../',import.meta.url);
const read = f => readFileSync(new URL(f,root),'utf8');
const write = (f,s) => writeFileSync(new URL(f,root),s);
const page=read('src/page.html');
const site=JSON.parse(read('seed/export/site/content.json'));
const configPath=new URL('site-config.json',root);
const cfg=existsSync(configPath)?JSON.parse(readFileSync(configPath,'utf8')):{};
let origin='';
const raw=process.env.SITE_URL||cfg.siteUrl||'';
if(raw){const u=new URL(raw);if(!['https:','http:'].includes(u.protocol)||u.username||u.password||u.pathname!=='/'||u.search||u.hash)throw Error('SITE_URL must be the public website origin');origin=u.origin;}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const logo="/assets/logo.png";
const css=page.match(/<style>([\s\S]*?)<\/style>/)?.[1];
const js=page.match(/<script>\s*([\s\S]*?)<\/script>/)?.[1];
if(!css||!js)throw Error('Missing main CSS or JS');
const head=page.slice(0,page.indexOf('<style>')).replace(/<title>[\s\S]*?<\/title>/,'').replace(/<meta name="claude:[^>]*>/g,'').replace(/<script src="([^"]+)"><\/script>/g,'<script defer src="$1"></script>');
const body=page.slice(page.indexOf('</style>')+8).replace(/<script>[\s\S]*?<\/script>/,'');
const title=`${site.name} บุรีรัมย์ | ${site.nameEn} – ห้องพัก ประชุม และจัดเลี้ยง`;
const description='โรงแรมเทพนคร บุรีรัมย์ ที่พักพร้อมห้องพัก ห้องประชุม จัดเลี้ยง และสิ่งอำนวยความสะดวก ตรวจสอบราคาและส่งคำขอจองออนไลน์';
const hero=site.heroPhoto?`/optimized/${site.heroPhoto}.webp`:'';
const heroAvailable=hero&&existsSync(new URL('public'+hero,root));
const schema={'@context':'https://schema.org','@type':'Hotel',name:site.name,alternateName:site.nameEn,description,address:{'@type':'PostalAddress',streetAddress:site.address,addressCountry:'TH'},checkinTime:site.checkin,checkoutTime:site.checkout,...(site.phone?{telephone:site.phone}:{}),...(origin?{url:origin+'/'}:{}),...(origin&&heroAvailable?{image:origin+hero}:{})};
const analytics=/^G-[A-Z0-9]+$/.test(process.env.GA4_ID||cfg.ga4Id||'')?(process.env.GA4_ID||cfg.ga4Id):'';
const verify=process.env.GOOGLE_SITE_VERIFICATION||cfg.googleSiteVerification||'';
mkdirSync(new URL('public/assets/',root),{recursive:true});
write('public/assets/hotel.css',':root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0;font:14px system-ui,sans-serif}img{max-width:100%}[hidden]{display:none!important}\n'+css);
write('public/assets/hotel.js',js);
const html=`<!doctype html>
<html lang="th"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title><meta name="description" content="${esc(description)}">
${origin?`<link rel="canonical" href="${esc(origin)}/"><meta property="og:url" content="${esc(origin)}/">`:''}
<meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:locale" content="th_TH"><meta property="og:site_name" content="${esc(site.nameEn)}">
${origin&&heroAvailable?`<meta property="og:image" content="${esc(origin+hero)}">`:''}
${heroAvailable?`<link rel="preload" as="image" href="${esc(hero)}" fetchpriority="high">`:''}
<meta name="twitter:card" content="summary_large_image">${verify?`<meta name="google-site-verification" content="${esc(verify)}">`:''}
<script type="application/ld+json">${JSON.stringify(schema).replace(/</g,'\\u003c')}</script>
${logo?`<link rel="icon" href="${logo}">`:''}
${head}<link rel="stylesheet" href="/assets/hotel.css">
<script defer src="/api-shim.js"></script><script defer src="/assets/hotel.js"></script>
${analytics?`<meta name="hotel-ga4" content="${analytics}"><script defer src="/assets/analytics.js"></script>`:''}
</head><body>${body}</body></html>`;
write('public/index.html',html);
write('public/robots.txt',`User-agent: *\nAllow: /\nDisallow: /api/\n${origin?`Sitemap: ${origin}/sitemap.xml\n`:''}`);
write('public/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${origin?`<url><loc>${esc(origin)}/</loc></url>`:''}</urlset>\n`);
console.log('HTML',Buffer.byteLength(html),'bytes; CSS',Buffer.byteLength(css),'JS',Buffer.byteLength(js),'| canonical:',origin||'not configured');
