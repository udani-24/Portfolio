import { useState, useEffect, useRef } from 'react'

type Product = {
  id: string
  barcode: string
  name: string
  brand: string
  category: string
  currentPrice: number
  priceHistory: { date: string; price: number; store: string }[]
  unit: string
  image: string
}

type CartItem = {
  product: Product
  quantity: number
}

type View = 'list' | 'scanner' | 'cart' | 'tracker'

const PRODUCTS: Product[] = [
  {
    id: '1',
    barcode: '012345678901',
    name: 'Organic Whole Milk',
    brand: 'Straus Family',
    category: 'Dairy',
    currentPrice: 6.49,
    unit: 'half-gallon',
    image: 'photo-1563636619-e9143da7973b',
    priceHistory: [
      { date: '2026-09-23', price: 6.49, store: 'Whole Foods' },
      { date: '2026-08-15', price: 6.29, store: 'Whole Foods' },
      { date: '2026-07-10', price: 5.99, store: 'Trader Joe\'s' },
      { date: '2026-06-01', price: 5.79, store: 'Trader Joe\'s' },
    ],
  },
  {
    id: '2',
    barcode: '023456789012',
    name: 'Sourdough Loaf',
    brand: 'Acme Bread',
    category: 'Bakery',
    currentPrice: 8.50,
    unit: 'loaf',
    image: 'photo-1509440159596-0249088772ff',
    priceHistory: [
      { date: '2026-09-23', price: 8.50, store: 'Rainbow Grocery' },
      { date: '2026-09-01', price: 8.00, store: 'Rainbow Grocery' },
      { date: '2026-07-20', price: 7.75, store: 'Rainbow Grocery' },
      { date: '2026-05-15', price: 7.50, store: 'Bi-Rite' },
    ],
  },
  {
    id: '3',
    barcode: '034567890123',
    name: 'Hass Avocados',
    brand: 'Organic Valley',
    category: 'Produce',
    currentPrice: 1.29,
    unit: 'each',
    image: 'photo-1601039641847-7857b994d704',
    priceHistory: [
      { date: '2026-09-23', price: 1.29, store: 'Safeway' },
      { date: '2026-08-10', price: 1.49, store: 'Safeway' },
      { date: '2026-07-05', price: 0.99, store: 'Trader Joe\'s' },
      { date: '2026-06-20', price: 1.19, store: 'Whole Foods' },
    ],
  },
  {
    id: '4',
    barcode: '045678901234',
    name: 'Greek Yogurt',
    brand: 'Fage',
    category: 'Dairy',
    currentPrice: 5.99,
    unit: '32oz',
    image: 'photo-1488477181946-6428a0291777',
    priceHistory: [
      { date: '2026-09-23', price: 5.99, store: 'Costco' },
      { date: '2026-08-01', price: 6.49, store: 'Safeway' },
      { date: '2026-07-15', price: 5.79, store: 'Costco' },
      { date: '2026-06-01', price: 5.99, store: 'Whole Foods' },
    ],
  },
  {
    id: '5',
    barcode: '056789012345',
    name: 'Wild Salmon Fillet',
    brand: 'Vital Choice',
    category: 'Seafood',
    currentPrice: 18.99,
    unit: 'lb',
    image: 'photo-1519708227418-c8fd9a32b7a2',
    priceHistory: [
      { date: '2026-09-23', price: 18.99, store: 'Whole Foods' },
      { date: '2026-09-01', price: 17.49, store: 'Whole Foods' },
      { date: '2026-08-15', price: 16.99, store: 'Rainbow Grocery' },
      { date: '2026-07-01', price: 15.99, store: 'Rainbow Grocery' },
    ],
  },
  {
    id: '6',
    barcode: '067890123456',
    name: 'Lacinato Kale',
    brand: 'Local Harvest',
    category: 'Produce',
    currentPrice: 2.49,
    unit: 'bunch',
    image: 'photo-1610832958506-aa56368176cf',
    priceHistory: [
      { date: '2026-09-23', price: 2.49, store: 'Farmer\'s Market' },
      { date: '2026-09-10', price: 2.29, store: 'Farmer\'s Market' },
      { date: '2026-08-20', price: 1.99, store: 'Trader Joe\'s' },
      { date: '2026-07-15', price: 2.19, store: 'Safeway' },
    ],
  },
]

