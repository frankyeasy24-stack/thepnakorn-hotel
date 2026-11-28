/* Load analytics only after explicit opt-in; never include personal information. */
(() => {
  const id=document.querySelector('meta[name="hotel-ga4"]')?.content;
  if(!id)return;
  const key='tpn_analytics_consent';
  function load(){if(window.gtag)return;window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};window.gtag('js',new Date());window.gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false});const tag=document.createElement('script');tag.async=true;tag.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(id);document.head.append(tag);}
  function set(v){localStorage.setItem(key,v);if(v==='yes'){load()}else if(window.gtag){window['ga-disable-'+id]=true;}banner.hidden=true;}
  const banner=document.createElement('aside');banner.setAttribute('aria-label','การตั้งค่าการวิเคราะห์');banner.style.cssText='padding:12px;border-top:1px solid #ccc;background:#fff;color:#171217;display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap';
  const msg=document.createElement('span');msg.textContent='อนุญาตคุกกี้สำหรับวิเคราะห์การใช้งานเว็บไซต์หรือไม่?';banner.append(msg);
  for(const [text,v] of [['อนุญาต','yes'],['ไม่อนุญาต','no']]){const b=document.createElement('button');b.type='button';b.className='btn btn-plain btn-sm';b.textContent=text;b.onclick=()=>{window['ga-disable-'+id]=v!=='yes';set(v)};banner.append(b);}
  document.body.append(banner);const pref=document.createElement('button');pref.type='button';pref.textContent='ตั้งค่าคุกกี้วิเคราะห์';pref.className='btn btn-plain btn-sm';pref.onclick=()=>banner.hidden=false;document.querySelector('footer .wrap')?.append(pref);
  const consent=localStorage.getItem(key);if(consent==='yes')load();banner.hidden=!!consent;
})();
