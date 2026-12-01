import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import Counter, { Particles } from '@/components/Effects';
import ArticleCard from '@/components/ArticleCard';
import { ARTICLES, FULL_ARTICLES } from '@/lib/articles';
import { BASIC_FEATURES, BUY_LINK, DEVICES, HOME_FAQ, PREMIUM_FEATURES, TRIAL_LINK } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'Helix IPTV USA | 57,000+ Channels in 4K',
  },
  description:
    'Premium IPTV in the USA: 57,000+ channels, 185,000+ movies, 49,000+ series in 4K and 8K. NFL, NBA, UFC PPV, Champions League, HBO and Starz. Free trial.',
  alternates: { canonical: 'https://helix-iptv-usa.com/', languages: { en: 'https://helix-iptv-usa.com/' } },
};

const returnPolicy7 = {
  '@type': 'MerchantReturnPolicy',
  applicableCountry: 'US',
  returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
  merchantReturnDays: 7,
  returnFees: 'https://schema.org/FreeReturn',
  returnMethod: 'https://schema.org/ReturnByMail',
};
const returnPolicy30 = { ...returnPolicy7, merchantReturnDays: 30 };
const digitalDelivery = {
  '@type': 'OfferShippingDetails',
  shippingRate: { '@type': 'MonetaryAmount', value: '0', currency: 'USD' },
  shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'US' },
  deliveryTime: {
    '@type': 'ShippingDeliveryTime',
    handlingTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 0, unitCode: 'DAY' },
    transitTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 1, unitCode: 'DAY' },
  },
};

const productJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'Helix IPTV USA Premium IPTV Subscription',
  description: 'Premium IPTV subscription with 57,000+ channels, 185,000+ movies and 49,000+ series in 4K and 8K.',
  image: 'https://helix-iptv-usa.com/hero-helixusa.jpg',
  brand: { '@type': 'Brand', name: 'Helix IPTV USA' },
  offers: [
    { '@type': 'Offer', name: 'Basic 1 month', price: '14.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 3 months', price: '24.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 6 months', price: '39.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months', price: '59.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 2 devices', price: '109.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 3 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 4 devices', price: '199.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 1 month', price: '19.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 3 months', price: '49.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 6 months', price: '79.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months', price: '99.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 2 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 3 devices', price: '224.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 4 devices', price: '269.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
  ],
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Helix IPTV USA',
  url: 'https://helix-iptv-usa.com/',
  logo: 'https://helix-iptv-usa.com/logo-helixusa.svg',
  description: 'Premium IPTV subscription for the USA: 57,000+ live channels, 185,000+ movies and 49,000+ series in 4K and 8K, with a free 24-hour trial.',
  email: 'info@helix-iptv-usa.com',
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    email: 'info@helix-iptv-usa.com',
    availableLanguage: ['English'],
  },
};

const TONIGHT = [
  { time: '1:00 PM', ch: 'FOX', show: 'NFL Sunday — early games' },
  { time: '4:25 PM', ch: 'CBS', show: 'NFL Sunday — late games' },
  { time: '8:20 PM', ch: 'NBC', show: 'Sunday Night Football' },
  { time: '9:00 PM', ch: 'HBO', show: 'Sunday night premiere' },
];

