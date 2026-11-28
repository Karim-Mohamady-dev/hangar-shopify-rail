import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, MagnifyingGlass, Minus, Plus, ShoppingBag, Trash, TShirt, X } from '@phosphor-icons/react'
import { detectLang, useDict, type Lang } from './i18n'

type Cat = 'hoodie' | 'jacket'
type ColorOpt = { en: string; ar: string; hex: string }
type SizeOpt = { label: string; out: boolean }
type Product = { id: string; nameKey: string; descKey: string; cat: Cat; price: number; colors: ColorOpt[]; sizes: SizeOpt[] }
type CartItem = { id: string; size: string; colorHex: string; colorName: string; qty: number; price: number }
type Fly = { x: number; y: number; dx: number; dy: number; color: string; kind: Cat; key: number }

const PRODUCTS: Product[] = [
  { id: 'atlas', nameKey: 'p1Name', descKey: 'p1Desc', cat: 'hoodie', price: 85, colors: [{ en: 'Charcoal', ar: 'فحمي', hex: '#3f3f46' }, { en: 'Bone', ar: 'عظمي', hex: '#d6d0c2' }, { en: 'Rust', ar: 'صدئ', hex: '#b4532a' }], sizes: [{ label: 'S', out: false }, { label: 'M', out: false }, { label: 'L', out: false }, { label: 'XL', out: true }] },
  { id: 'depot', nameKey: 'p2Name', descKey: 'p2Desc', cat: 'hoodie', price: 95, colors: [{ en: 'Olive', ar: 'زيتوني', hex: '#5b6236' }, { en: 'Charcoal', ar: 'فحمي', hex: '#3f3f46' }, { en: 'Sand', ar: 'رملي', hex: '#c9b896' }], sizes: [{ label: 'S', out: false }, { label: 'M', out: true }, { label: 'L', out: false }, { label: 'XL', out: false }] },
  { id: 'foundry', nameKey: 'p3Name', descKey: 'p3Desc', cat: 'jacket', price: 240, colors: [{ en: 'Waxed Tan', ar: 'بني مشمّع', hex: '#8a6b3f' }, { en: 'Charcoal', ar: 'فحمي', hex: '#3f3f46' }], sizes: [{ label: 'S', out: false }, { label: 'M', out: false }, { label: 'L', out: false }, { label: 'XL', out: false }] },
  { id: 'crane', nameKey: 'p4Name', descKey: 'p4Desc', cat: 'hoodie', price: 110, colors: [{ en: 'Slate', ar: 'رمادي مزرق', hex: '#64748b' }, { en: 'Bone', ar: 'عظمي', hex: '#d6d0c2' }, { en: 'Forest', ar: 'أخضر غابي', hex: '#2f4a38' }], sizes: [{ label: 'S', out: true }, { label: 'M', out: false }, { label: 'L', out: false }, { label: 'XL', out: false }] },
  { id: 'yard', nameKey: 'p5Name', descKey: 'p5Desc', cat: 'jacket', price: 185, colors: [{ en: 'Khaki', ar: 'كاكي', hex: '#a89f7d' }, { en: 'Navy', ar: 'كحلي', hex: '#1e3a5f' }], sizes: [{ label: 'S', out: false }, { label: 'M', out: false }, { label: 'L', out: true }, { label: 'XL', out: false }] },
  { id: 'signal', nameKey: 'p6Name', descKey: 'p6Desc', cat: 'hoodie', price: 98, colors: [{ en: 'Amber', ar: 'كهرماني', hex: '#f59e0b' }, { en: 'Rust', ar: 'صدئ', hex: '#b4532a' }, { en: 'Charcoal', ar: 'فحمي', hex: '#3f3f46' }], sizes: [{ label: 'S', out: false }, { label: 'M', out: false }, { label: 'L', out: false }, { label: 'XL', out: false }] },
  { id: 'rivet', nameKey: 'p7Name', descKey: 'p7Desc', cat: 'jacket', price: 210, colors: [{ en: 'Indigo', ar: 'نيلي', hex: '#3b4a6b' }, { en: 'Charcoal', ar: 'فحمي', hex: '#3f3f46' }], sizes: [{ label: 'S', out: false }, { label: 'M', out: true }, { label: 'L', out: false }, { label: 'XL', out: true }] },
  { id: 'night', nameKey: 'p8Name', descKey: 'p8Desc', cat: 'hoodie', price: 120, colors: [{ en: 'Midnight', ar: 'منتصف الليل', hex: '#1c1c22' }, { en: 'Slate', ar: 'رمادي مزرق', hex: '#64748b' }], sizes: [{ label: 'S', out: false }, { label: 'M', out: false }, { label: 'L', out: false }, { label: 'XL', out: false }] },
  { id: 'dock', nameKey: 'p9Name', descKey: 'p9Desc', cat: 'jacket', price: 165, colors: [{ en: 'Forest', ar: 'أخضر غابي', hex: '#2f4a38' }, { en: 'Amber', ar: 'كهرماني', hex: '#f59e0b' }, { en: 'Charcoal', ar: 'فحمي', hex: '#3f3f46' }], sizes: [{ label: 'S', out: true }, { label: 'M', out: false }, { label: 'L', out: false }, { label: 'XL', out: false }] },
]

