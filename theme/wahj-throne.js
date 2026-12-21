/* WAHG | قاعة العرش */
(()=>{
'use strict';
if(window.__wahgHall)return;
window.__wahgHall=true;
const doc=document, root=doc.documentElement, $=(s,p=doc)=>p?.querySelector(s), $$=(s,p=doc)=>Array.from(p?.querySelectorAll(s)||[]);
const en=root.lang.startsWith('en'), tr=(ar,eng)=>en?eng:ar;
const esc=s=>String(s??'').replace(/[<>"'&]/g,c=>'&#'+c.charCodeAt(0)+';'),txt=n=>n?.textContent.trim()||'';
const href=(v)=>{try{const a=doc.createElement('a');a.href=v;return a.origin===location.origin?a.pathname+a.search+a.hash:'/'}catch{return '/'}};
const node=(tag,cls,html='')=>{let el=doc.createElement(tag);el.className=cls;el.innerHTML=html;return el};
const put=(el,html)=>{if(el&&(el._wh!==html||html&&!el.hasChildNodes())){el._wh=html;el.innerHTML=html}};
const font=doc.createElement('link');font.rel='stylesheet';font.href='https://fonts.googleapis.com/css2?family=Amiri:wght@700&family=Readex+Pro:wght@400;500;600;700&display=swap';doc.head.append(font);
const STATIC_CATALOG=[{"id":"product-745734","name":"اشتراك Netflix لمدة شهر | ملف خاص","url":"/netflix-private-profile-month","cat":"المسلسلات و الافلام","amount":14.99,"sku":"18FOJED","src":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/products/745734.jpg","price":"14.99"},{"id":"product-745735","name":"اشتراك Netflix لمدة شهر | ملف مشترك","url":"/t8erhro/اشتراك Netflix لمدة شهر  ملف مشترك","cat":"المسلسلات و الافلام","amount":7.99,"sku":"T8ERHRO","src":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/products/745735.jpg","price":"7.99"},{"id":"product-745737","name":"اشتراك شاهد VIP لمدة شهر | ملف خاص","url":"/7il5grw/اشتراك شاهد VIP لمدة شهر  ملف خاص","cat":"المسلسلات و الافلام","amount":8.0,"sku":"7IL5GRW","src":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/products/745737.jpg","price":"8"},{"id":"product-745738","name":"اشتراك شاهد لمدة 3 أشهر | على إيميلك","url":"/0ut60jb/اشتراك شاهد لمدة 3 أشهر  على إيميلك","cat":"المسلسلات و الافلام","amount":55.0,"sku":"0UT60JB","src":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/products/745738.jpg","price":"55"},{"id":"product-745739","name":"اشتراك شاهد لمدة سنة | على إيميلك","url":"/j535vh4/اشتراك شاهد لمدة سنة  على إيميلك","cat":"المسلسلات و الافلام","amount":165.0,"sku":"J535VH4","src":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/products/745739.jpg","price":"165"},{"id":"product-745740","name":"اشتراك OSN+ 4K لمدة شهر | ملف خاص","url":"/xbt9hio/اشتراك OSN 4K لمدة شهر  ملف خاص","cat":"المسلسلات و الافلام","amount":9.99,"sku":"XBT9HIO","src":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/products/745740.jpg","price":"9.99"},{"id":"product-745741","name":"اشتراك OSN+ 4K لمدة 6 أشهر","url":"/l637cmm/اشتراك OSN 4K لمدة 6 أشهر","cat":"المسلسلات و الافلام","amount":8.99,"sku":"L637CMM","src":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/products/745741.jpg","price":"8.99"},{"id":"product-745742","name":"اشتراك Disney+ | ملف خاص","url":"/dkfhae3/اشتراك Disney  ملف خاص","cat":"المسلسلات و الافلام","amount":9.99,"sku":"DKFHAE3","src":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/products/745742.jpg","price":"9.99"},{"id":"product-745743","name":"اشتراك YouTube Premium لمدة شهر | على إيميلك","url":"/01lu2bj/اشتراك YouTube Premium لمدة شهر  على إيميلك","cat":"المسلسلات و الافلام","amount":8.99,"sku":"01LU2BJ","src":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/products/745743.jpg","price":"8.99"},{"id":"product-745744","name":"اشتراك ChatGPT Plus لمدة شهر | مشترك","url":"/tehdoen/اشتراك ChatGPT Plus لمدة شهر  مشترك","cat":"الذكاء الاصطناعي","amount":7.99,"sku":"TEHDOEN","src":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/products/745744.jpg","price":"7.99"},{"id":"product-745745","name":"اشتراك ChatGPT Plus لمدة شهر | حساب خاص","url":"/rv5u21p/اشتراك ChatGPT Plus لمدة شهر  حساب خاص","cat":"الذكاء الاصطناعي","amount":26.99,"sku":"RV5U21P","src":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/products/745745.jpg","price":"26.99"},{"id":"product-745746","name":"اشتراك Gemini Pro لمدة 6 أشهر | دعوة خاصة","url":"/jr4uq2b/اشتراك Gemini Pro لمدة 6 أشهر  دعوة خاصة","cat":"الذكاء الاصطناعي","amount":29.99,"sku":"JR4UQ2B","src":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/products/745746.jpg","price":"29.99"},{"id":"product-745747","name":"اشتراك Gemini Plus لمدة 6 أشهر | دعوة خاصة","url":"/56wkymy/اشتراك Gemini Plus لمدة 6 أشهر  دعوة خاصة","cat":"الذكاء الاصطناعي","amount":24.99,"sku":"56WKYMY","src":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/products/745747.jpg","price":"24.99"},{"id":"product-745748","name":"اشتراك IPTV ستورنق لمدة شهر","url":"/xfmjnbp/اشتراك IPTV ستورنق لمدة شهر","cat":"اشتراكات IPTV","amount":28.99,"sku":"XFMJNBP","src":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/products/745748.jpg","price":"28.99"},{"id":"product-745749","name":"اشتراك IPTV ستورنق لمدة 3 أشهر","url":"/zxbzgdz/اشتراك IPTV ستورنق لمدة 3 أشهر","cat":"اشتراكات IPTV","amount":54.99,"sku":"ZXBZGDZ","src":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/products/745749.jpg","price":"54.99"},{"id":"product-745750","name":"اشتراك IPTV ستورنق لمدة 6 أشهر","url":"/nj10gfy/اشتراك IPTV ستورنق لمدة 6 أشهر","cat":"اشتراكات IPTV","amount":94.99,"sku":"NJ10GFY","src":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/products/745750.jpg","price":"94.99"},{"id":"product-745751","name":"اشتراك IPTV ستورنق لمدة سنة","url":"/8pxbpot/اشتراك IPTV ستورنق لمدة سنة","cat":"اشتراكات IPTV","amount":144.99,"sku":"8PXBPOT","src":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/products/745751.jpg","price":"144.99"},{"id":"product-745752","name":"اشتراك IPTV تركس لمدة شهر","url":"/wgki7z2/اشتراك IPTV تركس لمدة شهر","cat":"اشتراكات IPTV","amount":24.99,"sku":"WGKI7Z2","src":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/products/745752.jpg","price":"24.99"},{"id":"product-745753","name":"اشتراك IPTV تركس لمدة 3 أشهر","url":"/g7n2z9y/اشتراك IPTV تركس لمدة 3 أشهر","cat":"اشتراكات IPTV","amount":40.99,"sku":"G7N2Z9Y","src":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/products/745753.jpg","price":"40.99"},{"id":"product-745754","name":"اشتراك IPTV تركس لمدة 6 أشهر","url":"/wpqzhel/اشتراك IPTV تركس لمدة 6 أشهر","cat":"اشتراكات IPTV","amount":85.99,"sku":"WPQZHEL","src":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/products/745754.jpg","price":"85.99"},{"id":"product-745755","name":"اشتراك IPTV تركس لمدة سنة","url":"/ix8iguv/اشتراك IPTV تركس لمدة سنة","cat":"اشتراكات IPTV","amount":130.99,"sku":"IX8IGUV","src":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/products/745755.jpg","price":"130.99"},{"id":"product-745756","name":"اشتراك IPTV نيو","url":"/fplnk12/اشتراك IPTV نيو","cat":"اشتراكات IPTV","amount":21.99,"sku":"FPLNK12","src":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/products/745756.jpg","price":"21.99"},{"id":"product-745757","name":"اشتراك IPTV نيو لمدة 3 أشهر","url":"/nw1lfcy/اشتراك IPTV نيو لمدة 3 أشهر","cat":"اشتراكات IPTV","amount":35.99,"sku":"NW1LFCY","src":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/products/745757.jpg","price":"35.99"},{"id":"product-745758","name":"اشتراك IPTV نيو لمدة 6 أشهر","url":"/u1f8w7p/اشتراك IPTV نيو لمدة 6 أشهر","cat":"اشتراكات IPTV","amount":68.99,"sku":"U1F8W7P","src":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/products/745758.jpg","price":"68.99"},{"id":"product-745759","name":"اشتراك IPTV نيو لمدة سنة","url":"/i4seq0x/اشتراك IPTV نيو لمدة سنة","cat":"اشتراكات IPTV","amount":128.99,"sku":"I4SEQ0X","src":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/products/745759.jpg","price":"128.99"},{"id":"product-745760","name":"اشتراك Amazon Prime | ملف خاص","url":"/1mkt48c/اشتراك Amazon Prime  ملف خاص","cat":"المسلسلات و الافلام","amount":5.99,"sku":"1MKT48C","src":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/products/745760.jpg","price":"5.99"},{"id":"product-745761","name":"اشتراك Amazon Prime | حساب كامل","url":"/71k6pm7/اشتراك Amazon Prime  حساب كامل","cat":"المسلسلات و الافلام","amount":15.99,"sku":"71K6PM7","src":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/products/745761.jpg","price":"15.99"},{"id":"product-745762","name":"اشتراك Canva Pro لمدة سنة","url":"/6n78cd3/اشتراك Canva Pro لمدة سنة","cat":"التصميم والإبداع","amount":5.99,"sku":"6N78CD3","src":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/products/745762.jpg","price":"5.99"},{"id":"product-745763","name":"بكج التاريخ | أكثر من 40,000 لعبة PC","url":"/m8yxcdx/بكج التاريخ  أكثر من 40,000 لعبة PC","cat":"ألعاب PC","amount":50.99,"sku":"M8YXCDX","src":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/products/745763.jpg","price":"50.99"}];
const STATIC_ART={"39193":{"src":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/categories/39193.jpg","wide":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/categories/39193-wide.jpg"},"39200":{"src":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/categories/39200.jpg","wide":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/categories/39200-wide.jpg"},"39198":{"src":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/categories/39198.jpg","wide":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/categories/39198-wide.jpg"},"39192":{"src":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/categories/39192.jpg","wide":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/categories/39192-wide.jpg"},"39199":{"src":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/categories/39199.jpg","wide":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/categories/39199-wide.jpg"},"39201":{"src":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/categories/39201.jpg","wide":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/categories/39201-wide.jpg"},"39203":{"src":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/categories/39203.jpg","wide":"https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@c805edbd3adb0ce226350216738ba6fac265ea50/catalog/categories/39203-wide.jpg"}};
const paths={
 pause:'M8 5v14m8-14v14',play:'M6 4v16l13-8Z',phone:'M7 3H4Q2 3 3 8a19 19 0 0 0 13 13q5 1 5-1v-4l-5-2-2 2a16 16 0 0 1-6-6l2-2Z',plusBag:'M2 7h15l1 14H1ZM6 9V6a3.5 3.5 0 0 1 7 0v3M7 14h5m-2.5-2.5v5',
 home:'M2 11 12 2l10 9M5 9v12h5v-7h4v7h5V9',
 menu:'M2 5h20M2 12h16M2 19h20',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5.5 5.5',
 user:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0',
 bag:'M4 7h16l1.5 14h-19L4 7ZM8 9V6a4 4 0 1 1 8 0v3',
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2c6 5 6 15 0 20-6-5-6-15 0-20Z',
 arrow:'M21 12H3m7-7-7 7 7 7',close:'M5 5l14 14M19 5 5 19',down:'m5 9 7 7 7-7',up:'M12 21V3l-7 7m7-7 7 7',
 crown:'M2 7l5 4 5-8 5 8 5-4-3 10H5ZM6 20h12M12 11v2',
 lens:'M3 6h4l2-3h6l2 3h4v14H3ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',
 lock:'M5 10h14v11H5ZM8 10V6a4 4 0 0 1 8 0v4M12 14v3',
 chest:'M2 10h20V7a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v13h20V10M7 3v17M17 3v17M10 10v4h4v-4',
 grid:'M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z',
 filter:'M2 6h4m4 0h12M2 18h12m4 0h4M10 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm8 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z'
};
const icons={
 39193:'M9 29h46v24H9zM9 29 6 19l46-10 2 10ZM17 17l-5 10m18-13-5 11m18-14-5 11M27 35l12 6-12 6Z',
 39200:'M12 17a23 23 0 0 0 33 33ZM20 45l-6 10h25l-4-6M29 33l9-10m4-3a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM32 13c8-6 17 2 14 12M30 7c15-7 27 5 22 20',
 39198:'M26 11 31 26 45 32 31 37 26 52 21 37 7 32 21 26ZM45 6l3 9 9 3-9 3-3 9-3-9-9-3 9-3ZM46 37l2 6 6 2-6 2-2 7-2-7-6-2 6-2Z',
 39192:'M6 12H58V46H6zM7 39h49M27 46l-2 7h14l-2-7M19 53h26M20 29l5-8h14l5 8-2 3-7-4h-6l-7 4ZM26 24v3m-1-1.5h2M37 25h1',
 39199:'M21 18c-9 0-12 9-15 25-2 10 5 13 12 4l5-6h18l5 6c7 9 14 6 12-4-3-16-6-25-15-25-8 0-14 3-22 0ZM20 25v10m-5-5h10M41 30h1m6 0h1m-4-4v1m0 6v1M29 36h6M32 19c0-7 6-4 6-10',
 39201:'M18 12H46a9 9 0 0 1 9 9v14a9 9 0 0 1-9 9H31L18 55V44a9 9 0 0 1-9-9V21a9 9 0 0 1 9-9ZM32 37l-9-8c-5-7 3-13 9-7 6-6 14 0 9 7Z',
 39203:'M8 55l7-29 21-8 10 10-8 21ZM8 55l17-17M32 35a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM33 15l6-6 16 16-6 6ZM43 13l6-6 8 8-6 6'
};
const ic=(k)=>'<svg class="wh-i wh-'+k+'" aria-hidden="true" viewBox="0 0 '+(icons[k]?'64 64':'24 24')+'" fill="none" stroke="currentColor" stroke-width="'+(icons[k]?2.2:1.65)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+(icons[k]||paths[k]||paths.grid)+'"/></svg>';
const rule='<span class="wh-rule" aria-hidden="true"><i></i></span>';
const regalia='<div class="wh-regalia">'+ic('crown')+'</div>';
const arc='<svg class="wh-arch" viewBox="0 0 156 168" preserveAspectRatio="none" fill="none" aria-hidden="true"><path d="M1 151V55Q1 28 42 17L78 2 114 17Q155 28 155 55V151L78 166Z" fill="currentColor" stroke="#996336"/><path d="M6 147V55Q6 32 43 21L78 7 113 21Q150 32 150 55V147L78 161Z" stroke="#e9b478" opacity=".39"/><path d="M1 80V52Q1 29 42 17L78 2 114 17Q155 28 155 55V80M23 153l55 10 55-10M70 13l8 7 8-7" stroke="#f8c17b"/><path d="M74 13l4-4 4 4-4 4ZM72 162l6-6 6 6-6 6Z" fill="#ffb041"/></svg>';
const home=tr('الرئيسية','Home'),all=tr('جميع المنتجات','All products'),find=tr('ابحث عن منتج','Search products'),dept=tr('الأقسام','Categories'),login=tr('حسابي','Account'),bag=tr('سلة التسوق','Shopping bag'),language=tr('اللغة والعملة','Language & currency'),close=tr('إغلاق','Close');
let cats=[],groups=[],logo='data:image/webp;base64,UklGRro3AABXRUJQVlA4WAoAAAAYAAAAtwAA/wAAQUxQSJ0TAAAB8Mf//yKl/v89ZnfZBaQbERVUUrFfx+56Hbu7u8552QUesbs7T2Ecu7tbLLBbj2IiDbvs7szjj33Oc54zO+zr3e+ImABQqvOwv/xB8W6T52tA6bF7eoO6ltuct1yjuLA/c7qCwouNeP66nKroWt7BzFqgcE3Te3gvUGHltphxrUZNXOdkIp51VZjH+HTEmaDsercRTW1ARYstsiDiFFC210YroqmFovSd3iHix7IqUnqbGRH53sqK3s0j4ocwJemn5SAiXnFTj7DTaJtZVVGx19H2jq+CDPFGtN2rU42wM0hMj1FS7A0k7tMoxxBvRGICqGX4GbSD8jeQvF85ungjkierhe9xFM2upRzf06g43egcFJ2iEoaFVjFhgGI8tljFDmiV0iwDxX/TqoJmdB5SDlSKbqIVxR8GKCTsJlKedFKFWh+RdrBSWnxHyvRKyvDchrSPgtQg+CpSr1JImVSk5TsrQjvdSpVRRQW4WTzdNQ9FOG9E+nmKqPEVqYUeKlDjI9J/raCI7nkSzrgqwG0vSlzC2Z3nMZRo7aOEwLso8UOEAnoapSR72l33Qil4xFkBo6xSrD/LF5KKUjPr21vAJZT8vbZ80c9R8gU32cbyknC5xs568tJwPSfbFJSeWUuukIco/W2UfXkdQ4avwuUKussAN2pl6mVlgPM1dtW1kAU/lpNpuJXF3xXk8TyNLJ+VtCfnXcj0VYQ8bqeQ6WYnWdoZmVjnaOwo6jMbYZOTLK3z2aTXkEOzEdm+i7KjXhY2+KmiHJqNyPhXZxlCnjLC1Xq7cTmIjIVfnWQIecoqv4MMHcysspvYTZn3rDC7twytzKzwdllm2k3I/FZpe+ljYYYvY9nNRPZ/eLLyvc9OWKW1D24Ryri9GCuXEzJYBrH6IYsdpjeyD5fTchgHsyr/VQZ8HMFoCC8DXgywizLv5cCX5Rm1LpQD93ow4RJRTn6xwR4a58uCO93YTEZZTV2YaA/IgrlN7GEwylvQnIl2ozx4I5BF4CN5cLeLHUyXCZMMLJxOyWTuzqL0B5nyeyqP2yFXVh0W7ldlwrOeDJoUyITXfFQHZ7Mo+0kuYwsGHXi5zH3V54Y3g3Kf5cLlGuXhPoPq5NSwhxuedvAhQnX4EfaQXtEOCrupDq7S2IG1jx3gLq3qnDHYAY6wh6M6h2C4PRxx2B4HOSbVM+T7GO6YlPxbvrQwx6SUo7Sac9R2O2w7HbbJ4KgNY/DeQRouzeumgzRMmma/gzRVmvaAg7STc9T++v8E7XQYPihuncPwJUZhMMxh+ByltJHqlGQPX6IVxm1WpwSwg8+K26VOf3DSDsr3IUxhsFKddkvjFsqXprih6pQkDX5SnyHqtIjBzw7SLoftD4dti8O222H7qygYrE67ioJEddpYBHA71emvomCHOm1z2H4CR22kw7aac9TGg6M2rCjYqU6jioL16jSlCIDh6jS8KBjy3+uGOWwTHbbtnKP2139b+tMhOK2TVkYBY0D6T+ozQJDtWVV/ya0y5JvhL32e+lT6KhumPZH8HeXPeiL5abZVdZx6PZaNYe7CVdlysdzR9xavMgDllnxXWPYoja7pabOy+CQ/CPzli9qAru4uXknGcVoA8Bn1SVGH/QCAq7enUGUAPMe+VE7hOBew5X7YVaCcu3FAdO+dqjYA5bebFGJc5QqixbreV8rdyiBedkO+2oDrgBu8Evi1rkAbvjZbEXcrA62hW7JVZQACZnyVj9/kBfT6JocE+e5UAomBEz6rDWganrPKZN3oBZJ949/J9aUBSNZU2VOoMgD+A1/Js90LWFbdViDL1x4aaQCe/R6pDUDFjXkyXIsAts7tr8nwtTsHbEstzlQbMHRLZSWcjQbmxeelsfranQPW2n+esKoMQJnE92wulwYZuZrHzEyyenAgo8+IF2oD8I9DRgZXo0Fer0HPGXwfpAN5K2w3qQ14DHwlKSUWZI/d+FVK3nQO5C7W/Y7aAJTdlEN3uzYoUNvoFk9ljjeAAkttTVcbcG5zk+ZuZVBmUMJnCvN8V1CkoeE5K+FtSbUAKLE4XeRFHCiVq3vKTCpMcgel+o9+bXPaWT1AV3uHySatDSjYe/hTG36lJyg4akMe4mGdigAUG5yK+KENKLvM6nTEbX6gaH3nK3hMXQDC1jxuA0rXNjl+MBiUHrRgi9qAvgTYoZsXKF/rz6nN/9fap0etACfl+Taa8Ev3eiWKFWldC7NTDyU08lGUc9+rBYjW/JdnpjT1K7K0O9E29+ZPQcpxnmlC8fx7S5sHaYukwMcERP5KC61CuL5GpC94vHNMfW+nIqdurgji9/nF2ehiuvTo8YMbRfW/kWHurcOzJjSv/Y8Ab+/oaK5oGCNQIF5r7SVNV2tLGo+YcX5IMZLnYWRuys9+lJKSdsC5SIi6ivSZi4OluMxMR7LpyA+EoRZ2ovFQFDZ+jFKFS7F0+jmFSPm4OgAUv4W2VltG2TWKgkavEBEFgQbxZgOqDrlIfcIHYBSP2VdWzGzfqlWrVmOXrL74MluQct+vCAi9jWhNXd+vz9r7Fgr81JkTC7iO9JbJHFx6mFjHEyi9ep6ySFnOqZ9+OeLfw4MAAALGvafAz21EuGlWCfimHDQJAlp9g6R0ASnzcnIybtUH9a+biRdrgmitxxSYEk3yu41ShVkaoK6UlIlky6dbRzP/rF29emUfjfpxS/BNJaDskYeYZiHgNj2hoxmFv48fPHjwylcSpgTThMx/h0RjyoqOkd7l0oZCEel3zzSCo9EvFqw/T84j5La30W7B2wMj9Fqt1qPCrFeEgk5i2lbn0JZ/vfrHQACA1pZFRUWFzJNuQN3QlFfXdeALG9ylBwDvlGtRIB6xIA8RcaWIzy/ZiIgFdyeEc0CcgBfdiohuhf2Avsz7L5EA9Z/bfI0DgLhPHYBW1+01It4jld/HI6LxePsgHYhuwoJuRURf4UIbJ6paucdcAKDeO0Q0tweAurltqQCavka0EOKSEbHwWAc3oN2EmBpVRCDmbKpOEXO0sDPYDs5DxGk2psPBdND0E6JNVDIiPhjuDvSbEDGlpa4oaJSHiB+nh9looua+wX3uBMNGRIy3MfIXu4YZCJx3UM22i94TvHYhmreWAakbEBHT15bVqF/Y32j7bFX3akOT3iB+qwnk8Aek8p8RLW+P/mm7/faLbAuijW6KFTN/cgPJg3m0fbm+ia/a6U4SEK2ZAiJmDALxYRZMAACvu8gS4J8ZmDmIA+kRaQTEvOQFHcq5qJUhOKbDyAci5LRV/WuEGnQ2Aan8YADQrmfjfQkzBmqAoW6BhYSI5g9nFw6oHeynVw8Pv8AaDQf9suLso28WZJj14tyuGb3qlwz4tbA2AED9LGkWhN6FBUM1QOnnLgI+xylshdxnj/avG9wtLtJHr7cLTq/X+0VGxnbuPWHrtmuPn2abBJSXL3j1+Ns1XxtDkqSbv6H7afzVBSiDdif5i0C5i3SifPqX5NMnl8THT2tXr169ehG+8sbWIw6Oj4+P33D69Om7X758s6KipwHxh2d0b+fGrbXU+f4sEiiLn+GF7f4iUGlzHgNac0FBQcH7h/J+KiAKaLffqpF0tVPEzE/nRoPr9YfxwjSg9P1NQBS2+4uAvut9OVTXyGSrEwkganHyt4yMV5c3diwBAHVykk5nVqXw/V1ARBR2BIgAhI26bCoSslJWt5x08KVRSn5roPWOjYsr5coBAOi2WQZnXS4m5vGbgOQtzmIAPm3WPDSpmunLzd9G1vQDAKfQplMPpGRaKa54UVF3zfpcCbdoxNw38KSc0ToaAC649czj7woF1bFaPj87lDSuVYyHBij1/pV6jku69bYAEU0dgHGlZ3i8GI4DSs/1VhvjOC1Idw5rPmDZ2edZJlXIzXp648ji2R1bxQY5ccCU8y7ZeNjixWNc2XB176B1NOA6DQV4rucRc8a4AmuX0CotR8/be+zV2wyrVWFWq/XL27cp+/b+Pmb0sNpVQtwMYLfanp8Q34YBnnOmAc/1QsEoLcisMYSEVm/bdsKyZSvPJScnP8rOoeTRkkOZlZqcnJx8YdWyZctmtG/bpnxoqL9Gw4G9F1/zHZGfr4XCrEZU4Dl3vAEU7Oru7h5UjbJ67391rUZZxd/d3d3dFVTVvdNlRMRX5QDu4C4DlWPr3fmUERGRH8cBbMXcETqHyKvShBtGJN4JAYB+hZi9NNSx0fnF1R227sY3FM1uBwBQ+hEiJrfVOzJdH2TmIvUKJxtuKiJi9p+dSmgclrJLX1upLoYCMeYN2pqfbR0W68s5JACRvc7kiN2IANERZhvbT/d2rB86qGms5Ea+RR6AR4M1D0027xuDuPsmXoRckC4xI+NujAMAAMFtd7wTTP2A1mszTyf53aJYjWMAoCs7ZpSBCrw388z411MjwZH1mvKJjfX28DBwcLna+0zS+OQRQeAAu/Y/mktnPTssEBxkl+brbmcIpLzDA73Bgea8q/QbvW3Hjh1Lm7uCA85xHPyfpp3cI6Kjo4s7S/MYmziDMnGcDwDoByTOoEzsrSOUmp44wzZxepiUarMSZ5B7admFJSTOoEz8JQIAuFYzE2dQzhzvycZQfuT+a98y0jNenF/dp7QEn9M8UvLnwgDA4zCPlMISPSHisoC2plMxUhqnWJD8LoxdjTsmpMy52wAANFPfI23GTh8W+hZ7PiPmnF/cf96ZTOSfTCtNBYHdkgWRjPGBYOvf+anY+wFuQPbt+wzR/Edjd5DK+fVNI1lHsQOfxklWkmVnHS8OAEAX3v+NSH5inAswDF+bi2jdVbcYALjUu4GI97voaQDC74r84QSidd6KrATakbxlphswXUTCEy7sAEq+JL0IAcpRVtJRF2DZ4D4iWhd6ATniPiLmLveggpFW0g4KWCAQhIlUP+Qm+wJTt2Mi6TXl8LhNeuRL08JCmgssG7xARNzpCeJ9zIiYVZUuMo30JIiiuYmAO51oupuHAtvamU+sBFygkeOOiB/Nj3KE30NETK8BlOEfEHGfK53+EMnYmiL0GeltOM3KtHA23Kovg76QnoaohuFPwWaLE41fKmJuc5A4lYRrNGJOe0iWXhTBD085swl8vNbtFMncTzU65iAiZtUGWs1uxHUGKTWzSQ/8xYIfkXCVRqyJZSaw7ZVZDwZbCXjYRSV8r6HtRXcqw1FMiwOp/vdJObXE2plEUvxFuLnGRmycdt/2gtLPSVk1VaKHmTALqIu/xGVaSZplJGGUCLfwcwopu6aI68W73mzKf5oDwG0mCdM5VXBKQltTawlvP1UA6S3yCXjcjeRycedonoAJIuW+LOTYTMyqBQCdTAS8F6AKoa8I+bXoYr6v0DIIekLKrEyK+zK03EfShWKk3sYOwNTt4glnAPB/QDK1VIVmRkJaNF2pWVHAUPcXydyVNDC9qssF0scYgtPOVyXYNMkfzwGAZrFAwK1OsnnRNGc2Con3vehY/0sg4K9aG23SeVdIIPGDCUEvtmqZcEs+xNlAjUzS32XkejNqZJvKxEYj1vKs1ol4i3GtR42kHd3fjSLuK+llKZtSbyYCNDMScIvW5secjsA09OVBA9i6XyBZBsvF82jKJOahuLT1Il5imoWfkfbN774ULkdJlrY2PbPrAoS+Ij0PBQDNqvcl2XTLbQXk/mYCXvOR6f3ALl1Fu8yzyvQmXAxcIn5+I5I9obQT0E4l4SIOQJd03xfAaTvJ3BYA/B8d0jMx7E31FSn+lJTfWKaHnkDZ3CJTfi0KAPiJJ/2pA/r6OaS7fgChbxcBAPSxEHA+B1AzaygwLf9tDiei2UjClVp5HvnR/MhsA8nYlO5HC2kWSPRNIeXWBmiT0cQm/C3phgfA9MyKbMamVwLxtibSy5L2N48kjKNrJTJbinY9SZgEsPV1iI3TTlJ6ZXC/erwYk8DUC5VjRGP7fCSZe9hfV56Av+uUAN15Ap5z9Xvwm9YGxggEYTzUzBoKTDsXFqRTFvAkPORsd5W+k16XUkTkB9KXcnULhgGx8ncCnjZMzK7OxGlv+vT+/ShHp5E+l7e7gIck60gmcyTpd5P4fpO+xJC8bpE+Vzxw1Y1JxOfdBqD+gyQk2J1mJQmfRDAQJkiCMQIB91w5YiBxG0jmhR+XAdMhlr5A38NMwFt+9gZVPpNwhV7am0hp/8ggGS2jQbRjIQHz81owcTn7NFhC6dekwnZ2p10hkAqm6aXw0zhpbudImF1TLOQpCR/4M6nwda1Ggu4PEu7U2xuUfkLCgmnOIi0J50sAw/ki1z3EtNtE/tCx0CzNqw9SOxhJ7yPsDvrkkNC4o6GB0NGKiM/igGWzAtJKjRgM4QmWXsAy9uM1N0m+d0jWgSxui/jS/FNkDgunKXkkxKz9U7p06b0yVUB8Xh+Y+t0lGFsCZcxnwqNQFoFJ+KysJNdLJLwQKi34MelVCE1PKynJgwHoB30XQURBQNvkesBWu5uQGkjjdomwCSRzfh0v8Cgca+5O5z00W0S407cYnVezAxaSeXM1V4Km1IhnSM5eXdtZGmjaJgtixMxfSwHriYRNHA0stbH0kNbgthltC85VpYk6b0ZK4+4gmspX8pDy+6lqAMCNeMUjZeYOP2kAIWPumcSEL3800APzqKkJCQkJNYG6WkJCQsL4AGlxMxKI0xOiaEImJ9BO/9mLpsKM6QmU0+PL2rT4JYF2+hgPFgChvdbfKkC0pFyaXdMA9ABWUDggCiMAAJCJAJ0BKrgAAAE+IQ6GQiGFAouDBgCBKbt/MAIikwtozuf4q/jl8ytb/t/3K/cr/W87EYz1Z91Ps39q/bH+7f//7I/sB7eP7t6gn6Yf2b8vv7x/////+dPRn5g/16/Zb3Pf9z/sf7l7nf18/4HuAfxT+6/9j2bPVT/u//T9gb+e/5L//+t7+3Xwjftb/6P9d8Cn7Dff///9Jl/ln4MfrD5Of1f8Yv3T7b/vf6y/2P/rf6D2qum4/wPIt9evtX9y/ar/Efu995/6D/aeTPxJ/n/UL/I/5F/ZP7L+1n90/cj2vf1X8oPKesn/gPUI9Yvkn9+/q397/4X+S/df23P7n8o/d76r/5b8tfoB/j38n/vn92/cb+/f/n6b/3X+q8tT6h/g/99/lvgD/iH9A/wf94/xn+1/uf//+2H+H/1P+D/c/+7f//4JfmP9r/1X+G/wn/h/sf///AP+Jfyf+//2X/I/8v+/////xfcf7Af2I9g39Kvvb/f9summyHtY9TYC7pZ8W3xnD/+joltnaZRz/oDx1Bce+9PV8B1L6kSgC8ZP70+IaDBB0t8SOaaNh/1ycInvbUX4Y8voZrS+tzjC8zFSZ4hYTgnOfqWT6B5BFlJhRs9AfYNOCz5pK3dDc4CY8TGOQx3qHb+stMasjtEqA6EUCDWe6NZDkoqCdEaDvHa7bSo0BQjzZfdDXqquiKVHidQr9CKgITXzVHVzCTIqSaMyQpu7Mr6anoA7XIklhJdX7PCDBkeOoe0yVnoZno0FfSASQ7T16G0URhLi6VdZMQjV4TBjDHvgkiOdYcGtFCH6QqVJfpGCfhU4wE6Eoiyz5M5cbK6rntFYHe1pIaAf14xOXamtzc6qz5MNwfCBHn1U63xDuQKgnS4a1jG5WDumW1Um6o8KfKSeHsZ1mtpEkww9GlmkUP+nz/5XBn/Tojw4TUHDizwKCt/PiYgduU3gCyhnYU8hK2ogNzTXOzHhWYe7kgti9YKM1hXPSzbCaebyHNvp9ORPg4Blk3wt5fON2WoM1lkKu+CtpK6V/VyEJii92kXd/zbPKwYZqnLHeXOSkk8/rPSZfzPdBY1tt3v8yrCEYJxrzM8MG1ndUCuPOygK4VkKEkFVnQ6cqZhFMRSVFCTRy7QUEpiqL1DL/UWwADUzWGkxoSIJuS7SL0C1S6gY+99QDptaA/NeZZgN7YfHamQJzn+qs8uGlsQ3CcKD67XzGtTOGzuRLF7JyFy932NnihYHP/ez4tHipanQLkgtxlSRGcmszRtdiFf/ROfolDsnnaN9MBTHKbpY0aZW1L3mJkIKLgaUV7lWbo4duhNjupCSfLR8SGpUIRSF13lfGvdTJ/+v9VJ4Oxj9a3HmBhKTzjn5uMnRc1ucLTAQY9RimUOH5yek/EO9xW/S7C+CrqmEDx4UbBfT4Ek5rhSl8+NQGiqmvyXDrLRaNV5eShYIQkJ5bFTn1Z7oi5ZxpsOPWFNbN2gAAP7/q1S1gAz2NkRcpRzn1CmdeFCPOfdnMpgbSnwf2aid7GSu6xvMRCD69GTsOzQoa69u5WNTiLhnpOVpkouE39ii5/PWJa/n9hG1Oy9/e2LNbz1jxGgpB/GpN1UIIV4mFgud3kP5yQt9YQjjVfHZib/UEUyAFvSzP+0TYMpC5TBcIN3ZfqQCZpQ5Nr8iyA4PSyReAkPP5A90lYWyblMpk8mFkraaWUwX/Mdwza1BKzFkjzGUNdeEFv7Q/8ceWnh22hQTTDc0dl7+QvXNJkd30f+0n9VXHW8kgGroW3B4aF2/SxqQzJRcDcjYyZ4yd3kxX7pSSzizMsFMPp8gmSyl911fW1FT/F8PbRwVvVnau9P4ndkBnT6VXBQUigME3SL4gV7q3mi4+HkanExGrjvr3+m3Xh82UhOJXA5Hq4JF/+kdUEjzPNqp1m7NyVTC7gGqwsfmpeL3aymptVbKYWsjVZlIxgJSrnvbbQ08G1PweChE/3CDBHXe2fTs5UrzzfmmdWi33dCR4FXm059wzRl5zOfaH8tm3bVxKgkMLj9/bXIWZAwHP2y3Lk2wbYa6P7Dk483SJ6rfZqA3gnBE1RHpNVsNaao7Mdjl+9708GSCzU46XV/4VdeCpd6JrKmducrRW8AlZm5XrJUxGCqUFkcVgcVWe6p+JrOAmXyb0TeYBKrVEorM+BL3j2lp4XZa6vZhHtZBecUHd7wsjLwKKTbgn69pgJW3IBZQoMdZLjVhhm2cfZjIyrR2+iDhoqB1XlRG/jbmcb5D+nHYmBUz3Pbg5DuJ8eN4ospluCbJdAKUhbq1c3ZODKySRkJyMtlGoR5iyQYTwA8SSX1y56+CcTn6WNu3E3Y2LIc9AMvsILsqIbz2LcawFukvtNWywq7yT2REqQaCtgxmYT2oCbw+g6dmpSzMPzzhOu5MeXPo4NNOmqmWtScmk3UaOEnYchvzBMPOGu9aJsy6WJb321lX+4FqYvHT/ui1KFmxymHG5XmJz8wOxnwe6HWjno08g4dWa0Llb6XCid6jEbyc8rP30lH3xzxwzJZKlFbVJSZLKAPtbRCD8Yfk5mhRaLpXmR7vHh+YK0kaGhbmaV+jdVbgnhQTxAlPRVH8mbi7daCC/olhSz+sAXeUfu4CV/JnIuC6P6QCvpTp/cEgDi022njLFcmLTO3RuYJN9yydqYMtT+xfNHukT2zAw0l8lcwYCjZDvhHyVYxMSjOHs6cch3zs5leKHcGtIxUj3mJ0udTYm0D1bLax74/RhzBN9bnle3UgI0rCIZAPGtFenDVyjdknmIgvnTx14xiF9tWBnH0bV998oozzjQ/w8+tY01oZLNWH+icdIR2SFegKXCHB8lzIazRyjqo2b4bbm1KB/3NOZ+2jqbLHlO5LutNq6BktWoUAZP+2KVyOFzdvmlbi9KelOjictahYKpZwJtarkQp0UmdevCxJc/PXW9qs+nyJrPLdUoOjE5OkRtNOPEIzEyo3zLjIyVKo1p+F8Pz5/xyAnzyVOUfq6gQVAqVwV+lFTpf5PdtYbI0tinQu9Ju4UKZq8PLgiZKvuJkAWVudeucGgZKKNCjn9YcMfnPjrWYcmWmnxeKTAPc33MqH1mrIBiQjiSFNhlpeFxgBbyV2IN86Evcyuw1aNIQkhd9Ur3K+4NRJxP4yX9Dr5bHAf0V12pXGwHb/q5VZEPy1XmCBkhrX8qAgcEBSn7jvaDMjTV3nHvcu1TOLzfkMAW6XNXNgCdtx1DSi17zmZX0U3lk3UpqJuY8MW6HUeQjL5/0R+GheBWHhIyPoKi7+dm56kAzVoX3BnmCcaJ+nwgP8kUODOW/X+rNcqOy1O+da/ZOVRUbWlNlGpjcNDDqp2z93zEHFH/mUUEMsNS3AAI9yS9bgdNzS2JKS+lW8X4wO5w6Z0k/X2RNFT+xqQ0I/Im1N4Ph7rWeT2DPqN1ZXosBkbrQ4IXKxBegCu7HWKY+/hsHniYMgc60FvHmxQoVHVNZ0X2N4kv5K4OMChdhEVEw17rbb6S8n8hGlX1x8Sb20d8qshTtWGikgdIWiIuxj3PRm0fzte58fwmEJjKCV71ycIBT1rZzTx+zLJ8YumV0h/3USEIe0/lj2iNbBhcarKgZdfzpkIDmJxshHEm+1vJ/ufgmEol3rtcu5Z0oWj0KlEfDBD3yv5/AGjBULcgmkVEZPKAj1qTWKFmQrXohf6VQmLmsGxCox1wXQqQQdIZQyHQWjiz4vpjx97hqZsjpFlumT9+Ll0FN7/00kczxT94DSA5ujUdOtgtaOCii8WfGjlDDZwTLbTP83q1cybp3K3yGuCKFJvWL4H0s07IPHtgIjjeqWzhNNmXbK/sBCBKRyY1R/dlB7EC5FbFC5X8/iIC3xuVu0F5fN/n4j7hwBiDQVReOdZFrqdLQKZFTXW7RE4O1L1/vyv/q+k2I9WM6MZ2+Uj/YWLeJ4DOi/K6cVr/15FrSNROG2NAbCRnflrLX5kX6BLSUb+71uQSyJFdTHtqA47BzM/sE9SXEAlLuj8nhpd4s0bRyszhL5Pk7mXQiVj9eu9QheL7i8JMG4k9RkFC1Q06bQGMiYrZSzvpeEhkIObHfOVdA+P9pXdfjF9LExSvQJkNJ0FCAXRjOOKTmsAzQ7xwrTFkx+okMUqRQ2QHn7fS8DRN4VbHwu/viCgPvMTQ5PEhhp43BfPTMJzSENmTN/m8gGrxHXy6mlewpky4ZFMYils4wWARiDvFVv/D0QEabsuXmM0zIeqFddQDd9dmHgrBK6E1R+Mb4uIHCVobRCLY7748AMpkXT/rbefAOC2TNCyCPPqFxomXlw3To8fnmYQLHOTeOeBlFlJML2Msq7y7CF80SU56z931/f54RyB5QxOkQJscPxuPUR+kFm55ThctCeRKfA7I7HKH+6FER4qZVDF3eeqZbQQmVcF2xbntBY3WFkHMpYb7SeALCBW07BaWihvmt1aPpVOo4q+yLGoltH95wJJKpmfMV1tyCzKq90gKSTktqDOUoFSWgnKHFxLhksJFWXKHqNc7Zcv9dB3CitM1VzISfjVl91uCyBYElTllBv46VudxCH3PiUc1gTzzrNnLmWEXb+2ABmASq4jUh78JXvpnANkL4qwPcsy719d+6w0SJygPifjalZfOEUCUgwzC9aQD+K0dYKUVfQl2RnsaP87LCGgfIHmAPeHN/gv34OzdcPNOa5E3h+eNKb+Gk4J0VGcSgLS8N7WQEa8v2R6KGLj68yHAfwIj6Xr29zly07L2Qn/U0m2djy+hihWQKLPdqGRcB652LyYoBQU7wY7iJ4bk7QF8BTWvRrV3bo5ORC9/yTqreRIy56QuHX86Sjo2tXVPAgcO1TgZ2rbTEa9wvN6+3ZXBos6/ZeD6/dbw2dW6DNV0X4209r2gDuhBHCQuNpZC1CjnBHy/6GlrZ6gZFx8gtZ7K54GDnb6+ghgvRShjbUrFREkCgmtT6VUpzsZy3Du823Jw4REPwdiWA/5WIEDrL1/XoIzlB+L32Lku/5+GlXHwsJRScRE2ovm85Ma4+AmV7/KuhIr0egNHCGwaRgO+H/MZSzy2VXyrFmHHk1SDNXj+dUkqgWSyl9it2b8UfUe9p8Ppw/3MTdxuceAXnY+GgqZAxyyveb1tFTv2edHNjVmbc861NJi3fnWYjY6qr+OwN/oNNPzkG5giz3GNpqyCX+KzT9MK1TybLzPNH3jIsnbPstWE4HPF2EyXqRFzgFuDiu9TYULs2TFsmCbsnplcc5gR0Nz3iDGS9SGwwccqKt6AFuEi7lhWFTHgK+vA9yxwVaNg86MGHPHCpVDEX7SUPBTIROCMkslLjmMqBZtw9uK6IorkzNq+VYFvWmVJDLk0soc03QZom1E6eA2nSy99dPlkhVm7oIdjj76i1bXnO/YUDhzHujUJSF7Nt1BUHP9hF/HSJvp7OYAv919NjYSEsOaLXJMpF9LYW/BuuOa9ejD3P/hxaMF/ojPQU0PbzHHFSQZqZ3fyay7HA4SMMPUZK63WUZ6uU7MYNaZExofk5Vrue59FtEMBd6x5EUhdKUAP/ls9aY0J7vO3N46AYFcC8gNNcpwAA1DK0nGVs+yEMOJSeljQ3FogXwgxhu9uaFrlJ9YdjtvPtHTco4v/XJ0QSBqm4uAXtgeN+Q1m+IWn/e6c14vlI5yPdbTyHyedQGTvOr1+F3dYwOTsZnKO/MIvJuhyNnliTk7WRLxWhM5w6dAvzTMkriUXtjsRsviw9HLgaS/pCvHzrRx+C230feL3LxPyHjVJxTyGaM26EC2vMobOuk2wyW1/2/lfkJY9XuRE/s17/V2mq3MKrzYsZ502o/s7bqW8snQAXobdpumkHzAuTqazlQPJVKqQE+RdYOAhdoGJRTzn8ytkNE6UIWsTftRKkrsoTzh5XbpiSzGZn5OaW9hzDcDL9YfoPgJTc8FHHVJE63V5AMFHGFcyXhSZaZLlV4EJ1kXbK29HwTlia4e48OeCJLtjiWjIQdLfFinO+lTzUe5+5ozruOW1w0LmOObaqD0rgMXmmIK++85e5h4lhqJoU3lg4RwfHtipSl4M4ifztz/THJu9WujNb73aepatYStMAcUVW/Qq3djoYnb4B/bH/zZXOdyCJNdl2drHEa4n592izIWXhpxZaOMcFZUEK9MWiqcL838+G4KAKY3kGFlZPg3a+jpVgnvWSTb2adaMh57wC5MrFIXLDiGda5L6R4ffLC7wyMpABocadsfdo86uQ1JqvIEBBaT4JYeXwJ96qtdkhY+Dq4T646AAAAAPPw6nWUCrSUj3v79NyAfe5IYcT+1M/9ULoK88HOkOQaL5TG7FKkSyNyJowyktCZKLoER8cZhp95sunpeJTLKv4jvK5j2DKhQNrAp1JNITrMXLZ+g7iTQhwG68r1lrLoBI5J5uE8y8B5/xZPPHpz+v3a/4IYgMHG+XkAMtm6sm7LcDORBl/uaD9eUqbTtTvQLCJoreZqtkntvG1Wxzxor2BS8Z/V7j5/HGB/6oOF+AQY5p+4WLMPJ1E2VJKAYowYrogMbXKKxUIti/fWF2xVM+QdSgcThHMWhk9DXxgQGQmqjOls5b+/lCbEkxkjx1bZobwg6j99hj702fD2pw5jIY8LxOSnUkJNoblptXTIOomV3u3dHeBFiQPvTBxbiKGt+JmvnnmeF6OYGUDayHf8GhWZkGpPi0LEJW463lfOA9xYzvYKBLlgcVc64Yd8KFAek2ZLaU9/XDaqXdB5HixMVIwem31mmQ2qvX/M6I5dOWleUXJTF4f+xDceuSYrenv6pjqGXYc6KrUyzogVqbEBFxiDtqog6XxgpN7IWDMxisre2q9pQueY+m254Eb8LvhZKz+vW8guSRby0vaglupd5H97K4Jp+X5JHeZ7icBt7/lip/P5RSHXbk550UqlNo21OTlpCXioa5MdZBAKSANK7lks5Zm65i7zzCzNaRREag+nNky71OpF4pNHvNlXm4GKTZDiWBFN1/Is5GPMt3acqkKut8JhBDNE7FiljJX5FvQ/NPKEPlxhOf8y0ZxRK1NQBcV9YB4wZjayW9maK1ZztZfvgbHuVcviOM5elhLu0Da8z1ZeDCXZpZl4HO0nUI7RE6ZwkM3ugqLC1lq2AadpXwNJs4jfG4oCvumL1uO++lmxFzx6b+EVn0C2vqHZ6vK+HPlhGum/6meLorWPjI1H+D+Wb5UCyx5sp15iyDE3ySOVrTNcE9reKpTRGBcPTc+MM7FXnMKMMx3MHDwycanQBBz9F0yWQDuZDsmsNQI3ilpSWZHd9rBtjkRkbaeXFHfZ0mPLb64PmPKAizmwOmc2JldoyLfcvSlwsUfcNlXOyhIpeMLpmuA54BTlcRUqVHwH5JxXrCEJMKJLC/jkwtw/w1uMkyNrP0QYuAjS3njs/A7v+YBxMEp66FM+j9Mi2ep1lV7a4ncrIQEpWazHbSnPFgcP1BDLOI4EMjC6HGmoBdBplvwzf3eWB8q4EBgRP6X8lW0LHpY91mtObDSzOxQOpBQAiLDdroooHaOT8RjJ86EKcO8/HvtU3EsI9JthBeYzA6hEvUS4Lv2SucCPK4DVB2Ju55LRCBJjCkws14HsvewvSREf1pYFFrczoOyeNW/ipDng0EGr6xF2So0NjA5O9wji9ruYtj9sGIl0zj9BoTPGVaDNgAOLkV37TvKEh16nbhmgT20+ObeD1NNdWU/LOQgoo0BMt3eZculFJevC9dqbxMYP1iCkfooQkPc9DBvf4wWe4PXTqbsrRqxgDzlIqJ2G0E4YnUzh5GUeH8eZwjiMZDI9MJitXzW6gCI9DQEvUGBM7aDkTZirM7VLXD9J38Tvmnt9txJbgGCenXRwdB061sCudQ0uWk/t7uhre8QB3yhtTTRMhDhLvpD4y5bMIUzhZQCCv33xu4bvqxvqu2qY3KVA/CV4Cpdj4I/GTcr7OV23Zo5d+sAlOHWhTnfFTIttyuNRzZiWK70rEBpMF4mGM+dby1ZLZ9a+B5jWsnRk4U++Qc0kD3QJ8/fz8K8/LS7ZvZaDJT0IL8YmFXXA2tFfH44Z7AzAakl3r/CU8y3L7buaVv7oT3cw+VQV7vmaR7Ir+8LPwOaDFz9FEUJC9lFh6Zsg1jddv4+kWskOM0NKjGUubBJOg0v8mRoxIGR7iioHjDw2K0pEcD22cMpMLPKPRWrjFinyg0vvvf1DwsHt9PNdDtZsTHHZax7vQ5N5zgFI67LYr9eY1067K//IubSWzDi4tW/NNyV+Dn/FCuj02+G96/SWp8mtjJ4UqFT3Oquhh6o3IU9Q/l/8jQgmTzMHMugmR7UXY+02Uqb7WP4WN1JxiomkZo5mE333Fuv731tjJmit1G/ztXRCBVidkPtkufdGnf7Pd/08Nrnl7c/mYdgPA7jSlnHzdSLHCr3azRzPIuSL+M7XhYt2BkK6pX2JCmFOFBbMIpdnIiEnKL33lWQTk2jy1/ig2JiZfUptPug7FLkzULa9abf447apLTuBqq/RnvIaIxaWL5D8eHpZatkfjjMB35xLzFdSXJGOkmb2mhGeJz0LE/BXoyZETqRIrmG8jkle6GxlHKpgO5HE+2bu7gQEgQjqRTv5ULOg7RoAg53n23Bj+2LGts2iAYoCJp6y60sIVN28wbSE2q/3e+lYhyWGEDGA4LuKz6kpSm0MJHi3QK6HSAlltALF84bIyulVA2fqlD043Dl5uB7mneU1eiY5WZbLpvwK3nAJ60pioebgoBFapu9lHSeW9lsC9RTk2DTINeSNM0vso/r3dHGO4KY5vBSWUXZVJX2LEIZ0mYDbrIvqKr/WUfSuh4z4okPeXmIFccWKydskl0UQzDp7oTCT8+/I/tHXxsgGSCvmJTy31y16QNn5wQ1B8iCDHbR76izT6IpTk86vZ81uw7FMlMf3QuCezkw0vLi6pEKXP8YsDZKE870Hgqhd9By2NMn732vbmcts2+NicHYAtbLqiMOIBHh2VGV5Kd/umYT15P4XVj10/8MioBGFXXDhJ7l3sgYyjY94aNVH6/QIZJEQ35YI5/gCB2BJ0T75eKICf70L0pGd0bPDagKaXP467QlknLk1wT8GTWzsL9jS/BqAlT47i+QBddK4MQuHa13p2qrZNIZluTsj+/P//+i6//6Ikf//RLxFW0WfamdDY9ot3ApEWfM9nqSWDwH3dRYBr4lsz6Z3tyvpAWXWBB8OgBwKyJhM74D3V/EhRP+Sq2NvoR19yYtDuyQXdaeXck63asDTfW91qmq9i+SyXE1NCJfJC2mDOH+Q5uWcx3zY8AjoPsfnqnLhopyKS9A/Fpwo0KtATLojLTFuV2f4YscmQSELVQLyiHT0PgQJ4yYdoEi7pxH0cqIk6vFOxzh/M36ZBiA5yeCU/6jcYOZ4ThybRCdif/lSHSLGSQxcgr44v7V9IfYcitrjYygmwwFgYh+eFP1QafTNa1cNpOWXDP73vCAl6k7v3jwMgu17GjF64YnT7E2ELMQkVxjxKPLzSmX6t5cvsK0b5kX04JBOyqsuUliTqrN1Wuhyqil+lS+C1P/HGkpRP4Q53xoh7ym9Ooc/q3eMWq5B8b31VKCSA+ig5IZdVKp5XsEfeKZosuJQ8agzofbUoMnNEoZVQHfcEljP/IH/dhjq9p3sMcksaTQtqmFGDbJ9Ye8ZjLuRlr0iYRFABHfaPciVLtsJQoE2oy+DOVOnyBARaQBfARA8LcMq1P/ryLovmzPIzpOskczxcf1TA8FC1ZiaVDpPEtFRSlESbYXYoR0rM1Bifvlg5cKI6/d9bSTP1X4Ycdhom8yNbmRfaBgFz55roiRyzj8geiRTgyv3TJ25Kh74iCFn5B0M3OO9uannCIzc41mNBhNwKJEytfyTHzXIjR1K6fhJKTWUoXDdpZXkACdQSTpN+ghzQiHqleii7m0FgYFHjtmgarV231hurXW8TnPaGd2oOTDt2yLov8YwV+bLyw91QdaZq4dCNqfgJE1gN0BNaiO7IEGXYsOxTcZyy4iKm6srCE8kqf+ThIqMHFAMDkP0d4pCulTCuWGhHWOAawzvzmMqwIbbIFBsVFDSrn3oc7PbECbIcnhSZWQ2ELBpaIoQzdpQzXuKcd0IfGAcktInypPNrpu28K4hu508Q33K3TCS8wl8K1UfY5rTy3D2mLrFir/LcBJz87HbtgJxkTHoXN9zkuJxXAW1509Jc6/ZZJ/iHYkvq8T+EDqEvFJeocIJe9Oz/PfP9XYHM2gRFuVsXm69hfQ3QzluZkxiTthAR1Ax+4gU14i//Jx9SVWX3n9PLiRkiF7uqUWBiw+7NRbtlC0G1n7BfT2KFZnQNAoEuu4AGfKTmQujzFSwbtR5RLwXQNMCfbGX9qLfm/m1luRNePCH5mgwHkflB4vqm8tYJBrQ+Ng3WtvYUhkCVNK3l+JXxfZDrvO8f9XIm1QL9h5xCJOtleYXjjO9m7lN2DNxyLWZTJcT2/9MpNLuHqb/Je/E3AKDcJHj+DGWfQazOv3p48SFBkcPvadk+N3GmzK0QT32jW7LNSh5lcXaNOBBpgQimG4ulIgBXLfOznbYmKtliCKjalolbCmsnWuZnC77UAnypY96/X/Wxx4QR12od9eFAX+WakT9Tpn7A5Id4eXp9lec3RKlHMHX/VMEZkf5CgSThR3GBxFQlONtGz2RjL99zdI7gIwYsEZPoqgXBs5ZvX6LpBOH7xRKGOWnLFufIH1J88AGXIFg+8lErzaFljeLM7z9OIH8CNy3QbAa56EFqa3TlcWZsaluWkA1PRekX/LlGortjpJsubJ8/ZBHM7jeA/BlIP5hkmWphRB3TZ/ClThk0nTw4WAI+dgB9K6U6uCAcXx2ExYENgXqcQay6H8NdbsTrQ0YCllL7cZpF3jbn0PH21jco+R2QiOOOPx1LPK5cLtee8bwPryIZ5mkXxggquHSq8kTVdy1EADLyuq5oD0pFbFNTWxN0buF9FspnMem3GDjR7VPnbPJn9swofHNguaF2XjO+qi96OtBKnZs8qyZpLyfc5znvOMdZVcBT/nXoPPq/yW5O0iE8pNF3aFH1voP0zo5+Y5gWUT6U2tN5KJHtttfl+ZEOjUdeIyPsHBgJ1SCJMisROswgK5iU7PRj6OH98CE8lodPah7ABLIvaVVZz81cec8XCw+Ceb8L08g/dMwAt2eikXIqJdo3RlfmYMX7vWIx7KGvZmI3LViM5acRUSziUlmiKl45jLaMhHo8GhBKdjvee3Pat9Gup0zalQr9gIas7maVKfLca5gfKkX0HASy9WV+IRX9d5I25wGYAtwbk06Z+8iwzjsev8ucCEQK1sMg2XVUxllnjgmn0bf7Ph0dooPx6SbpIlCBHDSC25JDjY5l2LlDpLTJFM0rQOhNTsCBn6ZqnmHOqGyU/c3a2dK7ZQsVvY9QVdUkAB9+u1YUX+e+I1jeYJjx0kmgQzy6OTK9N0Xnpc6XlMMhVvpwg2UGmM1C8fqAW+2bYeLZv/kzwmLK94iLafZMkkVUElU5HDzk6422qV5fDffmKX92yORuNtnn1VWsVODhhWSc09EdMXhfYxUfek0kA3rtST+nXyl/MF8iI1T7vXmOLpFoQIqndFD8nKfkiR35xpsOtlp+HdL2qP9kLEGsmWRQZtZxrbuQZpxGqsGBvcDFVjZUxvob2Nie7FEKMjw17TbUzy2h01qQ5a+p1vDsqI9PM9NhjsTPH2hWPkRmFZ+INVvCkTtdZ5xaEtpAjpm+AlKm3+IJikSiEq8E1KcFfS1doXKGhl12NO9pHev4QfMTv3JM5u2WBwy2quGVi2qgyx+tqKAOgOfE/BYPavaZfuPHUQZ7/qnHmAJD16KpWFbSv2LtC2goy4E6NJAe6Lc/SiHbz7zRQfltPde6badxDVEtf1eeDvW11Y9GeW247CLCuSWwT2z1pl46fe2DpOn0FpQEEHvV3qqeqME4ZpZRb+JdKjpYXef0k0ii7tTO0njkRkmbTbeGVoAAEVYSUbkAAAATU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAC5ADAAIAAAAUAAAApJAEAAIAAAAUAAAAuJAQAAIAAAAHAAAAzJARAAIAAAAHAAAA1JASAAIAAAAHAAAA3JKQAAIAAAAENzIzAJKRAAIAAAAENzIzAJKSAAIAAAAENzIzAKABAAMAAAABAAEAAKACAAQAAAABAAAE5qADAAQAAAABAAAE5gAAAAAyMDI2OjEyOjE3IDIwOjMxOjE1ADIwMjY6MTI6MTcgMjA6MzE6MTUAKzAzOjAwAAArMDM6MDAAACswMzowMAAA',catalog=[],loading,failed=false,active='',term='',sort='',current,prevCount;
const button=(act,html,label,cls='')=>'<button type="button" class="wh-action '+cls+'" data-wh="'+act+'" aria-label="'+esc(label)+'">'+html+'</button>';
const logoImage=()=>'<a href="/" class="wh-logo"><img alt="وهج | WAHG" '+(logo?'src="'+logo+'"':'')+'></a>';
const cartURL=()=>esc(href($('.s-cart-summary-wrapper')?.href||'/checkout/cart'));
const links=(gate=false)=>cats.map(c=>'<a class="'+(gate?'wh-gate':'wh-link')+(current===c.id?' wh-on':'')+'" href="'+esc(c.url)+'">'+(gate?'<span class="wh-frame">'+arc+art(c)+'</span>':art(c))+'<bdi>'+esc(c.name)+'</bdi></a>').join('');
const cta=(url,label)=>'<a href="'+url+'" class="wh-cta">'+label+ic('arrow')+'</a>';
function menu(){
 return '<nav class="wh-nav"><a href="/" '+(current==='home'?'aria-current="page"':'')+'>'+home+'</a>'+button('menu',dept+ic('down'),dept)+'<a href="/products" '+(current==='products'?'aria-current="page"':'')+'>'+all+'</a><a href="#wh-foot">'+tr('تواصل معنا','Contact')+'</a></nav>'
}
const cdn='https://cdn.jsdelivr.net/gh/AhmedDatori/wahj-media@1414e1540d356d5a77b4937888f2518dba9b01b3/stills/';
const mirror='https://raw.githubusercontent.com/AhmedDatori/wahj-media/1414e1540d356d5a77b4937888f2518dba9b01b3/stills/';
function still(name,lead=false){
 const url=cdn+name+'-';
 return '<picture class="wh-film wh-film-'+name+'" aria-hidden="true"><source media="(max-width:700px)" srcset="'+url+'phone-900.webp"><img alt="" decoding="async" '+(lead?'fetchpriority="high"':'loading="lazy" fetchpriority="low"')+' sizes="100vw" srcset="'+url+'960.webp 960w, '+url+'1600.webp 1600w, '+url+'2560.webp 2560w" src="'+url+'960.webp"></picture>'
}
const see=tr('عرض الكل','View all'),filters=tr('تصفية','Filter'),clear=tr('مسح التصفية','Clear filter');
let selected='',initial='',listingRoute=false,done=false;
const same=(a,b)=>norm(a)===norm(b);
const belongs=(p,c)=>same(p.cat,c.name);
const byId=id=>cats.find(c=>c.id===id);
const inGroup=(p,g)=>g.ids.includes(p.sku)||p.sku==='NETFLIX-PRIVATE-PROFILE-MONTH'&&g.ids.includes('18FOJED');
// Flex sends two placeholder paths and sometimes leaves a lazy src alongside the upload.
const valid=u=>u&&!/(?:placeholder|\/no[-_]?image[.-]|\/blank\.|\/spacer\.|^data:)/i.test(u);
const artBase=()=>String(window.WAHG_CATALOG_ART_BASE||root.dataset.wahgArtBase||$('meta[name="wahg-catalog-art-base"]')?.content||'').trim().replace(/\/$/,'');
const uploadedArt=(kind,key)=>{const base=artBase(),safe=String(key??'').trim();return base&&safe?base+'/'+kind+'/'+encodeURIComponent(safe)+'.webp':''};
const productCode=url=>{try{return href(url).split(/[?#]/)[0].split('/').filter(Boolean)[0]||''}catch{return ''}};
const brokenArt=new Set();
function categoryArt(c,banner=false){
 const u=c&&(banner?c.wide||STATIC_ART[c.id]?.wide||uploadedArt('categories',c.id+'-wide'):c.src||STATIC_ART[c.id]?.src||uploadedArt('categories',c.id));
 return u&&!brokenArt.has(u)?u:''
}
const productArt=(p,url='')=>p?.src||uploadedArt('products',p?.sku||productCode(url))||'';
function picture(el){
 if(!el)return '';
 const img=el.matches('img')?el:$('img',el),bg=$('[style*="url("],[data-bg],[data-background]',el)||el;
 const set=img?.dataset.srcset||img?.getAttribute('srcset')||el.dataset.srcset||'';
 const setUrl=set.split(',').map(v=>v.trim().split(/\s+/)[0]).find(valid)||'';
 return [img?.dataset.src,img?.dataset.lazySrc,img?.getAttribute('data-src'),img?.getAttribute('src'),img?.dataset.image,img?.dataset.original,img?.currentSrc,setUrl,el.dataset.src,el.dataset.lazySrc,bg.dataset.bg,bg.dataset.background,bg.style.backgroundImage.match(/url\(["']?([^"')]+)/)?.[1]].find(valid)||''
}
function art(c,banner=false){
 const url=categoryArt(c,banner);
 return url?'<img class="wh-art" '+(banner?'data-wide ':'')+'alt="" decoding="async"  '+(banner?'':'loading="lazy" ')+'src="'+esc(url)+'">':ic(c.id)
}
function scanArt(scope){
 let changed=false;
 const sources=new Map();
 for(const el of $$('.s-block--categories .banner-square,#mobile-menu a[href]',scope)){
  const a=el.matches('a')?el:$('a[href]',el);
  if(!a)continue;
  const path=href(a.getAttribute('href')).split('?')[0].replace(/\/$/,'');
  const c=cats.find(c=>c.url===path||c.url.startsWith(path+'/')||same(c.name,txt($('h3',el))))||cats.find(c=>path.endsWith('/'+c.id));
  const src=picture(el)||picture($('.box-img',el))||(c&&uploadedArt('categories',c.id));
  if(c&&src)sources.set(c,src)
 }
 for(const c of cats){
  if(!sources.has(c)&&!(current==='home'&&scope===doc))continue;
  const src=sources.get(c)||'';
  if(c.src!==src){c.src=src;changed=true}
 }
 const activeCat=byId(initial),wide=picture($('.breadcrumb-subtitle',scope))||picture($('.category-banner,.category-image',scope))||(activeCat&&uploadedArt('categories',activeCat.id+'-wide'));
 if(activeCat&&wide&&activeCat.wide!==wide){activeCat.wide=wide;changed=true}
 if(changed){paintArt();if(current==='home')saveArt()}
}
function paintArt(){
 for(const link of $$('.wh-gate,.wh-cats .wh-link,.wh-side .wh-link,.wh-strip h1')){
  const banner=link.tagName==='H1',c=banner?byId(current):cats.find(c=>c.url===link.pathname);
  if(!c)continue;
  const badge=$('.wh-i,.wh-art',link),url=categoryArt(c,banner);
  if(badge&&(badge.getAttribute('src')||'')!==url){const t=doc.createElement('template');t.innerHTML=art(c,banner);badge.replaceWith(t.content.firstElementChild)}
 }
}
let sought=false;
function gateArt(){paintArt()}
function saveArt(){
 try{sessionStorage.setItem('wh-gates',JSON.stringify({time:Date.now(),map:Object.fromEntries(cats.map(c=>[c.id,c.src]))}))}catch{}
}
function dock(){
 if($('.wh-dock')||current==='detail')return;
 const nav=node('nav','wh-dock',
 '<a href="/" '+(current==='home'?'aria-current="page"':'')+'>'+ic('home')+home+'</a>'+
 button('browse',ic('grid')+dept,dept)+
 button('search','<i>'+ic('search')+'</i>'+tr('بحث','Search'),find,'wh-spot')+
 '<a class="wh-basket" href="'+cartURL()+'"><i>'+ic('bag')+'<span></span></i>'+tr('السلة','Bag')+'</a>'+
 button('user',ic('user')+login,login));
 nav.setAttribute('aria-label',tr('التنقل','Navigation'));doc.body.append(nav);
}
function row(name,url,icon,items,visible=4){
 const arrows=items.length>visible?button('prev',ic('arrow'),tr('السابق','Previous'))+button('next',ic('arrow'),tr('التالي','Next')):'';
 return '<section class="wh-lane"><div class="wh-row"><h3>'+ic(icon)+'<bdi>'+esc(name)+'</bdi></h3><div>'+arrows+'<a href="'+esc(url)+'">'+see+ic('arrow')+'</a></div></div><div class="wh-track" tabindex="0" aria-label="'+esc(name)+'">'+items.map(card).join('')+'</div></section>';
}
function lanes(items){
 let output='',rest=items;
 for(const c of cats){
   const parts=rest.filter(p=>belongs(p,c));
   if(parts.length<2)continue;
   output+=row(c.name,c.url,c.id,parts);
   rest=rest.filter(p=>!belongs(p,c))
 }
 if(rest.length){
   const group=groups.find(g=>rest.every(p=>inGroup(p,g)));
   output+=row(group?.title||all,'/products','crown',rest)
 }
 return output;
}
function homeBody(){
 return entrance()+'<section class="wh-wide wh-stock" id="wh-store"><div class="wh-row wh-intro"><h2><a href="/products">'+all+'</a><small id="wh-total"></small></h2>'+button('filters',ic('filter')+filters,filters,'wh-filters')+'</div><div class="wh-filtered"></div><div class="wh-shelf" aria-live="polite">'+loader+'</div></section><a class="wh-forge" href="/products">'+still('forged-mark')+'<span>'+all+ic('arrow')+'</span></a>'
}
const featured=tr('اشتراكات مختارة','Selected subscriptions');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let stopSlides;
function slides(box){
 stopSlides?.();
 const reel=$('.wh-reel',box),dots=$$('.wh-dot',box),toggle=$('.wh-toggle',box);
 if(!toggle)return;
 let index=0,held=false,paused=reduce.matches,visible=false,timer;
 const hover=matchMedia('(hover:hover)');
 const schedule=()=>{
  clearTimeout(timer);
  if(!paused&&visible&&!held&&!doc.hidden&&!box.matches(':has(:focus-visible)')&&!(hover.matches&&box.matches(':hover')))
   timer=setTimeout(()=>{if(!box.isConnected)return;if(!$('.wh-dialog[open],twsaa-modal[aria-hidden="false"]'))go((index+1)%dots.length);else schedule()},6500)
 };
 function go(i){
  reel.scrollTo({left:(en?1:-1)*reel.clientWidth*i,behavior:reduce.matches||Math.abs(i-index)>1?'instant':'smooth'});
  schedule()
 }
 function paint(){
  dots.forEach((dot,i)=>{
   dot.setAttribute('aria-current',String(i===index));
   reel.children[i].inert=i!==index
  })
 }
 function state(){
  toggle.innerHTML=ic(paused?'play':'pause');
  toggle.setAttribute('aria-label',paused?tr('تشغيل التبديل التلقائي','Start rotation'):tr('إيقاف التبديل التلقائي','Pause rotation'));
  schedule()
 }
 const motion=()=>{paused=reduce.matches;state()};
 const observer=new IntersectionObserver(([entry])=>{visible=entry.intersectionRatio>=.35;schedule()},{threshold:.35});
 observer.observe(box);
 const hold=()=>{held=true;clearTimeout(timer)},release=()=>{held=false;schedule()};
 box.addEventListener('touchstart',hold,{passive:true});
 for(const type of ['touchend','touchcancel'])box.addEventListener(type,release,{passive:true});
 box.onmouseenter=()=>{if(hover.matches)clearTimeout(timer)};box.onfocusin=schedule;
 box.onmouseleave=box.onfocusout=()=>setTimeout(schedule,0);
 toggle.onclick=()=>{paused=!paused;state()};
 dots.forEach((dot,i)=>dot.onclick=()=>go(i));
 reel.onscroll=()=>{
  const i=Math.min(dots.length-1,Math.round(Math.abs(reel.scrollLeft)/reel.clientWidth));
  if(i!==index){index=i;paint()}
  schedule()
 };
 reduce.addEventListener('change',motion);
 doc.addEventListener('visibilitychange',schedule);
 stopSlides=()=>{clearTimeout(timer);observer.disconnect();reduce.removeEventListener('change',motion);doc.removeEventListener('visibilitychange',schedule)};
 paint();state()
}
function discover(){
 const box=$('.wh-promo');
 if(!box||box._items===catalog&&(!box._slides||$('.wh-reel',box)))return;
 box._items=catalog;
 const picks=[...new Set(groups.map(g=>catalog.find(p=>inGroup(p,g)&&p.price&&p.src&&/اشتراك|subscription/i.test(p.name))).filter(Boolean))];
 const main=[];
 // Lead with different departments before repeating a service.
 for(const p of picks)if(!main.some(q=>q.cat===p.cat)&&main.length<4)main.push(p);
 const rest=picks.filter(p=>!main.includes(p));
 while(rest.length>1&&main.length<4)main.push(rest.shift());
 box._slides=main.length;box.hidden=!main.length;
 box.classList.remove('wh-wait');
 box.setAttribute('aria-busy','false');
 const dots=main.map((p,i)=>button('slide','<i></i>',p.name,'wh-dot')).join('');
 put(box,'<div class="wh-reel">'+main.map(p=>'<a class="wh-slide" href="'+esc(p.url)+'"><div class="wh-offer"><div>'+ic('crown')+tr('اختيارات وهج','WAHG picks')+'</div><h2 dir="auto">'+titleParts(p.name)+'</h2><div class="wh-cardbar"><div class="wh-price">'+p.price+'</div><span>'+ic('arrow')+'</span></div></div><div class="wh-cover">'+media(p)+'</div></a>').join('')+'</div>'+(main.length>1?'<div class="wh-dots">'+dots+button('rotate','',tr('توقف','Pause'),'wh-toggle')+'</div>':''));
 slides(box);
 put($('.wh-picks'),rest.length?row(featured,'/products','crown',rest,3):'')
}
function highlight(){
 const c=byId(selected),group=groups[+active-1];
 $$('.wh-gate').forEach(el=>el.classList.toggle('wh-chosen',!!c&&el.pathname===c.url));
 const label=group?.title||c?.name;
 put($('.wh-filtered'),label?'<bdi>'+esc(label)+'</bdi>'+button('reset',ic('close')+clear,clear)+(c?'<a href="'+esc(c.url)+'">'+see+ic('arrow')+'</a>':''):'')
}
function jump(category,choice=''){
 selected=category;active=choice;
 $('.wh-dialog[open]')?.close();highlight();render();
 $('#wh-store')?.scrollIntoView({block:'start'});
}
function centerTab(){
 const rail=$('.wh-cats'),chosen=$('.wh-cats .wh-on');
 if(rail&&chosen&&rail.scrollWidth>rail.clientWidth)
 rail.scrollLeft+=chosen.getBoundingClientRect().left-rail.getBoundingClientRect().left-(rail.clientWidth-chosen.clientWidth)/2;
}
function switchTo(id){location.assign((byId(id)?.url)||'/products')}
function updates(){
 dock();
 const box=$('.wh-basket span');if(box)put(box,esc(prevCount||''));
 const back=current==='cart'?$('.wh-stage')||$('.main-container-wrapper>.container-fluid'):$('.main-container-wrapper>.container-fluid');
 if(['lost','login','cart'].includes(current)&&back&&!$('.wh-film',back))back.insertAdjacentHTML('afterbegin',still('hall-light',true));
 if(current==='detail'){
  const wrap=$('.product-detail .product-bar-mob'),price=$('#product-form [id^="price-"]');
  if(wrap&&price&&$('.cartButtons button',wrap)){
   let cost=$('.wh-cost',wrap);
   if(!cost){cost=node('div','wh-cost');wrap.prepend(cost)}
   put(cost,price.innerHTML);root.classList.add('wh-can-buy');
   if(!wrap._whObserved&&window.ResizeObserver){
    wrap._whObserved=true;
    new ResizeObserver(()=>{if(wrap.isConnected)root.style.setProperty('--wh-buy-size',wrap.offsetHeight+'px')}).observe(wrap,{box:'border-box'})
   }
  }else root.classList.remove('wh-can-buy');
 }
}
function selectItem(e){
 const link=e.target.closest('a');
 if(!link||e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||link.target)return;
 const category=cats.find(c=>c.url===link.pathname);
 if(current==='home'&&category&&link.matches('.wh-gate,.wh-side .wh-link')){
   e.preventDefault();jump(selected===category.id?'':category.id);return
 }
 if(listingRoute&&(category||link.pathname==='/products'))$('.wh-dialog[open]')?.close();
}
function carousel(el,act){
 const rail=$('.wh-track',el.closest('.wh-lane'));
 if(!rail)return;
 const stride=rail.firstElementChild.offsetWidth+parseFloat(getComputedStyle(rail).columnGap);
 rail.scrollBy({left:(act==='next'?1:-1)*(en?1:-1)*stride*Math.max(1,Math.floor(rail.clientWidth/stride)),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}

function header(){
 const header=node('div','wh-head','<div class="wh-wide">'+button('menu',ic('menu'),dept,'wh-hamb')+logoImage()+menu()+button('search',ic('search')+'<span>'+find+'</span><kbd>/</kbd>',find,'wh-finder')+'<div class="wh-tools">'+button('lang',ic('globe')+'<bdi>'+(en?'EN':'AR')+'</bdi>',language,'wh-lang')+button('user',ic('user'),login)+'<a class="wh-cart" aria-label="'+bag+'" href="'+cartURL()+'">'+ic('bag')+'<span></span></a></div></div>');
 header.setAttribute('role','banner');doc.body.prepend(header);
}
function footer(){
 const f=$('footer.store-footer'); if(!f)return;
 f.id='wh-foot';
 const logo=$('.logo-footer img',f);
 if(logo)logo.classList.add('wh-original');
 const row=$('.footer-middle',f);
 if(row&&!$('.wh-footnav',row))row.firstElementChild?.after(node('nav','wh-footnav','<h3>'+dept+'</h3>'+links()+'<a href="/products">'+all+'</a>'));
 if(!$('.wh-return',f))f.prepend(node('div','wh-return',button('up',ic('up'),tr('العودة إلى أعلى','Back to top'))));
}
function entrance(){
 const slogan=txt($('.footer-middle p'))||'خُلقنا لنكون في القمة، لا لنبحث عن مكان فيها.';
 return '<section class="wh-hero"><div class="wh-scene">'+still('king-throne',true)+'<i></i><i></i><span></span></div><div class="wh-embers"></div><div class="wh-wide"><div class="wh-copy">'+regalia+'<h1 dir="auto">'+esc(slogan).replace('،','،<br><span>')+(slogan.includes('،')?'</span>':'')+'</h1><p>'+tr('وهج… عالمك الرقمي، بين يديك.','WAHG… your digital world, in your hands.')+'</p>'+cta('#wh-gates',tr('تصفّح الاشتراكات','Browse subscriptions'))+'</div></div></section>'+rule+'<div class="wh-wide wh-discover"><section class="wh-promo wh-wait" aria-busy="true" aria-label="'+tr('اختيارات وهج','WAHG picks')+'"><i></i></section><section id="wh-gates"><h2 class="wh-title">'+esc(txt($('.s-block--categories h1'))||dept)+'</h2><nav class="wh-gates">'+links(true)+'</nav></section><div class="wh-picks"></div></div>'
}
const norm=v=>v.toLowerCase().replace(/[أإآ]/g,'ا').replace(/[\u064b-\u065f]/g,'').trim();
const mark=(s)=>s.match(/Netflix|شاهد|OSN\+?|Disney\+?|YouTube|ChatGPT|Gemini|IPTV|Canva|Amazon Prime|PC|نتفلكس|اوسن|دزني|يوتيوب|امازون|كانفا/i)?.[0]||'';
function plaque(name){
 let s=mark(name),t=s.toLowerCase();
 let color=/netflix|youtube|نتفلكس|يوتيوب/.test(t)?'#ef392e':/شاهد|chatgpt/.test(t)?'#39d3af':/osn|اوسن/.test(t)?'#f457ad':/iptv/.test(t)?'#f3a448':/gemini|canva|كانفا/.test(t)?'#b68fff':'#58adff';
 const provider=t==='iptv'&&name.match(/ستورنق|تركس|نيو|سترانق|سترونق/)?.[0];
 if(provider)color=provider==='نيو'?'#3aa8fe':provider==='تركس'?'#8f68f2':'#f3a448';
 return '<div class="wh-seal" style="--jewel:'+color+'"><i></i><bdi>'+esc(s||name.split(' ').slice(0,2).join(' '))+'</bdi>'+(provider?'<em>'+esc(provider)+'</em>':'')+ic('crown')+'</div>'
}
// Use only a real, enabled Flex control and its matching form.
function liveButton(form,id){
 if(!form||!id||!form.elements)return null;
 const b=$('button.addToCart[type=button]:enabled',form);
 return b&&form.id==='addToCart-'+id&&b.dataset.id===id&&b.getAttribute('product-type')==='product'&&
  b.getAttribute('product-status')==='sale'&&b.getAttribute('aria-disabled')!=='true'&&
  form.elements.product_id?.value===id&&form.elements.quantity?.value==='1'&&!$('select,textarea,input:not([type=hidden])',form)?b:null
}
function quick(el){
 const id=el.dataset.product,item=catalog.find(p=>p.id==='product-'+id);
 let form=doc.getElementById('addToCart-'+id)||item?.form;
 const b=liveButton(form,id);
 if(!b){$('a',el.parentElement).click();return}
 // The theme delegates clicks to document and looks up the original IDs.
 if(!form.isConnected){
  const host=node('div','wh-native');
  host.hidden=true;
  for(const key of ['name-','price-']){
   const label=doc.createElement('span');label.id=key+id;
   label.textContent=key==='name-'?item.name:txt(node('div','',item.price));
   if(!doc.getElementById(label.id))host.append(label)
  }
  host.append(form);doc.body.append(host)
 }
 b.click()
}
function read(entry){
 const a=$('.product-entry__title a',entry),img=$('img',entry),name=txt(a),price=$('.price-wrapper',entry)?.cloneNode(true);
 if(!a||!name||!price)return;
 const url=href(a.href),src=picture(img)||productArt(null,url);
 $$('[id]',price).forEach(e=>e.removeAttribute('id'));
 const cat=img?.alt?.split(' - ').pop().trim()||'';
 const id=entry.id.match(/^product-(\d+)$/)?.[1],form=$('form[id^="addToCart-"]',entry);
 return {name,url,cat,form:id&&liveButton(form,id)?form:null,price:price.innerHTML,amount:parseFloat(txt(price).replace(/,/g,''))||0,sku:url.split('/')[1].toUpperCase(),id:entry.id,src};
}
const records=p=>$$('.product-entry',p).map(read).filter(Boolean);
const media=p=>productArt(p,p.url)?'<img decoding="async" loading="lazy" width="300" height="300" alt="'+esc(p.name)+'" src="'+esc(productArt(p,p.url))+'">':plaque(p.name);
const bidi=s=>esc(s).replace(/[A-Za-z][A-Za-z0-9+]*(?: [A-Za-z0-9+]+)*/g,m=>'<bdi dir="ltr">'+m+'</bdi>');
function titleParts(name){
 const i=name.search(/\s+(?:لمدة\s|\||for\s)/i);
 return i<0?bidi(name):bidi(name.slice(0,i))+' <span>'+bidi(name.slice(i+1))+'</span>'
}
function card(p){
 const id=p.id.slice(8),form=p.form&&(doc.getElementById('addToCart-'+id)||p.form);
 const add=liveButton(form,id);
 const action=add?'<button type="button" class="wh-add" data-wh="add" data-product="'+id+'" aria-label="'+esc(tr('أضف إلى السلة','Add to bag')+' — '+p.name)+'">'+ic('plusBag')+'</button>':'';
 return '<article class="wh-card"><a href="'+esc(p.url)+'"><div class="wh-cover">'+media(p)+'</div><h3 dir="auto">'+titleParts(p.name)+'</h3><div class="wh-cardbar"><div class="wh-price">'+p.price+'</div>'+(add?'':'<span>'+ic('arrow')+'</span>')+'</div></a>'+action+'</article>'
}
function merge(a,b){
 const map=new Map(a.map(p=>[p.id||p.url,p]));
 for(const p of b){
  const key=p.id||p.url,old=map.get(key);
  map.set(key,old?.src&&!p.src?{...p,src:old.src}:p)
 }
 return [...map.values()]
}
function load(){
 if(!loading)loading=Promise.resolve().then(()=>{
  done=false;failed=false;
  const live=merge([],records($('#load_data')));
  catalog=merge(STATIC_CATALOG.map(p=>({...p,price:'<span class=\"price\">'+esc(p.price)+'<i class=\"twicon-sar-new\"></i></span>'})),live);
 }).catch(()=>{failed=true}).finally(safe(()=>{done=true;render();results()}));
 return loading
}

function groupsBar(){
 return '<div class="wh-choices" role="group" aria-label="'+dept+'">'+[tr('الكل','All'),...groups.map(g=>g.title)].map((t,i)=>'<button type="button" data-choice="'+i+'" aria-pressed="'+(active===String(i)||(!i&&!active))+'">'+'<bdi>'+bidi(t)+'</bdi></button>').join('')+'</div>';
}
const loader='<div class="wh-grid wh-wait" aria-busy="true">'+('<i></i>').repeat(4)+'</div>';
const noResults=()=>'<div class="wh-nothing">'+ic(failed?'globe':'search')+'<p>'+ (failed?tr('تعذّر تحميل المنتجات','Products could not be loaded'):tr('لا توجد نتائج','No results'))+'</p>'+(failed?button('retry',tr('إعادة المحاولة','Retry'),'Retry'):cta('/products',all))+'</div>';
function listing(){
 if(current==='home')return homeBody();
 const search=current==='search',cat=cats.find(c=>c.id===current);
 const title=cat?.name|| (search?(new URLSearchParams(location.search).get('term')||find):all);
 let markup='<section class="wh-strip">'+still('hall-wide',true)+'<div class="wh-wide"><a href="/">'+home+'</a> <span> / </span> '+(search?tr('البحث','Search'):dept)+'<h1>'+(cat?art(cat,true):ic(current))+'<bdi>'+esc(title)+'</bdi></h1></div></section><nav class="wh-wide wh-cats"><a class="wh-link '+(current==='products'?'wh-on':'')+'" href="/products">'+ic('grid')+all+'</a>'+links()+'</nav>';
 const options=$$('#product-filter option').map((o,i)=>'<option value="'+esc(o.value?href(o.value):'')+'" '+(o.value&&href(o.value)===location.pathname+location.search?'selected':'')+'>'+esc(i?txt(o):tr('ترتيب','Sort by'))+'</option>').join('');
 markup+='<section class="wh-wide wh-stock"><div class="wh-row"><h2>'+(search?tr('نتائج البحث','Search results'):tr('المنتجات','Products'))+'<small id="wh-total"></small></h2><div class="wh-controls"><label>'+ic('search')+'<input type="search" dir="auto" aria-label="'+find+'" placeholder="'+find+'"></label><label>'+ic('filter')+'<select aria-label="'+tr('ترتيب','Sort')+'">'+(options||'<option value="">'+tr('ترتيب','Sort by')+'</option><option value="low">'+tr('الأقل سعراً','Lowest price')+'</option><option value="high">'+tr('الأعلى سعراً','Highest price')+'</option>')+'</select></label></div></div>'+'<div class="wh-shelf" aria-live="polite">'+loader+'</div></section>';
 return markup;
}
function matches(p,q){return norm(q).split(/\s+/).every(v=>norm(p.name+' '+p.cat).includes(v))}
function render(){
 const shelf=$('.wh-shelf');
 if(!shelf||!done)return;
 if(current==='home')discover();
 const cat=cats.find(c=>c.id===current),query=new URLSearchParams(location.search).get('term')||'';
 let list=catalog.filter(p=>cat?norm(p.cat)===norm(cat.name):current!=='search'||matches(p,query));
 if(current!=='home'&&current===initial)list=merge(list,records($('#load_data')));
 if(current==='home'&&selected&&byId(selected))list=list.filter(p=>belongs(p,byId(selected)));
 let g=groups[+active-1];
 if(g)list=list.filter(p=>inGroup(p,g));
 if(term)list=list.filter(p=>matches(p,term));
 if(sort)list.sort((a,b)=>(a.amount-b.amount)*(sort==='low'?1:-1));
 put($('#wh-total'),String(list.length));
 if(current==='home'&&!selected&&!g&&list.length){put(shelf,lanes(list)+(failed?noResults():''));return}
 put(shelf,(list.length?'<div class="wh-grid">'+list.map(card).join('')+'</div>':'')+(!list.length||failed?noResults():''));
}
function results(){
 const box=$('.wh-results'); if(!box)return;
 const v=$('#wh-q').value;
 const items=catalog.filter(p=>{
  if(matches(p,v))return true;
  // Some localized titles omit the service named in the merchant's group or URL.
  let slug=p.url.split('?')[0];
  try{slug=decodeURIComponent(slug)}catch{}
  const tags=groups.filter(g=>inGroup(p,g)).map(g=>g.title).join(' ');
  return matches({name:p.name+' '+tags,cat:p.cat+' '+slug.replace(/[-_/]+/g,' ')},v)
 });
 put(box,items.length?items.map(p=>'<a href="'+esc(p.url)+'"><div class="wh-mini">'+media(p)+'</div><bdi>'+esc(p.name)+'</bdi><span class="wh-price">'+p.price+'</span>'+ic('arrow')+'</a>').join(''):failed||catalog.length?noResults():loader);
}
function treasury(){
 return '<div class="wh-vault">'+ic('chest')+'<h2>'+tr('سلة التسوق فارغة','Your shopping bag is empty')+'</h2>'+cta('/products',tr('تصفّح المنتجات','Browse products'))+'</div>';
}
function show(mode){
 $('.wh-dialog')?.close();
 let body='',title=dept;
 if(mode==='search'){
   title=tr('ابحث في المتجر','Search the store');
   body='<form action="/search" method="get" class="wh-query">'+ic('search')+'<input autocomplete="off" autofocus dir="auto" name="term" placeholder="'+find+'" aria-label="'+find+'" id="wh-q" type="search" required>'+button('lens',ic('lens'),tr('البحث بالصور','Image search'))+'<button aria-label="'+find+'">'+ic('arrow')+'</button></form><div class="wh-results" aria-live="polite"></div>';
 }else if(mode==='filters'){
   title=filters;body=groupsBar()
 }else if(mode==='menu'||mode==='browse'){
   gateArt();
   const quick=current==='detail'?button('search',ic('search')+find,find)+'<a href="'+cartURL()+'" class="wh-basket">'+ic('bag')+bag+'</a>':'';
   body='<nav class="wh-side">'+quick+'<a href="/">'+ic('crown')+home+'</a><a href="/products">'+ic('grid')+all+'</a>'+links()+button('lang',ic('globe')+language,language)+button('user',ic('user')+login,login)+'</nav>';
 }else{title=bag;body=treasury()+'<a class="wh-showbag" href="'+cartURL()+'">'+bag+'</a>'}
 const d=node('dialog','wh-dialog wh-d-'+mode,'<div><div class="wh-row"><h2>'+title+'</h2>'+button('close',ic('close'),close)+'</div>'+body+'</div>');
 d.setAttribute('aria-label',title);doc.body.append(d);
 d.onclose=()=>d.remove();d.onclick=e=>{if(e.target===d)d.close()};d.showModal();
 if(mode==='search'){results();load()}
}
function support(wrap){
 const foot=$('footer.store-footer'),phone=$('a[href^="tel:"]',foot)?.getAttribute('href');
 const marks=$$('.footer-bottom li img',foot).filter(picture).map(im=>'<img alt="'+esc(im.alt)+'" src="'+esc(picture(im))+'" loading="lazy">').join('');
 const info=(phone?'<a href="'+esc(phone)+'">'+ic('phone')+tr('الدعم','Support')+' <bdi dir="ltr">'+esc(phone.slice(4))+'</bdi></a>':'')+(marks?'<div role="group" aria-label="'+tr('طرق الدفع','Payment methods')+'">'+marks+'</div>':'');
 let bar=$('.wh-support',wrap.parentElement);
 if(!info){bar?.remove();return}
 if(!bar){bar=node('aside','wh-support');wrap.after(bar)}
 put(bar,info)
}
function audience(){
 const target=$('#product-hero-image'),img=$('#pro-img');
 if(target&&img){
  const url=picture(img)||uploadedArt('products',productCode(location.pathname));
  if(url&&!valid(img.getAttribute('src'))&&img.dataset.whTried!==url){img.dataset.whTried=url;img.src=url}
  const empty=!valid(img.getAttribute('src'))||img.complete&&!img.naturalWidth;
  target.classList.toggle('wh-blank',empty);
  if(empty&&!$('.wh-seal',target))target.insertAdjacentHTML('beforeend',plaque(txt($('.product-detail h1'))));
 }
 const content=$('.product-detail .main-content');
 if(content&&!$('.wh-regalia',content))content.insertAdjacentHTML('afterbegin',regalia);
 const wrap=$('.product-detail .product-bar-mob');
 if(wrap){wrap.parentNode.classList.add('wh-purchase');support(wrap.parentNode)}
 for(const text of $$('.product-detail h1,#more-details p,#more-details li,.product-detail .breadcrumb-item')){
  if(!text.hasAttribute('dir'))text.dir='auto'
 }
 if(content&&!$('.wh-related .wh-card')){
   if(!loading){if(!failed)load().then(safe(audience));return}
   if(!catalog.length)return;
   let related=$('.wh-related');
   if(!related){related=node('section','wh-related wh-wide');$('.main-container-wrapper').append(related)}
   {
     const item=catalog.find(p=>p.id==='product-'+$('#product-form [name=product_id]')?.value||p.name===txt($('.product-detail h1')));if(!item)return;
     const others=catalog.filter(p=>item.id!==p.id&&item.cat===p.cat).sort((a,b)=>Number(mark(b.name)===mark(item.name))-Number(mark(a.name)===mark(item.name))).slice(0,8);
     if(others.length)put(related,row(tr('منتجات ذات صلة','Related products'),cats.find(c=>belongs(item,c))?.url||'/products','crown',others));
   }
 }
}
function cartArt(main){
 for(const row of $$('.cart-item,.cart-table tbody tr,.cart-content .item,.cart-product,.cart-item-list .item',main)){
  const img=$('.product-image img,.item-image img,img',row);
  if(!img)continue;
  const rowLink=$('a[href]',row),src=picture(img)||uploadedArt('products',productCode(rowLink?.href)),name=txt($('.product-name,.item-title,h3,h4,a[title]',row))||img.alt;
  if(src&&!valid(img.getAttribute('src'))&&img.dataset.whTried!==src){img.dataset.whTried=src;img.src=src}
  img.classList.add('wh-item-pic');
  const blank=!valid(img.getAttribute('src'))||img.complete&&!img.naturalWidth;
  img.classList.toggle('wh-missing',!!(blank&&name));
  const seal=img.nextElementSibling;
  if(blank&&name&&(!seal?.matches('.wh-seal')||seal._item!==name)){
   if(seal?.matches('.wh-seal'))seal.remove();
   img.insertAdjacentHTML('afterend',plaque(name));img.nextElementSibling._item=name
  }
 }
}
function applyLogo(){
 if(logo)$$('.wh-logo img, .wh-original, #mainHeader .navbar-brand img, footer .logo-footer img').forEach(im=>{
 if(im.dataset.whLogo==='1'&&im.src===logo)return;im.dataset.whLogo='1';
 im.removeAttribute('srcset');im.removeAttribute('data-src');im.src=logo;im.alt='وهج | WAHG';
 });
}
function refresh(){
 const main=$('.main-container-wrapper>.container-fluid'); if(!main)return;
 if(!current){
 const nav=$$('#mobile-menu li a[href]');
 cats=nav.map(a=>({name:txt(a),url:href(a.href),id:href(a.href).split('/').filter(Boolean).pop()})).filter(c=>/^\d+$/.test(c.id));cats.forEach(c=>{c.src=STATIC_ART[c.id]?.src||'';c.wide=STATIC_ART[c.id]?.wide||''});
 groups=$$('.wh-group,.load-products').map(el=>({title:el.dataset.title,ids:(el.dataset.ids||'').split(',')}));
 const path=location.pathname.replace(/\/$/,'');
 current=path==='/checkout/cart'?'cart':$('.s-block--categories')?'home':$('.product-detail')?'detail':$('#load_data')?(path==='/search'?'search':cats.find(c=>path.endsWith('/'+c.id))?.id||'products'):$('.error-container')?'lost':path==='/customer/login'||$('.account-head')?'login':'base';
 root.dataset.wh=current;initial=current;listingRoute=current==='products'||!!byId(current);
 }
 scanArt(doc);
 if(!$('.wh-head')){
  header();
  if(current==='home')saveArt();
  if(listingRoute||current==='search')gateArt()
 }
 footer();applyLogo();
 const count=txt($('#mainHeader .s-cart-summary-count'));
 if(count&&count!==prevCount){
 if(prevCount!==undefined&&Number(count)>Number(prevCount)){
  $('.wh-toast')?.remove();
  const toast=node('a','wh-toast',ic('bag')+'<div><strong>'+tr('تمت الإضافة إلى السلة','Added to bag')+'</strong><span>'+tr('عرض السلة','View bag')+' · '+esc(count)+'</span></div>'+ic('arrow'));
  toast.href=cartURL();toast.setAttribute('role','status');doc.body.append(toast);setTimeout(()=>toast.remove(),4200)
 }
 prevCount=count
 }
 put($('.wh-cart span'),esc(count));
 if(current==='detail')audience();
 if(current==='cart'&&!$('.s-block--categories'))cartArt(main);
 if(current==='cart'&&!$('.s-block--categories')&&!$('.wh-cart-title')){
   main.prepend(node('h1','wh-cart-title',ic('chest')+bag));
 }
 if(['login','lost'].includes(current)){
   const box=$('.login-form,.error-box',main);
   if(box&&!$('.wh-insignia',box))box.prepend(node('div','wh-insignia',ic(current==='lost'?'crown':'lock')));
 }
 if(['products','home','search'].includes(current)||cats.some(c=>current===c.id)||current==='cart'&&$('.s-block--categories')){
   if(!$('.wh-stage')){
     const stage=node('main','wh-stage',current==='cart'?treasury():listing());
     main.before(stage);main.classList.add('wh-source');
     centerTab();
     if(current==='home')highlight();
     if(current!=='cart'){if(done)render();else load()}
   }
   if(done&&($('#load_data')||current==='home'&&!$('.wh-shelf')?.childElementCount))render();
 }
 updates();
}
const safe=fn=>(...args)=>{try{return fn(...args)}catch{}};
const start=safe(()=>{
 if(!$('#app'))return;
 refresh();
 let timer;
 const sync=safe(refresh);
 new MutationObserver(changes=>{
  if(changes.every(m=>m.type==='attributes'&&!m.target.closest('.s-block--categories,#mobile-menu,.category-image,.category-banner,.product-entry,#product-hero-image')))return;
  clearTimeout(timer);timer=setTimeout(sync,120)
 }).observe(doc.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['src','data-src','data-srcset','data-bg','disabled']});
 window.addEventListener('load',()=>{sync();centerTab()});

 doc.addEventListener('click',safe(e=>{
 selectItem(e);
 const control=e.target.closest('button[data-wh]'),action=control?.dataset.wh;
 const choice=e.target.closest('[data-choice]');
 if(choice){
  jump('',choice.dataset.choice);return;
 }
 if(e.target.closest('.wh-cart,.wh-basket')&&prevCount==='0'&&!e.ctrlKey&&!e.metaKey){e.preventDefault();show('cart')}
 if(!action)return;
 if(action==='add'){quick(control);return}
 if(action==='slide'||action==='rotate')return;
 if(action==='prev'||action==='next'){carousel(control,action);return}
 if(action==='reset'){jump('');return}
 if(action==='retry'){put($('.wh-shelf'),loader);load();return}
 $('.wh-dialog[open]')?.close();
 if(action==='up')window.scrollTo(0,0);
 if(action==='user'){
 const loginBtn=$('#customerLogin'); if(loginBtn)loginBtn.click();else if($('#mainnav .header-innerLeft a:not(.s-cart-summary-wrapper)'))$('#mainnav .header-innerLeft a:not(.s-cart-summary-wrapper)').click();else location.assign('/customer/login')
 }
 if(action==='lang')$('#mainnav button.lang')?.click();
 if(action==='lens')$('#mainnav .search-btn')?.click();
 if(['search','menu','browse','filters'].includes(action))show(action)
 }));
 doc.addEventListener('input',safe(e=>{
 if(e.target.matches('#wh-q'))results();
 if(e.target.matches('.wh-controls input')){term=e.target.value;render()}
 }));
 doc.addEventListener('change',safe(e=>{
 if(e.target.matches('.wh-controls select')){
 let v=e.target.value;if(v.startsWith('/')){location.assign(v);return}
 if(!v&&current!=='home'){const clean=location.pathname;location.assign(clean);return}
 sort=v;render();
 }
 }));
 doc.addEventListener('keydown',safe(e=>{
 if(e.key==='Escape'&&$('.wh-dialog[open]')){e.preventDefault();$('.wh-dialog[open]').close();return}
 if(e.key==='/'&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.target.closest('input,textarea,select,[contenteditable],dialog,twsaa-modal')){e.preventDefault();show('search')}
 }));
 doc.addEventListener('error',safe(e=>{
 if(e.target.matches?.('.wh-cover img,.wh-mini img'))e.target.parentElement.innerHTML=plaque(e.target.alt);
 if(e.target.matches?.('.wh-art')){
  const el=e.target.closest('a,h1'),id=el?.tagName==='H1'?current:cats.find(c=>c.url===el?.pathname)?.id;
  brokenArt.add(e.target.getAttribute('src'));const t=doc.createElement('template');t.innerHTML=ic(id);e.target.replaceWith(t.content.firstElementChild)
 }
 if(e.target.id==='pro-img')audience();
 if(e.target.matches?.('.wh-item-pic'))cartArt($('.main-container-wrapper'));
 if(e.target.matches?.('.wh-film img')){
  const img=e.target,url=img.currentSrc||img.src;
  if(url.startsWith(cdn)){ $('source',img.parentElement)?.remove();img.removeAttribute('srcset');img.src=url.replace(cdn,mirror) }
  else img.hidden=true;
 }
 }),true);
});
function detach(){ $$('.load-products').forEach(div=>div.classList.replace('load-products','wh-group')); }
detach();
if(doc.readyState==='loading')doc.addEventListener('DOMContentLoaded',()=>{detach();start()});else start();
window.__wahgSetLogo=src=>{logo=src;applyLogo()};
})();