export default function Home() {
  const featured = FULL_ARTICLES.slice(0, 6);
  const featuredPlans = [
    { tier: 'Basic', name: '1 month', price: 14.99, perMonth: undefined as string | undefined, baseMonthly: '14.99', features: BASIC_FEATURES, badge: undefined as string | undefined },
    { tier: 'Premium', name: '1 month', price: 19.99, perMonth: undefined as string | undefined, baseMonthly: '19.99', features: PREMIUM_FEATURES, badge: undefined as string | undefined },
    { tier: 'Basic', name: '12 months', price: 59.99, perMonth: '$4.99/mo', baseMonthly: '14.99', features: BASIC_FEATURES, badge: undefined as string | undefined },
    { tier: 'Premium', name: '12 months', price: 99.99, perMonth: '$8.33/mo', baseMonthly: '19.99', features: PREMIUM_FEATURES, badge: 'MOST POPULAR' },
  ];
  return (
    <>
      <JsonLd data={[productJsonLd, faqJsonLd, organizationJsonLd]} />
      {/* DARK HERO — dark navy section, light text, hero image inside */}
      <section className="relative overflow-hidden bg-[#081120]">
        <Image
          src="/hero-helixusa.jpg"
          alt="Helix IPTV USA — 4K sports and movies at home"
          fill
          className="kenburns object-cover opacity-40"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#081120] via-[#081120]/85 to-[#081120]/30" aria-hidden="true" />
        <Particles />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:py-28 lg:grid-cols-[1.5fr_1fr] lg:items-center">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[#22d3ee] sm:text-sm sm:tracking-[0.3em]">MORE THAN 185,000+ STREAMS</p>
            <h1 className="mt-4 max-w-3xl font-display text-[2.75rem] font-bold leading-[1.08] tracking-wide text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.7)] sm:text-6xl lg:text-7xl">
              <span className="block">Catch every game,</span>
              <span className="grad-text block whitespace-nowrap pb-1">every show, live</span>
              <span className="mt-1 block text-[0.58em] leading-[1.3] tracking-wide text-white/90">— Helix IPTV USA in 4K &amp; 8K</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-300">
              57,000+ live channels, 185,000+ movies and 49,000+ series in HD, Full HD, 4K and 8K — on every screen you own. ABC, NBC, CBS, FOX, ESPN, NFL Network, HBO, Showtime, Starz, NFL, NBA, UFC PPV and Champions League in one subscription. Try before you pay: test everything free for 24 hours, no card details needed.
            </p>
            <div className="mt-8 flex w-full max-w-sm flex-col gap-3">
              <a href={BUY_LINK} className="block rounded-full border-2 border-white/70 px-7 py-3 text-center font-bold text-white">BUY NOW</a>
              <a href={TRIAL_LINK} className="grad-btn pulse-glow block rounded-full px-7 py-3 text-center font-bold">Start Your 24-Hour Free Trial</a>
            </div>
            <p className="mt-3 text-sm"><Link href="/plans" className="font-bold text-[#22d3ee]">SEE PLANS &amp; PRICES →</Link></p>
            <p className="mt-4 text-sm text-slate-400">✓ No card details needed &nbsp;•&nbsp; ✓ Refund policy on every plan &nbsp;•&nbsp; ✓ WhatsApp support &nbsp;•&nbsp; ✓ Cancel anytime</p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300">Worried it might be a scam, or that the quality will not hold up? You pay nothing first. Test the real service for 24 hours, see the channels and the picture with your own eyes, then decide. No pressure, no card, walk away anytime.</p>
          </div>
          <aside className="card border-gold/30 p-6" aria-label="Tonight on TV">
            <p className="text-xs font-bold tracking-[0.25em] text-[#e07b00]">TONIGHT ON TV</p>
            <h2 className="mt-2 text-2xl text-slate-900">What to watch tonight</h2>
            <ul className="mt-4 space-y-3">
              {TONIGHT.map((t) => (
                <li key={t.ch + t.time} className="flex gap-3 border-b border-slate-100 pb-3 last:border-0 last:pb-0">
                  <span className="w-16 shrink-0 font-display text-lg font-bold text-[#e07b00]">{t.time}</span>
                  <span>
                    <span className="block text-sm font-bold text-slate-900">{t.ch}</span>
                    <span className="block text-sm text-slate-500">{t.show}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-slate-500">FOX, CBS, NBC, HBO and 57,000+ more channels — all in the same subscription.</p>
            <a href={BUY_LINK} className="mt-5 block rounded-full border-2 border-slate-900 px-4 py-3 text-center text-sm font-bold text-slate-900">BUY NOW</a>
            <a href={TRIAL_LINK} className="grad-btn mt-3 block rounded-full px-4 py-3 text-center text-sm font-bold">WATCH IT FREE TONIGHT →</a>
          </aside>
        </div>
      </section>

      {/* STATS BAND — dark navy band */}
      <section className="bg-[#0a1a33] py-12" aria-label="Service statistics">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <Counter value={57000} suffix="+" label="Live channels" />
            <Counter value={185000} suffix="+" label="Movies &amp; series" />
            <Counter value={49000} suffix="+" label="Series in the library" />
            <Counter value={24} suffix="h" label="Free trial, no card needed" />
          </div>
        </div>
      </section>

      {/* PRICING — 2×2 grid of featured plans */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <p className="text-center text-sm font-bold tracking-[0.25em] text-[#0891b2]">OUR IPTV PLANS</p>
        <h2 className="mt-2 text-center font-display text-4xl font-bold text-slate-900">Try it free first — <span className="grad-text">then pick your plan</span></h2>
        <p className="mt-2 text-center text-slate-500">Four headline plans — every card has Buy Now on top and a free-trial button underneath, both one click away.</p>
        <div className="mx-auto mt-10 grid max-w-4xl gap-6 sm:grid-cols-2">
          {featuredPlans.map((fp) => {
            const [whole, cents] = fp.price.toFixed(2).split('.');
            return (
              <article key={`${fp.tier}-${fp.name}`} className={`card relative flex flex-col p-6 ${fp.badge ? 'pulse-glow' : ''}`}>
                {fp.badge && (
                  <span className="grad-btn absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold">{fp.badge}</span>
                )}
                <h3 className="font-display text-xl font-bold uppercase tracking-wide text-slate-900">{fp.tier} — {fp.name}</h3>
                {fp.perMonth && <p className="mt-1 text-xs text-slate-500">{fp.perMonth} (instead of {'$'}{fp.baseMonthly}/mo)</p>}
                <p className="mt-3 flex items-start text-slate-900">
                  <span className="mt-2 text-lg font-bold">$</span>
                  <span className="font-display text-5xl font-bold leading-none">{whole}</span>
                  <span className="mt-2 text-lg font-bold">.{cents}</span>
                </p>
                <ul className="mt-5 flex-1 space-y-1.5 text-sm text-slate-600">
                  {fp.features.slice(0, 5).map((f) => <li key={f}>✓ {f}</li>)}
                </ul>
                <a href={BUY_LINK} className="mt-5 block rounded-full border-2 border-slate-900 px-4 py-3 text-center text-sm font-bold text-slate-900">Buy Now</a>
                <a href={TRIAL_LINK} className="grad-btn mt-3 block rounded-full px-4 py-3 text-center text-sm font-bold">Start Free Trial</a>
                <p className="mt-3 text-center text-xs text-slate-500">Try free for 24 hours first — no card needed — or buy now.</p>
              </article>
            );
          })}
        </div>
        <p className="mt-8 text-center"><Link href="/plans" className="font-bold text-brand-dark">See all 14 plans &amp; prices →</Link></p>
      </section>

      {/* DEVICE GRID */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <p className="text-center text-sm font-bold tracking-[0.25em] text-[#0891b2]">EVERY SCREEN YOU OWN</p>
        <h2 className="mt-2 text-center font-display text-4xl font-bold text-slate-900">Works on your devices</h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-slate-500">One subscription, every screen — Firestick, Smart TV, Android TV, Apple TV, phones, tablets and computers.</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DEVICES.map((d) => (
            <div key={d.id} className="card p-5">
              <h3 className="text-base font-bold text-slate-900">{d.name}</h3>
              <p className="mt-1 text-sm text-slate-500">{d.note}</p>
              <p className="mt-2 text-xs font-semibold text-[#0891b2]">App: {d.app}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center"><Link href="/install" className="font-bold text-brand-dark">See the step-by-step install guide →</Link></p>
      </section>

      {/* INSTALL STEPS */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <p className="text-center text-sm font-bold tracking-[0.25em] text-[#0891b2]">GET STARTED IN 3 STEPS</p>
        <h2 className="mt-2 text-center font-display text-4xl font-bold text-slate-900">Watching in five minutes</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {[
            { n: '1', t: 'Start your free trial', d: 'Message us on WhatsApp — activation takes a few minutes, no card details needed.' },
            { n: '2', t: 'Install your player app', d: 'Firestick: IBO Pro Player via Downloader (ask on WhatsApp for the current code). Smart TV, Android, iOS and more — see the install page.' },
            { n: '3', t: 'Watch everything', d: 'Log in with the details we send you and enjoy 57,000+ channels and 185,000+ movies and series.' },
          ].map((s) => (
            <div key={s.n} className="card p-6">
              <p className="font-display text-4xl font-bold grad-text">{s.n}</p>
              <h3 className="mt-2 text-lg text-slate-900">{s.t}</h3>
              <p className="mt-1 text-sm text-slate-500">{s.d}</p>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-8 flex w-full max-w-sm flex-col gap-3">
          <a href={BUY_LINK} className="block rounded-full border-2 border-slate-900 px-7 py-3 text-center font-bold text-slate-900">BUY NOW</a>
          <a href={TRIAL_LINK} className="grad-btn pulse-glow block rounded-full px-7 py-3 text-center font-bold">START MY FREE TRIAL</a>
        </div>
      </section>

      {/* LATEST ARTICLES */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <p className="text-center text-sm font-bold tracking-[0.25em] text-[#0891b2]">PREMIUM IPTV GUIDES</p>
        <h2 className="mt-2 text-center text-3xl font-bold text-slate-900">Latest premium guides</h2>
        <p className="mt-2 text-center text-slate-500">{ARTICLES.length} guides on premium IPTV in the USA — 4K, sports, PPV, setup and troubleshooting.</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((a) => <ArticleCard key={a.slug} article={a} />)}
        </div>
        <p className="mt-8 text-center"><Link href="/blog" className="font-bold text-brand-dark">See all guides →</Link></p>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-4 py-16">
        <h2 className="text-center text-3xl font-bold text-slate-900">Frequently asked questions</h2>
        <div className="mt-8 space-y-4">
          {HOME_FAQ.map((f) => (
            <details key={f.q} className="card p-5">
              <summary className="cursor-pointer font-semibold text-slate-900">{f.q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="mx-auto mt-8 flex w-full max-w-sm flex-col gap-3">
          <a href={BUY_LINK} className="block rounded-full border-2 border-slate-900 px-7 py-3 text-center font-bold text-slate-900">BUY NOW</a>
          <a href={TRIAL_LINK} className="grad-btn pulse-glow block rounded-full px-7 py-3 text-center font-bold">START MY FREE TRIAL</a>
        </div>
      </section>
    </>
  );
}
