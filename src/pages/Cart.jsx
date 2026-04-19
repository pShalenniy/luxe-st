import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  selectCartItems,
  selectCartTotal,
  removeFromCart,
  updateQuantity,
} from '../store/cartSlice'

export default function Cart() {
  const dispatch = useDispatch()
  const items = useSelector(selectCartItems)
  const total = useSelector(selectCartTotal)

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-obsidian pt-28 pb-24 flex flex-col items-center justify-center text-center px-6">
        <span className="text-6xl text-ash mb-8">◻</span>
        <h2 className="font-display text-4xl text-cream mb-4">Your Cart is Empty</h2>
        <p className="font-body text-mist mb-10 max-w-sm">
          You haven't added anything yet. Explore our collection and find something you love.
        </p>
        <Link to="/products" className="btn-primary">
          Browse Products
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-obsidian pt-28 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="mb-12">
          <p className="section-label mb-3">Your Selection</p>
          <h1 className="page-title">Shopping Cart</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex gap-6 bg-graphite border border-ash/20 p-5 group hover:border-ash/40 transition-colors"
              >
                {/* Image */}
                <Link
                  to={`/products/${item.id}`}
                  className="flex-shrink-0 w-24 h-24 bg-charcoal flex items-center justify-center p-3"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="max-h-full max-w-full object-contain"
                  />
                </Link>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <p className="section-label mb-1">{item.category}</p>
                  <Link
                    to={`/products/${item.id}`}
                    className="font-body text-sm text-pearl hover:text-gold transition-colors line-clamp-2 leading-snug"
                  >
                    {item.title}
                  </Link>
                  <p className="font-display text-lg text-gold mt-2">
                    ${item.price.toFixed(2)}
                  </p>
                </div>

                {/* Quantity & Remove */}
                <div className="flex flex-col items-end justify-between">
                  <button
                    onClick={() => dispatch(removeFromCart(item.id))}
                    className="font-body text-[10px] tracking-widest uppercase text-ash hover:text-red-400 transition-colors"
                  >
                    Remove
                  </button>

                  <div className="flex items-center border border-ash/30">
                    <button
                      onClick={() =>
                        dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))
                      }
                      className="w-8 h-8 text-mist hover:text-gold hover:bg-smoke transition-all text-lg leading-none"
                    >
                      −
                    </button>
                    <span className="w-8 text-center font-body text-sm text-pearl">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))
                      }
                      className="w-8 h-8 text-mist hover:text-gold hover:bg-smoke transition-all text-lg leading-none"
                    >
                      +
                    </button>
                  </div>

                  <p className="font-body text-xs text-mist">
                    Subtotal:{' '}
                    <span className="text-cream">${(item.price * item.quantity).toFixed(2)}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-graphite border border-ash/20 p-8 sticky top-28">
              <h3 className="font-display text-xl text-cream mb-8">Order Summary</h3>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between font-body text-sm text-mist">
                  <span>Subtotal</span>
                  <span className="text-pearl">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-body text-sm text-mist">
                  <span>Shipping</span>
                  <span className={total >= 50 ? 'text-gold' : 'text-pearl'}>
                    {total >= 50 ? 'Free' : '$4.99'}
                  </span>
                </div>
                {total < 50 && (
                  <p className="font-body text-[11px] text-ash border border-ash/20 px-3 py-2">
                    Add ${(50 - total).toFixed(2)} more for free shipping
                  </p>
                )}
                <div className="border-t border-ash/20 pt-4 flex justify-between font-body text-sm">
                  <span className="text-mist">Total</span>
                  <span className="font-display text-xl text-gold">
                    ${(total >= 50 ? total : total + 4.99).toFixed(2)}
                  </span>
                </div>
              </div>

              <Link to="/checkout" className="btn-primary w-full block text-center mb-4">
                Proceed to Checkout
              </Link>
              <Link
                to="/products"
                className="block text-center font-body text-xs tracking-widest uppercase text-mist hover:text-gold transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
