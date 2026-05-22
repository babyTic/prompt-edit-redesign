const templates = [
  { count:'4,000+', color:'text-amber-700', badge:'bg-amber-50 border-amber-200 text-amber-800', title:'Cinematic LUTs', desc:'Professional color grading presets that give your footage a cinematic look in seconds.', tag:'✦ Any editing software', delay:'0s' },
  { count:'60,000+', color:'text-ink-DEFAULT', badge:'bg-cream-200 border-ink-DEFAULT/10 text-ink-60', title:'Sound Effects', desc:'Professionally crafted SFX — impacts, transitions, ambience, foley and more.', tag:'✦ Royalty free forever', delay:'0.1s' },
  { count:'3,000+', color:'text-amber-700', badge:'bg-amber-50 border-amber-200 text-amber-800', title:'Text Animations', desc:'Scroll-stopping title templates and lower thirds. No design skills needed.', tag:'✦ Premiere & DaVinci ready', delay:'0.2s' },
]
const extras = ['Visual Effects','Motion Backgrounds','Color Presets','Project Templates','Presets','Animations']
export default function TemplatesLibrary() {
  return (
    <section className="py-20 px-6 max-w-5xl mx-auto" id="templates" data-reveal>
      <div className="text-center mb-12">
        <span className="block text-xs font-bold tracking-widest uppercase text-amber-700 mb-3">Monthly bonus</span>
        <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-black tracking-tight text-ink-DEFAULT">The Content Creator Templates Library.</h2>
        <p className="text-ink-60 mt-2 text-sm max-w-md mx-auto">Included with your monthly subscription — 100,000+ professionally designed assets.</p>
      </div>
      <div className="relative rounded-2xl overflow-hidden border border-ink-DEFAULT/8 mb-8 bg-ink-DEFAULT shadow-md">
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-500 to-amber-300" />
        <img src="/logos/template-packs.png" alt="ContentCreator.com template packs" className="w-full object-cover opacity-95 hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-DEFAULT/50 via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-4 left-0 right-0 text-center">
          <span className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md border border-white/20 text-white text-xs font-semibold px-4 py-2 rounded-full">🎁 All packs included with monthly subscription</span>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
        {templates.map((t,i) => (
          <div key={i} data-reveal style={{transitionDelay:t.delay}} className="bg-white border border-ink-DEFAULT/8 rounded-2xl p-7 hover:-translate-y-1 hover:border-amber-300 transition-all duration-300 shadow-sm">
            <div className={`font-display text-5xl font-black tracking-tighter leading-none mb-2 ${t.color}`}>{t.count}</div>
            <h3 className="font-display font-bold text-base tracking-tight mb-2 text-ink-DEFAULT">{t.title}</h3>
            <p className="text-ink-60 text-sm leading-relaxed mb-4">{t.desc}</p>
            <span className={`inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-lg border ${t.badge}`}>{t.tag}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 justify-center">
        <span className="text-ink-30 text-xs self-center mr-1">Also includes:</span>
        {extras.map(e => <span key={e} className="bg-white border border-ink-DEFAULT/8 text-ink-60 px-3 py-1.5 rounded-full text-xs font-medium shadow-sm">{e}</span>)}
      </div>
    </section>
  )
}
