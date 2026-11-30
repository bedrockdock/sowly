/* ---- Supabase: inloggen en online tuin (alleen in de webversie; build.js voegt dit bestand toe) ---- */
/* De URL en de publishable key zijn niet geheim: ze staan altijd in de pagina. Wie wat mag, regelt supabase.sql. */
const SB_URL='https://xkreecbnockrjrisbswj.supabase.co';
const SB_KEY='sb_publishable_7JrHyuG9RPju02dWM8XaNA_UiEWYRHe';
const SB_V='2.118.0';
// supabase-js staat op sowly.eu zelf (docs/vendor, ophalen met node scripts/vendor.js), niet op een CDN:
// het draait in dezelfde pagina als de sessie.
async function sbLoad(){
  if(!window.supabase)await new Promise((ok,fail)=>{
    const s=document.createElement('script');
    s.src=`vendor/supabase-${SB_V}.js`;s.onload=ok;s.onerror=fail;
    document.head.appendChild(s);
  });
  return window.supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
}
