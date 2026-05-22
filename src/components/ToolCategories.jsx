import { useState, useRef } from 'react'

const TOOLS_DATA = {
  image: {
    label: '🎨 AI Images',
    desc: 'Generate, edit and enhance images — no Midjourney subscription needed.',
    img: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=900&q=80&fit=crop',
    items: [
      { icon: '👤', title: 'AI Clones',         desc: 'Create photorealistic AI versions of yourself for content, ads and social media.' },
      { icon: '📱', title: 'Social Media Posts', desc: 'Generate scroll-stopping visuals for Instagram, TikTok and YouTube.' },
      { icon: '🎨', title: 'Graphic Design',     desc: 'Create logos, banners and marketing assets in seconds.' },
      { icon: '✂️', title: 'Image Editing',      desc: 'Remove backgrounds, upscale and transform any image with AI.' },
      { icon: '▶️', title: 'YouTube Thumbnails', desc: 'Generate high-CTR thumbnails that stand out in the feed.' },
      { icon: '📢', title: 'Online Ads',          desc: 'Create converting ad creatives for Facebook, Google and TikTok.' },
    ],
  },
  video: {
    label: '🎬 AI Video',
    desc: 'Generate cinematic video content — no camera or crew needed.',
    img: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=900&q=80&fit=crop',
    items: [
      { icon: '🪞', title: 'Clone Videos',    desc: 'Create a digital twin that speaks, moves and presents for you.' },
      { icon: '✨', title: 'Visual Effects',  desc: 'Add Hollywood-grade VFX to any footage with AI compositing.' },
      { icon: '🎥', title: 'Cinematic Films', desc: 'Generate cinematic sequences using Veo, Kling and Seedance.' },
      { icon: '💰', title: 'Video Ads',       desc: 'Create high-converting video ads for social campaigns at scale.' },
      { icon: '📲', title: 'Reels & TikToks', desc: 'Generate short-form vertical content optimized for the algorithm.' },
      { icon: '📺', title: 'YouTube Videos',  desc: 'Produce full YouTube content with AI narration and b-roll.' },
    ],
  },
  audio: {
    label: '🎵 AI Audio',
    desc: 'Generate voiceovers, music and sound effects — no studio needed.',
    img: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=900&q=80&fit=crop',
    items: [
      { icon: '🗣️', title: 'AI Voiceovers',       desc: 'Natural-sounding narration in any voice, language or style.' },
      { icon: '🎤', title: 'AI Voice Clones',     desc: 'Clone your voice and use it across unlimited videos.' },
      { icon: '🔄', title: 'Voice Swaps',         desc: 'Replace any voice in a recording using AI dubbing.' },
      { icon: '💥', title: 'AI Sound Effects',    desc: 'Generate custom SFX from a text description — no royalties.' },
      { icon: '🎼', title: 'AI Music Generation', desc: 'Create original background music for any mood or video.' },
    ],
  },
  plugins: {
    label: '🔌 Plugins',
    desc: 'Use AI directly inside your editing software — no browser switching.',
    img: 'https://images.unsplash.com/photo-1537498425277-c283d32ef9db?w=900&q=80&fit=crop',
    items: [
      { icon: '🎞️', title: 'DaVinci Resolve Plugin', desc: 'Access all AI generation tools inside DaVinci Resolve. Drop assets into your timeline.' },
      { icon: '🎬', title: 'Adobe Premiere Plugin',  desc: 'Generate AI images, audio and video clips without leaving Premiere Pro.' },
      { icon: '⚡', title: 'Instant Integration',    desc: 'No copy-paste. AI creations go directly into your project timeline in one click.' },
    ],
  },
}

const PILLS = ['Nano Banana Pro','Kling AI','Veo','Heygen','ElevenLabs','Suno','Ideogram','Midjourney','Grok','Seedance','Runway','Adobe Firefly']

function ToolCard({ item }) {
  const ref = useRef(null)

  const onMove = e => {
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    ref.current.style.transform = `perspective(600px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) scale(1.02) translateY(-2px)`
    ref.current.style.transition = 'box-shadow .3s'
  }
  const onLeave = () => {
    ref.current.style.transform = ''
    ref.current.style.transition = 'all .5s cubic-bezier(.16,1,.3,1)'
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="card-3d rounded-2xl p-5 cursor-default"
      style={{
        background: '#ffffff',
        border: '1px solid rgba(26,18,8,0.09)',
        boxShadow: '0 1px 4px rgba(26,18,8,0.06)',
        transition: 'box-shadow 0.3s, transform 0.5s cubic-bezier(.16,1,.3,1)',
      }}
      onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(245,158,11,0.5)'}
    >
      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-4"
           style={{ background: '#fef3c7', border: '1px solid #fde68a' }}>
        {item.icon}
      </div>
      <h4 className="font-display font-bold text-sm tracking-tight mb-2"
          style={{ color: '#1a1208' }}>
        {item.title}
      </h4>
      <p className="text-xs leading-relaxed" style={{ color: '#6b5e4e' }}>
        {item.desc}
      </p>
    </div>
  )
}

