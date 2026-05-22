const testimonials = [
  { quote:'My daughter and I got more editing work done today in 3 hours than we normally do in 3 days!', name:'Hilda Schlueter', role:'Online Course Creator', avatar:'H', color:'bg-amber-100 text-amber-800' },
  { quote:'My videos wouldn\'t look HALF as good as they do if it wasn\'t for the Content Creator Templates Library.', name:'Matt Lilley', role:'ContentCreator.com Student', avatar:'M', color:'bg-cream-200 text-ink-DEFAULT' },
  { quote:'The Content Creator Templates Library is a fantastic resource! I don\'t need any other digital asset subscriptions.', name:'Brady Hales', role:'ContentCreator.com Student', avatar:'B', color:'bg-ink-DEFAULT text-cream-100' },
]
export default function Testimonials() {
  return (
    <section className="py-20 px-6 max-w-5xl mx-auto" data-reveal>
      <div className="text-center mb-12">
        <span className="block text-xs font-bold tracking-widest uppercase text-amber-700 mb-3">Testimonials</span>
        <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-black tracking-tight text-ink-DEFAULT">Creators love it.</h2>
        <div className="flex items-center justify-center gap-1 mt-3">
          {'★★★★★'.split('').map((s,i) => <span key={i} className="text-amber-500 text-lg">★</span>)}
          <span className="text-ink-30 text-sm ml-2">100,000+ creators</span>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {testimonials.map((t,i) => (
          <div key={i} data-reveal style={{transitionDelay:`${i*0.1}s`}}
            className="bg-white border border-ink-DEFAULT/8 rounded-2xl p-6 hover:border-amber-300 hover:-translate-y-1 transition-all duration-300 flex flex-col shadow-sm">
            <div className="flex gap-0.5 mb-4">{'★★★★★'.split('').map((_,j) => <span key={j} className="text-amber-500 text-sm">★</span>)}</div>
            <span className="text-5xl font-display font-black text-ink-DEFAULT/6 leading-none mb-1 select-none">"</span>
            <p className="text-ink-60 text-sm leading-relaxed flex-1 italic mb-6">"{t.quote}"</p>
            <div className="flex items-center gap-3 pt-4 border-t border-ink-DEFAULT/8">
              <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${t.color}`}>{t.avatar}</div>
              <div>
                <p className="text-ink-DEFAULT text-sm font-semibold font-display tracking-tight">{t.name}</p>
                <p className="text-ink-30 text-xs">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
