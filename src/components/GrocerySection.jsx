export default function GrocerySection() {
  return (
    <section className="py-20 px-6 max-w-2xl mx-auto" data-reveal>
      <div className="text-center mb-10">
        <span className="block text-xs font-bold tracking-widest uppercase text-amber-700 mb-3">What is PromptEdit?</span>
        <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-black tracking-tight text-ink-DEFAULT">
          Think of it as a grocery store for AI.
        </h2>
      </div>
      <div className="bg-white border border-ink-DEFAULT/8 rounded-3xl p-10 text-center space-y-4 shadow-sm">
        <h3 className="font-display text-2xl font-black tracking-tight text-ink-DEFAULT">One place. Every tool. No commitments.</h3>
        <p className="text-ink-60 leading-relaxed">Instead of signing up for different websites, learning different interfaces, and <strong className="text-ink-DEFAULT">stacking expensive subscriptions</strong>...</p>
        <p className="text-ink-60 leading-relaxed">PromptEdit gives you <strong className="text-ink-DEFAULT">one place to access all the major AI tools</strong>. No subscription required.</p>
        <p className="text-ink-60 leading-relaxed">Only pay for what you actually use — <strong className="text-ink-DEFAULT">like buying gas for a car.</strong></p>
        <div className="flex flex-wrap gap-3 justify-center pt-4">
          <span className="inline-flex items-center gap-2 bg-amber-50 border border-amber-300/50 text-amber-800 px-4 py-2 rounded-xl text-sm font-semibold">🛒 50+ AI tools in one dashboard</span>
          <span className="inline-flex items-center gap-2 bg-cream-200 border border-ink-DEFAULT/10 text-ink-60 px-4 py-2 rounded-xl text-sm font-semibold">⛽ Pay as you go</span>
        </div>
      </div>
    </section>
  )
}
