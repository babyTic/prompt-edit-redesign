 const words = [
  { text: 'Every',          delay: '0.05s', accent: false },
  { text: 'AI tool.',       delay: '0.17s', accent: true  },
  { text: 'One',            delay: '0.29s', accent: false },
  { text: 'place.',         delay: '0.41s', accent: true  },
  { text: 'Zero',           delay: '0.53s', accent: false },
  { text: 'subscriptions.', delay: '0.65s', accent: true  },
]

const previews = [
  { img: 'https://images.unsplash.com/photo-1614624532983-4ce03382d63d?w=400&q=80&fit=crop', tool: 'Midjourney', label: 'AI Portrait'    },
  { img: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&q=80&fit=crop', tool: 'Veo',        label: 'Cinematic Film' },
  { img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&q=80&fit=crop', tool: 'Ideogram',   label: 'AI Graphic'     },
  { img: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&q=80&fit=crop', tool: 'Heygen',     label: 'Clone Video'    },
]

const BARS = [12,20,32,24,38,28,16,40,22,36,18,42,26,34,14,38,24,30,20,36,16,28,40,22,32,18,26,38,14,24]

function Waveform() {
  return (
    <div className="flex items-center justify-center gap-[3px] h-12 my-8" style={{ opacity: 0.3 }}>
      {BARS.map((h, i) => (
        <div
          key={i}
          className="w-[3px] rounded-full origin-center"
          style={{
            height: `${h}px`,
            background: '#b45309',
            animation: `wave ${0.9 + (i % 5) * 0.18}s ease-in-out ${(i * 0.06) % 0.9}s infinite`,
          }}
        />
      ))}
    </div>
  )
}

function PreviewCard({ item }) {
  return (
    <div className="group relative rounded-2xl overflow-hidden border hover:-translate-y-1 transition-transform duration-300"
         style={{ aspectRatio: '4/3', border: '1px solid rgba(26,18,8,0.08)', boxShadow: '0 2px 8px rgba(26,18,8,0.08)' }}>
      <img src={item.img} alt={item.label}
           className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
           style={{ background: 'linear-gradient(to top, rgba(26,18,8,0.7), transparent)' }} />
      {/* Tool pill */}
      <div className="absolute top-2 right-2">
        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
              style={{ background: 'rgba(255,255,255,0.92)', color: '#1a1208' }}>
          {item.tool}
        </span>
      </div>
      {/* Label on hover */}
      <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
        <p className="text-xs font-bold" style={{ color: '#ffffff' }}>{item.label}</p>
        <p className="text-[10px]" style={{ color: 'rgba(255,255,255,0.6)' }}>Made with {item.tool}</p>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="text-center px-6 pt-24 pb-12 max-w-5xl mx-auto">

      {/* Eyebrow — sans ✦, sans effet */}
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-10"
           style={{ background: '#fef3c7', border: '1px solid #fde68a', color: '#92400e' }}>
        Exclusive Student Offer
      </div>

      {/* Titre animé — blur réduit */}
      <h1 className="font-display font-black leading-[1.05] tracking-[-0.04em] mb-6 flex flex-wrap justify-center gap-x-3"
          style={{ fontSize: 'clamp(3rem, 7vw, 5.5rem)', color: '#1a1208' }}>
        {words.map((w, i) => (
          <span key={i}
                className="word-hidden animate-word-in inline-block"
                style={{
                  animationDelay: w.delay,
                  animationFillMode: 'forwards',
                  color: w.accent ? '#b45309' : '#1a1208',
                }}>
            {w.text}
          </span>
        ))}
      </h1>

      {/* Subtitle */}
      <p className="word-hidden animate-word-in text-lg max-w-lg mx-auto mb-10 leading-relaxed"
         style={{ animationDelay: '1.1s', animationFillMode: 'forwards', color: '#6b5e4e' }}>
        Access Veo, KlingAI, Runway, Midjourney and 50+ AI tools.
        Pay only for what you use — no monthly bills, ever.
      </p>

      {/* CTA — bouton sobre, pas de float ni shimmer */}
      <div className="word-hidden animate-word-in flex flex-col items-center gap-3"
           style={{ animationDelay: '1.3s', animationFillMode: 'forwards' }}>
        <a href="#pricing">
          <button
            className="px-10 py-4 rounded-2xl font-display font-extrabold text-lg tracking-tight transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90"
            style={{
              background: '#f59e0b',
              color: '#ffffff',
              boxShadow: '0 4px 20px rgba(245,158,11,0.3)',
            }}
          >
            Get $110 in AI Credits — $98
          </button>
        </a>
        <span className="text-xs tracking-wide" style={{ color: '#a89884' }}>
          No subscription · Credits never expire · Cancel anytime
        </span>
      </div>

      {/* Trust row */}
      <div className="word-hidden animate-word-in flex flex-wrap items-center justify-center gap-6 mt-8"
           style={{ animationDelay: '1.5s', animationFillMode: 'forwards' }}>
        {['⭐⭐⭐⭐⭐ 100K+ creators', '50+ AI tools', 'Pay as you go'].map((item, i) => (
          <div key={i} className="flex items-center gap-2">
            {i > 0 && <span className="w-1 h-1 rounded-full" style={{ background: 'rgba(26,18,8,0.2)' }} />}
            <span className="text-sm" style={{ color: '#6b5e4e' }}>{item}</span>
          </div>
        ))}
      </div>

      {/* Waveform */}
      <Waveform />

      {/* AI Preview Grid */}
      <div className="word-hidden animate-word-in"
           style={{ animationDelay: '1.7s', animationFillMode: 'forwards' }}>
        <p className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: '#a89884' }}>
          See what creators make
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {previews.map((item, i) => <PreviewCard key={i} item={item} />)}
        </div>
        <p className="text-xs mt-4" style={{ color: '#a89884' }}>
          All created with tools inside PromptEdit —{' '}
          <a href="#tools" style={{ color: '#b45309', textDecoration: 'underline', textUnderlineOffset: '2px' }}>
            Browse all tools
          </a>
        </p>
      </div>

    </section>
  )
}