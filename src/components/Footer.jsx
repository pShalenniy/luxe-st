import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-charcoal border-t border-ash/30 mt-24">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <h2 className="font-display text-3xl text-cream tracking-[0.15em] mb-4">LUXE</h2>
            <p className="font-body text-mist text-sm leading-relaxed max-w-xs">
              Curated collections of premium goods. Quality without compromise, 
              delivered to your door.
            </p>
          </div>

          {/* Nav */}
          <div>
            <h3 className="section-label mb-6">Navigate</h3>
            <ul className="flex flex-col gap-3">
              {[
                { to: '/', label: 'Home' },
                { to: '/products', label: 'Shop' },
                { to: '/about', label: 'About' },
                { to: '/cart', label: 'Cart' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="font-body text-sm text-mist hover:text-gold transition-colors duration-300"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h3 className="section-label mb-6">Info</h3>
            <ul className="flex flex-col gap-3">
              {['Shipping Policy', 'Returns', 'Size Guide', 'Contact Us'].map((item) => (
                <li key={item}>
                  <span className="font-body text-sm text-mist hover:text-gold transition-colors duration-300 cursor-pointer">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-ash/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body text-xs text-ash tracking-widest uppercase">
            © {new Date().getFullYear()} Luxe Store. All rights reserved.
          </p>
          <p className="font-body text-xs text-ash">
            Built with React · Redux Toolkit · Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}
