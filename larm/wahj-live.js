/* WAHJ storefront enhancements. Only nodes created here are changed. */
(() => {
  'use strict'
  if (window.__wahjStoreStarted) return
  window.__wahjStoreStarted = true
  const safely = fn => (...args) => { try { return fn(...args) } catch {} }
  safely(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const owned = new Map()
    let lastPath, frame, catalogue, request
    const enhancementStyle = `
.store-shell[data-market-front] :is(.wj-plans,.wj-compare){margin:6px 0;display:grid;grid-template-columns:minmax(0,1fr);gap:10px}
.store-shell[data-market-front] .wj-compare{margin:0 0 16px}
.store-shell[data-market-front] .wj-plans h3,.store-shell[data-market-front] .wj-compare h3{font-size:15px;line-height:1.6;font-weight:650;margin:0}
.store-shell[data-market-front] .wj-provider{padding:12px;background:var(--wj-panel);border:var(--wj-line);border-radius:16px;display:grid;gap:10px}
.store-shell[data-market-front] .wj-provider h3{display:flex;align-items:center;gap:9px}
.store-shell[data-market-front] .wj-provider img{border-radius:10px;width:44px;height:44px}
.store-shell[data-market-front] .wj-options{display:flex;gap:6px;flex-wrap:nowrap}
.store-shell[data-market-front] .wj-option{flex:1 1 0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;min-height:60px;border:var(--wj-line);border-radius:12px;background:#0e0e11;color:#fff;line-height:1.65;font-size:12px;font-weight:550;padding:7px 3px;gap:3px;min-width:44px}
.store-shell[data-market-front] .wj-option[aria-current],.store-shell[data-market-front] .wj-option:hover{color:#ffb961;background:#2c1e14;border-color:#ee8e37}
.store-shell[data-market-front] .wj-option[aria-current]{background:#34200d;box-shadow:inset 0 0 0 1px #ff8a28}
.store-shell[data-market-front] .wj-option small{font-size:11px;color:#ffca91}
.store-shell[data-market-front] .wj-option bdi{color:#ffb459;font-size:13px;font-weight:650}
.store-shell[data-market-front] .wj-price{display:inline-flex;align-items:baseline;gap:.2em;white-space:nowrap;vertical-align:baseline;direction:ltr;unicode-bidi:isolate;font-variant-numeric:tabular-nums}
.store-shell[data-market-front] .wj-price .riyal-symbol{width:.85em;height:.95em;flex:0 0 auto;margin:0;vertical-align:-.12em;position:relative;top:.12em}
.store-shell[data-market-front] .wj-arrows{display:flex;gap:6px;justify-content:end;margin:0 0 9px}
.store-shell[data-market-front] .wj-arrows button{display:grid;place-items:center;width:44px;height:44px;color:#fff;background:var(--wj-panel);border:var(--wj-line);border-radius:14px}
.store-shell[data-market-front] .wj-arrows button:disabled{color:#919199;background:#101012;cursor:default}
.store-shell[data-market-front] .wj-arrows[hidden]{display:none}
.store-shell[data-market-front] .store-section-actions .wj-arrows{margin:0}
.store-shell[data-market-front] .wj-chevron{display:block;width:10px;height:10px;border:solid currentColor;border-width:2px 2px 0 0;transform:rotate(45deg)}
.store-shell[data-market-front] .wj-arrows button+button .wj-chevron{transform:rotate(225deg)}
.store-shell[data-market-front] .wj-tiles{position:absolute;inset:0;pointer-events:none;z-index:5;direction:ltr}
.store-shell[data-market-front] .wj-tile{position:absolute;display:block;width:var(--w);left:calc(var(--x) - var(--w)/2);top:var(--y);aspect-ratio:1;pointer-events:auto;border-radius:26%;transform:rotate(var(--r));min-width:44px;min-height:44px}
.store-shell[data-market-front] .wj-tile img{width:100%;height:auto;pointer-events:none}
.store-shell[data-market-front] .wj-label{overflow-wrap:anywhere}
.store-shell[data-market-front] .wj-tile[data-slot="1"]{--x:25%;--y:39%;--w:27%;--r:9deg}
.store-shell[data-market-front] .wj-tile[data-slot="2"]{--x:74%;--y:42%;--w:25%;--r:-12deg}
.store-shell[data-market-front] .wj-tile[data-slot="3"]{--x:17%;--y:14%;--w:19%;--r:-14deg}
.store-shell[data-market-front] .wj-tile[data-slot="4"]{--x:84%;--y:15%;--w:19%;--r:16deg}
.store-shell[data-market-front] .wj-tile[data-slot="5"]{--x:89%;--y:61%;--w:16%;--r:14deg}
.store-shell[data-market-front] .wj-tile[data-slot="6"]{--x:9%;--y:54%;--w:16%;--r:-12deg}
@media(max-width:767px){
 .store-shell[data-market-front] .wj-tiles{bottom:auto;aspect-ratio:1.22}
 .store-shell[data-market-front] .wj-provider{padding:8px;gap:6px}
 .store-shell[data-market-front] .wj-provider h3{min-height:44px;margin:0}
 .store-shell[data-market-front] .wj-options{gap:4px}
 .store-shell[data-market-front] .wj-option{min-height:50px;padding:4px 2px;font-size:12px;font-weight:600;line-height:1.35}
 .store-shell[data-market-front] .wj-option bdi{font-size:12px}
}
@media(max-width:349px){
 .store-shell[data-market-front] .wj-options:has(>:nth-child(4)){display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media(min-width:768px){
 .store-shell[data-market-front] .wj-tile[data-slot="1"]{--x:14%;--y:28%;--w:14%}
 .store-shell[data-market-front] .wj-tile[data-slot="2"]{--x:39%;--y:34%;--w:14%}
 .store-shell[data-market-front] .wj-tile[data-slot="3"]{--x:8%;--y:8%;--w:9%}
 .store-shell[data-market-front] .wj-tile[data-slot="4"]{--x:42%;--y:9%;--w:9%}
 .store-shell[data-market-front] .wj-tile[data-slot="5"]{--x:49%;--y:54%;--w:8.6%}
 .store-shell[data-market-front] .wj-tile[data-slot="6"]{--x:5.7%;--y:49%;--w:9%}
 .store-shell[data-market-front] .wj-provider{grid-template-columns:20% 1fr;align-items:center;padding:12px 16px}
}
@media(prefers-reduced-motion:no-preference){
 .store-shell[data-market-front] .wj-tile img{animation:wj-float 4s ease-in-out infinite alternate;animation-delay:var(--delay)}
 .store-shell[data-market-front] .wj-tile{transition:transform .28s ease-out;transform:translate(var(--dx,0px),var(--dy,0px)) rotate(var(--r))}
 .store-shell[data-market-front] .wj-tile:active{transform:rotate(var(--r)) scale(.92)}
 .store-shell[data-market-front] .wj-option:active{transform:scale(.976)}
 @media(hover:hover){.store-shell[data-market-front] .wj-option:hover{transform:translateY(-3px)}.store-shell[data-market-front] .wj-tile:hover{transform:translate(var(--dx,0px),var(--dy,0px)) scale(1.09) rotate(0deg)}}
}
@media(prefers-reduced-motion:reduce){.store-shell[data-market-front] .wj-tile,.store-shell[data-market-front] .wj-tile img,.store-shell[data-market-front] .wj-option{animation:none!important;transition:none!important}}
@keyframes wj-float{from{transform:translateY(-3%)}to{transform:translateY(4%)}}
    `
    const style = document.createElement('style')
    style.className = 'wj-enhancement-style'
    style.textContent = enhancementStyle
    const make = (tag, cls, text) => {
      const n = document.createElement(tag)
      n.className = 'wj-' + cls
      if (text) n.textContent = text
      return n
    }
    function add(root, parent, before = null, cleanup, source) {
      if (!style.isConnected) document.head.append(style)
      parent.insertBefore(root, before)
      owned.set(root, {cleanup,source})
    }
    function remove(root) {
      safely(() => owned.get(root)?.cleanup?.())()
      root.remove()
      owned.delete(root)
    }
    // A positive list. No integration with history, checkout or account handlers.
    function route() {
      const path = location.pathname.replace(/\/+$/, '') || '/'
      if (!/^\/(?:catalog|category\/[^/]+|p\/[^/]+|product\/\d+)?$/.test(path)) return ''
      return path
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(safely(draw))
    }
    function load() {
      if (request) return
      request = fetch('/api/products', {
        credentials: 'omit', mode: 'same-origin', redirect: 'error', referrerPolicy: 'no-referrer'
      }).then(r => r.ok ? r.json() : null).then(data => {
        if (data?.ok !== true || !Array.isArray(data.products)) return
        const list = new Map()
        for (const p of data.products) {
          if (!Number.isSafeInteger(p?.id) || typeof p.name !== 'string' || !p.name ||
              typeof p.slug !== 'string' || !p.slug.endsWith('-' + p.id) || /[?#/\\]/.test(p.slug) ||
              p.status !== 'active' || p.is_active === 0 || !Number.isFinite(p.price) || p.price < 0 ||
              typeof p.soldOut !== 'boolean' || typeof p.unlimitedStock !== 'boolean' ||
              (!p.unlimitedStock && !Number.isInteger(p.stock)) || p.options?.length) continue
          list.set(p.id, {
            id:p.id, name:p.name, durationDays:p.durationDays, url:'/p/' + encodeURIComponent(p.slug), price:p.price,
            unavailable:p.soldOut || (!p.unlimitedStock && p.stock <= 0)
          })
        }
        catalogue = list
        if (route()) queue()
      }).catch(() => {})
    }
    // Only pair known services. Validate names too, in case a listing is repurposed.
    const groups = [
      [/Netflix/i,54,55], [/شاهد/,56,57,58], [/OSN/i,59,60],
      [/ChatGPT/i,63,64], [/Gemini/i,65,66], [/Amazon Prime/i,79,80],
      [/IPTV ستورنق/i,67,68,69,70], [/IPTV تركس/i,71,72,73,74], [/IPTV نيو/i,75,76,77,78]
    ]
    function plans([service,...ids]) {
      return ids.map(id => catalogue.get(id)).filter(p => p && service.test(p.name))
    }
    function nativeSymbol() {
      const source = document.querySelector('.riyal-amount .riyal-symbol')
      if (source) return source.cloneNode(true)
      const svg = document.createElementNS('http://www.w3.org/2000/svg','svg')
      svg.setAttribute('viewBox','0 0 1124.14 1256.39')
      svg.setAttribute('fill','currentColor')
      svg.classList.add('riyal-symbol')
      svg.setAttribute('aria-label','ريال سعودي')
      svg.setAttribute('lang','ar')
      svg.setAttribute('role','img')
      svg.setAttribute('focusable','false')
      for (const d of [
        'M699.62,1113.02h0c-20.06,44.48-33.32,92.75-38.4,143.37l424.51-90.24c20.06-44.47,33.31-92.75,38.4-143.37l-424.51,90.24Z',
        'M1085.73,895.8c20.06-44.47,33.32-92.75,38.4-143.37l-330.68,70.33v-135.2l292.27-62.11c20.06-44.47,33.32-92.75,38.4-143.37l-330.68,70.27V66.13c-50.67,28.45-95.67,66.32-132.25,110.99v403.35l-132.25,28.11V0c-50.67,28.44-95.67,66.32-132.25,110.99v525.69l-295.91,62.88c-20.06,44.47-33.33,92.75-38.42,143.37l334.33-71.05v170.26l-358.3,76.14c-20.06,44.47-33.32,92.75-38.4,143.37l375.04-79.7c30.53-6.35,56.77-24.4,73.83-49.24l68.78-101.97v-.02c7.14-10.55,11.3-23.27,11.3-36.97v-149.98l132.25-28.11v270.4l424.53-90.28Z'
      ]) { const path = document.createElementNS('http://www.w3.org/2000/svg','path'); path.setAttribute('d',d); svg.append(path) }
      return svg
    }
    function amount(value) {
      const bdi = make('bdi','price')
      bdi.dir = 'ltr'
      bdi.setAttribute('aria-label',value.toFixed(2) + ' ريال سعودي')
      bdi.append(nativeSymbol(),document.createTextNode(value.toFixed(2)))
      return bdi
    }
    const dayLabels = new Map([[30,'شهر'],[90,'3 أشهر'],[180,'6 أشهر'],[360,'سنة'],[365,'سنة']])
    function followPlan(event) {
      const link = event.currentTarget
      if (!route() || !link.isConnected || event.defaultPrevented || event.button !== 0 ||
          event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target || link.hasAttribute('download')) return
      // Delegate only to a matching native product anchor in this storefront.
      for (const native of link.closest('.store-shell').querySelectorAll('a[href]')) {
        if (native.href !== link.href || native.matches('.wj-option,.wj-tile,[download],[aria-disabled=true]') ||
            native.closest('[inert]') || (native.target && native.target !== '_self')) continue
        native.click()
        event.preventDefault()
        return
      }
    }
    function options(items, current) {
      const list = make('div','options')
      const durations = items.map(p => p.name.split(' | ')[0].split('لمدة ')[1])
      const different = new Set(durations).size === items.length
      items.forEach((p,i) => {
        const a = make('a','option')
        a.href = p.url
        a.addEventListener('click',safely(followPlan))
        a.title = p.name
        if (current === p.id) a.setAttribute('aria-current','page')
        const type = p.name.split(' | ')[1]
        const label = /IPTV/i.test(p.name) ? durations[i] || dayLabels.get(p.durationDays)
          : different ? durations[i] : /Gemini/i.test(p.name) ? p.name.match(/Gemini (Pro|Plus)/i)?.[1] : type
        a.append(make('span','label',label || p.name))
        const price = make('span','amount')
        price.append(amount(p.price))
        a.append(price)
        if (p.unavailable) a.append(make('small','stock','غير متوفر'))
        list.append(a)
      })
      return list
    }
    function picker(shell, path) {
      const id = Number(path.match(/[-/](\d+)$/)?.[1])
      const group = groups.find(g => g.includes(id))
      if (!group) return
      const info = shell.querySelector('.store-product-page__info-col')
      const price = info?.querySelector(':scope > .service-price-row')
      if (!price) return
      if (!catalogue) return load()
      const current = catalogue.get(id)
      const title = info.querySelector('h1')?.textContent.trim()
      if (!current || current.name !== title) {
        const old = info.querySelector(':scope > .wj-plans')
        if (owned.has(old)) remove(old)
        return
      }
      if (info.querySelector(':scope > .wj-plans')) return
      const items = plans(group)
      if (items.length < 2 || !items.includes(current)) return
      const box = make('section','plans')
      box.append(make('h3','heading',id>=67 && id<=78 ? 'اختر المدة' : 'اختر الباقة'),options(items,id))
      add(box, info, price.nextSibling,null,price)
    }
    function compare(section) {
      const slider=section.querySelector(':scope > .section-slider')
      if (!slider || section.querySelector('.wj-compare') || !slider.querySelector('[data-companion-product*="iptv"]')) return
      if (!catalogue) return load()
      const table = make('section','compare')
      table.setAttribute('aria-label','مقارنة باقات IPTV')
      for (const group of groups.slice(-3)) {
        const items = plans(group)
        if (items.length < 2) continue
        const row = make('div','provider')
        const title = make('h3','heading')
        const image = make('img','emblem')
        image.width = image.height = 44
        image.alt = ''
        image.src = asset('p-' + items[0].id + '-thumb')
        title.append(image,items[0].name.split(' لمدة')[0].replace(/^اشتراك IPTV /i,''))
        row.append(title,options(items))
        table.append(row)
      }
      if (table.children.length) add(table,section,slider,null,slider)
    }
    // Obtain the image base from the installed CSS rather than pinning a second revision.
    function asset(name) {
      const css = document.getElementById('larm-store-custom-css')?.textContent
      const base = css?.match(/https:\/\/cdn\.jsdelivr\.net\/gh\/AhmedDatori\/wahj-media@[a-f0-9]{40}\/larm\//i)?.[0]
      if (!base) throw Error()
      return base + 'img/' + name + '.webp'
    }
    function tiles(slide) {
      if (slide.querySelector('.wj-tiles') || !slide.querySelector('.hero-image[alt="كل اشتراكاتك بمكان واحد"]')) return
      if (!catalogue) return load()
      const tray = make('div','tiles')
      for (const [i,[id,name]] of [[55,'netflix'],[63,'openai'],[56,'shahid'],[62,'youtube'],[65,'gemini'],[61,'disney']].entries()) {
        const p = catalogue.get(id)
        if (!p || p.unavailable) continue
        const a = make('a','tile')
        a.href = p.url
        a.setAttribute('aria-label',p.name)
        a.style.setProperty('--delay', (-i*.8)+'s')
        a.dataset.slot = i+1
        const img = make('img','tile-art')
        img.src = asset('tile-'+name)
        img.width = img.height = 144
        img.alt = ''
        a.append(img)
        a.addEventListener('pointermove',safely(e => {
          if (media.matches || e.pointerType !== 'mouse') return
          const box = a.getBoundingClientRect()
          a.style.setProperty('--dx', (e.clientX-box.x-box.width/2)*.12+'px')
          a.style.setProperty('--dy', (e.clientY-box.y-box.height/2)*.12+'px')
        }),{passive:true})
        a.addEventListener('pointerleave',safely(() => {
          a.style.removeProperty('--dx')
          a.style.removeProperty('--dy')
        }))
        tray.append(a)
      }
      if (tray.children.length) add(tray,slide)
    }
    function arrows(track) {
      // Preserve Larm's controls wherever supplied. Only add the missing pairs.
      const parent = track.parentElement
      const holder = parent.querySelector(':scope > .store-section-heading .store-section-actions') || parent
      if (holder.querySelector(':scope > .wj-arrows') || track.children.length<2) return
      const bar = make('div','arrows')
      function button(label, sign) {
        const b = make('button','arrow')
        b.type='button'
        b.setAttribute('aria-label',label)
        b.append(make('span','chevron'))
        b.addEventListener('click',safely(() => {
          const step = Math.abs(track.children[0].offsetLeft-track.children[1].offsetLeft)
          track.scrollBy({left:sign*step,behavior:media.matches?'instant':'smooth'})
        }))
        bar.append(b)
        return b
      }
      const prev=button('السابق',1),next=button('التالي',-1)
      const update = safely(() => {
        const range = track.scrollWidth-track.clientWidth
        bar.hidden = range<2
        prev.disabled = Math.abs(track.scrollLeft)<2
        next.disabled = Math.abs(track.scrollLeft)>=range-2
      })
      const observer = new ResizeObserver(update)
      observer.observe(track)
      track.addEventListener('scroll',update,{passive:true})
      add(bar,holder,holder===parent?track:null,()=>{observer.disconnect();track.removeEventListener('scroll',update)},track)
      update()
    }
    function draw() {
      frame=0
      const path = route()
      for (const root of owned.keys()) {
        const source = owned.get(root).source
        if (!root.isConnected || (source && !source.isConnected) || path!==lastPath || !path ||
          (root.matches('.wj-tiles') && !root.parentElement.matches('.hero-slide[aria-hidden=false]:has(.hero-image[alt="كل اشتراكاتك بمكان واحد"])')) ||
          (root.matches('.wj-plans') && !root.previousElementSibling?.matches('.service-price-row')) ||
          (root.matches('.wj-compare') && !root.nextElementSibling?.matches('.section-slider'))) remove(root)
      }
      if (!owned.size) style.remove()
      else if (!style.isConnected) document.head.append(style)
      lastPath=path
      if (!path) return
      const shell=document.querySelector('.store-shell[data-market-front]')
      // Settings may arrive after the Vue view. Never edit Larm’s stylesheet.
      if (!shell || !document.getElementById('larm-store-custom-css')?.textContent.includes('wahj-media@')) return
      const product = /^\/(?:p|product)\//.test(path)
      if (product) safely(picker)(shell,path)
      else {
        const section=shell.querySelector('#section-45')
        if (section) safely(compare)(section)
        const slide=shell.querySelector('.hero-slide[aria-hidden=false]')
        if (slide?.getClientRects().length) safely(tiles)(slide)
      }
      for (const t of shell.querySelectorAll(product?'.related-products>div':'.store-category-cards')) safely(arrows)(t)
    }
    const observer = new MutationObserver(safely(records=>{
      if (!route() && !owned.size) return
      if (records.some(r=>r.type==='attributes' || [...r.addedNodes,...r.removedNodes].some(n=>!owned.has(n)||!n.isConnected))) queue()
    }))
    observer.observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['aria-hidden','alt']})
    window.addEventListener('popstate',safely(queue))
    window.addEventListener('pageshow',safely(queue))
    window.navigation?.addEventListener('currententrychange',safely(queue))
    queue()
  })()
})()
