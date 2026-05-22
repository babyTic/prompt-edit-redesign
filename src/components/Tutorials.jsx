const tutorials = [
  { img:'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80&fit=crop', tag:'AI Video', tagColor:'bg-ink-DEFAULT text-cream-100', title:'How to Create an AI Clone Video in Under 10 Minutes', desc:'Use Heygen and PromptEdit to build a digital twin that speaks and presents for you.', time:'12 min watch' },
  { img:'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&q=80&fit=crop', tag:'AI Images', tagColor:'bg-amber-100 text-amber-800', title:'Generate Viral YouTube Thumbnails with AI in 60 Seconds', desc:'The exact workflow top creators use to get 10%+ click-through rates on every video.', time:'8 min watch' },
  { img:'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=600&q=80&fit=crop', tag:'AI Audio', tagColor:'bg-cream-200 text-ink-60', title:'Clone Your Voice with ElevenLabs: Complete Beginner Guide', desc:'Record 3 minutes of audio, clone your voice, and use it across unlimited videos.', time:'15 min watch' },
  { img:'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=600&q=80&fit=crop', tag:'Plugins', tagColor:'bg-amber-100 text-amber-800', title:'The DaVinci Resolve AI Plugin That Changes Everything', desc:'Generate images, B-roll and SFX directly inside your DaVinci Resolve timeline.', time:'10 min watch' },
]
export default function Tutorials() {
  return (
    <section className="py-20 px-6 max-w-5xl mx-auto" id="tutorials" data-reveal>
      <div className="text-center mb-12">
        <span className="block text-xs font-bold tracking-widest uppercase text-amber-700 mb-3">Tutorials</span>
        <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-black tracking-tight text-ink-DEFAULT">Learn how to create with AI.</h2>
        <p className="text-ink-60 mt-2 text-sm max-w-md mx-auto">Step-by-step guides to get the most out of every tool in PromptEdit.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {tutorials.map((t,i) => (
          <article key={i} data-reveal style={{transitionDelay:`${i*0.1}s`}}
            className="group bg-white border border-ink-DEFAULT/8 rounded-2xl overflow-hidden hover:border-amber-300 hover:-translate-y-1 transition-all duration-300 cursor-pointer shadow-sm">
            <div className="relative h-44 overflow-hidden">
              <img src={t.img} alt={t.title} className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-DEFAULT/60 via-ink-DEFAULT/10 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-xl group-hover:bg-white/30 group-hover:scale-110 transition-all duration-200">▶</div>
              </div>
              <div className="absolute top-3 left-3">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${t.tagColor}`}>{t.tag}</span>
              </div>
            </div>
            <div className="p-5">
              <h3 className="font-display font-bold text-base tracking-tight leading-tight mb-2 text-ink-DEFAULT group-hover:text-amber-800 transition-colors duration-200">{t.title}</h3>
              <p className="text-ink-60 text-xs leading-relaxed mb-4">{t.desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-ink-30 text-xs">⏱ {t.time}</span>
                <span className="text-amber-700 text-xs font-semibold group-hover:text-amber-600 transition-colors">Watch tutorial →</span>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="text-center mt-8">
        <a href="https://www.contentcreator.com/blog" className="inline-flex items-center gap-2 text-ink-60 text-sm hover:text-ink-DEFAULT transition-colors duration-200 border border-ink-DEFAULT/10 px-5 py-2.5 rounded-xl hover:border-ink-DEFAULT/25 bg-white shadow-sm">View all tutorials →</a>
      </div>
    </section>
  )
}
