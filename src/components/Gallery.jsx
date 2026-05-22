// Gallery items — mix of content types creators make with AI tools
// Replace img URLs with real screenshots once available
const items = [
  { img: 'https://images.unsplash.com/photo-1614624532983-4ce03382d63d?w=600&q=80&fit=crop', tool: 'Midjourney',  label: 'AI Portrait',         span: 'row-span-2' },
  { img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&q=80&fit=crop', tool: 'Ideogram',    label: 'Graphic Design',       span: '' },
  { img: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&q=80&fit=crop', tool: 'Veo',         label: 'Cinematic Scene',      span: '' },
  { img: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&q=80&fit=crop', tool: 'Heygen',      label: 'Clone Video',          span: 'row-span-2' },
  { img: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=600&q=80&fit=crop', tool: 'ElevenLabs',  label: 'Voiceover',            span: '' },
  { img: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=600&q=80&fit=crop', tool: 'Kling AI',    label: 'Video Ad',             span: '' },
  { img: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80&fit=crop', tool: 'Runway',      label: 'Visual Effect',        span: 'row-span-2' },
  { img: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=600&q=80&fit=crop', tool: 'Nano Banana', label: 'AI Image',             span: '' },
  { img: 'https://images.unsplash.com/photo-1553481187-be93c21490a9?w=600&q=80&fit=crop', tool: 'Suno',        label: 'Music Visual',         span: '' },
]

const toolColors = {
  'Midjourney':  'bg-amber-100 text-amber-800',
  'Ideogram':    'bg-cream-200 text-ink-60',
  'Veo':         'bg-ink text-cream-100',
  'Heygen':      'bg-amber-500 text-white',
  'ElevenLabs':  'bg-cream-200 text-ink-60',
  'Kling AI':    'bg-ink text-cream-100',
  'Runway':      'bg-amber-100 text-amber-800',
  'Nano Banana': 'bg-cream-200 text-ink-60',
  'Suno':        'bg-amber-500 text-white',
}

function GalleryCard({ item, index }) {
  return (
    <div
      data-reveal
      style={{ transitionDelay: `${index * 0.07}s` }}
      className={`group relative rounded-2xl overflow-hidden border border-ink/6 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-300 ${item.span}`}
    >
      <img
        src={item.img}
        alt={item.label}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 min-h-[160px]"
        style={{ minHeight: item.span === 'row-span-2' ? '340px' : '160px' }}
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Tool pill — always visible */}
      <div className="absolute top-3 left-3">
        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${toolColors[item.tool] || 'bg-white text-ink'}`}>
          {item.tool}
        </span>
      </div>

      {/* Label on hover */}
      <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
        <p className="text-white font-display font-bold text-sm">{item.label}</p>
        <p className="text-white/60 text-xs mt-0.5">Made with {item.tool}</p>
      </div>
    </div>
  )
}

export default function Gallery() {
  return (
    <section className="py-20 px-6 max-w-5xl mx-auto" data-reveal>

      {/* Header */}
      <div className="text-center mb-12">
        <span className="block text-xs font-bold tracking-widest uppercase text-amber-700 mb-3">
          Creator Showcase
        </span>
        <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-black tracking-tight text-ink">
          See what creators make.
        </h2>
        <p className="text-ink-60 mt-2 text-sm max-w-md mx-auto">
          Every image, video and audio piece below was created using tools available inside PromptEdit.
        </p>
      </div>

      {/* Masonry grid */}
      <div
        className="grid grid-cols-2 md:grid-cols-3 gap-3"
        style={{ gridAutoRows: '160px' }}
      >
        {items.map((item, i) => (
          <GalleryCard key={i} item={item} index={i} />
        ))}
      </div>

      {/* CTA row */}
      <div className="flex flex-col sm:flex-row items-center justify-between mt-8 pt-6 border-t border-ink/8 gap-4">
        <p className="text-ink-60 text-sm">
          <span className="font-bold text-ink">100,000+ creators</span> are making content like this every day.
        </p>
        <a href="#pricing">
          <button className="bg-ink text-cream-100 px-6 py-2.5 rounded-xl font-display font-bold text-sm hover:bg-ink/85 transition-all duration-200 whitespace-nowrap">
            Start creating for $98 →
          </button>
        </a>
      </div>

    </section>
  )
}