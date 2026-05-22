const before = [
  {name:'Midjourney',price:'$30/mo'},{name:'Runway ML',price:'$35/mo'},
  {name:'ElevenLabs',price:'$22/mo'},{name:'Kling AI',price:'$28/mo'},{name:'Suno AI',price:'$18/mo'},
]
const after = [
  {name:'All 50+ tools',value:'✓ All included'},{name:'No monthly fees',value:'✓ Pay as you go'},
  {name:'New tools added',value:'✓ Automatically'},{name:'One interface',value:'✓ No tab chaos'},{name:'No contracts',value:'✓ Cancel anytime'},
]
export default function BeforeAfter() {
  return (
    <section className="py-20 px-6 max-w-4xl mx-auto" data-reveal>
      <div className="text-center mb-12">
        <span className="block text-xs font-bold tracking-widest uppercase text-amber-700 mb-3">The math</span>
        <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-black tracking-tight text-ink-DEFAULT">Stop burning $133/month.</h2>
        <p className="text-ink-60 mt-2 text-sm">One marketplace beats six subscriptions every time.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-red-200 rounded-2xl p-7 shadow-sm">
          <p className="text-xs font-bold tracking-widest uppercase text-red-500 mb-5">❌ Without PromptEdit</p>
          {before.map(item => (
            <div key={item.name} className="flex justify-between items-center py-2.5 border-b border-ink-DEFAULT/6 text-sm text-ink-60">
              <span>{item.name}</span><span className="text-red-500 font-medium">{item.price}</span>
            </div>
          ))}
          <div className="flex justify-between items-center pt-4 mt-1 border-t border-ink-DEFAULT/10 text-ink-DEFAULT font-bold text-base">
            <span>Total burn</span><span className="text-red-500">$133+/mo</span>
          </div>
        </div>
        <div className="bg-amber-50 border border-amber-300/40 rounded-2xl p-7 shadow-sm">
          <p className="text-xs font-bold tracking-widest uppercase text-amber-700 mb-5">✓ With PromptEdit</p>
          {after.map(item => (
            <div key={item.name} className="flex justify-between items-center py-2.5 border-b border-amber-200/60 text-sm text-ink-60">
              <span>{item.name}</span><span className="text-amber-700 font-medium">{item.value}</span>
            </div>
          ))}
          <div className="flex justify-between items-center pt-4 mt-1 border-t border-amber-300/40 text-ink-DEFAULT font-bold text-base">
            <span>Your cost</span><span className="text-amber-700">Only what you use</span>
          </div>
        </div>
      </div>
    </section>
  )
}
