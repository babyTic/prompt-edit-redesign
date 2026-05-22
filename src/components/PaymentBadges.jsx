const badges = ['💳 Visa','💳 Mastercard','💳 American Express','💳 PayPal','🔒 SSL Secured','↩️ Money-Back Guarantee']
export default function PaymentBadges() {
  return (
    <section className="py-12 px-6 text-center" data-reveal>
      <p className="text-ink-30 text-xs font-semibold tracking-widest uppercase mb-5">Secure payment · 100% satisfaction guaranteed</p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        {badges.map(b => <span key={b} className="bg-white border border-ink-DEFAULT/8 text-ink-60 px-4 py-2 rounded-lg text-xs font-semibold shadow-sm">{b}</span>)}
      </div>
    </section>
  )
}