function shade(hex: string, amt: number): string {
  const n = parseInt(hex.slice(1), 16)
  const r = Math.min(255, Math.max(0, (n >> 16) + amt))
  const g = Math.min(255, Math.max(0, ((n >> 8) & 0xff) + amt))
  const b = Math.min(255, Math.max(0, (n & 0xff) + amt))
  return '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')
}

function GarmentArt({ color, kind, large }: { color: string; kind: Cat; large?: boolean }) {
  const dark = shade(color, -28)
  const light = shade(color, 28)
  const w = large ? 260 : 170
  const h = large ? 290 : 200
  if (kind === 'jacket') {
    return (
      <svg viewBox="0 0 170 200" width={w} height={h} role="img" aria-label="jacket illustration">
        <path d="M55 22 L85 8 L115 22 L128 30 L150 78 L132 88 L122 62 L122 188 L48 188 L48 62 L38 88 L20 78 L42 30 Z" fill={color} stroke={dark} strokeWidth="3" strokeLinejoin="round" />
        <path d="M68 16 L85 34 L102 16 L102 30 L85 48 L68 30 Z" fill={dark} />
        <line x1="85" y1="48" x2="85" y2="188" stroke={dark} strokeWidth="4" />
        <rect x="56" y="118" width="22" height="18" rx="2" fill={light} stroke={dark} strokeWidth="2" />
        <rect x="92" y="118" width="22" height="18" rx="2" fill={light} stroke={dark} strokeWidth="2" />
        <circle cx="85" cy="70" r="3" fill={dark} /><circle cx="85" cy="92" r="3" fill={dark} />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 170 200" width={w} height={h} role="img" aria-label="hoodie illustration">
      <path d="M55 34 C55 8 115 8 115 34 C115 48 108 58 100 62 L70 62 C62 58 55 48 55 34 Z" fill={dark} />
      <path d="M68 34 C68 22 102 22 102 34 C102 44 96 52 85 52 C74 52 68 44 68 34 Z" fill={shade(color, -12)} />
      <path d="M48 58 L38 88 L20 78 L42 30 L60 24 L68 52 Z" fill={color} stroke={dark} strokeWidth="3" strokeLinejoin="round" />
      <path d="M122 58 L132 88 L150 78 L128 30 L110 24 L102 52 Z" fill={color} stroke={dark} strokeWidth="3" strokeLinejoin="round" />
      <path d="M48 58 L122 58 L122 188 L48 188 Z" fill={color} stroke={dark} strokeWidth="3" strokeLinejoin="round" />
      <line x1="80" y1="62" x2="76" y2="96" stroke={light} strokeWidth="4" strokeLinecap="round" />
      <line x1="90" y1="62" x2="94" y2="96" stroke={light} strokeWidth="4" strokeLinecap="round" />
      <path d="M58 140 L112 140 L108 182 L62 182 Z" fill={light} stroke={dark} strokeWidth="2" />
      <line x1="85" y1="140" x2="85" y2="182" stroke={dark} strokeWidth="2" />
    </svg>
  )
}

function Hanger() {
  return (
    <svg viewBox="0 0 60 26" width="58" height="26" aria-hidden="true">
      <path d="M30 2 a5 5 0 1 1 5 5" fill="none" stroke="#78716c" strokeWidth="3" strokeLinecap="round" />
      <path d="M30 7 L30 14 L4 24 Q30 30 56 24 Z" fill="none" stroke="#57534e" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  )
}

function loadCart(): CartItem[] {
  try { const raw = localStorage.getItem('hangar-cart'); return raw ? (JSON.parse(raw) as CartItem[]) : [] } catch { return [] }
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => detectLang())
  const { t } = useDict(lang)
  const [filter, setFilter] = useState<'all' | Cat>('all')
  const [query, setQuery] = useState('')
  const [cart, setCart] = useState<CartItem[]>(loadCart)
  const [cartOpen, setCartOpen] = useState(false)
  const [selected, setSelected] = useState<Product | null>(null)
  const [selSize, setSelSize] = useState('')
  const [selColor, setSelColor] = useState(0)
  const [fly, setFly] = useState<Fly | null>(null)
  const [badgePop, setBadgePop] = useState(0)
  const [toast, setToast] = useState('')
  const [step, setStep] = useState<'cart' | 'form' | 'success'>('cart')
  const [orderNo, setOrderNo] = useState('')
  const [form, setForm] = useState({ name: '', email: '', address: '', city: '' })
  const [formErr, setFormErr] = useState('')
  const [news, setNews] = useState('')
  const [newsMsg, setNewsMsg] = useState('')
  const cartBtnRef = useRef<HTMLButtonElement>(null)
  const railRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef<{ down: boolean; startX: number; scrollLeft: number }>({ down: false, startX: 0, scrollLeft: 0 })

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    try { localStorage.setItem('hangar-lang', lang) } catch { /* ignore */ }
  }, [lang])
  useEffect(() => { try { localStorage.setItem('hangar-cart', JSON.stringify(cart)) } catch { /* ignore */ } }, [cart])
  useEffect(() => { if (!toast) return; const id = setTimeout(() => setToast(''), 2200); return () => clearTimeout(id) }, [toast])

  const count = cart.reduce((s, i) => s + i.qty, 0)
  const subtotal = cart.reduce((s, i) => s + i.qty * i.price, 0)
  const shipping = subtotal === 0 || subtotal >= 150 ? 0 : 9

  const visible = useMemo(() => PRODUCTS.filter((p) => {
    if (filter !== 'all' && p.cat !== filter) return false
    if (query.trim()) {
      const q = query.trim().toLowerCase()
      const name = t(p.nameKey).toLowerCase()
      if (!name.includes(q) && !p.id.includes(q)) return false
    }
    return true
  }), [filter, query, t])

  function openProduct(p: Product) {
    setSelected(p)
    setSelColor(0)
    const first = p.sizes.find((s) => !s.out)
    setSelSize(first ? first.label : '')
  }

  function addToCart(p: Product, size: string, colorIdx: number, fromEl: HTMLElement | null) {
    const color = p.colors[colorIdx] ?? p.colors[0]
    const item: CartItem = { id: p.id, size, colorHex: color.hex, colorName: lang === 'ar' ? color.ar : color.en, qty: 1, price: p.price }
    const doAdd = () => {
      setCart((prev) => {
        const idx = prev.findIndex((i) => i.id === item.id && i.size === item.size && i.colorHex === item.colorHex)
        if (idx >= 0) { const next = [...prev]; next[idx] = { ...next[idx], qty: next[idx].qty + 1 }; return next }
        return [...prev, item]
      })
      setBadgePop((n) => n + 1)
      setToast(t('added'))
    }
    if (fromEl && cartBtnRef.current) {
      const a = fromEl.getBoundingClientRect()
      const b = cartBtnRef.current.getBoundingClientRect()
      setFly({ x: a.left + a.width / 2 - 30, y: a.top + a.height / 2 - 40, dx: b.left + b.width / 2 - (a.left + a.width / 2 - 30), dy: b.top + b.height / 2 - (a.top + a.height / 2 - 40), color: color.hex, kind: p.cat, key: Date.now() })
      setTimeout(() => { setFly(null); doAdd() }, 660)
    } else { doAdd() }
  }

  function quickAdd(p: Product, e: React.MouseEvent<HTMLButtonElement>) {
    const first = p.sizes.find((s) => !s.out)
    if (!first) return
    addToCart(p, first.label, 0, e.currentTarget)
  }

  function placeOrder() {
    if (!form.name.trim()) { setFormErr(t('errName')); return }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) { setFormErr(t('errEmail')); return }
    if (!form.address.trim()) { setFormErr(t('errAddress')); return }
    if (!form.city.trim()) { setFormErr(t('errCity')); return }
    setFormErr('')
    setOrderNo('HNGR-' + String(Math.floor(1000 + Math.random() * 9000)))
    setStep('success')
    setCart([])
  }

  function subscribe() {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(news.trim())) { setNewsMsg(t('newsInvalid')); return }
    setNewsMsg(t('newsSuccess')); setNews('')
  }

  const scrollRail = (dir: number) => railRef.current?.scrollBy({ left: dir * 420, behavior: 'smooth' })

  return (
    <div className="min-h-screen bg-[#e8e4dc] text-neutral-800">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-neutral-900 text-stone-100 shadow-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
          <a href="#top" className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center bg-amber-500 font-display text-xl font-bold text-neutral-900">H</span>
            <span className="font-display text-2xl font-bold tracking-[0.25em]">HANGAR</span>
            <span className="hidden text-[11px] uppercase tracking-widest text-stone-400 md:block">{t('brandTag')}</span>
          </a>
          <nav className="hidden items-center gap-6 text-sm font-semibold md:flex">
            <a href="#rail" className="hover:text-amber-400">{t('navRail')}</a>
            <a href="#shop" className="hover:text-amber-400">{t('navShop')}</a>
            <a href="#about" className="hover:text-amber-400">{t('navAbout')}</a>
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} className="rounded-full border border-stone-600 px-3 py-1.5 text-sm font-bold hover:border-amber-400 hover:text-amber-400">{t('langToggle')}</button>
            <button ref={cartBtnRef} onClick={() => { setCartOpen(true); setStep('cart') }} className="relative flex items-center gap-2 rounded-full bg-amber-500 px-4 py-2 text-sm font-bold text-neutral-900 hover:bg-amber-400" aria-label={t('navCart')}>
              <ShoppingBag size={20} weight="bold" />
              <span className="hidden sm:inline">{t('navCart')}</span>
              <span key={badgePop} className={`absolute -top-2 -end-2 grid h-6 w-6 place-items-center rounded-full bg-white text-xs font-extrabold text-neutral-900 ring-2 ring-neutral-900 ${badgePop ? 'badge-pop' : ''}`}>{count}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="mx-auto max-w-7xl px-4 pb-6 pt-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.3em] text-amber-700">{t('heroKicker')}</p>
        <h1 className="mt-3 font-display text-5xl font-bold leading-none sm:text-7xl">{t('heroTitle')}<br /><span className="text-amber-600">{t('heroTitle2')}</span></h1>
        <p className="mt-4 max-w-2xl text-lg text-neutral-600">{t('heroSub')}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#rail" className="rounded-full bg-neutral-900 px-6 py-3 font-bold text-white hover:bg-neutral-700">{t('heroCtaBrowse')}</a>
          <a href="#how" className="rounded-full border-2 border-neutral-900 px-6 py-3 font-bold hover:bg-white">{t('heroCtaHow')}</a>
        </div>
        <div className="mt-8 grid grid-cols-3 gap-3">
          {[[t('heroStat1'), t('heroStat1Sub')], [t('heroStat2'), t('heroStat2Sub')], [t('heroStat3'), t('heroStat3Sub')]].map(([a, b]) => (
            <div key={a} className="rounded-2xl bg-white/70 p-4 shadow-sm">
              <p className="font-display text-lg font-bold sm:text-xl">{a}</p>
              <p className="text-xs text-neutral-500 sm:text-sm">{b}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">{t('demoNote')}</p>
      </section>

      {/* Rail */}
      <section id="rail" className="bg-neutral-900 py-10 text-stone-100">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl font-bold sm:text-4xl">{t('railTitle')}</h2>
              <p className="mt-1 text-stone-400">{t('railSub')}</p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => scrollRail(-1)} className="grid h-10 w-10 place-items-center rounded-full border border-stone-600 hover:border-amber-400 hover:text-amber-400" aria-label="Scroll left"><ArrowLeft size={20} /></button>
              <button onClick={() => scrollRail(1)} className="grid h-10 w-10 place-items-center rounded-full border border-stone-600 hover:border-amber-400 hover:text-amber-400" aria-label="Scroll right"><ArrowRight size={20} /></button>
            </div>
          </div>

          {/* Filters + search */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {([['all', t('filterAll')], ['hoodie', t('filterHoodies')], ['jacket', t('filterJackets')]] as const).map(([v, label]) => (
              <button key={v} onClick={() => setFilter(v)} className={`rounded-full px-4 py-2 text-sm font-bold ${filter === v ? 'bg-amber-500 text-neutral-900' : 'bg-stone-800 text-stone-200 hover:bg-stone-700'}`}>{label}</button>
            ))}
            <div className="relative ms-auto w-full sm:w-64">
              <MagnifyingGlass size={18} className="absolute start-3 top-1/2 -translate-y-1/2 text-stone-400" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('searchPlaceholder')} className="w-full rounded-full bg-stone-800 py-2 ps-10 pe-4 text-sm text-white placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500" />
            </div>
            <span className="text-sm text-stone-400">{visible.length} {t('showing')}</span>
          </div>

          {/* The rail bar */}
          <div className="mt-8">
            <div className="h-2 rounded-full bg-stone-600" />
            <div
              ref={railRef}
              className="rail-scroll flex gap-2 overflow-x-auto pb-2 pt-1"
              onPointerDown={(e) => { dragRef.current = { down: true, startX: e.clientX, scrollLeft: railRef.current?.scrollLeft ?? 0 } }}
              onPointerMove={(e) => { if (dragRef.current.down && railRef.current) railRef.current.scrollLeft = dragRef.current.scrollLeft - (e.clientX - dragRef.current.startX) }}
              onPointerUp={() => { dragRef.current.down = false }}
              onPointerLeave={() => { dragRef.current.down = false }}
            >
              {visible.map((p) => (
                <button key={p.id} onClick={() => openProduct(p)} className="group w-[190px] shrink-0 text-start focus:outline-none" aria-label={t('viewDetails') + ' — ' + t(p.nameKey)}>
                  <div className="garment-sway flex flex-col items-center">
                    <Hanger />
                    <div className="transition-transform group-hover:-translate-y-1"><GarmentArt color={p.colors[0].hex} kind={p.cat} /></div>
                  </div>
                  <div className="mt-1 rounded-xl bg-stone-800 p-3 text-center group-hover:bg-stone-700">
                    <p className="text-[11px] font-bold uppercase tracking-widest text-amber-400">{p.cat === 'hoodie' ? t('catHoodie') : t('catJacket')}</p>
                    <p className="font-bold text-white">{t(p.nameKey)}</p>
                    <p className="font-display text-lg font-bold text-amber-400">${p.price}</p>
                    <p className="mt-1 text-xs font-bold text-stone-300 underline">{t('viewDetails')}</p>
                  </div>
                </button>
              ))}
              {visible.length === 0 && <p className="py-10 text-stone-300">{t('noResults')}</p>}
            </div>
            <p className="mt-2 text-center text-sm text-stone-400">{t('railHint')}</p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="mx-auto max-w-7xl px-4 py-12">
        <h2 className="font-display text-3xl font-bold">{t('howTitle')}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[[t('how1Title'), t('how1Text')], [t('how2Title'), t('how2Text')], [t('how3Title'), t('how3Text')]].map(([a, b]) => (
            <div key={a} className="rounded-2xl bg-white p-5 shadow-sm"><p className="font-display text-xl font-bold">{a}</p><p className="mt-2 text-neutral-600">{b}</p></div>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section id="shop" className="mx-auto max-w-7xl px-4 pb-12">
        <h2 className="font-display text-3xl font-bold">{t('gridTitle')}</h2>
        <p className="mt-1 text-neutral-600">{t('gridSub')}</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <article key={p.id} className="overflow-hidden rounded-2xl bg-white shadow-sm">
              <button onClick={() => openProduct(p)} className="flex w-full flex-col items-center bg-[#d9d4c9] pt-4">
                <Hanger />
                <GarmentArt color={p.colors[0].hex} kind={p.cat} />
              </button>
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-amber-700">{p.cat === 'hoodie' ? t('catHoodie') : t('catJacket')}</p>
                    <h3 className="font-bold">{t(p.nameKey)}</h3>
                    <p className="text-sm text-neutral-500">{t(p.descKey)}</p>
                  </div>
                  <p className="font-display text-xl font-bold">${p.price}</p>
                </div>
                <div className="mt-3 flex gap-2">
                  <button onClick={(e) => quickAdd(p, e)} className="flex-1 rounded-full bg-neutral-900 py-2.5 text-sm font-bold text-white hover:bg-neutral-700">{t('quickAdd')}</button>
                  <button onClick={() => openProduct(p)} className="rounded-full border-2 border-neutral-900 px-4 py-2.5 text-sm font-bold hover:bg-neutral-100">{t('viewDetails')}</button>
                </div>
                <div className="mt-3 flex items-center gap-1.5">
                  {p.colors.map((c) => <span key={c.hex} className="h-5 w-5 rounded-full border border-neutral-300" style={{ background: c.hex }} title={lang === 'ar' ? c.ar : c.en} />)}
                  <span className="ms-1 flex items-center gap-1 text-xs text-neutral-500"><TShirt size={14} />{p.sizes.filter((s) => !s.out).map((s) => s.label).join(' · ')}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* About + newsletter */}
      <section id="about" className="bg-white py-12">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-bold">{t('aboutTitle')}</h2>
            <p className="mt-3 text-neutral-600">{t('aboutText')}</p>
            <p className="mt-3 text-sm text-neutral-500">{t('shippingNote')}</p>
          </div>
          <div className="rounded-2xl bg-neutral-900 p-6 text-white">
            <h3 className="font-display text-2xl font-bold">{t('newsTitle')}</h3>
            <p className="mt-1 text-sm text-stone-300">{t('newsSub')}</p>
            <div className="mt-4 flex gap-2">
              <input value={news} onChange={(e) => { setNews(e.target.value); setNewsMsg('') }} placeholder={t('newsPlaceholder')} type="email" className="min-w-0 flex-1 rounded-full bg-stone-800 px-4 py-2.5 text-sm text-white placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500" />
              <button onClick={subscribe} className="rounded-full bg-amber-500 px-5 py-2.5 text-sm font-bold text-neutral-900 hover:bg-amber-400">{t('newsButton')}</button>
            </div>
            {newsMsg && <p className="mt-2 text-sm font-bold text-amber-400">{newsMsg}</p>}
          </div>
        </div>
      </section>

      <footer className="bg-neutral-900 py-8 text-stone-300">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 text-sm">
          <p className="font-display text-xl font-bold tracking-[0.25em] text-white">HANGAR</p>
          <p>{t('footerShop')} · {t('footerShipping')} · {t('footerHelp')} · {t('footerContact')}</p>
          <p>© 2026 HANGAR — {t('footerRights')}</p>
        </div>
        <p className="mx-auto mt-4 max-w-7xl px-4 text-xs text-stone-500">{t('footerNote')}</p>
      </footer>

      {/* Detail modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-4" onClick={() => setSelected(null)}>
          <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white p-6 sm:rounded-3xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-amber-700">{selected.cat === 'hoodie' ? t('catHoodie') : t('catJacket')}</p>
                <h3 className="font-display text-3xl font-bold">{t(selected.nameKey)}</h3>
                <p className="font-display text-2xl font-bold text-amber-600">${selected.price}</p>
              </div>
              <button onClick={() => setSelected(null)} className="grid h-10 w-10 place-items-center rounded-full bg-neutral-100 hover:bg-neutral-200" aria-label={t('close')}><X size={20} /></button>
            </div>
            <div className="mt-4 flex justify-center rounded-2xl bg-[#d9d4c9] py-4">
              <div className="flex flex-col items-center"><Hanger /><GarmentArt color={selected.colors[selColor].hex} kind={selected.cat} large /></div>
            </div>
            <p className="mt-4 text-neutral-600">{t(selected.descKey)}</p>
            <div className="mt-5">
              <p className="font-bold">{t('sizeLabel')}</p>
              <div className="mt-2 flex gap-2">
                {selected.sizes.map((s) => (
                  <button key={s.label} disabled={s.out} onClick={() => setSelSize(s.label)} className={`h-11 w-11 rounded-xl border-2 font-bold ${s.out ? 'cursor-not-allowed border-neutral-200 text-neutral-300 line-through' : selSize === s.label ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-300 hover:border-neutral-900'}`}>{s.label}{s.out ? ` (${t('soldOut')})` : ''}</button>
                ))}
              </div>
            </div>
            <div className="mt-5">
              <p className="font-bold">{t('colorLabel')}: {lang === 'ar' ? selected.colors[selColor].ar : selected.colors[selColor].en}</p>
              <div className="mt-2 flex gap-2">
                {selected.colors.map((c, i) => (
                  <button key={c.hex} onClick={() => setSelColor(i)} aria-label={lang === 'ar' ? c.ar : c.en} className={`h-10 w-10 rounded-full border-4 ${i === selColor ? 'border-neutral-900' : 'border-transparent'} ring-1 ring-neutral-300`} style={{ background: c.hex }} />
                ))}
              </div>
            </div>
            <dl className="mt-5 grid grid-cols-3 gap-2 text-sm">
              <div className="rounded-xl bg-neutral-100 p-3"><dt className="font-bold">{t('fabricLabel')}</dt><dd className="text-neutral-600">{t('fabricValue')}</dd></div>
              <div className="rounded-xl bg-neutral-100 p-3"><dt className="font-bold">{t('fitLabel')}</dt><dd className="text-neutral-600">{t('fitValue')}</dd></div>
              <div className="rounded-xl bg-neutral-100 p-3"><dt className="font-bold">{t('careLabel')}</dt><dd className="text-neutral-600">{t('careValue')}</dd></div>
            </dl>
            {!selSize && <p className="mt-3 text-sm font-bold text-red-600">{t('selectSizeFirst')}</p>}
            <button
              disabled={!selSize}
              onClick={(e) => { if (selected && selSize) { addToCart(selected, selSize, selColor, e.currentTarget); setSelected(null) } }}
              className="mt-5 w-full rounded-full bg-amber-500 py-3.5 font-bold text-neutral-900 hover:bg-amber-400 disabled:cursor-not-allowed disabled:bg-neutral-200 disabled:text-neutral-400"
            >{t('addToCart')} — ${selected.price}</button>
          </div>
        </div>
      )}

      {/* Cart drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 bg-black/60" onClick={() => setCartOpen(false)}>
          <aside className="absolute inset-y-0 end-0 flex w-full max-w-md flex-col bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b p-4">
              <h3 className="font-display text-2xl font-bold">{step === 'success' ? t('orderSuccessTitle') : step === 'form' ? t('checkoutTitle') : t('cartTitle')}</h3>
              <button onClick={() => setCartOpen(false)} className="grid h-10 w-10 place-items-center rounded-full bg-neutral-100" aria-label={t('close')}><X size={20} /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              {step === 'success' ? (
                <div className="text-center">
                  <p className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-green-100 text-green-700"><Check size={32} weight="bold" /></p>
                  <p className="mt-4 font-bold">{t('orderNumber')}: {orderNo}</p>
                  <p className="mt-2 text-neutral-600">{t('orderSuccessText')}</p>
                  <button onClick={() => { setCartOpen(false); setStep('cart') }} className="mt-6 w-full rounded-full bg-neutral-900 py-3 font-bold text-white">{t('backToShop')}</button>
                </div>
              ) : step === 'form' ? (
                <div className="space-y-3">
                  {([['name', t('checkoutName'), 'text'], ['email', t('checkoutEmail'), 'email'], ['address', t('checkoutAddress'), 'text'], ['city', t('checkoutCity'), 'text']] as const).map(([k, label, type]) => (
                    <label key={k} className="block">
                      <span className="text-sm font-bold">{label}</span>
                      <input type={type} value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-amber-500" />
                    </label>
                  ))}
                  {formErr && <p className="text-sm font-bold text-red-600">{formErr}</p>}
                  <button onClick={placeOrder} className="w-full rounded-full bg-amber-500 py-3 font-bold text-neutral-900 hover:bg-amber-400">{t('placeOrder')} — ${subtotal + shipping}</button>
                  <button onClick={() => setStep('cart')} className="w-full rounded-full border-2 border-neutral-900 py-2.5 font-bold">{t('continueShopping')}</button>
                </div>
              ) : cart.length === 0 ? (
                <div className="py-10 text-center">
                  <ShoppingBag size={48} className="mx-auto text-neutral-300" />
                  <p className="mt-4 font-bold">{t('cartEmpty')}</p>
                  <p className="text-neutral-500">{t('cartEmptyHint')}</p>
                  <button onClick={() => setCartOpen(false)} className="mt-6 rounded-full bg-neutral-900 px-6 py-3 font-bold text-white">{t('cartBrowse')}</button>
                </div>
              ) : (
                <>
                  <ul className="space-y-3">
                    {cart.map((item, idx) => {
                      const p = PRODUCTS.find((x) => x.id === item.id)!
                      return (
                        <li key={idx} className="flex gap-3 rounded-2xl bg-neutral-50 p-3">
                          <div className="flex h-20 w-16 shrink-0 items-center justify-center rounded-xl bg-[#d9d4c9]"><GarmentArt color={item.colorHex} kind={p.cat} /></div>
                          <div className="min-w-0 flex-1">
                            <p className="font-bold">{t(p.nameKey)}</p>
                            <p className="text-xs text-neutral-500">{item.size} · {item.colorName}</p>
                            <p className="font-bold">${item.price}</p>
                            <div className="mt-1 flex items-center gap-2">
                              <button onClick={() => setCart(cart.map((c, i) => i === idx ? { ...c, qty: Math.max(1, c.qty - 1) } : c))} className="grid h-7 w-7 place-items-center rounded-full bg-white ring-1 ring-neutral-300" aria-label="Decrease"><Minus size={14} /></button>
                              <span className="font-bold">{item.qty}</span>
                              <button onClick={() => setCart(cart.map((c, i) => i === idx ? { ...c, qty: c.qty + 1 } : c))} className="grid h-7 w-7 place-items-center rounded-full bg-white ring-1 ring-neutral-300" aria-label="Increase"><Plus size={14} /></button>
                              <button onClick={() => setCart(cart.filter((_, i) => i !== idx))} className="ms-auto flex items-center gap-1 text-xs font-bold text-red-600"><Trash size={14} />{t('remove')}</button>
                            </div>
                          </div>
                        </li>
                      )
                    })}
                  </ul>
                  <button onClick={() => setCart([])} className="mt-3 text-sm font-bold text-neutral-500 underline">{t('clearCart')}</button>
                  <dl className="mt-4 space-y-1 border-t pt-4 text-sm">
                    <div className="flex justify-between"><dt>{t('subtotal')}</dt><dd className="font-bold">${subtotal}</dd></div>
                    <div className="flex justify-between"><dt>{t('shipping')}</dt><dd className="font-bold">{shipping === 0 ? t('shippingFree') : '$' + shipping}</dd></div>
                    <div className="flex justify-between text-base"><dt className="font-bold">{t('total')}</dt><dd className="font-bold">${subtotal + shipping}</dd></div>
                  </dl>
                  <button onClick={() => setStep('form')} className="mt-4 w-full rounded-full bg-amber-500 py-3 font-bold text-neutral-900 hover:bg-amber-400">{t('checkout')} — ${subtotal + shipping}</button>
                </>
              )}
            </div>
          </aside>
        </div>
      )}

      {/* Fly-to-cart clone */}
      {fly && (
        <div key={fly.key} className="fly-clone pointer-events-none fixed z-[60] h-20 w-16" style={{ left: fly.x, top: fly.y, ['--dx' as string]: fly.dx + 'px', ['--dy' as string]: fly.dy + 'px' }}>
          <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-xl shadow-xl" style={{ background: fly.color }}>
            <div style={{ transform: 'scale(0.38)' }}><GarmentArt color={fly.color} kind={fly.kind} /></div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && <p className="fixed bottom-5 left-1/2 z-[70] -translate-x-1/2 whitespace-nowrap rounded-full bg-neutral-900 px-5 py-2.5 font-bold text-white shadow-xl">{toast}</p>}
    </div>
  )
}
