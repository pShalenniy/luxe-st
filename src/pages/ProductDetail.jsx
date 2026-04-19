import { useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { loadProduct, selectProduct, selectProductsStatus, clearSelected } from '../store/productsSlice'
import { addToCart } from '../store/cartSlice'

export default function ProductDetail() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const product = useSelector(selectProduct)
  const status = useSelector(selectProductsStatus)

  useEffect(() => {
    dispatch(loadProduct(id))
    return () => dispatch(clearSelected())
  }, [dispatch, id])

  const handleAddToCart = () => {
    if (product) {
      dispatch(addToCart(product))
    }
  }

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-obsidian flex items-center justify-center">
        <div className="w-10 h-10 border-2 border-gold border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!product) return null

  const stars = Array.from({ length: 5 }, (_, i) => i < Math.round(product.rating?.rate ?? 0))

  return (
    <div className="min-h-screen bg-obsidian pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-3 mb-12 font-body text-xs tracking-widest uppercase text-mist">
          <Link to="/" className="hover:text-gold transition-colors">Home</Link>
          <span className="text-ash">›</span>
          <Link to="/products" className="hover:text-gold transition-colors">Shop</Link>
          <span className="text-ash">›</span>
          <span className="text-pearl line-clamp-1 max-w-xs">{product.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Image */}
          <div className="bg-charcoal border border-ash/20 flex items-center justify-center p-16 min-h-[500px]">
            <img
              src={product.image}
              alt={product.title}
              className="max-h-80 max-w-full object-contain animate-fade-in"
            />
          </div>

          {/* Info */}
          <div className="flex flex-col justify-center">
            <p className="section-label mb-4">{product.category}</p>
            <h1 className="font-display text-3xl md:text-4xl text-cream leading-tight mb-6">
              {product.title}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-8">
              <div className="flex gap-1">
                {stars.map((filled, i) => (
                  <span key={i} className={filled ? 'text-gold' : 'text-ash'}>
                    ★
                  </span>
                ))}
              </div>
              <span className="font-body text-sm text-mist">
                {product.rating?.rate} ({product.rating?.count} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="mb-8">
              <span className="font-display text-5xl text-gold">
                ${product.price.toFixed(2)}
              </span>
            </div>

            {/* Description */}
            <p className="font-body text-mist text-sm leading-relaxed mb-10 border-l-2 border-gold/40 pl-5">
              {product.description}
            </p>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleAddToCart}
                className="btn-primary flex-1 text-center"
              >
                Add to Cart
              </button>
              <Link to="/cart" className="btn-outline flex-1 text-center">
                View Cart
              </Link>
            </div>

            {/* Perks */}
            <div className="mt-10 pt-10 border-t border-ash/20 grid grid-cols-3 gap-4">
              {[
                ['✦', 'Free Returns'],
                ['✦', 'Secure Payment'],
                ['✦', 'Fast Delivery'],
              ].map(([icon, label]) => (
                <div key={label} className="text-center">
                  <span className="text-gold text-xs block mb-1">{icon}</span>
                  <span className="font-body text-[10px] tracking-widest uppercase text-mist">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
