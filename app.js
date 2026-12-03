(function(){
'use strict';
const DATA=window.GUSH_DATA, P=DATA.places;
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let lang=localStorage.getItem('gushLang')||'he';
const he=()=>lang==='he';
const T={
he:{title:'הכל בגוש',subtitle:'אוכל, בגדים וחנויות בגוש עציון',search:'חפש',
 ph:'למשל: אני בנווה דניאל ורוצה שווארמה בין 50 ל-70 ש"ח',
 tabs:{home:'בית',food:'אוכל',clothes:'בגדים',shops:'חנויות'},
 locNone:'📍 בחרו מיקום כדי לראות מה הכי קרוב',locIs:'📍 מציג לפי:',change:'שינוי',myLoc:'המיקום שלי',
 welcomeH:'איפה אתם עכשיו? 👋',welcomeP:'נראה לכם מה הכי קרוב – אוכל, בגדים וחנויות בכל הגוש.',useGeo:'📍 השתמש במיקום שלי',orPick:'או בחרו יישוב:',
 cats:'מה מחפשים?',shopCats:'מה בחנויות?',foodCats:'מה באוכל?',allShops:'כל החנויות',all:'הכל',recFor:t=>`${t} קרוב אליך`,recWhy:'נבחר לפי: מרחק, דירוג גוגל ומספר ביקורות, ומה פתוח עכשיו',recWhyNoLoc:'נבחר לפי דירוג ומספר ביקורות (בחרו מיקום כדי לראות מה קרוב)',
 grp:{food:'אוכל',clothes:'בגדים ואופנה',shops:'חנויות'},places:n=>`${n} מקומות`,
 results:n=>`נמצאו ${n} מקומות`,sortedFrom:s=>` · ממוין לפי מרחק מ${s}`,
 openNow:'פתוח עכשיו',delivery:'🛵 יש משלוחים',deliv:'🛵 משלוחים',delivHow:'משלוחים',delivUnk:'משלוחים: לא ידוע',kosher:'עם כשרות',r4:'⭐ 4+',sortD:'הכי קרוב',sortR:'הכי מדורג',anyPrice:'💰 כל מחיר',onlyPriced:'רק עם מחירים',
 km:'ק"מ',reviews:'ביקורות',noRating:'אין דירוג עדיין',isOpen:'פתוח עכשיו',isClosed:'סגור עכשיו',hoursUnk:'שעות לא ידועות',today:'היום',closedToday:'סגור היום',
 call:'📞 חיוג',waze:'🚗 Waze',maps:'🗺️ מפה',menu:'📋 תפריט',rec:'💬 המלצה',noPhone:'אין טלפון',kashrut:'כשרות',
 noMenu:'📋 תפריט עדיין לא זמין',dishesNoPrice:'📋 יש רשימת מנות, בלי מחירים',dishRange:(a,b)=>`💰 מנות ${a}–${b} ₪`,
 priceEx:'💰 מחירים לדוגמה',src:'מקור',fromReviews:'📝',
 understood:'הבנתי:',kw:{deliv:'משלוחים',food:'אוכל',cat:'סוג',place:'איפה',from:'מאיפה',price:'מחיר',open:'פתוח עכשיו',occ:'אירוע / חגיגי',rec:'בקשת המלצה',name:'מקום'},
 priceNote:(n,m)=>`💡 מציג רק מקומות שיש לנו מהם מחירי מנות אמיתיים (${n} מקומות). ${m} מקומות מתאימים עוד בלי מחירים – הם מוסתרים בסינון הזה.`,
 targetNone:s=>`לא מצאנו מקום כזה ב${s}, אז מוצגים הכי קרובים בגוש.`,
 fitY:'✓ מתאים לאירועים – לפי המקור',fitU:'? לא ידוע אם יש בגדי ערב – כדאי להתקשר ולשאול',fitN:'✗ כנראה לא לאירוע – לפי המקור',
 empty:'לא מצאנו מקום שמתאים. נסו מילים אחרות או להסיר סינון.',
 menuTitle:'תפריט',menuSrc:(s,d,v)=>`מקור: ${s}${v?` (${v})`:''} · נבדק ${d}. מחירים יכולים להשתנות – כדאי לוודא מול המקום.`,menuNone:'אין לנו עדיין תפריט עם מחירים למקום הזה. אם אתם יודעים מחירים – אפשר להוסיף אותם לקובץ המחירים.',
 dishListNote:s=>`רשימת מנות (בלי מחירים) מ-${s}:`,
 recTitle:'💬 המלצה לפי הנתונים',disc:'זו המלצה אוטומטית שמחושבת מנתונים אמיתיים (דירוג גוגל, מספר ביקורות, מחירי תפריט ומרחק). היא לא טעם אישי, ואין בה מידע שלא מופיע במקורות.',
 geoFail:'לא הצלחנו לקבל מיקום. בחרו יישוב מהרשימה.',installT:'📲 רוצים את הכל בגוש במסך הבית?',installP:'אפשר להתקין את האתר כאפליקציה, בלי חנות אפליקציות.',install:'התקנה',installApp:'התקנת האפליקציה',installLater:'לא עכשיו',installGuideTitle:'התקנת האפליקציה',installGuideLead:'אפשר להוסיף את «הכל בגוש» למסך הבית ולפתוח אותו כמו אפליקציה, בלי לעבור דרך החנות.',installAndroid:'באנדרואיד (Chrome)',installAndroid1:'לחצו על תפריט שלוש הנקודות בפינה של הדפדפן',installAndroid2:'בחרו «הוספה למסך הבית» או «Install app» / «התקנת האפליקציה»',installAndroid3:'אשרו, ואז פתחו את הסמל ממסך הבית',installIphone:'באייפון (Safari)',installIphoneNote:'צריך לפתוח את האתר ב־Safari. אם הגעתם מוואטסאפ או מ־Chrome, העתיקו את הכתובת ופתחו אותה ב־Safari.',installIphone1:'לחצו על כפתור השיתוף (ריבוע עם חץ למעלה)',installIphone2:'גללו ובחרו «הוסף למסך הבית» / Add to Home Screen',installIphone3:'לחצו «הוסף», ואז פתחו את הסמל ממסך הבית',installOther:'במחשב או בדפדפן אחר',installOtherP:'ב־Chrome אפשר לפעמים ללחוץ על סמל ההתקנה בשורת הכתובת. אם אין אפשרות כזו, עקבו אחרי ההוראות של אנדרואיד או אייפון.',
 footer:'גרסה 2 (ניסיון). נתונים ממקורות ציבוריים: Israel.com, אתרי ההזמנות והתפריטים של המקומות, דירוגי גוגל (דרך Exa Places), TiyulMap, דפי זהב ואתרי כשרות. מחיר, דירוג ושעות מוצגים רק כשנמצאו במקור – חסר = "לא ידוע". מרחק בקו אוויר.',updated:'עודכן',refreshLatest:'רענון לגרסה האחרונה',verLabel:'גרסה'},
en:{title:'All in Gush',subtitle:'Food, clothes & shops in Gush Etzion',search:'Search',
 ph:'e.g. shawarma in Neve Daniel 50-70 NIS',
 tabs:{home:'Home',food:'Food',clothes:'Clothes',shops:'Shops'},
 locNone:'📍 Choose a location to see what\'s closest',locIs:'📍 Showing from:',change:'Change',myLoc:'My location',
 welcomeH:'Where are you now? 👋',welcomeP:'We\'ll show what\'s closest – food, clothes and shops across the Gush.',useGeo:'📍 Use my location',orPick:'or pick a town:',
 cats:'What are you looking for?',shopCats:'Browse shops',foodCats:'Browse food',allShops:'All shops',all:'All',recFor:t=>`${t} near you`,recWhy:'Picked by distance, Google rating & review count, and what\'s open now',recWhyNoLoc:'Picked by rating & review count (choose a location to see what\'s near)',
 grp:{food:'Food',clothes:'Clothes & fashion',shops:'Shops'},places:n=>`${n} places`,
 results:n=>`${n} places found`,sortedFrom:s=>` · sorted by distance from ${s}`,
 openNow:'Open now',delivery:'🛵 Delivery',deliv:'🛵 Delivery',delivHow:'Delivery',delivUnk:'Delivery: unknown',kosher:'Kosher cert.',r4:'⭐ 4+',sortD:'Closest',sortR:'Top rated',anyPrice:'💰 Any price',onlyPriced:'With prices only',
 km:'km',reviews:'reviews',noRating:'No rating yet',isOpen:'Open now',isClosed:'Closed now',hoursUnk:'Hours unknown',today:'Today',closedToday:'Closed today',
 call:'📞 Call',waze:'🚗 Waze',maps:'🗺️ Map',menu:'📋 Menu',rec:'💬 Opinion',noPhone:'No phone',kashrut:'Kashrut',
 noMenu:'📋 Menu not available yet',dishesNoPrice:'📋 Dish list, no prices',dishRange:(a,b)=>`💰 Dishes ${a}–${b} NIS`,
 priceEx:'💰 Example prices',src:'Source',fromReviews:'📝',
 understood:'Understood:',kw:{deliv:'delivery',food:'food',cat:'type',place:'where',from:'from',price:'price',open:'open now',occ:'event / formal',rec:'asking for advice',name:'place'},
 priceNote:(n,m)=>`💡 Showing only places with real dish prices (${n}). ${m} more matching places have no prices yet and are hidden by this filter.`,
 targetNone:s=>`No such place in ${s}, showing the closest in the Gush.`,
 fitY:'✓ Suits events – per source',fitU:'? Unknown if they carry evening wear – call to ask',fitN:'✗ Probably not for an event – per source',
 empty:'Nothing matched. Try other words or remove a filter.',
 menuTitle:'Menu',menuSrc:(s,d,v)=>`Source: ${s}${v?` (${v})`:''} · checked ${d}. Prices may change – confirm with the place.`,menuNone:'We don\'t have a priced menu for this place yet. If you know prices, add them to the prices file.',
 dishListNote:s=>`Dish list (no prices) from ${s}:`,
 recTitle:'💬 Data-based opinion',disc:'This is an automatic opinion computed from real data (Google rating, review count, menu prices, distance). It is not personal taste and adds nothing beyond the sources.',
 geoFail:'Could not get your location. Please pick a town.',installT:'📲 Want All in Gush on your home screen?',installP:'You can install the site as an app, with no app store.',install:'Install',installApp:'Install the app',installLater:'Not now',installGuideTitle:'Install the app',installGuideLead:'Add “All in Gush” to your home screen and open it like an app, with no app store.',installAndroid:'On Android (Chrome)',installAndroid1:'Tap the three-dot menu in the corner of the browser',installAndroid2:'Choose “Add to Home screen” or “Install app”',installAndroid3:'Confirm, then open the icon from your home screen',installIphone:'On iPhone (Safari)',installIphoneNote:'The site must be opened in Safari. If you arrived from WhatsApp or Chrome, copy the address and open it in Safari.',installIphone1:'Tap the Share button (a square with an arrow pointing up)',installIphone2:'Scroll and choose “Add to Home Screen” / «הוסף למסך הבית»',installIphone3:'Tap Add, then open the icon from your home screen',installOther:'On a computer or another browser',installOtherP:'In Chrome you can sometimes click the install icon in the address bar. If it is not there, follow the Android or iPhone steps.',
 footer:'Version 2 (beta). Data from public sources: Israel.com, the places\' own ordering/menu sites, Google ratings (via Exa Places), TiyulMap, Dapei Zahav and kashrut listings. Price, rating and hours appear only when found in a source – missing = "unknown". Distances are straight-line.',updated:'Updated',refreshLatest:'Refresh to latest',verLabel:'Version'}};
const t=k=>T[lang][k];

let deferredPrompt=null;
const isStandalone=()=>window.matchMedia('(display-mode: standalone)').matches||window.matchMedia('(display-mode: fullscreen)').matches||!!navigator.standalone;
const isIOS=()=>/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const isAndroid=()=>/Android/i.test(navigator.userAgent);
function syncInstallUI(){
  document.documentElement.classList.toggle('standalone',isStandalone());
  const b=$('installPerm');if(b)b.hidden=isStandalone();
}
function installBannerHtml(){
  if(isStandalone()||localStorage.getItem('gushInstallHide')==='1')return '';
  return `<div class="install show" id="install" role="region" aria-label="${esc(t('installApp'))}"><div class="install-body"><b>${t('installT')}</b><span>${t('installP')}</span></div><button type="button" class="install-go" id="installBtn" data-install="1">${t('install')}</button><button type="button" class="install-x" id="installDismiss" aria-label="${esc(t('installLater'))}">✕</button></div>`;
}
function installLinkHtml(){
  if(isStandalone())return '';
  return `<button type="button" class="ilink" data-install="1">📲 ${t('installApp')}</button>`;
}
function versionBarHtml(){
  return `<div class="swbar"><span class="sm">${t('verLabel')}: <code class="swver">…</code></span> <button type="button" class="swrefresh" data-swrefresh="1">${t('refreshLatest')}</button></div>`;
}
async function fillSwVersion(){
  let v='';
  try{const txt=await fetch('sw.js',{cache:'no-store'}).then(r=>r.text());const m=txt.match(/const V='([^']+)'/);if(m)v=m[1]}catch(err){}
  document.querySelectorAll('.swver').forEach(el=>{if(v)el.textContent=v});
}
async function forceRefresh(){
  try{
    if(navigator.serviceWorker){const regs=await navigator.serviceWorker.getRegistrations();await Promise.all(regs.map(r=>r.unregister()))}
    if(window.caches){const ks=await caches.keys();await Promise.all(ks.map(k=>caches.delete(k)))}
  }catch(err){}
  location.reload();
}

function guideHtml(){
  const ios=isIOS();
  const andBlock=`<div class="istep${ios?'':' first'}"><h4>🤖 ${t('installAndroid')}</h4><ol><li>${t('installAndroid1')}</li><li>${t('installAndroid2')}</li><li>${t('installAndroid3')}</li></ol></div>`;
  const iosBlock=`<div class="istep${ios?' first':''}"><h4>🍎 ${t('installIphone')}</h4><p class="note">${t('installIphoneNote')}</p><ol><li>${t('installIphone1')}</li><li>${t('installIphone2')}</li><li>${t('installIphone3')}</li></ol></div>`;
  const extra=(!ios&&!isAndroid())?`<div class="istep"><h4>${t('installOther')}</h4><p class="sm">${t('installOtherP')}</p></div>`:'';
  return `<div class="iguide" id="installGuide"><h3>📲 ${t('installGuideTitle')}</h3><p>${t('installGuideLead')}</p>${ios?iosBlock+andBlock:andBlock+iosBlock}${extra}</div>`;
}
async function tryInstall(){
  if(isStandalone())return;
  if(deferredPrompt){
    deferredPrompt.prompt();
    try{await deferredPrompt.userChoice}catch(err){}
    deferredPrompt=null;
    const i=$('install');if(i)i.remove();
    return;
  }
  openSheet(guideHtml());
}
function dismissInstall(){
  localStorage.setItem('gushInstallHide','1');
  const i=$('install');if(i)i.remove();
}
const SETT_EN={'נווה דניאל':'Neve Daniel','אפרת':'Efrat','אלעזר':'Elazar','אלון שבות':'Alon Shvut','כפר עציון':'Kfar Etzion','מגדל עוז':'Migdal Oz','בת עין':'Bat Ayin','הר גילה':'Har Gilo','תקוע':'Tekoa','ביתר עילית':'Beitar Illit','ראש צורים':'Rosh Tzurim','נוקדים':'Nokdim','כרמי צור':'Karmei Tzur','צומת הגוש':'Gush Etzion Junction'};
const CAT_EN={'שווארמה':'Shawarma','פלאפל':'Falafel','פיצה':'Pizza','המבורגר':'Burgers','סושי ואסייתי':'Sushi & Asian','חומוס':'Hummus','בשרים וגריל':'Meat & grill','מאפייה':'Bakery','בית קפה':'Café','קינוחים וגלידה':'Desserts & ice cream','מקסיקני':'Mexican','מרקים':'Soups','מזון מהיר':'Fast food','מעדנייה/דלי':'Deli','מסעדת יקב':'Winery restaurant','דגים':'Fish','מסעדה':'Restaurant',
 'בגדים':'Clothes','אופנה':'Fashion','בגדי נשים':'Women\'s wear','בגדי גברים':'Men\'s wear','בגדי ילדים':'Kids\' wear','תינוקות וילדים':'Baby & kids','נעליים':'Shoes','חליפות':'Suits','שמלות כלה':'Bridal','שמלות לאירועים':'Event dresses','אירועים':'Events','אקססוריז':'Accessories','ציוד שטח':'Outdoor gear','יד שנייה':'Second-hand','גרביונים':'Tights',
 'סלולר':'Phones','תיקונים':'Repairs','מוצרי חשמל':'Appliances','תיקון מחשבים':'Computer repair','סופרמרקט':'Supermarket','מרכז קניות':'Shopping center','כלי בית':'Housewares','מתנות':'Gifts','בית וגן':'Home & garden','כללי':'General store','פארם וטיפוח':'Pharmacy & beauty','חיות מחמד':'Pets'};
const KT_EN={'חלבי':'Dairy','בשרי':'Meat','פרווה':'Parve'};
const KASH_EN={'רבנות גוש עציון':'Gush Etzion Rabbinate','רבנות גוש עציון מהדרין':'Gush Etzion Rabbinate Mehadrin','רבנות אפרת':'Efrat Rabbinate','בד"ץ העדה החרדית':'Badatz Edah HaCharedis','בד"ץ בית יוסף':'Badatz Beit Yosef','הרב לנדא (בני ברק)':'Rav Landau','בד"ץ חוג חתם סופר בני ברק':'Badatz Chug Chatam Sofer','הרב מחפוד':'Rav Machpud','רבנות ביתר עילית':'Beitar Illit Rabbinate','בד"ץ הרב רובין':'Badatz Rav Rubin','בד"ץ יורה דעה (הרב מחפוד)':'Badatz Yoreh Deah','צהר':'Tzohar','הרב אשר וייס':'Rav Asher Weiss'};
const SORDER=['נווה דניאל','אפרת','אלעזר','אלון שבות','צומת הגוש','כפר עציון','מגדל עוז','ראש צורים','בת עין','ביתר עילית','הר גילה','תקוע','נוקדים','כרמי צור'];
const has=(p,...c)=>c.some(x=>p.categories.includes(x));
// ---------- tiles ----------
const TILES=[
 {id:'dairy',g:'food',e:'🧀',he:'אוכל חלבי',en:'Dairy food',f:p=>p.section==='food'&&p.kosher_type==='חלבי'},
 {id:'meat',g:'food',e:'🍖',he:'אוכל בשרי',en:'Meat food',f:p=>p.section==='food'&&(p.kosher_type==='בשרי'||has(p,'בשרים וגריל','שווארמה','המבורגר'))},
 {id:'pizza',g:'food',e:'🍕',he:'פיצה',en:'Pizza',f:p=>has(p,'פיצה')},
 {id:'shawarma',g:'food',e:'🥙',he:'שווארמה ופלאפל',en:'Shawarma & falafel',f:p=>has(p,'שווארמה','פלאפל','חומוס')},
 {id:'burger',g:'food',e:'🍔',he:'המבורגר',en:'Burgers',f:p=>has(p,'המבורגר')},
 {id:'cafe',g:'food',e:'☕',he:'בתי קפה',en:'Cafés',f:p=>has(p,'בית קפה')},
 {id:'bakery',g:'food',e:'🥐',he:'מאפיות',en:'Bakeries',f:p=>has(p,'מאפייה')},
 {id:'sweets',g:'food',e:'🍦',he:'גלידה וקינוחים',en:'Ice cream & desserts',f:p=>has(p,'קינוחים וגלידה')},
 {id:'sushi',g:'food',e:'🍣',he:'סושי ואסייתי',en:'Sushi & Asian',f:p=>has(p,'סושי ואסייתי')},
 {id:'rest',g:'food',e:'🍽️',he:'מסעדות',en:'Restaurants',f:p=>has(p,'מסעדה','מסעדת יקב','דגים','מקסיקני','מעדנייה/דלי')},
 {id:'clothes',g:'clothes',e:'👕',he:'בגדים',en:'Clothes',f:p=>p.section==='clothes'&&!(p.categories.length&&p.categories.every(c=>['נעליים','ציוד שטח'].includes(c)))},
 {id:'events',g:'clothes',e:'👗',he:'בגדים לאירועים',en:'Event wear',f:p=>p.section==='clothes'&&p.festive===true},
 {id:'women',g:'clothes',e:'👚',he:'בגדי נשים',en:'Women\'s wear',f:p=>has(p,'בגדי נשים')},
 {id:'men',g:'clothes',e:'👔',he:'בגדי גברים',en:'Men\'s wear',f:p=>has(p,'בגדי גברים','חליפות')},
 {id:'kids',g:'clothes',e:'🧸',he:'בגדי ילדים',en:'Kids\' clothes',f:p=>has(p,'בגדי ילדים','תינוקות וילדים')},
 {id:'shoes',g:'clothes',e:'👟',he:'נעליים',en:'Shoes',f:p=>has(p,'נעליים')},
 {id:'elec',g:'shops',e:'📱',he:'חשמל וסלולר',en:'Electronics & phones',f:p=>has(p,'מוצרי חשמל','סלולר','תיקון מחשבים','תיקונים')},
 {id:'super',g:'shops',e:'🛒',he:'סופרמרקטים',en:'Supermarkets',f:p=>has(p,'סופרמרקט')},
 {id:'home',g:'shops',e:'🏠',he:'בית ומתנות',en:'Home, garden & gifts',f:p=>has(p,'כלי בית','מתנות','בית וגן','כללי','ריהוט','פרחים','יודאיקה','צעצועים')},
 {id:'optics',g:'shops',e:'👓',he:'אופטיקה',en:'Optics',f:p=>has(p,'משקפיים')},
 {id:'books',g:'shops',e:'📚',he:'ספרים ויצירה',en:'Books & crafts',f:p=>has(p,'ספרים וכלי כתיבה','יצירה ותחביבים')},
 {id:'pharm',g:'shops',e:'💊',he:'פארם וטיפוח',en:'Pharmacy & beauty',f:p=>has(p,'פארם וטיפוח','מוצרי טבע ובריאות','מספרה')},
 {id:'malls',g:'shops',e:'🏬',he:'מרכזי קניות',en:'Shopping centers',f:p=>has(p,'מרכז קניות')},
 {id:'other',g:'shops',e:'📦',he:'שונות',en:'Other shops',f:p=>p.section==='shops'&&!has(p,'מוצרי חשמל','סלולר','תיקון מחשבים','תיקונים','סופרמרקט','כלי בית','מתנות','בית וגן','כללי','ריהוט','פרחים','יודאיקה','צעצועים','משקפיים','ספרים וכלי כתיבה','יצירה ותחביבים','פארם וטיפוח','מוצרי טבע ובריאות','מספרה','מרכז קניות')}];
TILES.forEach(x=>x.n=P.filter(x.f).length);
const TL=x=>he()?x.he:x.en;
const HIDDEN_TILES=[
 {id:'craft',g:'shops',e:'🎨',he:'יצירה ותחביבים',en:'Crafts & hobbies',n:0,f:p=>has(p,'יצירה ותחביבים')},
 {id:'toys',g:'shops',e:'🧸',he:'צעצועים',en:'Toys',n:0,f:p=>has(p,'צעצועים')},
 {id:'judaica',g:'shops',e:'📿',he:'יודאיקה',en:'Judaica',n:0,f:p=>has(p,'יודאיקה')},
 {id:'build',g:'shops',e:'🔨',he:'חומרי בניין',en:'Building supplies',n:0,f:p=>has(p,'חומרי בניין')},
 {id:'drinks',g:'shops',e:'🍷',he:'משקאות',en:'Drinks',n:0,f:p=>has(p,'משקאות ואלכוהול')},
 {id:'pets',g:'shops',e:'🐾',he:'חיות מחמד',en:'Pets',n:0,f:p=>has(p,'חיות מחמד')}];
const tileById=id=>TILES.find(x=>x.id===id)||HIDDEN_TILES.find(x=>x.id===id);
// ---------- state ----------
const st={view:'home',tile:null,q:'',parsed:null,deliv:false,open:false,kosher:false,minr:0,sort:'dist',price:'',me:null,sett:localStorage.getItem('gushSett')||''};
try{const m=JSON.parse(localStorage.getItem('gushMe')||'null');if(m)st.me=m}catch(e){}
// ---------- helpers ----------
function hav(a,b,c,d){const R=6371,p=Math.PI/180,x=(d-b)*p*Math.cos((a+c)/2*p),y=(c-a)*p;return R*Math.hypot(x,y)}
function nowIL(){const f=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Jerusalem',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date());const g=k=>f.find(x=>x.type===k).value;let h=+g('hour');if(h===24)h=0;return{d:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(g('weekday')),m:h*60+(+g('minute'))}}
const mins=s=>{const[a,b]=s.split(':');return +a*60+(+b)};
function openState(p){if(!p.hours)return null;const n=nowIL();const today=p.hours[n.d]||[],yest=p.hours[(n.d+6)%7]||[];
 for(const[a,b]of today){let A=mins(a),B=mins(b);if(B===0)B=1440;if(B<=A){if(n.m>=A)return true}else if(n.m>=A&&n.m<B)return true}
 for(const[a,b]of yest){let A=mins(a),B=mins(b);if(B<A&&B!==0&&n.m<B)return true}return false}
function todayHours(p){if(!p.hours)return null;const r=p.hours[nowIL().d]||[];if(!r.length)return t('closedToday');return r.map(([a,b])=>`${a}–${b==='24:00'?'00:00':b}`).join(', ')}
function openUntil(p){if(!p.hours)return null;const n=nowIL();for(const[s,e]of(p.hours[n.d]||[])){let A=mins(s),B=mins(e);if(B===0)B=1440;if(B<=A)B+=1440;if(n.m>=A&&n.m<B)return e==='24:00'?'00:00':e}
 for(const[s,e]of(p.hours[(n.d+6)%7]||[])){let A=mins(s),B=mins(e);if(B<A&&B!==0&&n.m<B)return e}return null}
const staleTxt=p=>p.menu&&p.menu.stale?(he()?p.menu.note_he:p.menu.note_en):'';
function priceBrief(p){if(p.section==='food'){const mp=menuPrices(p);if(mp.length){const v=mp.map(i=>i.price);return t('dishRange')(Math.min(...v),Math.max(...v))+(p.menu.stale?(he()?' (מ-2018, כנראה לא עדכני)':' (2018, likely outdated)'):'')}return ''}
 const ex=p.price_examples||[];if(ex.length){const e=ex[0];return `💰 ${he()?e.item_he:e.item_en}: ${e.price}`}return ''}
function hoursBrief(p){const th=todayHours(p);if(!th)return '';const u=openState(p)===true?openUntil(p):null;return `🕒 ${t('today')}: ${th}${u?` · ${he()?'פתוח עד':'open until'} ${u}`:''}`}
const sName=s=>he()?s:(SETT_EN[s]||s);
const cName=c=>he()?c:(CAT_EN[c]||c);
function origin(){if(st.me)return st.me;if(st.sett&&DATA.settlements[st.sett])return DATA.settlements[st.sett];return null}
function originLabel(){return st.me?t('myLoc'):st.sett?sName(st.sett):''}
const dist=(p,o)=>o?hav(o.lat,o.lng,p.lat,p.lng):null;
const radj=p=>p.rating?(p.rating*p.rating_count+4.2*8)/(p.rating_count+8):3.7;
function stars(r){const f=Math.round(r);let s='';for(let i=1;i<=5;i++)s+=i<=f?'★':'☆';return s}
const pname=p=>he()?p.name:(p.name_en||p.name);
const fmtKm=d=>d==null?'':(d<1?d.toFixed(2):d.toFixed(1))+' '+t('km');
const median=a=>{if(!a.length)return null;const s=[...a].sort((x,y)=>x-y);return s[Math.floor(s.length/2)]};
const menuPrices=p=>p.menu&&p.menu.has_prices?p.menu.items.filter(i=>i.price&&!i.extra):[];
// ---------- parsing ----------
const FOOD=[[/שו?וא?ר?מ|שאו?ר?מ|shawa?rma|shwarma/i,'shawarma'],[/פלאפל|falafel/i,'shawarma'],[/חומוס|hummus/i,'shawarma'],[/פיצ|pizz/i,'pizza'],[/בורגר|המבורג|burger/i,'burger'],[/סושי|אסייתי|סיני|sushi|asian|chinese/i,'sushi'],[/קפה|cafe|café|coffee/i,'cafe'],[/מאפי|מאפה|לחם|בייגל|עוגה|bakery|bagel|bread|cake/i,'bakery'],[/גליד|קינוח|וופל|ice ?cream|dessert|waffle/i,'sweets'],[/חלבי|dairy/i,'dairy'],[/בשרי|בשר|סטייק|גריל|על האש|\bmeat\b|steak|grill/i,'meat'],[/מסעד|restaurant/i,'rest']];
const SHOP=[[/ספר|ספרים|סטימצקי|כלי כתיבה|מכשירי כתיבה|ציוד משרדי|ציוד בית ספר|דפים|book|stationery|steimatzky/i,'books'],[/יצירה|ענק היצירה|אומנות|אמנות|צבעים לציור|craft|art suppl/i,'craft'],[/צעצוע|משחקי|בימבה|toy/i,'toys'],[/יודאיקה|תפילין|מזוזה|ספרי קודש|תשמישי קדושה|כיפות|judaica|tefillin|mezuzah/i,'judaica'],[/פארם|סופר.?פארם|בית מרקחת|משקפיים|אופטיקה|אופטיק|טבע|ויטמינ|pharm|optic|glasses|vitamin/i,'pharm'],[/חומרי בניין|כלי עבודה|צבע לבית|טמבור|ברגים|hardware|building mat|tools|paint/i,'build'],[/משקאות|(?:^|\s)[הב]?יין(?:\s|$)|אלכוהול|וויסקי|wine|liquor|drinks/i,'drinks'],[/בגדי? ?ילדים|תינוק|kids'? ?cloth|baby/i,'kids'],[/נעל|shoe|sneaker/i,'shoes'],[/אייפון|טלפון|סלולר|פלאפון|מחשב|חשמל|מקרר|מכונת כביסה|תנור|טלוויזי|iphone|phone|mobile|electronic|fridge|washing|appliance|laptop|computer/i,'elec'],[/סופר|מכולת|supermarket|grocer/i,'super'],[/חיות|כלב|חתול|\bpets?\b|dog|cat food/i,'pets'],[/כלי בית|מתנ|gift|homeware/i,'home'],[/קניון|מרכז מסחרי|mall|shopping cent/i,'malls'],[/בגד|שמל|חולצ|חליפ|מכנס|חצאית|אופנ|ללבוש|clothes|clothing|dress|shirt|suit|fashion|skirt|wear/i,'clothes']];
const OCC=/חתונ|אירוע|חגיג|ערב|בר ?מצו|בת ?מצו|אלגנט|שבת חתן|wedding|event|formal|party|festive|mitzvah|elegant|evening/i;
const REC=/שווה|ממליץ|מומלץ|תמליץ|המלצ|כדאי|recommend|worth|should i|is it good/i;
const PLACE_RX=[[/נו?וה ?דניאל|neve ?dani?y?el/i,'נווה דניאל'],[/אפרת|efrat/i,'אפרת'],[/אלעזר|el'?azar/i,'אלעזר'],[/אלון ?שבות|alon ?shv?u?t/i,'אלון שבות'],[/צומת|רמי ?לוי|קניון הרים|junction|rami ?levy|harim/i,'צומת הגוש'],[/כפר ?עציון|kfar ?etz?ion/i,'כפר עציון'],[/מגדל ?עוז|migdal ?oz/i,'מגדל עוז'],[/בת ?עין|bat ?ayin/i,'בת עין'],[/הר ?גילה|har ?gil+o/i,'הר גילה'],[/תקוע|teko?a/i,'תקוע'],[/ביתר|beitar|betar/i,'ביתר עילית'],[/ראש ?צורים|rosh ?tz?urim/i,'ראש צורים'],[/נוקדים|nokdim/i,'נוקדים'],[/כרמי ?צור|karmei ?tz?ur/i,'כרמי צור']];
const norm=s=>s.toLowerCase().replace(/[׳'"`’\-–|()]/g,' ').replace(/\s+/g,' ').trim();
function nameMatch(q){const nq=' '+norm(q)+' ';const out=[];
 for(const p of P){for(const n of [p.name,p.name_en].filter(Boolean)){const parts=norm(n).split(' – ')[0];const core=norm(n.split(/[–(|-]/)[0]);
  if(core.length>=3&&(nq.includes(' '+core+' ')||new RegExp(' [בלמהו]'+core.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+' ').test(nq))&&!PLACE_RX.some(([rx])=>rx.test(core)&&core.split(' ').length<=2)){p._mc=core;out.push(p);break}}}
 return out}
// ---------- smart search v2: phrase / product / audience (search1) ----------
const S2={he:{
 prod:'מוצר',aud:'קהל',fixed:'תיקנתי',
 found:'המוצר שנמצא',more:'גרסאות נוספות בחנות',noPrice:'מחיר לא ידוע',
 none:(q)=>`לא מצאנו את המוצר "${q}" במחירונים שלנו.`,
 noneNoCand:'נסו שם אחר, או חפשו לפי קטגוריה (למשל "בגדי ילדים" או "אקססוריז").',
 cand:'חנויות שעשויות למכור (לא אומת שיש להן – כדאי להתקשר ולשאול):',
 near:(q)=>`לא נמצא בדיוק "${q}" — הכי קרוב מבין המחירונים שלנו (מתאים רק לחלק מהמילים):`,
 storeNoItem:(s,q)=>`ב"${s}" לא מצאנו את "${q}" במחירון שלנו.`,
 missing:(s)=>`"${s}" לא נמצאה ברשימת החנויות שלנו בגוש עציון (לא מצאנו סניף).`,
 audNoExplicit:(a)=>`אף חנות לא מציינת במפורש ${a} – מוצגות חנויות בגדי ילדים (בנים ובנות) וחנויות למשפחה כולה.`,
 audHidden:(n)=>`${n} חנויות בגדים נוספות לא מוצגות כי אין לנו מידע על קהל היעד שלהן.`,
 audWho:{boys:'בגדי בנים',girls:'בגדי בנות',women:'בגדי נשים',men:'בגדי גברים',babies:'בגדי תינוקות'},
 audUnk:'קהל לא ידוע',
 srcL:'מקור',stale:'⚠️ ישן'},
en:{
 prod:'Product',aud:'For',fixed:'Corrected',
 found:'Matching item',more:'More versions in this store',noPrice:'price unknown',
 none:(q)=>`We couldn't find "${q}" in any price list we have.`,
 noneNoCand:'Try another name, or browse by category (e.g. "kids\' wear" or "accessories").',
 cand:'Stores that might sell it (not verified — call and ask):',
 near:(q)=>`No exact match for "${q}" — closest in our price lists (matches only some of the words):`,
 storeNoItem:(s,q)=>`We didn't find "${q}" in the price list of "${s}".`,
 missing:(s)=>`"${s}" is not in our Gush Etzion store list (no branch found).`,
 audNoExplicit:(a)=>`No store explicitly says it sells ${a}; showing kids' wear (boys & girls) and whole-family stores.`,
 audHidden:(n)=>`${n} more clothing stores are hidden because we have no info on who they're for.`,
 audWho:{boys:"boys' wear",girls:"girls' wear",women:"women's wear",men:"men's wear",babies:"baby wear"},
 audUnk:'Audience unknown',
 srcL:'Source',stale:'⚠️ old'}};
const s2=k=>S2[he()?'he':'en'][k];
const AUDI={boys:{he:'בנים',en:'Boys',e:'👦'},girls:{he:'בנות',en:'Girls',e:'👧'},women:{he:'נשים',en:'Women',e:'👩'},men:{he:'גברים',en:'Men',e:'👨'},babies:{he:'תינוקות',en:'Babies',e:'👶'},kids:{he:'ילדים (בנים ובנות)',en:'Kids (boys & girls)',e:'🧒'},family:{he:'כל המשפחה',en:'Whole family',e:'👪'}};
// --- text helpers (final letters folded, quotes dropped so ג'ינס = גינס) ---
const FIN={'ך':'כ','ם':'מ','ן':'נ','ף':'פ','ץ':'צ'};
const nz=s=>(s||'').toLowerCase().replace(/[\u0591-\u05C7]/g,'').replace(/['׳’`"״“”]/g,'').replace(/[()\[\],.:;!?|–—\-_\/*+&%₪]/g,' ').replace(/[ךםןףץ]/g,c=>FIN[c]).replace(/\s+/g,' ').trim();
const HEBRX=/[\u0590-\u05FF]/;
const PREF=/^[והבלמשכ]/;
const SUF=['ימ','ות','ית','ה','ת','י'];
function stems(w){const out=new Set([w]);const base=[w];let c=w;for(let i=0;i<2;i++){if(PREF.test(c)&&c.length>=4&&(i===0||w[0]==='ו')){c=c.slice(1);base.push(c);out.add(c)}}
 for(const b of base){let cur=b;for(let k=0;k<2;k++){let hit=false;for(const s of SUF){if(cur.endsWith(s)&&cur.length-s.length>=3){cur=cur.slice(0,-s.length);out.add(cur);hit=true;break}}if(!hit)break}}
 return out}
function ed1(a,b){if(a===b)return true;const la=a.length,lb=b.length;if(Math.abs(la-lb)>1)return false;let i=0;while(i<la&&i<lb&&a[i]===b[i])i++;
 if(la===lb)return a.slice(i+1)===b.slice(i+1)||(a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2));
 return la>lb?a.slice(i+1)===b.slice(i):b.slice(i+1)===a.slice(i)}
const STOPW=new Set(nz('אני רוצה רוצים רוצ צריך צריכה צריכים מחפש מחפשת מחפשים לקנות קנות לאכול לשתות לראות למצוא לקבל אפשר כדאי ממליץ איפה איזו איזה אתה את אתם שלי שלך לי לנו מה מי איך למה מתי כמה אם גם רק עוד כל או עם בלי על אל אצל מן זה זאת אלה יש אין היה הוא היא הם אנחנו בבקשה תודה שלום היי שוב מאוד ממש קצת הרבה טוב טובה טובים הכי קרוב קרובה הקרוב הקרובה עולה עולות עלות מחיר מחירים שקל שקלים בגוש גוש עציון אזור ליד סביב מקום מקומות חנות חנויות אחד אחת פה שם היום עכשיו מחר הערב בבוקר בין עד מתחת לפחות בערך משהו דברים דבר סוג לשבת לחג ללכת לבוא אקנה אוכל מוכר מוכרים נמצא נמצאת יכול יכולה תן תני תביא תראה הראה לך לו לה שיש שאני').split(' '));
const ENSTOP=new Set('i need a an the for in at near me to of and or with where what is are want buy looking find best good cheap price cost how much nis shop store place around close closest nearest any some recommend can you my we do does it this that on from by'.split(' '));
const CLOTHRX=/בגד|שמל|חולצ|חליפ|מכנס|חצאי|ג'?ינס|מעיל|סוודר|סריג|נעל|גרב|כובע|פיג|טייץ|עניב|חגור|תחתונ|גופי|כיסוי ראש|shirt|dress|suit|jeans|coat|shoe|skirt|pants|trousers|sweater|hat|socks/i;
const CLOTHVOC=['חולצה','חולצות','שמלה','שמלות','חצאית','חצאיות','מכנסיים','מכנסים','חליפה','חליפות','נעליים','גרביים','מעיל','מעילים','סוודר','סריג','כובע','פיג׳מה','טייצים','עניבה','חגורה','בגדים','גופיה'].map(nz);
const AUDW={boys:/^(בנימ|נערימ|boys?|boy's)$/,girls:/^(בנות|ילדות|נערות|girls?|girl's)$/,women:/^(נשימ|אישה|אשה|אשתי|נשי|נשית|women|woman|ladies|womens?)$/,men:/^(גברימ|גבר|גברי|גברים|men|man|mens?)$/,babies:/^(תינוק|תינוקות|תינוקת|פעוט|פעוטות|babies|baby|infant|infants|toddlers?)$/,kids:/^(ילדימ|ילד|ילדי|נוער|kids?|children|child)$/};
const AUDP=/^[הלבו]/;
function audOfText(s){const a=new Set();const n=' '+nz(s)+' ';
 if(/ (ל?נשימ|לאישה|ל?נשית) /.test(n))a.add('women');if(/ (ל?גברימ|ל?גבר|ל?גברי) /.test(n))a.add('men');
 if(/ (ל?בנימ|ל?נערימ) /.test(n))a.add('boys');if(/ (ל?בנות|ל?ילדות|ל?נערות) /.test(n))a.add('girls');
 if(/ (ל?תינוקות|ל?תינוק|ל?פעוטות) /.test(n))a.add('babies');if(/ (ל?ילדימ|נוער) /.test(n))a.add('kids');return a}
const WOMENCATS=['בגדי נשים','שמלות כלה','שמלות לאירועים'],MENCATS=['בגדי גברים','חליפות'];
function itemAud(it){const a=audOfText(it);return a}
// audience of a clothing store: only real info = categories, note, name, website, price-example item names
function audOf(p){if(p._aud)return p._aud;const A=new Set();
 if(p.section!=='clothes'){p._aud={tags:A,src:''};return p._aud}
 const c=p.categories;let src=[];
 if(c.some(x=>WOMENCATS.includes(x))){A.add('women');src.push('cat')}
 if(c.some(x=>MENCATS.includes(x))){A.add('men');src.push('cat')}
 if(c.includes('בגדי ילדים')||c.includes('תינוקות וילדים')){A.add('kids');src.push('cat')}
 if(c.includes('תינוקות וילדים'))A.add('babies');
 const fromCat=A.size>0;
 const nt=audOfText(p.note_he||'');nt.forEach(x=>{A.add(x);src.push('note')});
 if(/כל המשפחה/.test(p.note_he||''))A.add('family');
 const nm=audOfText(p.name);nm.forEach(x=>{if(fromCat&&(x==='boys'||x==='girls'))return;A.add(x);src.push('name')});
 if(/kids/i.test(p.website||''))A.add('kids');
 for(const e of p.price_examples||[])audOfText(e.item_he).forEach(x=>{A.add(x);src.push('item')});
 return p._aud={tags:A,src:src.join(',')}}
function audBadge(p){if(p.section!=='clothes')return '';const A=audOf(p).tags;
 if(!A.size)return `<span class="tag aud unk">❔ ${s2('audUnk')}</span>`;
 return ['boys','girls','women','men','babies','kids','family'].filter(k=>A.has(k)).map(k=>`<span class="tag aud">${AUDI[k].e} ${AUDI[k][he()?'he':'en']}</span>`).join('')}
// --- item index (menu items + price examples) ---
let _idx=null,_vocab=null;
function buildIdx(){if(_idx)return _idx;_idx=[];_vocab=new Set();
 for(const p of P){const seen=new Set();
  const add=(name,price,kind,e)=>{if(!name)return;const raw=nz(name);const key=raw+'|'+price;if(!raw||seen.has(key))return;seen.add(key);
   const words=raw.split(' ').filter(w=>w.length>=2);const st=new Set();words.forEach(w=>stems(w).forEach(s=>{st.add(s);if(s.length>=4)_vocab.add(s)}));
   _idx.push({p,name,price,kind,e,raw,words,st})};
  if(p.menu&&p.menu.items)for(const i of p.menu.items)add(i.name,i.price,'menu',i);
  for(const e of p.price_examples||[]){add(e.item_he,e.price,'ex',e);if(e.item_en&&e.item_en!==e.item_he&&HEBRX.test(e.item_en)===false)add(e.item_en,e.price,'ex',e)}
  nz(p.name+' '+p.categories.join(' ')).split(' ').forEach(w=>stems(w).forEach(s=>{if(s.length>=4)_vocab.add(s)}))}
 return _idx}
// match one query token against an item: 1 exact stem, .6 typo (edit distance 1), 0 none
function tokMatch(qt,it){const qs=stems(qt);for(const s of qs)if(it.st.has(s))return 1;
 if(qt.length>=5)for(const w of it.words){if(w.length>=5&&(ed1(qt,w)))return .6;const b=w.replace(PREF,'');if(b.length>=5&&ed1(qt.replace(PREF,''),b))return .6}
 return 0}
function matchItem(it,toks,phrase){let m=0,full=true;for(const t of toks){const v=tokMatch(t,it);if(!v)full=false;m+=v}
 let sc=m;if(full&&phrase&&it.raw.includes(phrase))sc+=.5;return{m,full,sc}}
// --- typo fix for clothing words / item words ("חוצות" -> "חולצות") ---
function autocorrect(q){const fixed=[];buildIdx();
 const out=q.split(/(\s+)/).map(tok=>{const w=nz(tok);if(!w||!HEBRX.test(w)||w.length<4)return tok;
  if(STOPW.has(w)||audOfWord(w,true)||FOODSHOP_TEST(w))return tok;
  const ss=stems(w);for(const s of ss)if(_vocab.has(s)||STOPW.has(s))return tok;
  const m=w.match(/^[והבלמשכ]*/)[0];const core=w.slice(m.length);
  for(const v of CLOTHVOC){if(ed1(core,v)||ed1(w,v)){const r=ed1(w,v)?v:m+v;fixed.push([w,r]);return tok.replace(/[\u0590-\u05FF'׳"]+/,r)}}
  return tok}).join('');return{q:out,fixed}}
const FOODSHOP_TEST=w=>[...FOOD,...SHOP].some(([rx])=>rx.test(w))||OCC.test(w)||REC.test(w)||CLOTHRX.test(w);
// --- split a query into: structure (place/price), category words, audience words, store names, product words ---
const CHAINS_MISSING=[{rx:/ענק ?ה?יצירה/,he:'ענק היצירה',en:'Anak HaYetzira'},{rx:/סטימצקי|steimatzky/i,he:'סטימצקי',en:'Steimatzky'}];
function analyze(q,o){let s=' '+q+' ';const cat=[];
 s=s.replace(/בית ?קפה|בתי ?קפה|בית ?מרקחת|מרכז ?מסחרי|בית ?חולים/g,' ');
 for(const[rx]of PLACE_RX)s=s.replace(new RegExp(rx.source,'gi'),' ');
 s=s.replace(/\d+(?:[.,]\d+)?/g,' ').replace(/ש"ח|ש״ח|שח|₪|שקל(?:ים)?|\bnis\b|\bils\b/gi,' ');
 let missing=null;for(const c of CHAINS_MISSING){const m=s.match(new RegExp('(?:^|\\s)[בלמ]?'+c.rx.source,c.rx.flags));if(m){missing=c;s=s.replace(m[0],' ')}}
 s=' '+norm(s)+' ';
 for(const p of o.names){const core=p._mc;if(core&&core.length>=3)s=s.replace(new RegExp(' [בלמהו]?'+core.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+' ','g'),' ')}
 // category spans (whole tokens)
 const spanRx=[...FOOD.map(x=>x[0]),...SHOP.map(x=>x[0]),OCC,REC,/פתוח|open now|\bopen\b/i,/משלוח|שליח|delivery|deliver|takeaway/i];
 for(const rx0 of spanRx){const rx=new RegExp(rx0.source,'gi');let m;const L=[];while((m=rx.exec(s))){if(!m[0])break;let a=m.index,b=m.index+m[0].length;while(a>0&&s[a-1]!==' ')a--;while(b<s.length&&s[b]!==' ')b++;L.push([a,b])}
  for(const[a,b]of L.reverse()){cat.push(s.slice(a,b).trim());s=s.slice(0,a)+' '.repeat(b-a)+s.slice(b)}}
 const toks=nz(s).split(' ').filter(w=>w.length>=2);
 const ctx=o.tiles.some(t=>['clothes','kids','shoes'].includes(t))||cat.some(c=>CLOTHRX.test(c));
 const aud=[],cw=[],cwd=[];const qtoks=q.split(/\s+/);
 for(const w of toks){const a=audOfWord(w,ctx);if(a){if(!aud.includes(a))aud.push(a);continue}
  const st=stems(w);if([...st].some(x=>STOPW.has(x)))continue;if(ENSTOP.has(w))continue;cw.push(w);cwd.push(qtoks.map(t=>t.replace(/[,.!?"]/g,'')).find(t=>nz(t)===w)||qtoks.map(t=>t.replace(/^[והבלמשכ]/,'')).find(t=>nz(t)===w)||w)}
 // also audience words that sit inside category spans (e.g. "ילדים" is also a kids category word)
 for(const c of cat){const a=audOfWord(nz(c),ctx);if(a&&!aud.includes(a))aud.push(a)}
 const cn=cat.map(nz).filter(c=>c&&!audOfWord(c,ctx));
 const cset=new Set(cw),cnset=new Set(cn.join(' ').split(' ').filter(Boolean));
 const disp=qtoks.map(t=>t.replace(/[,.!?"]/g,'')).filter(t=>{const n=nz(t);return n&&(cset.has(n)||cnset.has(n)||cnset.has(n.replace(/^[והבלמשכ]/,''))||cset.has(n.replace(/^[והבלמשכ]/,'')))});
 return{cw,cwd,cn,aud,missing,disp}}
// level fix for the generic-kids audience and the "לבנים/לבנות" ambiguity
function audOfWord(w,ctx){if(w==='לבנימ')return ctx?'boys':null;if(w==='לבנות')return ctx?'girls':null;
 const cands=[w];if(AUDP.test(w)&&w.length>=4)cands.push(w.slice(1));
 for(const c of cands)for(const k in AUDW)if(AUDW[k].test(c))return k;return null}
// audience of a clothing store: only real info = categories, note, name, website, price-example item names
function audLevel(p,want){const A=audOf(p).tags;if(!A.size)return 0;let best=-1;
 for(const w of want){if(A.has(w))best=Math.max(best,3);else if((w==='boys'||w==='girls')&&A.has('kids'))best=Math.max(best,2);else if(w==='kids'&&(A.has('boys')||A.has('girls')))best=Math.max(best,2);else if(A.has('family'))best=Math.max(best,1)}
 return best}
// items whose own name states a different audience are dropped when the query names an audience
function placeItemAud(p){if(p._ia)return p._ia;const A=new Set();for(const e of p.price_examples||[])audOfText(e.item_he).forEach(x=>A.add(x));return p._ia=A}
function itemAudOk(it,want){const a=audOfText(it.name);
 if(!a.size){const pa=placeItemAud(it.p);return !(pa.size&&!want.some(w=>pa.has(w)||((w==='boys'||w==='girls')&&pa.has('kids'))))}
 return want.some(w=>a.has(w)||((w==='boys'||w==='girls')&&a.has('kids'))||(w==='kids'&&(a.has('boys')||a.has('girls'))))}
const HAIRX=/טיק ?טק|tic ?tac|tick ?tack|קליפס|גומיות? לשיער|סיכות? לשיער|סרט לשיער|קשת לשיער|גומי לשיער|hair ?clip|scrunch/i;
const HAIR_CATS=['אקססוריז','יצירה ותחביבים','צעצועים','בגדי ילדים','תינוקות וילדים'];
function itemPriceTxt(it){if(it.kind==='menu')return it.price!=null&&it.price!==''?`${it.price} ₪`:s2('noPrice');return it.price?String(it.price):s2('noPrice')}
function itemSrcTxt(it){const p=it.p;if(it.kind==='menu'){const m=p.menu||{};return `${s2('srcL')}: ${m.via||m.source||''}${m.date?', '+m.date:''}`+(m.stale?' · '+s2('stale'):'')}
 return `${s2('srcL')}: ${(it.e&&it.e.source)||''}`}
// main product search. returns null when the query has no product words (then the category flow handles it)
function prodSearch(pr){const cw=pr.cw||[];if(!cw.length)return null;
 const idx=buildIdx();const phrase=cw.join(' ');
 const heb=cw.some(w=>HEBRX.test(w));
 if(!heb&&pr.cn&&pr.cn.length)return null;
 const scope=pr.names.length?new Set(pr.names.map(p=>p.id)):null;
 const tileFs=pr.tiles.map(tileById).filter(Boolean);
 const inTile=p=>!tileFs.length||tileFs.some(x=>x.f(p));
 const cnt=(pr.cn||[]).join(' ').split(' ').filter(w=>w.length>=2&&!/^(בגד|בגדי|בגדימ|חנות|חנויות|אופנה)$/.test(w));
 const want=pr.aud||[];
 const byP=new Map();let anyPart=new Map();
 for(const it of idx){if(scope&&!scope.has(it.p.id))continue;
  if(want.length&&!itemAudOk(it,want))continue;
  if(want.length&&it.p.section==='clothes'&&audLevel(it.p,want)<1&&!audOfText(it.name).size)continue;
  const r=matchItem(it,cw,phrase);if(r.m<=0)continue;
  const insc=inTile(it.p)||(cnt.length&&cnt.every(w=>tokMatch(w,it)>=1));
  const rec={it,sc:r.sc+(r.full?10:0)+(insc?1:0),full:r.full,m:r.m,insc};
  const slot=byP.get(it.p.id)||{p:it.p,items:[]};slot.items.push(rec);byP.set(it.p.id,slot)}
 let places=[...byP.values()];
 if(tileFs.length&&places.some(s=>s.items.some(r=>r.full&&r.insc))){places.forEach(s=>{s.items=s.items.filter(r=>r.insc||!r.full)});places=places.filter(s=>s.items.length)}
 const fullPlaces=places.filter(s=>s.items.some(r=>r.full));
 // place-name matches (all words in the name) rank below product matches
 const nameHits=scope?[]:P.filter(p=>{const words=nz(p.name+' '+(p.name_en||'')).split(' ').filter(w=>w.length>=2);const st=new Set();words.forEach(w=>stems(w).forEach(x=>st.add(x)));
  return cw.every(t=>tokMatch(t,{st,words})>0)});
 const res={phrase:(pr.disp&&pr.disp.length?pr.disp.join(' '):(pr.cwd&&pr.cwd.join(' ')))||phrase,cw,mode:'none',list:[],names:pr.names,missing:pr.missing,heb};
 const shape=slot=>{slot.items.sort((a,b)=>b.sc-a.sc||(a.it.price||0)-(b.it.price||0));return slot};
 if(fullPlaces.length){res.mode='found';
  res.list=fullPlaces.map(shape).map(s=>{const fulls=s.items.filter(r=>r.full);const shown=fulls.slice(0,3);
   const rest=s.items.filter(r=>!shown.includes(r)).slice(0,6);return{p:s.p,items:shown.map(r=>r.it),more:rest.map(r=>r.it),score:shown[0].sc}});
  nameHits.forEach(p=>{if(!res.list.some(z=>z.p.id===p.id))res.list.push({p,items:[],more:[],score:0.5})});
  res.list.sort((a,b)=>b.score-a.score);return res}
 if(nameHits.length){res.mode='found';res.list=nameHits.map(p=>({p,items:[],more:[],score:0.5}));return res}
 if(places.length&&cw.length>1&&heb){res.mode='near';
  const best=Math.max(...places.map(s=>Math.max(...s.items.map(r=>r.m))));
  res.list=places.map(shape).map(s=>{const top=s.items.filter(r=>r.m>=best-0.01).slice(0,3);return{p:s.p,items:top.map(r=>r.it),more:[],score:top[0].m}}).filter(x=>x.items.length).sort((a,b)=>b.score-a.score).slice(0,12);
  if(res.list.length)return res}
 if(!heb)return null;
 res.mode='none';
 if(scope){res.store=pr.names[0];res.list=pr.names.map(p=>({p,items:[],more:[]}));return res}
 if(HAIRX.test(pr.qc||phrase)){const c=P.filter(p=>p.categories.some(x=>HAIR_CATS.includes(x)));res.cand=c;res.list=c.map(p=>({p,items:[],more:[],score:p.categories.some(x=>x==='אקססוריז'||x==='יצירה ותחביבים')?2:1}))}
 return res}
function pitemsHtml(x){const L=x.pitems||[];if(!L.length)return '';const M=x.pmore||[];
 return `<div class="pitems"><div class="pt">🔎 ${s2('found')}</div>${L.map(it=>`<div class="pitem"><span class="pn">${esc(it.name)}</span><b class="pp">${esc(itemPriceTxt(it))}</b><div class="sm">${esc(itemSrcTxt(it))}${it.e&&it.e.url?` · <a href="${esc(it.e.url)}" target="_blank" rel="noopener">${he()?'קישור':'link'}</a>`:''}</div></div>`).join('')}
 ${M.length?`<div class="pt pm">${s2('more')}</div><div class="pmore">${M.map(it=>`<span class="pchip">${esc(it.name)} <b>${esc(itemPriceTxt(it))}</b></span>`).join('')}</div>`:''}</div>`}

function parseCore(q,noFix){const o={deliv:false,tiles:[],from:null,target:null,min:null,max:null,open:false,occ:false,rec:false,names:[],women:false,men:false,aud:[],cw:[],cwd:[],cn:[],missing:null,fixed:[],qc:q};if(!q.trim())return o;
 if(!noFix){const ac=autocorrect(q);q=ac.q;o.qc=q;o.fixed=ac.fixed}
 for(const[rx,id]of FOOD)if(rx.test(q)&&!o.tiles.includes(id))o.tiles.push(id);
 for(const[rx,id]of SHOP)if(rx.test(q)&&!o.tiles.includes(id))o.tiles.push(id);
 if(o.tiles.includes('meat')&&o.tiles.some(x=>['shawarma','burger'].includes(x)))o.tiles=o.tiles.filter(x=>x!=='meat');
 if(OCC.test(q)&&!o.tiles.some(x=>tileById(x).g==='food'&&x!=='rest')){o.occ=true;const keep=o.tiles.filter(x=>['shoes','kids'].includes(x));o.tiles=keep.length?keep:['clothes']}
 if(/נשים|אישה|לאשתי|women|woman|ladies/i.test(q))o.women=true;if(/גברים|לגבר|חליפה|\bmen\b|suit/i.test(q))o.men=true;
 const hits=[];for(const[rx,s]of PLACE_RX){const m=q.match(rx);if(m)hits.push({s,i:m.index})}
 hits.sort((a,b)=>a.i-b.i);
 const fromRx=/(גר|גרה|גרים|אני|נמצא|נמצאת|מגיע|live|living|staying|from|i'?m|am)\s*(ב|מ|in|at)?\s*-?\s*$/i;
 for(const h of hits){const before=q.slice(Math.max(0,h.i-14),h.i);if(fromRx.test(before)&&!o.from)h.from=true}
 const fr=hits.find(h=>h.from),others=hits.filter(h=>!h.from);
 if(fr){o.from=fr.s;o.fromExplicit=true}
 if(others.length){if(fr||/איפה|where|in which|באיזה/i.test(q)&&hits.length>1)o.target=others[others.length-1].s;else if(!fr)o.from=others[0].s}
 let m=q.match(/בין\s*(\d+)\s*(?:ל|עד|-|–|and|to)\s*-?\s*(\d+)/i)||q.match(/between\s*(\d+)\s*(?:and|to|-)\s*(\d+)/i)||q.match(/(\d+)\s*(?:-|–|עד|to)\s*(\d+)/i);
 if(m){o.min=+m[1];o.max=+m[2]}else if(m=q.match(/(?:עד|מתחת ל-?|under|up to|below|max|less than)\s*(\d+)/i)){o.max=+m[1]}else if(m=q.match(/(\d+)\s*(?:ש"ח|שח|₪|שקל|nis|ils|shekel)/i)){o.max=+m[1]}
 if(/פתוח|open now|\bopen\b/i.test(q))o.open=true;
 if(REC.test(q))o.rec=true;
 if(/משלוח|שליח|delivery|deliver|takeaway/i.test(q))o.deliv=true;
 o.names=nameMatch(q);
 const an=analyze(q,o);o.cw=an.cw;o.cwd=an.cwd;o.disp=an.disp;o.cn=an.cn;o.aud=an.aud;o.missing=an.missing;
 if(o.aud.length&&!o.tiles.length&&!o.names.length&&!o.cw.length)o.tiles=['clothes'];
 return o}
function parse(q){let o=parseCore(q);
 // product words in the query: a typo-fixed word is just noise there, never a category
 if(o.fixed.length&&o.cw.some(w=>HEBRX.test(w))){const bad=new Set(o.fixed.map(f=>f[0]));
  const q2=q.split(/(\s+)/).filter(t=>!bad.has(nz(t))&&!bad.has(nz(t).replace(/^[והבלמשכ]/,''))).join('');o=parseCore(q2,true);o.dropped=[...bad]}
 return o}
// ---------- ranking ----------
function recScore(p,o){const d=dist(p,o),op=openState(p);let s=radj(p)*1.0;if(d!=null)s-=Math.min(d,25)*0.18;if(op===true)s+=.35;if(op===false)s-=.8;return s}
// ---------- rendering ----------
function tagsFor(p,x){const c=p.categories.slice(0,3).map(c=>`<span class="tag cat">${esc(cName(c))}</span>`).join('');
 const kt=p.kosher_type?`<span class="tag">${he()?p.kosher_type:KT_EN[p.kosher_type]}</span>`:'';
 const os=x.open===true?`<span class="tag open">● ${t('isOpen')}</span>`:x.open===false?`<span class="tag closed">● ${t('isClosed')}</span>`:`<span class="tag unk">${t('hoursUnk')}</span>`;
 const dl=p.delivery&&p.delivery.status==='yes'?`<span class="tag deliv">${t('deliv')}</span>`:'';return c+kt+os+dl}
function ratingHtml(p){return p.rating?`<span class="stars">${stars(p.rating)}</span> <b>${p.rating.toFixed(1)}</b> <span class="sm">(${p.rating_count} ${t('reviews')}${(p.rating_source)?' · '+esc(String(p.rating_source).replace(' (via Exa Places)','')):''})</span>`:`<span class="sm">${t('noRating')}</span>`}
function priceLine(p,x){
 if(p.section==='food'){
  const mp=menuPrices(p);
  if(mp.length){const a=Math.min(...mp.map(i=>i.price)),b=Math.max(...mp.map(i=>i.price));
   let hits='';if(x.hits&&x.hits.length)hits=`<div class="prices">${x.hits.slice(0,4).map(i=>`<div class="p"><span>${esc(i.name)}</span><b class="hit">${i.price} ₪</b></div>`).join('')}</div>`;
   return `<div class="line">${t('dishRange')(a,b)} <span class="sm">· ${t('src')}: ${esc(p.menu.via||p.menu.source)}</span></div>${p.menu.stale?`<div class="line sm warn">⚠️ ${esc(staleTxt(p))}</div>`:''}${hits}`}
  if(p.menu)return `<div class="line sm">${t('dishesNoPrice')}</div>`;
  return `<div class="line sm">${t('noMenu')}</div>`}
 if(p.price_examples&&p.price_examples.length)return `<div class="prices"><div class="sm">${t('priceEx')}</div>${p.price_examples.slice(0,5).map(e=>`<div class="p"><span>${esc(he()?e.item_he:e.item_en)}</span><b>${esc(e.price)}</b></div><div class="sm">${t('src')}: ${esc(e.source)}</div>`).join('')}</div>`;
 return ''}
function fitHtml(p){if(p.section!=='clothes')return '';return p.festive===true?`<div class="fit y">${t('fitY')}</div>`:p.festive===false?`<div class="fit n">${t('fitN')}</div>`:`<div class="fit u">${t('fitU')}</div>`}
function delivLine(p){const d=p.delivery;if(!d||d.status==='unknown'&&!d.note)return `<div class="line sm">${t('delivUnk')}</div>`;
 if(d.status==='yes')return `<div class="line sm">🛵 ${t('delivHow')}: ${esc(d.how)} <span class="sm">· ${t('src')}: ${esc(d.source)}, ${esc(d.date)}${d.note?' · '+esc(d.note):''}</span></div>`;
 return `<div class="line sm">${t('delivUnk')} · ${esc(d.note)} (${esc(d.source)}, ${esc(d.date)})</div>`}
function hoursSrc(p){return p.hours_source&&!/Google/.test(p.hours_source)?`<div class="line sm">${t('src')}: ${esc(p.hours_source)}</div>`:''}

function userNote(p){
  const H=he();let n=H?p.note_he:p.note_en;if(!n)return '';
  const intern=/קואורדינט|OpenStreetMap|nominatim|לא מספר בית|מספר המתחם|מספר מתחם|לא בהכרח קו ישיר|Approximate coordinates|complex number|food court number/i;
  if(intern.test(n)){
    n=n.split(/(?<=[.!?…])\s+/).filter(s=>!intern.test(s)&&!/^\d{1,2}\.\d{2}\.\d{4}/.test(s.trim())).join(' ').trim();
  }
  if(!n)return '';
  if(p.reco&&(n===p.reco.he||n===p.reco.en||/ביקור(ת|ות)|Google review|Per Google|Per visitor|Per rest|Per 10bis|Per Zips|Per reader/i.test(n)))return '';
  const keep=/כדאי להתקשר|לא אומת|לא מצאנו במקור|חנות נפרדת|פתוחה רק|שעות הפתיחה|call to ask|not verified|separate from|only (Tue|Thu|open)|hours? (are|is) (inconsistent|not consistent)|Event Collection|שמלות לאירועים|אופנה צנועה|טופס ירוק|בדיקות ראייה|מחיר רשת|סניף אחר|לא עדכני|עלולים להיות/;
  const hide=/מופיע ברשימת|לפי תיירות|לפי עיריית|לפי אתר|לפי דפי זהב|לפי בזק|לפי רשימת|מתארת את עצמה|מסווגת בגוגל|Listed on Google|Self-describ|per (the )?(Dapei|Bezeq|municipality|tourism|Kenyon|Koren|chain site|store site)/i;
  if(hide.test(n)&&!keep.test(n))return '';
  return n;
}
function card(x,opts={}){const p=x.p;
 const alt=he()?(p.name_en&&!p.name.includes(p.name_en)?p.name_en:''):(p.name_en&&p.name_en!==p.name?p.name:'');
 const note=userNote(p);
 const kash=p.kashrut&&p.kashrut.length?`<div class="line sm">✡ ${t('kashrut')}: ${p.kashrut.map(k=>esc(he()?k:(KASH_EN[k]||k))).join(', ')}</div>`:'';
 const th=todayHours(p);
 const tel=p.phone?`<a class="a-call" href="tel:${esc(p.phone.replace(/[^\d+*]/g,''))}">${t('call')}</a>`:`<a class="a-dis">${t('noPhone')}</a>`;
 const menuBtn=p.section==='food'?`<button class="a-menu" data-menu="${p.id}" type="button">${t('menu')}</button>`:'';
 return `<article class="card" id="c${p.id}"><div class="r1"><div><h3 class="name">${esc(pname(p))}${alt?` <span class="tr">· ${esc(alt)}</span>`:''}</h3><div class="loc">${esc(sName(p.settlement))}${p.address&&!/°|^[A-Z0-9]{4}\+[A-Z0-9]{2,3}/.test(p.address)?' · '+esc(p.address):''}</div></div>${x.d!=null?`<div class="dist">${fmtKm(x.d)}</div>`:''}</div>
 <div class="tags">${tagsFor(p,x)}${audBadge(p)}</div>${x.pitems&&x.pitems.length?pitemsHtml(x):''}${opts.occ?fitHtml(p):''}<div>${ratingHtml(p)}</div>${recoBlock(p)}${th?`<div class="line sm">${esc(hoursBrief(p))}</div>`:''}${hoursSrc(p)}${delivLine(p)}${kash}${priceLine(p,x)}${note?`<div class="line sm">${t('fromReviews')} ${esc(note)}</div>`:''}
 <div class="acts">${tel}<a class="a-waze" target="_blank" rel="noopener" href="${esc(p.waze_url)}">${t('waze')}</a><a class="a-maps" target="_blank" rel="noopener" href="${esc(p.maps_url)}">${t('maps')}</a>${menuBtn}<button class="a-rec" data-rec="${p.id}" type="button">${t('rec')}</button></div></article>`}
function mini(x){const p=x.p;return `<div class="mini" data-goto="${p.id}"><div class="nm">${esc(pname(p))}</div><div class="sm">${esc(sName(p.settlement))}${x.d!=null?' · '+fmtKm(x.d):''}</div>
 <div class="row">${p.rating?`<span class="tag"><span class="stars">★</span> ${p.rating.toFixed(1)} (${p.rating_count})</span>`:`<span class="tag unk">${t('noRating')}</span>`}${x.open===true?`<span class="tag open">● ${t('isOpen')}</span>`:x.open===false?`<span class="tag closed">● ${t('isClosed')}</span>`:''}${p.delivery&&p.delivery.status==='yes'?`<span class="tag deliv">${t('deliv')}</span>`:''}</div>
 ${hoursBrief(p)?`<div class="why">${esc(hoursBrief(p))}</div>`:''}${priceBrief(p)?`<div class="why">${esc(priceBrief(p))}</div>`:''}</div>`}
function locChip(){const l=originLabel();$('locChip').innerHTML=l?`${t('locIs')} <b>${esc(l)}</b><span class="chg">${t('change')}</span>`:`${t('locNone')}<span class="chg">${t('change')}</span>`}
function homeView(){const o=origin();let h=installBannerHtml();
 if(!o){h+=`<div class="welcome"><div style="font-size:2.4rem">🗺️</div><h3>${t('welcomeH')}</h3><p>${t('welcomeP')}</p><button class="bigbtn" data-geo="1" type="button">${t('useGeo')}</button><div class="sub" style="margin-top:12px">${t('orPick')}</div><div class="setts">${SORDER.map(s=>`<button class="chip" data-sett="${s}" type="button">${esc(sName(s))}</button>`).join('')}</div></div>`}
 h+=`<h2 class="sec">${t('cats')}</h2>`;
 for(const g of ['food','clothes','shops']){const ts=TILES.filter(x=>x.g===g&&x.n);if(!ts.length)continue;
  h+=`<div class="grpTitle">${t('grp')[g]}</div><div class="tiles">${ts.map(x=>`<button class="tile ${g}" data-tile="${x.id}" type="button"><span class="e">${x.e}</span><div class="l">${esc(TL(x))}</div><div class="n">${t('places')(x.n)}</div></button>`).join('')}</div>`}
 for(const id of ['dairy','meat','pizza','shawarma','cafe','clothes','elec','super']){const x=tileById(id);if(!x||!x.n)continue;
  let L=P.filter(x.f).map(p=>({p,d:dist(p,o),open:openState(p)})).filter(z=>z.d==null||z.d<20);
  L.sort((a,b)=>recScore(b.p,o)-recScore(a.p,o));L=L.slice(0,6);if(!L.length)continue;
  h+=`<h2 class="sec">${x.e} ${esc(t('recFor')(TL(x)))}</h2><div class="sub">${o?t('recWhy'):t('recWhyNoLoc')}</div><div class="hscroll">${L.map(mini).join('')}</div>`}
 h+=`<footer>${installLinkHtml()}${versionBarHtml()}<div>${t('footer')} ${t('updated')}: ${DATA.generated} · ${P.length}</div></footer>`;
 return h}
function filtersBar(food){return `<div class="filters">
 <button class="chip ${st.open?'on':'ghost'}" data-f="open" type="button">${t('openNow')}</button>
 <button class="chip ${st.deliv?'on':'ghost'}" data-f="deliv" type="button">${t('delivery')}</button>
 <button class="chip ${st.minr?'on':'ghost'}" data-f="minr" type="button">${t('r4')}</button>
 ${food?`<button class="chip ${st.kosher?'on':'ghost'}" data-f="kosher" type="button">${t('kosher')}</button>
 <select id="fprice"><option value="">${t('anyPrice')}</option>${['0-30','30-50','50-70','70-100','100-999'].map(r=>`<option value="${r}" ${st.price===r?'selected':''}>${r==='100-999'?'100+':r} ₪</option>`).join('')}</select>`:''}
 <select id="fsort"><option value="dist" ${st.sort==='dist'?'selected':''}>↕ ${t('sortD')}</option><option value="rating" ${st.sort==='rating'?'selected':''}>↕ ${t('sortR')}</option></select></div>`}
function foodAccItems(){
  const extra=[
    {id:'openNow',e:'🟢',he:'פתוח עכשיו',en:'Open now',f:p=>p.section==='food'&&openState(p)===true},
    {id:'hasDeliv',e:'🛵',he:'יש משלוחים',en:'Delivery',f:p=>p.section==='food'&&p.delivery&&p.delivery.status==='yes'}
  ];
  const order=['dairy','meat','pizza','openNow','hasDeliv','shawarma','burger','cafe','bakery','sweets','sushi','rest'];
  const by={};
  for(const x of TILES.filter(x=>x.g==='food')) by[x.id]=x;
  for(const x of extra) by[x.id]=x;
  return order.map(id=>by[id]).filter(x=>{if(!x)return false;x.n=P.filter(x.f).length;return x.n>0});
}
function revealAcc(id){
  const el=document.getElementById('acc-'+id);if(!el)return;
  const top=el.getBoundingClientRect().top+window.scrollY-8;
  window.scrollTo({top:Math.max(0,top),behavior:'auto'});
}
function sectionAccordion(o,items,titleKey){
  let h=`<h2 class="sec">${t(titleKey)}</h2><div class="shop-acc" id="shopAcc">`;
  for(const x of items){
    const open=st.tile===x.id;
    let body='';
    if(open){
      let L=P.filter(x.f).map(p=>({p,d:dist(p,o),open:openState(p)}));
      L.sort((a,b)=>o?(a.d-b.d):(radj(b.p)-radj(a.p)));
      body=`<div class="acc-body">${topPicks(L.map(z=>z.p))}${L.length?L.map(z=>card(z)).join(''):`<div class="empty">${t('empty')}</div>`}</div>`;
    }
    h+=`<div class="acc" id="acc-${x.id}"><button type="button" class="acc-h${open?' open':''}" data-acc="${x.id}" aria-expanded="${open?'true':'false'}"><span class="e">${x.e}</span><span class="acc-t"><span class="l">${esc(TL(x))}</span><span class="n">${t('places')(x.n)}</span></span><span class="chev" aria-hidden="true"></span></button>${body}</div>`;
  }
  h+=`</div><footer>${installLinkHtml()}${versionBarHtml()}</footer>`;
  return h}
function shopsAccordion(o){return sectionAccordion(o,TILES.filter(x=>x.g==='shops'&&x.n),'shopCats')}
function foodAccordion(o){return sectionAccordion(o,foodAccItems(),'foodCats')}
function listView(){const o=origin();const pr=st.parsed;let h='';let L;let notes=[];let tileIds=[];
 if(pr){tileIds=pr.tiles}else if(st.tile){tileIds=[st.tile]}
 const sec=st.view==='home'||st.view==='search'?null:st.view;
 // sub-tiles chips for tabs
 if(!pr&&sec==='shops')return shopsAccordion(o);
 if(!pr&&sec==='food')return foodAccordion(o);
 if(!pr&&sec){const ts=TILES.filter(x=>x.g===sec&&x.n);
  h+=`<div class="filters">${[`<button class="chip ${!st.tile?'on':'ghost'}" data-tile="" type="button">${t('all')}</button>`].concat(ts.map(x=>`<button class="chip ${st.tile===x.id?'on':'ghost'}" data-tile="${x.id}" type="button">${x.e} ${esc(TL(x))}</button>`)).join('')}</div>`}
 L=P.slice();
 const PS=pr?prodSearch(pr):null;let audHidden=0;
 if(PS){L=PS.list.map(z=>z.p)}
 else if(pr&&pr.names.length&&!tileIds.length){L=pr.names.slice()}
 else{
  if(sec&&!pr)L=L.filter(p=>p.section===sec);
  if(tileIds.length){const fs=tileIds.map(tileById).filter(Boolean);
   // food tiles AND within food (e.g. dairy+pizza) ; shop tiles OR
   const foodT=fs.filter(x=>x.g==='food'),shopT=fs.filter(x=>x.g!=='food');
   L=L.filter(p=>(foodT.length&&foodT.every(x=>x.f(p)))||(shopT.length&&shopT.some(x=>x.f(p))));
   if(!L.length&&foodT.length>1)L=P.filter(p=>foodT.some(x=>x.f(p)))}
  else if(pr&&st.q.trim()){const toks=(pr.cw&&pr.cw.length?pr.cw:[]);
   if(toks.length){const T=P.map(p=>({p,w:nz(p.name+' '+(p.name_en||'')+' '+p.categories.join(' ')+' '+(p.note_he||'')+' '+(p.note_en||'')).split(' ')}));
    L=T.filter(z=>toks.every(w=>{const qs=stems(w);return z.w.some(x=>{for(const s of stems(x))if(qs.has(s))return true;return false})})).map(z=>z.p)}}
  if(pr&&pr.aud.length&&L.some(p=>p.section==='clothes')){const lv=new Map(L.map(p=>[p.id,p.section==='clothes'?audLevel(p,pr.aud):3]));
   audHidden=L.filter(p=>lv.get(p.id)===0).length;L=L.filter(p=>lv.get(p.id)>=1);L.forEach(p=>{p._lv=lv.get(p.id)});
   if(!L.some(p=>p._lv===3))notes.push(s2('audNoExplicit')(s2('audWho')[pr.aud[0]]||AUDI[pr.aud[0]][he()?'he':'en']));
   if(audHidden)notes.push(s2('audHidden')(audHidden))}
 }
 if(pr&&pr.target){const inT=L.filter(p=>p.settlement===pr.target);if(inT.length)L=inT;else notes.push(t('targetNone')(sName(pr.target)))}
 let X=L.map(p=>({p,d:dist(p,o),open:openState(p)}));
 if(st.open||(pr&&pr.open))X=X.filter(x=>x.open===true);
 if(st.deliv||(pr&&pr.deliv))X=X.filter(x=>x.p.delivery&&x.p.delivery.status==='yes');
 if(st.minr)X=X.filter(x=>x.p.rating>=4);
 if(st.kosher)X=X.filter(x=>x.p.kashrut&&x.p.kashrut.length);
 let mn=pr&&pr.min,mx=pr&&pr.max;if(st.price){const[a,b]=st.price.split('-');mn=+a;mx=+b}
 if(!PS&&(mn!=null||mx!=null)){const lo=mn||0,hi=mx||1e9;const before=X.filter(x=>x.p.section==='food');
  X=X.map(x=>({...x,hits:menuPrices(x.p).filter(i=>i.price>=lo&&i.price<=hi)})).filter(x=>x.p.section!=='food'||x.hits.length);
  const priced=X.filter(x=>x.p.section==='food').length;notes.push(t('priceNote')(priced,before.filter(x=>!menuPrices(x.p).length).length))}
 if(PS){const m=new Map(PS.list.map(z=>[z.p.id,z]));X.forEach(x=>{const z=m.get(x.p.id);if(z){x.pitems=z.items;x.pmore=z.more;x.ps=z.score||0}})}
 else if(pr&&pr.cn&&pr.cn.length){const GEN=/^(בגד|בגדי|בגדימ|חנות|חנויות|אופנה)$/;const nt=pr.cn.join(' ').split(' ').filter(w=>w.length>=2&&!GEN.test(w)&&!FOOD.some(([rx])=>rx.test(w)));
  if(nt.length){buildIdx();const byp={};_idx.forEach(it=>{(byp[it.p.id]=byp[it.p.id]||[]).push(it)});
   X.forEach(x=>{const its=(byp[x.p.id]||[]).filter(it=>nt.every(w=>tokMatch(w,it)>=1)&&(!pr.aud.length||itemAudOk(it,pr.aud)));
    const txt=nz(x.p.name+' '+x.p.categories.join(' ')+' '+(x.p.note_he||'')).split(' ');
    x.ev=its.length?2:nt.every(w=>{const qs=stems(w);return txt.some(t=>{for(const s of stems(t))if(qs.has(s))return true;return false})})?1:0;
    if(its.length){x.pitems=its.slice(0,3);x.pmore=[]}})}}
 const occ=pr&&pr.occ;
 const fs=x=>x.p.festive===true?0:x.p.festive===false?2:1;
 const gscore=x=>pr&&(pr.women&&has(x.p,'בגדי נשים','שמלות לאירועים','שמלות כלה')||pr.men&&has(x.p,'בגדי גברים','חליפות'))?0:1;
 const qw=pr&&st.q?norm(pr.qc||st.q).split(' ').filter(w=>w.length>=3):[];X.forEach(x=>{x.pm=(x.p.price_examples||[]).some(e=>qw.some(w=>norm(e.item_he+' '+e.item_en).includes(w)))?0:1});
 X.forEach(x=>{x.lv=x.p._lv||0});
 if(PS)X.sort((a,b)=>(b.ps-a.ps)||(o?a.d-b.d:radj(b.p)-radj(a.p)));
 else X.sort((a,b)=>(pr&&pr.aud.length?b.lv-a.lv:0)||((b.ev||0)-(a.ev||0))||(a.pm-b.pm)||(occ?fs(a)-fs(b)||gscore(a)-gscore(b):0)||(st.sort==='rating'?radj(b.p)-radj(a.p):(o?a.d-b.d:radj(b.p)-radj(a.p))));
 // understood
 if(pr){const k=[];const kw=t('kw');
  if(pr.names.length&&!tileIds.length)k.push(`${kw.name}: <span class="k">${pr.names.slice(0,2).map(p=>esc(pname(p))).join(', ')}</span>`);
  if(tileIds.length)k.push(`${kw.cat}: ${tileIds.map(id=>`<span class="k">${tileById(id).e} ${esc(TL(tileById(id)))}</span>`).join('')}`);
  if(pr.occ)k.push(`<span class="k">🎉 ${kw.occ}</span>`);
  if(pr.from)k.push(`${pr.fromExplicit?kw.from:kw.place}: <span class="k">${esc(sName(pr.from))}</span>`);
  if(pr.target)k.push(`${kw.place}: <span class="k">${esc(sName(pr.target))}</span>`);
  if(pr.min||pr.max)k.push(`${kw.price}: <span class="k"><bdi dir="ltr">${pr.min?pr.min+'–':''}${pr.max||''} ₪</bdi></span>`);
  if(pr.fixed&&pr.fixed.length)k.push(`${s2('fixed')}: ${pr.fixed.map(f=>`<span class="k">"${esc(f[0])}" → "${esc(f[1])}"</span>`).join(' ')}`);
  if(pr.cw&&pr.cw.length&&(PS||pr.cw.some(w=>HEBRX.test(w))))k.push(`${s2('prod')}: <span class="k">"${esc((pr.disp&&pr.disp.length?pr.disp:(pr.cwd||pr.cw)).join(' '))}"</span>`);
  if(pr.aud&&pr.aud.length)k.push(`${s2('aud')}: ${pr.aud.map(a=>`<span class="k">${AUDI[a].e} ${esc(AUDI[a][he()?'he':'en'])}</span>`).join('')}`);
  if(pr.open)k.push(`<span class="k">${kw.open}</span>`);if(pr.deliv)k.push(`<span class="k">🛵 ${kw.deliv}</span>`);
  if(pr.rec)k.push(`<span class="k">💬 ${kw.rec}</span>`);
  if(k.length)h+=`<div class="understood">${t('understood')} ${k.join(' · ')}</div>`}
 h+=filtersBar(sec?sec==='food':(!tileIds.length||tileIds.some(id=>tileById(id).g==='food')));
 if(!PS&&pr&&/סטימצקי|steimatzky/i.test(st.q))notes.push(he()?'סטימצקי: אין סניף בגוש עציון לפי מפת הסניפים של הרשת (הקרוב: שער בנימין). מוצגות חנויות ספרים וכלי כתיבה מקומיות.':'Steimatzky: no Gush Etzion branch on the chain locator (nearest: Sha’ar Binyamin). Showing local book/stationery stores.');
 if(!PS&&pr&&/ענק היצירה|anak/i.test(st.q))notes.push(he()?'ענק היצירה: לא נמצא סניף בגוש עציון. מוצגות חנויות יצירה מקומיות.':'Anak HaYetzira: no Gush Etzion branch found. Showing local craft stores.');
 if(PS){const nm=[];const sn=PS.names&&PS.names[0]?pname(PS.names[0]):'';
  if(PS.missing)nm.push(s2('missing')(he()?PS.missing.he:PS.missing.en));
  if(PS.mode==='near')nm.push(s2('near')(PS.phrase));
  if(PS.mode==='none'){nm.push(PS.store?s2('storeNoItem')(sn,PS.phrase):s2('none')(PS.phrase));if(PS.cand&&PS.cand.length)nm.push(s2('cand'));else if(!PS.store)nm.push(s2('noneNoCand'))}
  nm.forEach(n=>h+=`<div class="nomatch">${esc(n)}</div>`)}
 notes.forEach(n=>h+=`<div class="note">${esc(n)}</div>`);
 if(!PS&&pr&&pr.rec&&X.length&&!(pr.names.length===1&&!tileIds.length)){const best=X.slice(0,12).slice().sort((a,b)=>recScore(b.p,o)-recScore(a.p,o))[0];h+=`<div class="card rec" id="inlineRec">${recHtml(best.p,true)}</div>`}
 if(!PS&&X.length&&(pr||st.tile)&&!(pr&&pr.rec&&!(pr.names.length===1&&!tileIds.length))){h+=altHtml(X[0].p,o)}
 if(!pr&&sec&&X.length)h+=topPicks(X.map(z=>z.p));
 if(!(PS&&PS.mode==='none'))h+=`<div class="count">${t('results')(X.length)}${o?t('sortedFrom')(originLabel()):''}</div>`;
 h+=X.length?X.slice(0,60).map(x=>card(x,{occ})).join(''):(PS&&PS.mode==='none'?'':`<div class="empty">${t('empty')}</div>`);
 h+=`<footer>${installLinkHtml()}${versionBarHtml()}</footer>`;
 return h}
// ---------- automatic scoring (all places, no manual config) ----------
const _pi={};
function priceIdx(p){if(p.id in _pi)return _pi[p.id];let r=null;const mp=menuPrices(p);
 if(mp.length&&p.menu.via!=='מחיר רשת מסניף אחר'&&!p.menu.stale){const pc=comparables(p).filter(q=>menuPrices(q).length&&q.menu.via!=='מחיר רשת מסניף אחר'&&!q.menu.stale);
  if(pc.length>=2)r=median(mp.map(i=>i.price))/median(pc.map(q=>median(menuPrices(q).map(i=>i.price))))}
 return _pi[p.id]=r}
function menuN(p){return p.menu&&p.menu.items?p.menu.items.length:0}
// score: Bayesian rating (weighted by review count) + price + menu completeness + open now - distance
function pscore(p,o){let s=radj(p);const pi=priceIdx(p);if(pi!=null)s+=Math.max(-.5,Math.min(.5,(1-pi)*1.2));
 s+=Math.min(menuN(p),30)/30*.3;const op=openState(p);if(op===true)s+=.3;else if(op===false)s-=.4;
 const d=dist(p,o);if(d!=null)s-=Math.min(d,25)*.1;return s}
function openTxt(p){const u=openState(p)===true?openUntil(p):null;return u?(he()?`פתוח עד ${u}`:`open until ${u}`):(he()?'פתוח עכשיו':'open now')}
function sampleItems(p){const mp=menuPrices(p);if(!mp.length)return '';const its=mp.slice(0,4);const src=p.menu&&p.menu.source?` <span class="sm">(${esc(p.menu.source)}${p.menu.date?', '+esc(p.menu.date):''})</span>`:'';
 return `<div class="sitems"><b>${he()?'מנות ומחירים':'Dishes & prices'}:</b> ${its.map(i=>`${esc(i.name)} <b>${i.price} ₪</b>`).join(' · ')}${src}</div>`}
// ---------- per-card recommendation (reviews when we have them, otherwise honest facts) ----------
const VERD={rec:{he:'✅ מומלץ',en:'✅ Recommended'},try:{he:'👍 שווה לנסות',en:'👍 Worth a try'},mixed:{he:'⚖️ ביקורות מעורבות',en:'⚖️ Mixed reviews'},few:{he:'🆕 מעט ביקורות',en:'🆕 Few reviews'},none:{he:'ℹ️ עדיין בלי ביקורות',en:'ℹ️ No reviews yet'}};
function verdictOf(p){if(p.reco&&p.reco.verdict&&VERD[p.reco.verdict])return p.reco.verdict;
 if(!p.rating)return 'none';const n=p.rating_count||0;if(n<10)return 'few';
 if(p.rating>=4.5&&n>=30)return 'rec';if(p.rating>=4.0)return 'try';return 'mixed'}
function valueNote(p){const H=he();const mp=menuPrices(p);if(!mp.length)return null;const pi=priceIdx(p);if(pi==null)return null;
 const n=comparables(p).filter(q=>menuPrices(q).length&&q.menu.via!=='מחיר רשת מסניף אחר'&&!q.menu.stale).length;
 const pct=Math.round(Math.abs(1-pi)*100);
 if(pi<.87)return {k:'low',t:H?`מחירים נמוכים בכ-${pct}% מהחציון של ${n} מקומות דומים שיש לנו מחירים שלהם`:`prices about ${pct}% below the median of ${n} similar places we have prices for`};
 if(pi>1.15)return {k:'high',t:H?`מחירים גבוהים בכ-${pct}% מהחציון של ${n} מקומות דומים שיש לנו מחירים שלהם`:`prices about ${pct}% above the median of ${n} similar places we have prices for`};
 return {k:'mid',t:H?`מחירים דומים לחציון של ${n} מקומות דומים שיש לנו מחירים שלהם`:`prices close to the median of ${n} similar places we have prices for`}}
function factReco(p){const H=he();const out=[];const v=valueNote(p);
 if(p.rating){const n=p.rating_count||0;const near=comparables(p).filter(q=>hav(p.lat,p.lng,q.lat,q.lng)<12&&q.rating&&q.rating_count>=5);const med=median(near.map(q=>q.rating));
  let s=H?`דירוג ${p.rating.toFixed(1)} מ-${n===1?'ביקורת אחת':n===2?'שתי ביקורות':n+' ביקורות'} בגוגל`:`Rated ${p.rating.toFixed(1)} from ${n} Google review${n===1?'':'s'}`;
  if(med!=null&&near.length>=3){const d=p.rating-med;s+=H?(d>=.2?`, מעל חציון האזור (${med.toFixed(1)})`:d<=-.2?`, מתחת לחציון האזור (${med.toFixed(1)})`:`, בסביבת חציון האזור (${med.toFixed(1)})`):(d>=.2?`, above the area median (${med.toFixed(1)})`:d<=-.2?`, below the area median (${med.toFixed(1)})`:`, near the area median (${med.toFixed(1)})`)}
  if(n<10)s+=H?'. מעט ביקורות, אז הדירוג פחות אמין':'. Few reviews, so the rating is less reliable';
  out.push(s)}
 else out.push(H?'עדיין לא מצאנו ביקורות או דירוג בגוגל, ולכן לא נטען שהוא טוב או לא טוב':'We found no Google reviews or rating yet, so we do not claim it is good or bad');
 if(v)out.push(v.t);
 else if(p.price_level)out.push(H?(p.price_level<=1?'רמת מחיר בגוגל: זול':p.price_level===2?'רמת מחיר בגוגל: בינונית':'רמת מחיר בגוגל: יקר'):(p.price_level<=1?'Google price level: inexpensive':p.price_level===2?'Google price level: moderate':'Google price level: expensive'));
 if(!p.rating){const f=[];if(p.kashrut&&p.kashrut.length)f.push((H?'כשרות: ':'Kashrut: ')+p.kashrut.slice(0,2).map(k=>H?k:(KASH_EN[k]||k)).join(', '));
  if(p.delivery&&p.delivery.status==='yes')f.push(H?'יש משלוחים':'delivers');
  if(p.menu&&p.menu.has_prices)f.push(H?'יש תפריט עם מחירים':'menu with prices');else if(p.price_examples&&p.price_examples.length)f.push(H?'יש מחירים לדוגמה':'example prices listed');
  if(f.length)out.push((H?'מה שידוע: ':'What we know: ')+f.join(', '))}
 return out.join(H?'. ':'. ')+'.'}
function recoOf(p){const H=he();const k=verdictOf(p);const r=p.reco;let text,basis;
 if(r&&(H?r.he:r.en)){text=H?r.he:r.en;const v=valueNote(p);if(v&&!/מחיר|price/i.test(text))text+=(H?' · ':' · ')+v.t;else if(v&&r.append_value)text+=' · '+v.t;basis='reviews'}
 else{text=factReco(p);basis='facts'}
 return {k,label:VERD[k][H?'he':'en'],text,basis,r}}
function recoBlock(p){const H=he();const x=recoOf(p);
 const src=x.basis==='reviews'?`${H?'מקור':'Source'}: ${esc((H?x.r.src_he:x.r.src_en)||'')}${x.r.date?', '+esc(x.r.date):''}${x.r.url?` <a href="${esc(x.r.url)}" target="_blank" rel="noopener">↗</a>`:''}`:(H?'מחושב מדירוגי גוגל ומחירים אמיתיים שאספנו':'Computed from Google ratings and real prices we collected');
 return `<div class="reco v-${x.k}" data-basis="${x.basis}"><div class="rv"><span class="vb">${x.label}</span><span class="rh">${H?'המלצה':'Recommendation'}</span></div><div class="rt">${esc(x.text)}</div><div class="rsrc">${src}</div></div>`}
// top picks: ranked by rating, with a minimum review count
function topPicks(list,max){const H=he();max=max||3;let pool=list.filter(p=>p.rating&&p.rating>=4.2);
 let mn=20;let c=pool.filter(p=>p.rating_count>=20);if(c.length<2){mn=10;c=pool.filter(p=>p.rating_count>=10)}if(c.length<2)return '';
 c.sort((a,b)=>b.rating-a.rating||b.rating_count-a.rating_count||radj(b)-radj(a));c=c.slice(0,max);
 return `<div class="picks"><div class="pt">⭐ ${H?'המומלצים':'Top picks'} <span class="sm">${H?`לפי דירוג גוגל, לפחות ${mn} ביקורות`:`by Google rating, at least ${mn} reviews`}</span></div>${c.map(p=>`<button type="button" class="pick" data-pick="${p.id}"><span class="pn">${esc(pname(p))}</span><span class="ps">★ ${p.rating.toFixed(1)} (${p.rating_count}) · ${esc(sName(p.settlement))}</span></button>`).join('')}</div>`}
// short recommendation: tags + one line, real data only
function shortReco(p,o){const H=he(),tags=[];const comp=comparables(p).concat([p]);
 const nearby=comp.filter(q=>hav(p.lat,p.lng,q.lat,q.lng)<12);
 if(o){const d=dist(p,o);const closer=nearby.filter(q=>dist(q,o)<d-0.05).length;if(!closer&&nearby.length>1)tags.push(H?'הכי קרוב':'Closest')}
 const pi=priceIdx(p);if(pi!=null&&pi<.87)tags.push(H?'מחיר משתלם':'Good value');
 const rated=nearby.filter(q=>q.rating&&q.rating_count>=5);const med=median(rated.map(q=>q.rating));
 if(p.rating&&p.rating>=4.2&&p.rating_count>=20)tags.push((H?'פופולרי':'Popular')+` (${p.rating.toFixed(1)}, ${p.rating_count} ${H?'ביקורות':'reviews'})`);
 else if(p.rating&&med!=null&&p.rating-med>=.25&&p.rating_count>=10)tags.push((H?'דירוג גבוה':'High rating')+` (${p.rating.toFixed(1)}, ${p.rating_count} ${H?'ביקורות':'reviews'})`);
 else if(p.rating)tags.push(`★ ${p.rating.toFixed(1)} (${p.rating_count} ${H?'ביקורות':'reviews'})`);
 if(p.delivery&&p.delivery.status==='yes')tags.push(H?'משלוחים':'Delivery');
 if(openState(p)===true)tags.push(H?'פתוח עכשיו':'Open now');
 if(menuN(p)>=15)tags.push(H?'תפריט מלא':'Full menu');
 const bits=[];const pb=priceBrief(p);if(pb)bits.push(pb);const hb=hoursBrief(p);if(hb)bits.push(hb);
 if(p.rating&&p.rating_count<20)bits.push(H?`מעט ביקורות (${p.rating_count})`:`few reviews (${p.rating_count})`);

 return `<div class="sreco"><div class="tags">${tags.map(x=>`<span class="tag rc">${esc(x)}</span>`).join('')}</div>${bits.length?`<div class="sm">${bits.map(esc).join(' · ')}</div>`:''}</div>`}
// alternative nearby: only if genuinely better on data; reasons cite real data
function altFor(ref,o){const H=he();const pool=comparables(ref).filter(q=>q.id!==ref.id&&hav(ref.lat,ref.lng,q.lat,q.lng)<10&&(!o||dist(q,o)<15));
 const base=pscore(ref,o);let best=null;
 for(const q of pool){const gain=pscore(q,o)-base;if(gain<.25)continue;
  const R=[];const dr=q.rating&&ref.rating&&radj(q)-radj(ref)>=.15&&q.rating_count>=15;
  if(dr)R.push({w:3,t:H?`דירוג גבוה יותר (${q.rating.toFixed(1)} מול ${ref.rating.toFixed(1)})`:`higher rating (${q.rating.toFixed(1)} vs ${ref.rating.toFixed(1)})`});
  if(!ref.rating&&q.rating&&q.rating_count>=30)R.push({w:3,t:H?`דירוג ${q.rating.toFixed(1)} מ-${q.rating_count} ביקורות (למקום שחיפשתם אין דירוג)`:`rated ${q.rating.toFixed(1)} from ${q.rating_count} reviews (the searched place has no rating)`});
  const pq=priceIdx(q),pr=priceIdx(ref);if(pq!=null&&pr!=null&&pq<pr*.85)R.push({w:2,t:H?`זול בכ-${Math.round((1-pq/pr)*100)}%`:`about ${Math.round((1-pq/pr)*100)}% cheaper`});
  const dq=dist(q,o),dr0=dist(ref,o);if(dq!=null&&dr0!=null&&dq<dr0-1)R.push({w:2,t:H?`${fmtKm(dq)} ממך, קרוב יותר ב-${fmtKm(dr0-dq)}`:`${fmtKm(dq)} from you, ${fmtKm(dr0-dq)} closer`});
  if(openState(q)===true&&openState(ref)===false)R.push({w:2,t:H?'פתוח עכשיו (השני סגור)':'open now (the other is closed)'});
  if(menuN(q)>=10&&menuN(ref)===0)R.push({w:1,t:H?'יש תפריט עם מחירים':'has a menu with prices'});
  if(!R.length)continue;
  const sc=gain+R.length*.01;if(!best||sc>best.sc)best={q,R,sc,dq}}
 return best}
function altHtml(ref,o){const b=altFor(ref,o);if(!b)return '';const q=b.q;const rs=b.R.sort((x,y)=>y.w-x.w).slice(0,3).map(r=>r.t);
 if(b.dq!=null&&!rs.some(t0=>t0.includes(fmtKm(b.dq))))rs.push(he()?`${fmtKm(b.dq)} ממך`:`${fmtKm(b.dq)} from you`);
 return `<div class="alt" data-goto="${q.id}"><div class="al">💡 ${he()?'חלופה קרובה':'Nearby alternative'}</div><div><b>${esc(pname(q))}</b> <span class="sm">· ${esc(sName(q.settlement))}</span></div><div class="sm">${rs.map(esc).join(' · ')}</div></div>`}
// ---------- recommendation (only on request) ----------
function comparables(p){let ts=TILES.filter(x=>x.g===(p.section==='food'?'food':p.section)&&x.f(p)&&!['dairy','meat','rest'].includes(x.id));if(ts.length>1)ts=ts.filter(x=>!['home','clothes','malls'].includes(x.id));
 const use=ts.length?ts:TILES.filter(x=>x.f(p));
 return P.filter(q=>q.id!==p.id&&use.some(x=>x.f(q)))}
function recHtml(p,inline){const o=origin();const H=he();const lines=[];
 const comp=comparables(p);const near=comp.filter(q=>hav(p.lat,p.lng,q.lat,q.lng)<12);
 const rated=near.filter(q=>q.rating&&q.rating_count>=5);const medR=median(rated.map(q=>q.rating));
 if(p.rating){let s=H?`דירוג ${p.rating.toFixed(1)} מתוך 5, לפי ${p.rating_count} ביקורות בגוגל`:`Rated ${p.rating.toFixed(1)}/5 from ${p.rating_count} Google reviews`;
  if(medR!=null){const d=p.rating-medR;s+=H?(d>=.2?`, גבוה מהחציון (${medR.toFixed(1)}) של ${rated.length} מקומות דומים באזור.`:d<=-.2?`, נמוך מהחציון (${medR.toFixed(1)}) של ${rated.length} מקומות דומים באזור.`:`, בערך כמו החציון (${medR.toFixed(1)}) של מקומות דומים באזור.`):(d>=.2?`, above the median (${medR.toFixed(1)}) of ${rated.length} similar places nearby.`:d<=-.2?`, below the median (${medR.toFixed(1)}) of ${rated.length} similar places nearby.`:`, about the median (${medR.toFixed(1)}) of similar places nearby.`)}else s+='.';
  if(p.rating_count<20)s+=H?' שימו לב: מעט ביקורות, אז הדירוג פחות אמין.':' Note: few reviews, so the rating is less reliable.';
  lines.push(s)}else lines.push(H?'אין לנו דירוג למקום הזה, אז קשה להעריך איכות.':'We have no rating for this place, so quality is hard to judge.');
 let priceRel=null;
 const mp=menuPrices(p);
 if(mp.length){const m=median(mp.map(i=>i.price));const pc=comp.filter(q=>menuPrices(q).length&&q.menu.via!=='מחיר רשת מסניף אחר'&&!q.menu.stale);
  let s=H?`מחירי מנות לפי התפריט: ${Math.min(...mp.map(i=>i.price))}–${Math.max(...mp.map(i=>i.price))} ₪ (מחיר אמצעי ${m} ₪).`:`Menu prices: ${Math.min(...mp.map(i=>i.price))}–${Math.max(...mp.map(i=>i.price))} NIS (middle price ${m} NIS).`;
  if(pc.length){const cm=median(pc.map(q=>median(menuPrices(q).map(i=>i.price))));priceRel=m/cm;
   const names=pc.slice(0,3).map(q=>pname(q)).join(', ');
   s+=H?(priceRel>1.15?` זה יקר בערך ב-${Math.round((priceRel-1)*100)}% מהמקומות הדומים שיש לנו מחירים שלהם (${names}).`:priceRel<.87?` זה זול בערך ב-${Math.round((1-priceRel)*100)}% מהמקומות הדומים שיש לנו מחירים שלהם (${names}).`:` המחירים דומים למקומות הדומים שיש לנו מחירים שלהם (${names}).`)
     :(priceRel>1.15?` About ${Math.round((priceRel-1)*100)}% pricier than similar places we have prices for (${names}).`:priceRel<.87?` About ${Math.round((1-priceRel)*100)}% cheaper than similar places we have prices for (${names}).`:` Similar to comparable places we have prices for (${names}).`)}
  else s+=H?' אין לנו מחירים של מקומות דומים להשוואה.':' We have no comparable prices to compare with.';
  if(p.menu.stale)s+=' ⚠️ '+staleTxt(p)+'.';
  if(p.menu.via==='מחיר רשת מסניף אחר')s+=H?' (המחירים מסניף אחר של הרשת.)':' (Prices are from another branch of the chain.)';
  lines.push(s)}
 else if(p.price_examples&&p.price_examples.length)lines.push((H?'מחירים שמצאנו: ':'Prices we found: ')+p.price_examples.map(e=>`${H?e.item_he:e.item_en} ${e.price}`).join(' · '));
 else lines.push(H?'אין לנו מחירים מהמקום הזה.':'We have no prices from this place.');
 const dd=p.delivery;lines.push(dd&&dd.status==='yes'?(H?'🛵 משלוחים: ':'🛵 Delivery: ')+dd.how+` (${dd.source}, ${dd.date})`:(H?'משלוחים: לא ידוע.':'Delivery: unknown.'));
 const hb=hoursBrief(p);if(hb)lines.push(hb+(openState(p)===true?'':(openState(p)===false?(H?' (סגור עכשיו)':' (closed now)'):'')));
 const note=userNote(p);if(note)lines.push((H?'מה כתוב במקור: ':'From the source: ')+note);
 const good=p.rating>=4.5&&p.rating_count>=30,ok=p.rating>=4.2;
 let v;
 if(!p.rating)v=H?'ℹ️ עדיין אין ביקורות על המקום, ולכן לא נטען שהוא טוב או לא טוב. '+factReco(p):'ℹ️ No reviews yet, so we do not claim it is good or bad. '+factReco(p);
 else if(p.rating<4)v=H?'⚠️ לפי הנתונים: הדירוג נמוך יחסית, כדאי לשקול חלופה.':'⚠️ By the data: rating is relatively low; consider an alternative.';
 else if(good&&priceRel&&priceRel>1.15)v=H?'⚖️ מצד אחד מדורג גבוה מאוד, מצד שני יקר יותר ממקומות דומים. שווה אם המחיר פחות חשוב לך.':'⚖️ Very highly rated, but pricier than similar places. Worth it if price matters less to you.';
 else if(good)v=H?'✅ לפי הנתונים: שווה. דירוג גבוה עם הרבה ביקורות'+(priceRel&&priceRel<=1.15?' ומחיר סביר.':'.'):'✅ By the data: worth it. High rating with many reviews'+(priceRel&&priceRel<=1.15?' and a fair price.':'.');
 else if(ok)v=H?'👍 לפי הנתונים: בחירה סבירה.':'👍 By the data: a reasonable choice.';
 else v=H?'🙂 לפי הנתונים: ממוצע.':'🙂 By the data: average.';
 const alt=near.filter(q=>q.rating&&q.rating_count>=20&&radj(q)>radj(p)+.1).map(q=>({q,s:radj(q)-hav((o||p).lat,(o||p).lng,q.lat,q.lng)*.1})).sort((a,b)=>b.s-a.s)[0];
 let altS='';if(alt){const q=alt.q;const qm=menuPrices(q);altS=(H?`אם רוצים חלופה: ${q.name} ב${q.settlement} (דירוג ${q.rating.toFixed(1)} מ-${q.rating_count} ביקורות`:`If you want an alternative: ${pname(q)} in ${sName(q.settlement)} (rated ${q.rating.toFixed(1)} from ${q.rating_count} reviews`)+(o?`, ${fmtKm(hav(o.lat,o.lng,q.lat,q.lng))}`:'')+(qm.length?(H?`, מנות ${Math.min(...qm.map(i=>i.price))}–${Math.max(...qm.map(i=>i.price))} ₪`:`, dishes ${Math.min(...qm.map(i=>i.price))}–${Math.max(...qm.map(i=>i.price))} NIS`):'')+').'}
 return `<h3>${t('recTitle')}: ${esc(pname(p))}</h3><div class="sm">${esc(sName(p.settlement))}</div>${shortReco(p,o)}${sampleItems(p)}${recoBlock(p)}<div class="verdict">${esc(v)}</div>${altHtml(p,o)}<details class="more"><summary>${H?'הפירוט המלא':'Full details'}</summary>${lines.map(l=>`<p>${esc(l)}</p>`).join('')}${altS?`<p>💡 ${esc(altS)}</p>`:''}</details><div class="disc">${t('disc')}</div>`}
function menuHtml(p){const m=p.menu;let h=`<h3>${t('menuTitle')} · ${esc(pname(p))}</h3><div class="sm">${esc(sName(p.settlement))}</div>`;
 if(!m){return h+`<p class="note">${t('menuNone')}</p>`}
 const lo=st.parsed&&st.parsed.min||0,hi=st.parsed&&st.parsed.max||0;if(m.stale)h+=`<div class="note">⚠️ ${esc(staleTxt(p))}</div>`;
 const by={};for(const i of m.items){(by[i.cat||'']=by[i.cat||'']||[]).push(i)}
 for(const[c,its]of Object.entries(by)){if(c)h+=`<div class="mcat">${esc(c)}</div>`;
  h+=its.map(i=>{const hit=hi&&i.price>=lo&&i.price<=hi;const pr=i.price_alt!=null?i.price+' / '+i.price_alt+' ₪':(i.price!=null?i.price+' ₪':(he()?'מחיר לא פורסם':'price n/a'));const so=i.sold_out?(he()?' <span class="sm warn">(אזל מהמלאי)</span>':' <span class="sm warn">(sold out)</span>'):'';return `<div class="mi"><div>${esc(i.name)}${so}${i.desc?`<div class="d">${esc(i.desc)}</div>`:''}</div><b class="${hit?'hit':''}">${pr}</b></div>`}).join('')}
 if(m.dish_list&&m.dish_list.length)h+=`<div class="mcat">${esc(t('dishListNote')(m.dish_list_source))}</div><div class="sm">${m.dish_list.map(i=>esc(i.name.split(':')[0])).join(' · ')}</div>`;
 h+=`<div class="src">${esc(t('menuSrc')(m.source,m.date,m.via))}${m.url?` <a href="${esc(m.url)}" target="_blank" rel="noopener">↗</a>`:''}</div>`;
 return h}
function openSheet(html){$('sheetBody').innerHTML=html;$('sheet').classList.add('open');$('sheetBg').classList.add('open');$('sheet').scrollTop=0}
function closeSheet(){$('sheet').classList.remove('open');$('sheetBg').classList.remove('open')}
// ---------- main render ----------
function render(){document.documentElement.lang=lang;document.documentElement.dir=he()?'rtl':'ltr';
 document.querySelectorAll('[data-i18n]').forEach(e=>e.textContent=t(e.dataset.i18n));
 $('langBtn').textContent=he()?'English':'עברית';$('q').placeholder=t('ph');document.title=he()?'הכל בגוש | All in Gush':'All in Gush | הכל בגוש';
 locChip();
 $('tabs').innerHTML=[['home','🏠'],['food','🍽️'],['clothes','👗'],['shops','🛍️']].map(([k,i])=>`<button type="button" data-tab="${k}" class="${(st.view===k||(st.view==='search'&&false))?'on':''}"><span class="i">${i}</span>${t('tabs')[k]}</button>`).join('');
 const v=$('view');v.style.animation='none';void v.offsetWidth;v.style.animation='';
 v.innerHTML=(st.view==='home'&&!st.tile)?homeView():listView();
 syncInstallUI();fillSwVersion();
}
function go(view,tile){st.view=view;st.tile=tile||null;st.parsed=null;st.q='';$('q').value='';st.price='';render();if((view==='shops'||view==='food')&&st.tile)revealAcc(st.tile);else window.scrollTo({top:0,behavior:'smooth'})}
function doSearch(){st.q=$('q').value;if(!st.q.trim()){go('home');return}st.parsed=parse(st.q);st.tile=null;st.price='';
 if(st.parsed.from&&!st.me){st.sett=st.parsed.from;localStorage.setItem('gushSett',st.sett)}
 st.view='search';render();window.scrollTo({top:0,behavior:'smooth'});
 const pr=st.parsed;if(pr.rec&&pr.names.length===1&&!pr.tiles.length)openSheet(recHtml(pr.names[0]))}
function setSett(s){st.sett=s;st.me=null;localStorage.setItem('gushSett',s);localStorage.removeItem('gushMe');closeSheet();render()}
function geo(){if(!navigator.geolocation)return alert(t('geoFail'));navigator.geolocation.getCurrentPosition(pos=>{st.me={lat:pos.coords.latitude,lng:pos.coords.longitude};localStorage.setItem('gushMe',JSON.stringify(st.me));closeSheet();render()},()=>alert(t('geoFail')),{timeout:10000})}
document.addEventListener('click',e=>{const b=e.target.closest('[data-tab],[data-tile],[data-acc],[data-shopacc],[data-sett],[data-geo],[data-menu],[data-rec],[data-goto],[data-f],[data-pick]');if(!b)return;
 if(b.dataset.pick){const c=document.getElementById('c'+b.dataset.pick);if(c){window.scrollTo({top:c.getBoundingClientRect().top+window.scrollY-8,behavior:'auto'});c.classList.remove('flash');void c.offsetWidth;c.classList.add('flash')}return}
 if(b.dataset.tab){go(b.dataset.tab);return}
 if(b.dataset.acc!==undefined||b.dataset.shopacc!==undefined){const id=b.dataset.acc||b.dataset.shopacc;st.tile=st.tile===id?null:id;render();if(st.tile)revealAcc(st.tile);return}
 if(b.dataset.tile!==undefined){const x=tileById(b.dataset.tile);go(x?x.g:st.view,b.dataset.tile||null);return}
 if(b.dataset.sett){setSett(b.dataset.sett);return}
 if(b.dataset.geo){geo();return}
 if(b.dataset.menu){openSheet(menuHtml(P.find(p=>p.id==b.dataset.menu)));return}
 if(b.dataset.rec){openSheet(`<div class="rec">${recHtml(P.find(p=>p.id==b.dataset.rec))}</div>`);return}
 if(b.dataset.goto){const p=P.find(p=>p.id==b.dataset.goto);st.view='search';st.parsed={...parse(''),names:[p]};st.q='';render();return}
 if(b.dataset.f){const f=b.dataset.f;if(f==='open')st.open=!st.open;if(f==='deliv')st.deliv=!st.deliv;if(f==='minr')st.minr=st.minr?0:4;if(f==='kosher')st.kosher=!st.kosher;render()}});
document.addEventListener('change',e=>{if(e.target.id==='fprice'){st.price=e.target.value;render()}if(e.target.id==='fsort'){st.sort=e.target.value;render()}});
$('qform').onsubmit=e=>{e.preventDefault();$('q').blur();doSearch()};
$('langBtn').onclick=()=>{lang=he()?'en':'he';localStorage.setItem('gushLang',lang);if(st.parsed&&st.q)st.parsed=parse(st.q);render()};
$('locChip').onclick=()=>openSheet(`<h3>${t('welcomeH')}</h3><p class="sm">${t('welcomeP')}</p><button class="bigbtn" data-geo="1" type="button">${t('useGeo')}</button><div class="sub" style="margin-top:12px">${t('orPick')}</div><div class="setts">${SORDER.map(s=>`<button class="chip ${st.sett===s&&!st.me?'on':''}" data-sett="${s}" type="button">${esc(sName(s))}</button>`).join('')}</div>`);
$('sheetBg').onclick=closeSheet;$('sheetX').onclick=closeSheet;
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet()});
// PWA
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e});
window.addEventListener('appinstalled',()=>{deferredPrompt=null;localStorage.setItem('gushInstallHide','1');const i=$('install');if(i)i.remove();syncInstallUI()});
document.addEventListener('click',e=>{
  if(e.target.closest('#installDismiss')){dismissInstall();return}
  if(e.target.closest('[data-swrefresh]')){forceRefresh();return}
  if(e.target.closest('[data-install],#installBtn,#installPerm')){tryInstall();return}
});
if('serviceWorker' in navigator&&location.protocol!=='file:'){
  navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(reg=>{
    reg.update();
    document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')reg.update()});
  }).catch(()=>{});
  navigator.serviceWorker.addEventListener('message',e=>{
    if(!e.data||e.data.type!=='gush-sw-updated')return;
    const v=e.data.v||'';
    if(sessionStorage.getItem('gushSwNav')===v)return;
    sessionStorage.setItem('gushSwNav',v);
    location.reload();
  });
  if(navigator.serviceWorker.controller){
    let refreshing=false;
    navigator.serviceWorker.addEventListener('controllerchange',()=>{if(refreshing)return;refreshing=true;location.reload()});
  }
}
syncInstallUI();
// URL params: ?q= ?lang= ?sett= ?view= ?menu= ?rec=
const sp=new URLSearchParams(location.search);
if(sp.get('lang')){lang=sp.get('lang')==='en'?'en':'he';localStorage.setItem('gushLang',lang)}
if(sp.has('sett')){const s=sp.get('sett');if(s){st.sett=s;st.me=null}else{st.sett='';st.me=null}}
if(sp.get('view'))st.view=sp.get('view');if(sp.get('tile'))st.tile=sp.get('tile');
if(sp.get('q')){$('q').value=sp.get('q');doSearch()}else render();
if(sp.get('install'))openSheet(guideHtml());
if(sp.get('menu'))openSheet(menuHtml(P.find(p=>p.id==sp.get('menu'))));
if(sp.get('rec'))openSheet(`<div class="rec">${recHtml(P.find(p=>p.id==sp.get('rec')))}</div>`);
window.__gush={audOf,audLevel,prodSearch,parse,recHtml,origin,comparables,pscore,priceIdx,altFor,hav,P};
})();