export default function ToolCategories() {
  const [active, setActive] = useState('image')
  const data = TOOLS_DATA[active]

  return (
    <section className="py-20 px-6 max-w-5xl mx-auto" id="tools" data-reveal>

      {/* Header */}
      <div className="text-center mb-12">
        <span className="block text-xs font-bold tracking-widest uppercase text-amber-700 mb-3">
          What's inside
        </span>
        <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-black tracking-tight"
            style={{ color: '#1a1208' }}>
          50+ tools across 4 categories.
        </h2>
        <p className="mt-2 text-sm max-w-md mx-auto" style={{ color: '#6b5e4e' }}>
          Every tool you need — images, video, audio and editing plugins.
        </p>
      </div>

      {/* Tool name pills */}
      <div className="flex flex-wrap gap-2 justify-center mb-10">
        {PILLS.map(name => (
          <span
            key={name}
            className="px-3 py-1.5 rounded-full text-xs font-medium cursor-default transition-all duration-200"
            style={{ background: '#ffffff', border: '1px solid rgba(26,18,8,0.1)', color: '#6b5e4e', boxShadow: '0 1px 3px rgba(26,18,8,0.05)' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor='rgba(245,158,11,0.5)'; e.currentTarget.style.color='#92400e' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor='rgba(26,18,8,0.1)'; e.currentTarget.style.color='#6b5e4e' }}
          >
            {name}
          </span>
        ))}
        <span className="px-3 py-1.5 rounded-full text-xs font-medium"
              style={{ background: '#ede8e3', border: '1px solid rgba(26,18,8,0.08)', color: '#a89884' }}>
          + 38 more →
        </span>
      </div>

      {/* Tab buttons */}
      <div className="flex flex-wrap gap-2 justify-center mb-6">
        {Object.entries(TOOLS_DATA).map(([key, val]) => {
          const isActive = active === key
          return (
            <button
              key={key}
              onClick={() => setActive(key)}
              className="px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-200"
              style={{
                background:   isActive ? '#1a1208' : '#ffffff',
                color:        isActive ? '#f7f3ee' : '#6b5e4e',
                border:       isActive ? '1px solid #1a1208' : '1px solid rgba(26,18,8,0.12)',
                boxShadow:    isActive ? 'none' : '0 1px 3px rgba(26,18,8,0.06)',
              }}
            >
              {val.label}
            </button>
          )
        })}
      </div>

      {/* Category header image */}
      <div className="relative rounded-2xl overflow-hidden mb-6 border"
           style={{ height: '192px', border: '1px solid rgba(26,18,8,0.08)', boxShadow: '0 2px 8px rgba(26,18,8,0.07)' }}>
        <img
          src={data.img}
          alt={data.label}
          className="w-full h-full object-cover transition-all duration-500"
          style={{ opacity: 0.85 }}
        />
        {/* Dark gradient overlay — left side only so text is always readable */}
        <div className="absolute inset-0"
             style={{ background: 'linear-gradient(to right, rgba(26,18,8,0.85) 0%, rgba(26,18,8,0.4) 50%, transparent 100%)' }} />
        {/* Amber top line */}
        <div className="absolute top-0 left-0 right-0 h-0.5"
             style={{ background: 'linear-gradient(to right, #f59e0b, transparent)' }} />
        {/* Text — always white on the dark gradient side */}
        <div className="absolute inset-0 flex items-center px-8">
          <div>
            <p className="text-xs font-bold tracking-widest uppercase mb-2"
               style={{ color: 'rgba(252,211,77,0.85)' }}>
              {data.label}
            </p>
            <h3 className="font-display text-2xl font-extrabold tracking-tight mb-1"
                style={{ color: '#ffffff' }}>
              {data.label.split(' ').slice(1).join(' ')} Tools
            </h3>
            <p className="text-sm max-w-xs" style={{ color: 'rgba(255,255,255,0.65)' }}>
              {data.desc}
            </p>
          </div>
        </div>
      </div>

      {/* Tool cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.items.map((item, i) => (
          <ToolCard key={`${active}-${i}`} item={item} />
        ))}
      </div>

    </section>
  )
}