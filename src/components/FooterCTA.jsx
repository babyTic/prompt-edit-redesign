export default function FooterCTA() {
  return (
    <section data-reveal style={{ background: '#1a1208' }}>
      <div className="py-24 px-6 text-center max-w-3xl mx-auto">

        {/* Eyebrow sobre */}
        <p className="text-xs font-semibold tracking-widest uppercase mb-4"
           style={{ color: 'rgba(245,158,11,0.6)' }}>
          Join 100,000+ creators
        </p>

        {/* Headline */}
        <h2 className="font-display font-black tracking-tight mb-3"
            style={{ fontSize: 'clamp(2rem,4vw,3.2rem)', color: '#f7f3ee' }}>
          Ready to create with AI?
        </h2>

        {/* Subtitle */}
        <p className="mb-10 text-sm" style={{ color: 'rgba(247,243,238,0.45)' }}>
          Get every AI tool you need. Pay only for what you use.
        </p>

        {/* CTA — sobre, pas de float ni shimmer */}
        <a href="#pricing">
          <button
            className="px-12 py-4 rounded-2xl font-display font-extrabold text-lg tracking-tight transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90"
            style={{
              background: '#f59e0b',
              color: '#ffffff',
              boxShadow: '0 4px 24px rgba(245,158,11,0.35)',
            }}
          >
            Get $110 in AI Credits — $98
          </button>
        </a>

        {/* Footer links */}
        <div className="flex flex-wrap justify-center gap-8 mt-14 pt-8"
             style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          {[
            ['Tutorials',          'https://www.contentcreator.com/blog'],
            ['PromptEdit',         'https://promptedit.com'],
            ['ContentCreator.com', 'https://www.contentcreator.com'],
          ].map(([label, href]) => (
            <a key={label} href={href}
               className="text-sm transition-colors duration-200"
               style={{ color: 'rgba(247,243,238,0.3)' }}
               onMouseEnter={e => e.currentTarget.style.color='rgba(247,243,238,0.6)'}
               onMouseLeave={e => e.currentTarget.style.color='rgba(247,243,238,0.3)'}>
              {label}
            </a>
          ))}
          <span className="text-sm" style={{ color: 'rgba(247,243,238,0.3)' }}>
            support@contentcreator.com
          </span>
        </div>

      </div>
    </section>
  )
}