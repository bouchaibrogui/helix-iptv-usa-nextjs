import Link from 'next/link';
import { BUY_LINK, TRIAL_LINK } from '@/lib/site';

export default function TrialBanner({
  title = 'Try before you pay',
  text = 'Get 24 hours free — every channel, every movie, every game. No card details needed. Subscribe only when you are 100% convinced.',
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10" aria-label="Free trial">
      <div className="card bg-gradient-to-r from-brand/25 to-transparent p-8 text-center">
        <p className="text-sm font-bold tracking-[0.25em] text-brand-dark">TRY BEFORE YOU PAY</p>
        <h2 className="mt-2 text-3xl font-bold text-slate-900">{title}</h2>
        <p className="mx-auto mt-2 max-w-xl text-slate-600">{text}</p>
        <a href={BUY_LINK} className="mt-5 block w-full max-w-md mx-auto rounded-full border-2 border-slate-900 px-7 py-3 text-center font-bold text-slate-900">
          BUY NOW
        </a>
        <a href={TRIAL_LINK} className="grad-btn pulse-glow mt-3 block w-full max-w-md mx-auto rounded-full px-7 py-3 text-center font-bold">
          START MY FREE 24-HOUR TRIAL — NO CARD NEEDED
        </a>
        <p className="mt-3 text-sm text-slate-500">
          Ready to buy now? <Link href="/plans" className="font-bold text-brand-dark">See all plans &amp; prices</Link> — every card has a Buy Now button next to the free trial.
        </p>
        <p className="mt-3 text-xs text-slate-500">
          ✓ No card details needed &nbsp;•&nbsp; ✓ Refund policy on every plan &nbsp;•&nbsp; ✓ Cancel anytime
        </p>
      </div>
    </section>
  );
}
