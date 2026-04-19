import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  loadProducts,
  loadByCategory,
  selectAllProducts,
  selectProductsStatus,
  setCategory,
  selectActiveCategory,
} from '../store/productsSlice'
import { fetchCategories } from '../api/productsApi'
import ProductCard from '../components/ProductCard'

const SORT_OPTIONS = [
  { label: 'Default', value: 'default' },
  { label: 'Price: Low → High', value: 'price-asc' },
  { label: 'Price: High → Low', value: 'price-desc' },
  { label: 'Top Rated', value: 'rating' },
]

export default function Products() {
  const dispatch = useDispatch()
  const products = useSelector(selectAllProducts)
  const status = useSelector(selectProductsStatus)
  const activeCategory = useSelector(selectActiveCategory)

  const [categories, setCategories] = useState(['all'])
  const [sort, setSort] = useState('default')
  const [search, setSearch] = useState('')

  useEffect(() => {
    fetchCategories().then((cats) => setCategories(['all', ...cats]))
  }, [])

  useEffect(() => {
    if (activeCategory === 'all') {
      dispatch(loadProducts())
    } else {
      dispatch(loadByCategory(activeCategory))
    }
  }, [dispatch, activeCategory])

  const handleCategory = (cat) => {
    dispatch(setCategory(cat))
  }

  const sortedProducts = [...products]
    .filter((p) => p.title.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price
      if (sort === 'price-desc') return b.price - a.price
      if (sort === 'rating') return (b.rating?.rate ?? 0) - (a.rating?.rate ?? 0)
      return 0
    })

  return (
    <div className="min-h-screen bg-obsidian pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-12">
          <p className="section-label mb-3">Discover</p>
          <h1 className="page-title">All Products</h1>
          <p className="font-body text-mist mt-3">
            {sortedProducts.length} item{sortedProducts.length !== 1 ? 's' : ''} available
          </p>
        </div>

        {/* Filters row */}
        <div className="flex flex-col lg:flex-row gap-6 mb-12 border-b border-ash/20 pb-8">
          {/* Search */}
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-graphite border border-ash/30 text-pearl placeholder-ash font-body text-sm px-5 py-3 outline-none focus:border-gold/60 transition-colors w-full lg:w-72"
          />

          {/* Category pills */}
          <div className="flex flex-wrap gap-2 flex-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategory(cat)}
                className={`font-body text-[10px] tracking-[0.2em] uppercase px-5 py-2 border transition-all duration-300 ${
                  activeCategory === cat
                    ? 'border-gold bg-gold text-obsidian'
                    : 'border-ash/30 text-mist hover:border-gold/40 hover:text-pearl'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="bg-graphite border border-ash/30 text-pearl font-body text-sm px-5 py-3 outline-none focus:border-gold/60 cursor-pointer"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        {/* Grid */}
        {status === 'loading' && (
          <div className="flex justify-center py-32">
            <div className="w-10 h-10 border-2 border-gold border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {status === 'failed' && (
          <div className="text-center py-32">
            <p className="font-body text-mist">Failed to load products. Please try again.</p>
          </div>
        )}

        {status === 'succeeded' && sortedProducts.length === 0 && (
          <div className="text-center py-32">
            <p className="font-display text-2xl text-pearl mb-3">No results found</p>
            <p className="font-body text-mist text-sm">Try a different search or category.</p>
          </div>
        )}

        {status === 'succeeded' && sortedProducts.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
