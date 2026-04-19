import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { loadProducts, selectAllProducts, selectProductsStatus } from '../store/productsSlice'
import ProductCard from '../components/ProductCard'

const CATEGORIES = [
  { label: "Men's Fashion", icon: '◈', bg: 'from-graphite to-smoke' },
  { label: "Women's Fashion", icon: '◇', bg: 'from-smoke to-graphite' },
  { label: 'Jewellery', icon: '◆', bg: 'from-graphite to-smoke' },
  { label: 'Electronics', icon: '◉', bg: 'from-smoke to-graphite' },
]

export default function Home() {
  const dispatch = useDispatch()
  const products = useSelector(selectAllProducts)
  const status = useSelector(selectProductsStatus)

  useEffect(() => {
    if (products.length === 0) dispatch(loadProducts())
  }, [dispatch, products.length])

  const featured = products.slice(0, 4)

  return (
    <div className="bg-obsidian">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background grid */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              'linear-gradient(rgba(201,168,76,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.3) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        {/* Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gold/5 blur-[120px]" />

        <div className="relative max-w-7xl mx-auto px-6 py-32 md:py-0">
          <div className="max-w-2xl">
            <p className="section-label mb-8 animate-fade-up">New Collection 2024</p>
            <h1 className="font-display text-6xl md:text-8xl text-cream leading-none mb-8 animate-fade-up animation-delay-100">
              Refined
              <span className="block italic text-gold">Elegance</span>
            </h1>
            <p className="font-body text-mist text-lg leading-relaxed mb-12 max-w-md animate-fade-up animation-delay-200">
              Discover curated selections of premium goods crafted for those who 
              value quality in every detail.
            </p>
            <div className="flex items-center gap-6 animate-fade-up animation-delay-300">
              <Link to="/products" className="btn-primary">
                Shop Now
              </Link>
              <Link to="/about" className="btn-outline">
                Our Story
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in animation-delay-500">
          <span className="font-body text-[10px] tracking-[0.3em] uppercase text-mist">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-gold to-transparent" />
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="flex items-center justify-between mb-12">
          <div>
            <p className="section-label mb-3">Browse By</p>
            <h2 className="page-title">Categories</h2>
          </div>
          <Link to="/products" className="hidden md:block btn-outline">
            View All
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {CATEGORIES.map(({ label, icon, bg }) => (
            <Link
              key={label}
              to={`/products?category=${encodeURIComponent(label.toLowerCase())}`}
              className={`group relative bg-gradient-to-br ${bg} border border-ash/20 hover:border-gold/40 p-8 transition-all duration-500 hover:-translate-y-1`}
            >
              <span className="block text-3xl text-gold/60 group-hover:text-gold mb-4 transition-colors">
                {icon}
              </span>
              <span className="font-body text-xs tracking-[0.15em] uppercase text-pearl group-hover:text-cream transition-colors">
                {label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-6 py-24 border-t border-ash/20">
        <div className="flex items-center justify-between mb-12">
          <div>
            <p className="section-label mb-3">Handpicked</p>
            <h2 className="page-title">Featured Items</h2>
          </div>
          <Link to="/products" className="hidden md:block btn-outline">
            See All
          </Link>
        </div>

        {status === 'loading' && (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {status === 'succeeded' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Banner CTA */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="relative bg-graphite border border-ash/30 p-16 text-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-gold/5 via-transparent to-gold/5" />
          <div className="relative">
            <p className="section-label mb-6">Limited Time</p>
            <h2 className="font-display text-4xl md:text-5xl text-cream mb-6">
              Free Shipping on Orders Over{' '}
              <span className="text-gold">$50</span>
            </h2>
            <p className="font-body text-mist mb-10 max-w-md mx-auto">
              Enjoy complimentary delivery on all qualifying orders. No code required.
            </p>
            <Link to="/products" className="btn-primary">
              Start Shopping
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
