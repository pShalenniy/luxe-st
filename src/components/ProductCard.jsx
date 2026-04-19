import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addToCart } from '../store/cartSlice'

export default function ProductCard({ product }) {
  const dispatch = useDispatch()

  const handleAddToCart = (e) => {
    e.preventDefault()
    dispatch(addToCart(product))
  }

  return (
    <Link
      to={`/products/${product.id}`}
      className="group block bg-graphite border border-ash/20 hover:border-gold/40 transition-all duration-500 overflow-hidden"
    >
      {/* Image */}
      <div className="relative bg-charcoal h-64 overflow-hidden flex items-center justify-center p-8">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-full max-w-full object-contain transition-transform duration-700 group-hover:scale-105 mix-blend-luminosity group-hover:mix-blend-normal"
        />
        {/* Rating badge */}
        <div className="absolute top-3 right-3 bg-obsidian/80 backdrop-blur-sm px-2 py-1 flex items-center gap-1">
          <span className="text-gold text-xs">★</span>
          <span className="font-body text-xs text-pearl">{product.rating?.rate ?? '—'}</span>
        </div>
      </div>

      {/* Info */}
      <div className="p-5">
        <p className="section-label mb-2">{product.category}</p>
        <h3 className="font-body text-sm text-pearl leading-snug line-clamp-2 mb-4 group-hover:text-cream transition-colors duration-300">
          {product.title}
        </h3>

        <div className="flex items-center justify-between">
          <span className="font-display text-xl text-gold">${product.price.toFixed(2)}</span>
          <button
            onClick={handleAddToCart}
            className="font-body text-[10px] tracking-[0.2em] uppercase text-obsidian bg-gold px-4 py-2 hover:bg-gold-light transition-colors duration-300"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </Link>
  )
}