const CATEGORIES = ['All', 'Dairy', 'Bakery', 'Produce', 'Seafood']

const SCAN_SEQUENCE = ['012345678901', '034567890123', '023456789012', '045678901234']

function formatPrice(p: number) {
  return `$${p.toFixed(2)}`
}

function priceChange(history: Product['priceHistory']) {
  if (history.length < 2) return null
  const latest = history[0].price
  const prev = history[1].price
  const diff = latest - prev
  const pct = ((diff / prev) * 100).toFixed(1)
  return { diff, pct, up: diff > 0 }
}

function SparkLine({ history }: { history: Product['priceHistory'] }) {
  const prices = [...history].reverse().map(h => h.price)
  const min = Math.min(...prices)
  const max = Math.max(...prices)
  const range = max - min || 1
  const w = 80, h = 28
  const pts = prices.map((p, i) => {
    const x = (i / (prices.length - 1)) * w
    const y = h - ((p - min) / range) * h
    return `${x},${y}`
  }).join(' ')
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <polyline points={pts} fill="none" stroke="#e8822a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={w} cy={h - ((prices[prices.length - 1] - min) / range) * h} r="3" fill="#e8822a" />
    </svg>
  )
}

function ProductCard({ product, onAdd, onView }: { product: Product; onAdd: (p: Product) => void; onView: (p: Product) => void }) {
  const change = priceChange(product.priceHistory)
  return (
    <div className="flex items-center gap-3 p-3 rounded-xl border border-[var(--border)] bg-[var(--card)] hover:border-[var(--accent)] transition-colors cursor-pointer group"
      onClick={() => onView(product)}>
      <img
        src={`https://images.unsplash.com/${product.image}?w=240&h=240&fit=crop&auto=format`}
        alt={product.name}
        className="w-14 h-14 rounded-lg object-cover bg-[var(--secondary)] flex-shrink-0"
      />
      <div className="flex-1 min-w-0">
        <div className="text-xs text-[var(--muted-foreground)] font-mono uppercase tracking-wider">{product.brand}</div>
        <div className="font-semibold text-sm leading-tight truncate" style={{ fontFamily: 'Roboto Slab, serif' }}>{product.name}</div>
        <div className="text-xs text-[var(--muted-foreground)] mt-0.5">{product.unit} · {product.category}</div>
      </div>
      <div className="text-right flex-shrink-0">
        <div className="font-bold text-[var(--accent)]" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{formatPrice(product.currentPrice)}</div>
        {change && (
          <div className={`text-xs font-mono ${change.up ? 'text-red-400' : 'text-emerald-400'}`}>
            {change.up ? '▲' : '▼'} {Math.abs(Number(change.pct))}%
          </div>
        )}
      </div>
      <button
        onClick={e => { e.stopPropagation(); onAdd(product) }}
        className="w-8 h-8 rounded-lg bg-[var(--accent)] text-[var(--accent-foreground)] flex items-center justify-center font-bold text-lg hover:opacity-90 active:scale-95 transition-all flex-shrink-0"
      >+</button>
    </div>
  )
}

