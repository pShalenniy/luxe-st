import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { selectCartItems, selectCartTotal, clearCart } from '../store/cartSlice'

const STEPS = ['Details', 'Shipping', 'Payment', 'Confirm']

const INPUT_CLS =
  'w-full bg-graphite border border-ash/30 text-pearl placeholder-ash font-body text-sm px-4 py-3 outline-none focus:border-gold/60 transition-colors'
const LABEL_CLS = 'block font-body text-xs tracking-widest uppercase text-mist mb-2'

export default function Checkout() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const items = useSelector(selectCartItems)
  const total = useSelector(selectCartTotal)
  const shipping = total >= 50 ? 0 : 4.99
  const grandTotal = total + shipping

  const [step, setStep] = useState(0)
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '',
    address: '', city: '', zip: '', country: '',
    cardName: '', cardNumber: '', expiry: '', cvv: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const handleNext = () => {
    if (step < STEPS.length - 1) setStep((s) => s + 1)
  }
  const handleBack = () => setStep((s) => s - 1)

  const handlePlaceOrder = () => {
    dispatch(clearCart())
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-obsidian pt-28 pb-24 flex flex-col items-center justify-center text-center px-6">
        <span className="text-5xl text-gold mb-8">✦</span>
        <h2 className="font-display text-4xl text-cream mb-4">Order Confirmed</h2>
        <p className="font-body text-mist mb-2 max-w-sm">
          Thank you, {form.firstName}. Your order has been placed and will be on its way soon.
        </p>
        <p className="font-body text-sm text-ash mb-10">
          A confirmation has been sent to <span className="text-pearl">{form.email}</span>
        </p>
        <button
          onClick={() => navigate('/')}
          className="btn-primary"
        >
          Back to Home
        </button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-obsidian pt-28 pb-24">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="mb-12">
          <p className="section-label mb-3">Almost There</p>
          <h1 className="page-title">Checkout</h1>
        </div>

        {/* Stepper */}
        <div className="flex items-center mb-12">
          {STEPS.map((label, i) => (
            <div key={label} className="flex items-center flex-1 last:flex-none">
              <div className="flex flex-col items-center">
                <div
                  className={`w-8 h-8 flex items-center justify-center text-xs font-body font-medium transition-all duration-300 ${
                    i <= step
                      ? 'bg-gold text-obsidian'
                      : 'bg-graphite border border-ash/30 text-ash'
                  }`}
                >
                  {i < step ? '✓' : i + 1}
                </div>
                <span
                  className={`mt-2 font-body text-[10px] tracking-widest uppercase ${
                    i === step ? 'text-gold' : 'text-ash'
                  }`}
                >
                  {label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div
                  className={`flex-1 h-px mx-3 mb-5 transition-all duration-500 ${
                    i < step ? 'bg-gold' : 'bg-ash/30'
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Form */}
          <div className="lg:col-span-2">
            <div className="bg-graphite border border-ash/20 p-8">
              {/* Step 0: Details */}
              {step === 0 && (
                <div className="animate-fade-in">
                  <h3 className="font-display text-xl text-cream mb-8">Personal Details</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className={LABEL_CLS}>First Name</label>
                      <input className={INPUT_CLS} value={form.firstName} onChange={set('firstName')} placeholder="John" />
                    </div>
                    <div>
                      <label className={LABEL_CLS}>Last Name</label>
                      <input className={INPUT_CLS} value={form.lastName} onChange={set('lastName')} placeholder="Doe" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className={LABEL_CLS}>Email Address</label>
                      <input className={INPUT_CLS} type="email" value={form.email} onChange={set('email')} placeholder="john@example.com" />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 1: Shipping */}
              {step === 1 && (
                <div className="animate-fade-in">
                  <h3 className="font-display text-xl text-cream mb-8">Shipping Address</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="sm:col-span-2">
                      <label className={LABEL_CLS}>Street Address</label>
                      <input className={INPUT_CLS} value={form.address} onChange={set('address')} placeholder="123 Main Street" />
                    </div>
                    <div>
                      <label className={LABEL_CLS}>City</label>
                      <input className={INPUT_CLS} value={form.city} onChange={set('city')} placeholder="New York" />
                    </div>
                    <div>
                      <label className={LABEL_CLS}>ZIP Code</label>
                      <input className={INPUT_CLS} value={form.zip} onChange={set('zip')} placeholder="10001" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className={LABEL_CLS}>Country</label>
                      <input className={INPUT_CLS} value={form.country} onChange={set('country')} placeholder="United States" />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Payment */}
              {step === 2 && (
                <div className="animate-fade-in">
                  <h3 className="font-display text-xl text-cream mb-8">Payment Details</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="sm:col-span-2">
                      <label className={LABEL_CLS}>Cardholder Name</label>
                      <input className={INPUT_CLS} value={form.cardName} onChange={set('cardName')} placeholder="John Doe" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className={LABEL_CLS}>Card Number</label>
                      <input className={INPUT_CLS} value={form.cardNumber} onChange={set('cardNumber')} placeholder="•••• •••• •••• ••••" maxLength={19} />
                    </div>
                    <div>
                      <label className={LABEL_CLS}>Expiry Date</label>
                      <input className={INPUT_CLS} value={form.expiry} onChange={set('expiry')} placeholder="MM / YY" maxLength={7} />
                    </div>
                    <div>
                      <label className={LABEL_CLS}>CVV</label>
                      <input className={INPUT_CLS} value={form.cvv} onChange={set('cvv')} placeholder="•••" maxLength={4} type="password" />
                    </div>
                  </div>
                  <p className="font-body text-[11px] text-ash mt-4 flex items-center gap-2">
                    <span className="text-gold">✦</span> Your payment details are encrypted and secure.
                  </p>
                </div>
              )}

              {/* Step 3: Confirm */}
              {step === 3 && (
                <div className="animate-fade-in">
                  <h3 className="font-display text-xl text-cream mb-8">Review Your Order</h3>
                  <div className="space-y-4 mb-8">
                    {items.map((item) => (
                      <div key={item.id} className="flex items-center gap-4 border-b border-ash/10 pb-4">
                        <div className="w-14 h-14 bg-charcoal flex items-center justify-center p-2 flex-shrink-0">
                          <img src={item.image} alt={item.title} className="max-h-full object-contain" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-body text-sm text-pearl line-clamp-1">{item.title}</p>
                          <p className="font-body text-xs text-mist">Qty: {item.quantity}</p>
                        </div>
                        <span className="font-display text-base text-gold">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="bg-charcoal/50 border border-ash/10 p-5 space-y-2">
                    <div className="flex justify-between font-body text-xs text-mist uppercase tracking-widest">
                      <span>Ship to</span>
                      <span className="text-pearl normal-case tracking-normal">{form.address}, {form.city}</span>
                    </div>
                    <div className="flex justify-between font-body text-xs text-mist uppercase tracking-widest">
                      <span>Contact</span>
                      <span className="text-pearl normal-case tracking-normal">{form.email}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation buttons */}
              <div className="flex justify-between mt-10 pt-8 border-t border-ash/20">
                {step > 0 ? (
                  <button onClick={handleBack} className="btn-outline">
                    Back
                  </button>
                ) : (
                  <div />
                )}
                {step < STEPS.length - 1 ? (
                  <button onClick={handleNext} className="btn-primary">
                    Continue
                  </button>
                ) : (
                  <button onClick={handlePlaceOrder} className="btn-primary">
                    Place Order
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Summary sidebar */}
          <div className="bg-graphite border border-ash/20 p-8 h-fit sticky top-28">
            <h3 className="font-display text-lg text-cream mb-6">Summary</h3>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between font-body text-sm text-mist">
                <span>Items ({items.length})</span>
                <span className="text-pearl">${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-body text-sm text-mist">
                <span>Shipping</span>
                <span className={shipping === 0 ? 'text-gold' : 'text-pearl'}>
                  {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="border-t border-ash/20 pt-3 flex justify-between">
                <span className="font-body text-sm text-mist">Total</span>
                <span className="font-display text-xl text-gold">${grandTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
