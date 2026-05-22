export default function ToolLogos() {
  return (
    <section className="py-14 px-6 max-w-5xl mx-auto" data-reveal>
      <p className="text-center text-xs font-bold tracking-widest uppercase text-ink-30 mb-8">50+ tools available inside PromptEdit</p>
      <div className="bg-white border border-ink-DEFAULT/8 rounded-2xl p-6 mb-4 shadow-sm">
        <p className="text-[10px] font-bold tracking-widest uppercase text-amber-700 mb-4">🎵 Audio & Video</p>
        <img src="/logos/tools-audio.png" alt="ElevenLabs, Runway, Suno AI" className="w-full max-w-lg mx-auto object-contain h-24 drop-shadow-lg" />
        <div className="flex flex-wrap gap-2 justify-center mt-4">
          {['ElevenLabs','Runway','Suno AI','Heygen','Kling AI','Veo','Seedance'].map(t => (
            <span key={t} className="bg-cream-200 border border-ink-DEFAULT/10 text-ink-60 px-3 py-1 rounded-full text-[11px] font-medium">{t}</span>
          ))}
        </div>
      </div>
      <div className="bg-white border border-ink-DEFAULT/8 rounded-2xl p-6 shadow-sm">
        <p className="text-[10px] font-bold tracking-widest uppercase text-amber-700 mb-4">🎨 Image & AI Models</p>
        <img src="/logos/tools-image.png" alt="Nano Banana, Grok, ChatGPT" className="w-full max-w-2xl mx-auto object-contain h-24 drop-shadow-lg" />
        <div className="flex flex-wrap gap-2 justify-center mt-4">
          {['Nano Banana Pro','Grok','ChatGPT','Midjourney','Ideogram','Adobe Firefly','Stable Diffusion'].map(t => (
            <span key={t} className="bg-cream-200 border border-ink-DEFAULT/10 text-ink-60 px-3 py-1 rounded-full text-[11px] font-medium">{t}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