function ScannerView({ onAdd, onClose }: { onAdd: (p: Product) => void; onClose: () => void }) {
  const [scanning, setScanning] = useState(false)
  const [scanned, setScanned] = useState<Product | null>(null)
  const [scanIdx, setScanIdx] = useState(0)
  const [added, setAdded] = useState(false)
  const scanRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  function startScan() {
    setScanning(true)
    setScanned(null)
    setAdded(false)
    scanRef.current = setTimeout(() => {
      const barcode = SCAN_SEQUENCE[scanIdx % SCAN_SEQUENCE.length]
      const product = PRODUCTS.find(p => p.barcode === barcode)
      if (product) setScanned(product)
      setScanning(false)
      setScanIdx(i => i + 1)
    }, 2200)
  }

  useEffect(() => () => { if (scanRef.current) clearTimeout(scanRef.current) }, [])

  return (
    <div className="fixed inset-0 bg-[var(--background)] z-50 flex flex-col">
      <div className="flex items-center justify-between p-4 border-b border-[var(--border)]">
        <h2 className="text-lg font-bold" style={{ fontFamily: 'Roboto Slab, serif' }}>Barcode Scanner</h2>
        <button onClick={onClose} className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors text-2xl leading-none">×</button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center gap-6 p-6">
        {/* Camera frame */}
        <div className="relative w-72 h-52 rounded-2xl overflow-hidden border-2 border-[var(--border)] bg-[var(--secondary)]">
          {/* Simulated camera feed */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#0a1a0a] to-[#1a3020] flex items-center justify-center">
            <div className="grid grid-cols-8 grid-rows-6 gap-0.5 opacity-10">
              {Array.from({ length: 48 }).map((_, i) => (
                <div key={i} className="w-8 h-6 bg-[var(--foreground)] rounded-sm" />
              ))}
            </div>
          </div>

          {/* Scan laser line */}
          {scanning && (
            <div className="absolute inset-x-6 top-1/2 -translate-y-1/2 h-0.5 bg-[var(--accent)] animate-pulse shadow-lg"
              style={{ boxShadow: '0 0 12px 2px #e8822a' }} />
          )}

          {/* Corner brackets */}
          {['top-2 left-2 border-t-2 border-l-2', 'top-2 right-2 border-t-2 border-r-2',
            'bottom-2 left-2 border-b-2 border-l-2', 'bottom-2 right-2 border-b-2 border-r-2'].map((cls, i) => (
            <div key={i} className={`absolute w-6 h-6 border-[var(--accent)] rounded-sm ${cls}`} />
          ))}

          {scanning && (
            <div className="absolute bottom-2 left-0 right-0 text-center text-xs text-[var(--accent)] font-mono animate-pulse">
              Scanning...
            </div>
          )}
        </div>

        <button
          onClick={startScan}
          disabled={scanning}
          className="px-8 py-3 rounded-xl bg-[var(--accent)] text-[var(--accent-foreground)] font-bold text-base hover:opacity-90 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ fontFamily: 'Work Sans, sans-serif' }}
        >
          {scanning ? 'Scanning…' : 'Tap to Scan'}
        </button>

        <p className="text-xs text-[var(--muted-foreground)] text-center max-w-xs">
          Point camera at a barcode. Each tap simulates scanning a different product.
        </p>
      </div>

      {/* Scanned result */}
      {scanned && (
        <div className="p-4 border-t border-[var(--border)] bg-[var(--card)]">
          <div className="flex items-center gap-3">
            <img
              src={`https://images.unsplash.com/${scanned.image}?w=240&h=240&fit=crop&auto=format`}
              alt={scanned.name}
              className="w-14 h-14 rounded-xl object-cover bg-[var(--secondary)]"
            />
            <div className="flex-1">
              <div className="text-xs text-[var(--muted-foreground)] font-mono">{scanned.barcode}</div>
              <div className="font-bold" style={{ fontFamily: 'Roboto Slab, serif' }}>{scanned.name}</div>
              <div className="text-[var(--muted-foreground)] text-sm">{scanned.brand} · {scanned.unit}</div>
            </div>
            <div className="text-right">
              <div className="text-xl font-bold text-[var(--accent)] font-mono">{formatPrice(scanned.currentPrice)}</div>
            </div>
          </div>
          {!added ? (
            <button
              onClick={() => { onAdd(scanned); setAdded(true) }}
              className="mt-3 w-full py-2.5 rounded-xl bg-[var(--accent)] text-[var(--accent-foreground)] font-bold hover:opacity-90 transition-all"
            >Add to Cart</button>
          ) : (
            <div className="mt-3 w-full py-2.5 rounded-xl border border-emerald-500 text-emerald-400 font-bold text-center text-sm">
              ✓ Added to cart
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function PriceTrackerView({ products }: { products: Product[] }) {
  const [selected, setSelected] = useState(products[0])

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="text-xl font-bold" style={{ fontFamily: 'Roboto Slab, serif' }}>Price Tracker</h2>
        <p className="text-sm text-[var(--muted-foreground)] mt-0.5">Historical price changes across stores</p>
      </div>

      {/* Product selector */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {products.map(p => (
          <button
            key={p.id}
            onClick={() => setSelected(p)}
            className={`flex-shrink-0 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${selected.id === p.id
              ? 'bg-[var(--accent)] text-[var(--accent-foreground)]'
              : 'bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] border border-[var(--border)]'
            }`}
          >{p.name.split(' ').slice(0, 2).join(' ')}</button>
        ))}
      </div>

      {/* Selected product detail */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] overflow-hidden">
        <div className="flex items-center gap-3 p-4 border-b border-[var(--border)]">
          <img
            src={`https://images.unsplash.com/${selected.image}?w=240&h=240&fit=crop&auto=format`}
            alt={selected.name}
            className="w-12 h-12 rounded-xl object-cover bg-[var(--secondary)]"
          />
          <div className="flex-1">
            <div className="font-bold" style={{ fontFamily: 'Roboto Slab, serif' }}>{selected.name}</div>
            <div className="text-sm text-[var(--muted-foreground)]">{selected.brand}</div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-[var(--accent)] font-mono">{formatPrice(selected.currentPrice)}</div>
            {(() => {
              const ch = priceChange(selected.priceHistory)
              if (!ch) return null
              return (
                <div className={`text-xs font-mono ${ch.up ? 'text-red-400' : 'text-emerald-400'}`}>
                  {ch.up ? '▲' : '▼'} {formatPrice(Math.abs(ch.diff))} vs last
                </div>
              )
            })()}
          </div>
        </div>

        {/* Sparkline chart */}
        <div className="p-4 border-b border-[var(--border)]">
          <div className="flex items-end justify-between mb-2">
            <span className="text-xs text-[var(--muted-foreground)] uppercase font-mono tracking-wider">6-month trend</span>
            <SparkLine history={selected.priceHistory} />
          </div>
          <div className="flex justify-between text-xs font-mono text-[var(--muted-foreground)]">
            <span>Low: {formatPrice(Math.min(...selected.priceHistory.map(h => h.price)))}</span>
            <span>High: {formatPrice(Math.max(...selected.priceHistory.map(h => h.price)))}</span>
          </div>
        </div>

        {/* Price history table */}
        <div className="p-4">
          <div className="text-xs text-[var(--muted-foreground)] uppercase font-mono tracking-wider mb-3">Price History</div>
          <div className="flex flex-col gap-2">
            {selected.priceHistory.map((entry, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-1.5 h-1.5 rounded-full ${i === 0 ? 'bg-[var(--accent)]' : 'bg-[var(--border)]'}`} />
                  <div>
                    <div className="text-sm">{entry.store}</div>
                    <div className="text-xs text-[var(--muted-foreground)] font-mono">{entry.date}</div>
                  </div>
                </div>
                <div className={`font-mono font-semibold text-sm ${i === 0 ? 'text-[var(--accent)]' : 'text-[var(--foreground)]'}`}>
                  {formatPrice(entry.price)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Best price alert */}
      {(() => {
        const allPrices = selected.priceHistory
        const cheapest = allPrices.reduce((a, b) => a.price < b.price ? a : b)
        const isCurrent = cheapest.price === selected.currentPrice
        return (
          <div className={`p-3 rounded-xl border text-sm flex items-start gap-2 ${isCurrent
            ? 'border-emerald-700 bg-emerald-950/30 text-emerald-400'
            : 'border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)]'
          }`}>
            <span>{isCurrent ? '✓' : '⚡'}</span>
            <span>
              {isCurrent
                ? `Best price tracked — currently at ${cheapest.store}`
                : `Best price was ${formatPrice(cheapest.price)} at ${cheapest.store} on ${cheapest.date}`}
            </span>
          </div>
        )
      })()}
    </div>
  )
}

function CartView({ cart, onUpdate, onRemove }: {
  cart: CartItem[]
  onUpdate: (id: string, qty: number) => void
  onRemove: (id: string) => void
}) {
  const total = cart.reduce((sum, item) => sum + item.product.currentPrice * item.quantity, 0)

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
        <div className="text-5xl opacity-30">🛒</div>
        <div className="text-[var(--muted-foreground)]">Your cart is empty</div>
        <div className="text-sm text-[var(--muted-foreground)]">Scan a barcode or browse products to add items</div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-baseline justify-between">
        <h2 className="text-xl font-bold" style={{ fontFamily: 'Roboto Slab, serif' }}>Cart</h2>
        <span className="text-sm text-[var(--muted-foreground)]">{cart.length} item{cart.length !== 1 ? 's' : ''}</span>
      </div>

      <div className="flex flex-col gap-2">
        {cart.map(item => (
          <div key={item.product.id} className="flex items-center gap-3 p-3 rounded-xl border border-[var(--border)] bg-[var(--card)]">
            <img
              src={`https://images.unsplash.com/${item.product.image}?w=240&h=240&fit=crop&auto=format`}
              alt={item.product.name}
              className="w-12 h-12 rounded-lg object-cover bg-[var(--secondary)] flex-shrink-0"
            />
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-sm truncate" style={{ fontFamily: 'Roboto Slab, serif' }}>{item.product.name}</div>
              <div className="text-xs text-[var(--muted-foreground)]">{formatPrice(item.product.currentPrice)} / {item.product.unit}</div>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <button onClick={() => item.quantity === 1 ? onRemove(item.product.id) : onUpdate(item.product.id, item.quantity - 1)}
                className="w-7 h-7 rounded-lg bg-[var(--secondary)] text-[var(--foreground)] flex items-center justify-center text-lg leading-none hover:bg-[var(--border)] transition-colors">
                {item.quantity === 1 ? '×' : '−'}
              </button>
              <span className="w-5 text-center font-mono font-semibold text-sm">{item.quantity}</span>
              <button onClick={() => onUpdate(item.product.id, item.quantity + 1)}
                className="w-7 h-7 rounded-lg bg-[var(--secondary)] text-[var(--foreground)] flex items-center justify-center text-lg leading-none hover:bg-[var(--border)] transition-colors">+</button>
            </div>
            <div className="w-16 text-right font-mono font-bold text-sm text-[var(--accent)] flex-shrink-0">
              {formatPrice(item.product.currentPrice * item.quantity)}
            </div>
          </div>
        ))}
      </div>

      {/* Totals */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4 flex flex-col gap-2">
        {cart.map(item => (
          <div key={item.product.id} className="flex justify-between text-sm text-[var(--muted-foreground)]">
            <span>{item.product.name.split(' ').slice(0, 2).join(' ')} × {item.quantity}</span>
            <span className="font-mono">{formatPrice(item.product.currentPrice * item.quantity)}</span>
          </div>
        ))}
        <div className="border-t border-[var(--border)] my-1" />
        <div className="flex justify-between font-bold text-lg">
          <span style={{ fontFamily: 'Roboto Slab, serif' }}>Total</span>
          <span className="font-mono text-[var(--accent)]">{formatPrice(total)}</span>
        </div>
      </div>

      <button className="w-full py-3.5 rounded-xl bg-[var(--accent)] text-[var(--accent-foreground)] font-bold text-base hover:opacity-90 active:scale-[0.99] transition-all"
        style={{ fontFamily: 'Work Sans, sans-serif' }}>
        Checkout · {formatPrice(total)}
      </button>
    </div>
  )
}

export default function App() {
  const [view, setView] = useState<View>('list')
  const [activeCategory, setActiveCategory] = useState('All')
  const [cart, setCart] = useState<CartItem[]>([])
  const [showScanner, setShowScanner] = useState(false)
  const [detailProduct, setDetailProduct] = useState<Product | null>(null)

  function addToCart(product: Product) {
    setCart(prev => {
      const existing = prev.find(i => i.product.id === product.id)
      if (existing) return prev.map(i => i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i)
      return [...prev, { product, quantity: 1 }]
    })
  }

  function updateQty(id: string, qty: number) {
    setCart(prev => prev.map(i => i.product.id === id ? { ...i, quantity: qty } : i))
  }

  function removeFromCart(id: string) {
    setCart(prev => prev.filter(i => i.product.id !== id))
  }

  const filtered = activeCategory === 'All' ? PRODUCTS : PRODUCTS.filter(p => p.category === activeCategory)
  const cartCount = cart.reduce((s, i) => s + i.quantity, 0)

  return (
    <div className="min-h-full bg-[var(--background)] flex flex-col max-w-md mx-auto">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[var(--background)] border-b border-[var(--border)] px-4 py-3">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold leading-tight" style={{ fontFamily: 'Roboto Slab, serif' }}>
              FreshCart
            </h1>
            <div className="text-xs text-[var(--muted-foreground)] font-mono">smart grocery</div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowScanner(true)}
              className="px-3 py-2 rounded-xl bg-[var(--secondary)] text-[var(--foreground)] text-sm font-medium hover:bg-[var(--border)] transition-colors flex items-center gap-1.5"
            >
              <span>⬛</span>
              <span>Scan</span>
            </button>
          </div>
        </div>
      </header>

      {/* Nav tabs */}
      <div className="flex border-b border-[var(--border)] px-4 bg-[var(--background)]">
        {([['list', 'Browse'], ['tracker', 'Prices'], ['cart', 'Cart']] as [View, string][]).map(([v, label]) => (
          <button
            key={v}
            onClick={() => setView(v)}
            className={`relative flex-1 py-3 text-sm font-medium transition-colors ${view === v
              ? 'text-[var(--foreground)]'
              : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
            }`}
          >
            {label}
            {v === 'cart' && cartCount > 0 && (
              <span className="ml-1.5 inline-flex items-center justify-center w-4 h-4 rounded-full bg-[var(--accent)] text-[var(--accent-foreground)] text-[10px] font-bold leading-none">
                {cartCount}
              </span>
            )}
            {view === v && (
              <div className="absolute bottom-0 left-1/4 right-1/4 h-0.5 bg-[var(--accent)] rounded-full" />
            )}
          </button>
        ))}
      </div>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto p-4">
        {view === 'list' && (
          <div className="flex flex-col gap-4">
            {/* Category filter */}
            <div className="flex gap-2 overflow-x-auto pb-1">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`flex-shrink-0 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${activeCategory === cat
                    ? 'bg-[var(--accent)] text-[var(--accent-foreground)]'
                    : 'bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] border border-[var(--border)]'
                  }`}
                >{cat}</button>
              ))}
            </div>

            {/* Product list */}
            <div className="flex flex-col gap-2">
              {filtered.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAdd={addToCart}
                  onView={setDetailProduct}
                />
              ))}
            </div>
          </div>
        )}

        {view === 'tracker' && <PriceTrackerView products={PRODUCTS} />}
        {view === 'cart' && <CartView cart={cart} onUpdate={updateQty} onRemove={removeFromCart} />}
      </main>

      {/* Scanner overlay */}
      {showScanner && <ScannerView onAdd={addToCart} onClose={() => setShowScanner(false)} />}

      {/* Product detail sheet */}
      {detailProduct && (
        <div className="fixed inset-0 z-50 flex items-end">
          <div className="absolute inset-0 bg-black/60" onClick={() => setDetailProduct(null)} />
          <div className="relative w-full max-w-md mx-auto bg-[var(--card)] border-t border-[var(--border)] rounded-t-3xl p-5 flex flex-col gap-4">
            <div className="w-10 h-1 bg-[var(--border)] rounded-full mx-auto" />
            <div className="flex items-start gap-4">
              <img
                src={`https://images.unsplash.com/${detailProduct.image}?w=120&h=120&fit=crop&auto=format`}
                alt={detailProduct.name}
                className="w-20 h-20 rounded-2xl object-cover bg-[var(--secondary)]"
              />
              <div className="flex-1">
                <div className="text-xs font-mono text-[var(--muted-foreground)] uppercase tracking-wider">{detailProduct.brand}</div>
                <h3 className="text-lg font-bold mt-0.5" style={{ fontFamily: 'Roboto Slab, serif' }}>{detailProduct.name}</h3>
                <div className="text-sm text-[var(--muted-foreground)]">{detailProduct.category} · {detailProduct.unit}</div>
                <div className="font-mono text-xs text-[var(--muted-foreground)] mt-1">{detailProduct.barcode}</div>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-[var(--secondary)]">
              <div>
                <div className="text-xs text-[var(--muted-foreground)]">Current Price</div>
                <div className="text-2xl font-bold text-[var(--accent)] font-mono">{formatPrice(detailProduct.currentPrice)}</div>
              </div>
              <SparkLine history={detailProduct.priceHistory} />
            </div>

            <div className="flex flex-col gap-1.5">
              {detailProduct.priceHistory.slice(0, 3).map((h, i) => (
                <div key={i} className="flex justify-between text-sm">
                  <span className="text-[var(--muted-foreground)]">{h.store} · <span className="font-mono text-xs">{h.date}</span></span>
                  <span className={`font-mono font-semibold ${i === 0 ? 'text-[var(--accent)]' : ''}`}>{formatPrice(h.price)}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => { addToCart(detailProduct); setDetailProduct(null) }}
              className="w-full py-3.5 rounded-xl bg-[var(--accent)] text-[var(--accent-foreground)] font-bold hover:opacity-90 active:scale-[0.99] transition-all"
            >Add to Cart · {formatPrice(detailProduct.currentPrice)}</button>
          </div>
        </div>
      )}
    </div>
  )
}
