import { useState } from 'react'
const links = [
  { label:'Tools',     href:'#tools'     },
  { label:'Pricing',   href:'#pricing'   },
  { label:'Templates', href:'#templates' },
  { label:'Tutorials', href:'#tutorials' },
]
export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <nav className="sticky top-0 z-50 border-b border-ink-DEFAULT/10 backdrop-blur-xl bg-cream-100/90">
      <div className="flex items-center justify-between px-6 md:px-10 py-4">
        <div className="font-display text-xl font-black tracking-tight text-ink-DEFAULT">
          Prompt<span className="text-amber-600">Edit</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <a key={l.label} href={l.href} className="text-ink-60 text-sm font-medium hover:text-ink-DEFAULT transition-colors duration-200">{l.label}</a>
          ))}
          <a href="#pricing">
            <button className="bg-ink-DEFAULT text-cream-100 px-5 py-2 rounded-lg text-sm font-semibold hover:bg-ink-DEFAULT/85 transition-all duration-200">
              Get Credits →
            </button>
          </a>
        </div>
        <button onClick={() => setOpen(!open)} className="md:hidden flex flex-col justify-center items-center w-9 h-9 gap-1.5 rounded-lg border border-ink-DEFAULT/15 bg-ink-DEFAULT/5" aria-label="Toggle menu">
          <span className={`block w-4 h-0.5 bg-ink-DEFAULT/70 rounded-full transition-all duration-300 ${open?'rotate-45 translate-y-2':''}`} />
          <span className={`block w-4 h-0.5 bg-ink-DEFAULT/70 rounded-full transition-all duration-300 ${open?'opacity-0':''}`} />
          <span className={`block w-4 h-0.5 bg-ink-DEFAULT/70 rounded-full transition-all duration-300 ${open?'-rotate-45 -translate-y-2':''}`} />
        </button>
      </div>
      <div className={`md:hidden overflow-hidden transition-all duration-300 ${open?'max-h-72 opacity-100':'max-h-0 opacity-0'}`}>
        <div className="px-6 pb-5 pt-2 flex flex-col gap-1 border-t border-ink-DEFAULT/10">
          {links.map(l => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="text-ink-60 text-sm font-medium py-3 px-3 rounded-xl hover:bg-ink-DEFAULT/5 hover:text-ink-DEFAULT transition-all duration-200">{l.label}</a>
          ))}
          <a href="#pricing" onClick={() => setOpen(false)} className="mt-2">
            <button className="w-full bg-ink-DEFAULT text-cream-100 px-5 py-3 rounded-xl text-sm font-semibold">Get Credits →</button>
          </a>
        </div>
      </div>
    </nav>
  )
}
