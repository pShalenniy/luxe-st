import { Link } from 'react-router-dom'

const VALUES = [
  {
    icon: '◆',
    title: 'Uncompromising Quality',
    desc: 'Every product in our collection is selected against strict criteria. We only offer what we would proudly own ourselves.',
  },
  {
    icon: '◇',
    title: 'Timeless Design',
    desc: 'We curate pieces that transcend trends — goods built to be used, appreciated, and passed on.',
  },
  {
    icon: '◈',
    title: 'Honest Pricing',
    desc: 'No inflated markups or hidden costs. You pay for quality, not for a logo.',
  },
  {
    icon: '◉',
    title: 'Sustainable Sourcing',
    desc: 'We partner with makers who care about the environment as much as we do.',
  },
]

const TEAM = [
  { name: 'Élise Fontaine', role: 'Founder & Creative Director', initials: 'ÉF' },
  { name: 'Marco Ricci', role: 'Head of Curation', initials: 'MR' },
  { name: 'Aiko Tanaka', role: 'Brand & Experience', initials: 'AT' },
]

const STATS = [
  { value: '12K+', label: 'Happy Customers' },
  { value: '400+', label: 'Curated Products' },
  { value: '30+', label: 'Brand Partners' },
  { value: '99%', label: 'Satisfaction Rate' },
]

export default function About() {
  return (
    <div className="min-h-screen bg-obsidian pt-28 pb-24">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 pb-24 border-b border-ash/20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="section-label mb-6">Our Story</p>
            <h1 className="font-display text-5xl md:text-6xl text-cream leading-none mb-8">
              Born from a <span className="italic text-gold">love</span> of fine things.
            </h1>
            <p className="font-body text-mist leading-relaxed mb-6">
              Luxe was founded in 2018 with a single conviction: that everyday objects should be 
              beautiful, durable, and worth owning for a lifetime. We were tired of disposable 
              culture and fast fashion. So we built the store we always wanted to shop at.
            </p>
            <p className="font-body text-mist leading-relaxed mb-10">
              From our base in Paris, we travel the world sourcing products from independent 
              makers and established craftspeople alike — united by an obsession with quality.
            </p>
            <Link to="/products" className="btn-primary">
              Shop the Collection
            </Link>
          </div>

          {/* Visual block */}
          <div className="relative">
            <div className="bg-graphite border border-ash/20 p-12 aspect-square flex items-center justify-center">
              <div className="text-center">
                <div className="font-display text-[8rem] text-gold/10 leading-none select-none">L</div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <p className="font-display text-4xl text-cream italic mb-2">Est. 2018</p>
                    <p className="section-label">Paris, France</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Decorative corner */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border border-gold/30" />
            <div className="absolute -top-4 -left-4 w-16 h-16 border border-gold/20" />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-6 py-24 border-b border-ash/20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="font-display text-5xl text-gold mb-2">{value}</p>
              <p className="section-label">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="max-w-7xl mx-auto px-6 py-24 border-b border-ash/20">
        <div className="mb-16">
          <p className="section-label mb-4">What We Stand For</p>
          <h2 className="page-title max-w-md">Our Values</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {VALUES.map(({ icon, title, desc }) => (
            <div
              key={title}
              className="bg-graphite border border-ash/20 hover:border-gold/30 p-8 transition-all duration-300 group"
            >
              <span className="text-2xl text-gold/50 group-hover:text-gold transition-colors block mb-6">
                {icon}
              </span>
              <h3 className="font-display text-xl text-cream mb-4">{title}</h3>
              <p className="font-body text-sm text-mist leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="max-w-7xl mx-auto px-6 py-24 border-b border-ash/20">
        <div className="mb-16">
          <p className="section-label mb-4">The People</p>
          <h2 className="page-title">Meet the Team</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TEAM.map(({ name, role, initials }) => (
            <div
              key={name}
              className="bg-graphite border border-ash/20 p-8 text-center hover:border-gold/30 transition-all duration-300"
            >
              {/* Avatar placeholder */}
              <div className="w-20 h-20 rounded-full bg-smoke border border-ash/30 flex items-center justify-center mx-auto mb-6">
                <span className="font-display text-xl text-gold">{initials}</span>
              </div>
              <h3 className="font-display text-lg text-cream mb-2">{name}</h3>
              <p className="font-body text-xs tracking-widest uppercase text-mist">{role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 pt-24">
        <div className="bg-graphite border border-ash/20 p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-transparent" />
          <div className="relative">
            <p className="section-label mb-6">Ready to Explore?</p>
            <h2 className="font-display text-4xl text-cream mb-8">
              Find your next favourite thing.
            </h2>
            <Link to="/products" className="btn-primary">
              Shop Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
