import { useState } from 'react'
const faqs = [
  { q:'What is PromptEdit.com?', a:'Think of PromptEdit like a "grocery store for AI tools." PromptEdit lets you access all of your favorite AI tools in one place, WITHOUT having to subscribe to each tool individually. You pay by purchasing credits — no subscription required, just pay for what you use. New tools are added automatically.' },
  { q:'Can I use what I create for commercial videos?', a:'Absolutely! Everything you create or download during your active membership is cleared for use in all commercial projects. You pay one fee for everything — no extra charge for commercial licensing.' },
  { q:'Is there a quality difference vs. the tool\'s official website?', a:'There is no quality difference whatsoever. You are simply accessing the same tool on a "pay-per-use" basis, compared to paying through a subscription on the tool\'s main site.' },
  { q:'What is Content Creator Templates?', a:'Content Creator Templates is the world\'s most affordable library of 100,000+ royalty-free video editing templates. With a PromptEdit subscription you get full, unlimited access — including Color Grading Presets, Title & Text Templates, Visual Effects, Animations, Sound Effects, Motion Backgrounds, and much more.' },
  { q:'Do any limits apply to downloads?', a:'No limits apply to downloads. With your one login you get unlimited downloads of all the templates on the site. Per our User Terms, the subscription is for an individual — no account sharing or automated scraping allowed.' },
  { q:'Will the templates work in my editing platform?', a:'Yes. The templates are compatible with all major video editing platforms — DaVinci Resolve, Adobe Premiere Pro, Final Cut Pro and more. There are also custom templates made for specific platforms.' },
  { q:'Can I cancel at any time?', a:'Absolutely — no long-term contracts. Email support@contentcreator.com and we\'ll cancel your membership immediately. You can also cancel directly through the site.' },
  { q:'What happens to content I created if I cancel?', a:'Any videos you created during your membership are cleared for life. After cancellation, you can no longer use the templates for future projects — but everything you already created stays yours.' },
]
function FAQItem({ item, index }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`border rounded-2xl overflow-hidden transition-all duration-300 ${open?'border-amber-300 bg-amber-50/50':'border-ink-DEFAULT/8 bg-white hover:border-ink-DEFAULT/20'} shadow-sm`} style={{transitionDelay:`${index*0.04}s`}}>
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between px-6 py-5 text-left gap-4">
        <span className={`font-display font-bold text-sm tracking-tight leading-snug transition-colors duration-200 ${open?'text-amber-800':'text-ink-DEFAULT'}`}>{item.q}</span>
        <span className={`flex-shrink-0 w-7 h-7 rounded-full border flex items-center justify-center text-xs font-bold transition-all duration-300 ${open?'bg-amber-100 border-amber-300 text-amber-700 rotate-45':'bg-cream-200 border-ink-DEFAULT/15 text-ink-60'}`}>+</span>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${open?'max-h-64 opacity-100':'max-h-0 opacity-0'}`}>
        <p className="px-6 pb-5 text-ink-60 text-sm leading-relaxed">{item.a}</p>
      </div>
    </div>
  )
}
export default function FAQ() {
  return (
    <section className="py-20 px-6 max-w-3xl mx-auto" id="faq" data-reveal>
      <div className="text-center mb-12">
        <span className="block text-xs font-bold tracking-widest uppercase text-amber-700 mb-3">FAQ</span>
        <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-black tracking-tight text-ink-DEFAULT">Commonly asked questions.</h2>
        <p className="text-ink-60 mt-2 text-sm">Everything you need to know before getting started.</p>
      </div>
      <div className="space-y-3">{faqs.map((item,i) => <FAQItem key={i} item={item} index={i} />)}</div>
      <p className="text-center text-ink-30 text-sm mt-8">Still have questions? <a href="mailto:support@contentcreator.com" className="text-amber-700 hover:text-amber-600 transition-colors duration-200 underline underline-offset-2">support@contentcreator.com</a></p>
    </section>
  )
}
