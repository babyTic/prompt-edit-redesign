const oneTime = [
  'Access to all 50+ AI tools',
  'Credits that never expire',
  'New tools added automatically',
  'DaVinci & Premiere Pro plugins',
  'No subscription required',
  'Save 10% on your first purchase',
]
const monthly = [
  'Everything in one-time plan',
  'Lifetime 20% boost on monthly credits',
  '10% off all additional credit purchases',
  'Faster generation speeds',
  'Run multiple generations at once',
  'Full Templates Library (100K+ assets)',
]

export default function Pricing() {
  return (
    <section className="py-20 px-6 max-w-4xl mx-auto" id="pricing" data-reveal>
      <div className="text-center mb-12">
        <span className="block text-xs font-bold tracking-widest uppercase text-amber-700 mb-3">
          Pricing
        </span>
        <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-black tracking-tight"
            style={{ color: '#1a1208' }}>
          Simple, transparent pricing.
        </h2>
        <p className="mt-2 text-sm" style={{ color: '#6b5e4e' }}>
          Whether you're just starting or going all in — we have a plan.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* ONE-TIME — dark card */}
        <div className="relative rounded-3xl p-9 overflow-hidden"
             style={{ background: '#1a1208' }}>
          <div className="absolute top-0 left-0 right-0 h-0.5"
               style={{ background: 'linear-gradient(to right, #f59e0b, #fcd34d)' }} />
          <span className="absolute top-5 right-5 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-widest"
                style={{ background: 'rgba(245,158,11,0.15)', border: '1px solid rgba(245,158,11,0.3)', color: '#fcd34d' }}>
            Student Offer
          </span>
          <p className="text-xs font-semibold tracking-widest uppercase mb-2"
             style={{ color: 'rgba(255,255,255,0.4)' }}>
            One-time payment
          </p>
          <div className="font-display font-black tracking-tighter leading-none my-3"
               style={{ fontSize: '3.8rem', color: '#ffffff' }}>
            <sup style={{ fontSize: '1.4rem', opacity: 0.65, verticalAlign: 'super', fontFamily: 'Satoshi' }}>$</sup>98
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold mb-6"
               style={{ background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.25)', color: '#fcd34d' }}>
            🎁 Receive $110 in AI credits
          </div>
          <ul className="mb-7">
            {oneTime.map(f => (
              <li key={f} className="flex items-start gap-2.5 py-2.5 text-sm"
                  style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.8)' }}>
                <span className="flex-shrink-0 mt-0.5 w-4 h-4 rounded-full flex items-center justify-center text-[10px]"
                      style={{ background: 'rgba(245,158,11,0.15)', border: '1px solid rgba(245,158,11,0.3)', color: '#fcd34d' }}>
                  ✓
                </span>
                {f}
              </li>
            ))}
          </ul>
          <button
            className="w-full py-4 rounded-xl font-display font-extrabold text-base tracking-tight transition-all duration-200 hover:opacity-90 hover:-translate-y-0.5"
            style={{ background: '#f59e0b', color: '#ffffff' }}>
            Claim This Deal →
          </button>
        </div>

        {/* MONTHLY — light card */}
        <div className="rounded-3xl p-9"
             style={{ background: '#ffffff', border: '1px solid rgba(26,18,8,0.1)', boxShadow: '0 2px 12px rgba(26,18,8,0.06)' }}>
          <p className="text-xs font-semibold tracking-widest uppercase mb-2"
             style={{ color: '#a89884' }}>
            Monthly subscription
          </p>
          <div className="font-display font-black tracking-tighter leading-none my-3"
               style={{ fontSize: '3.8rem', color: '#1a1208' }}>
            <sup style={{ fontSize: '1.4rem', opacity: 0.6, verticalAlign: 'super', fontFamily: 'Satoshi' }}>$</sup>39
            <sub style={{ fontSize: '1.1rem', opacity: 0.45, fontFamily: 'Satoshi', fontWeight: 400 }}>/mo</sub>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold mb-6"
               style={{ background: '#fef3c7', border: '1px solid #fde68a', color: '#92400e' }}>
            🔁 Get $49 in credits every month
          </div>
          <ul className="mb-7">
            {monthly.map(f => (
              <li key={f} className="flex items-start gap-2.5 py-2.5 text-sm"
                  style={{ borderBottom: '1px solid rgba(26,18,8,0.06)', color: '#6b5e4e' }}>
                <span className="flex-shrink-0 mt-0.5 w-4 h-4 rounded-full flex items-center justify-center text-[10px]"
                      style={{ background: '#fef3c7', border: '1px solid #fde68a', color: '#92400e' }}>
                  ✓
                </span>
                {f}
              </li>
            ))}
          </ul>
          <button
            className="w-full py-4 rounded-xl font-display font-extrabold text-base tracking-tight transition-all duration-200 hover:opacity-85 hover:-translate-y-0.5"
            style={{ background: '#1a1208', color: '#f7f3ee' }}>
            Go Monthly →
          </button>
        </div>

      </div>
    </section>
  )
}