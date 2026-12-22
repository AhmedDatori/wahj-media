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
    const make = (tag, cls, text) => {
      const n = document.createElement(tag)
      n.className = 'wj-' + cls
      if (text) n.textContent = text
      return n
    }
    function add(root, parent, before = null, cleanup, source) {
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
            id:p.id, name:p.name, url:'/p/' + encodeURIComponent(p.slug), price:p.price,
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
    function options(items, current) {
      const list = make('div','options')
      const durations = items.map(p => p.name.split(' | ')[0].split('لمدة ')[1])
      const different = new Set(durations).size === items.length
      items.forEach((p,i) => {
        const a = make('a','option')
        a.href = p.url
        a.title = p.name
        if (current === p.id) a.setAttribute('aria-current','page')
        const type = p.name.split(' | ')[1]
        const label = different ? durations[i] : (/Gemini/i.test(p.name) ? p.name.match(/Gemini (Pro|Plus)/i)?.[1] : type)
        a.append(make('span','label',label || p.name))
        const bdi = make('bdi','price',p.price.toFixed(2))
        bdi.dir = 'ltr'
        const price = make('span','amount')
        price.append(bdi,' ر.س')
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
      lastPath=path
      if (!path) return
      const shell=document.querySelector('.store-shell[data-market-front]')
      if (!shell) return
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
