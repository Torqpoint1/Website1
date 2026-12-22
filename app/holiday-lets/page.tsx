import type { Metadata } from 'next';
import Link from 'next/link';
import { ScrollReveal } from '@/components/ScrollReveal';
import { FaqAccordion } from '@/components/services/Faq';
import { LarkfieldAssets } from '@/components/work-assets/LarkfieldAssets';
import { pageMetadata } from '@/lib/seo';
import styles from './page.module.css';

/* TODO: swap for a real scheduling link (Calendly / Cal.com / Google) when
   one exists. Until then the call CTA goes to the contact form, pre-tagged. */
const BOOKING_HREF = '/contact/?interest=holiday-lets';

export const metadata: Metadata = pageMetadata({
  path: '/holiday-lets/',
  title: 'Holiday lets — win more direct bookings',
  description:
    'For Cotswold holiday-let owners with three or more properties: a direct-booking site, a welcome card with a QR code and guest emails, so more guests book direct and less goes on commission.',
});

const WHAT_YOU_GET = [
  {
    h: 'A direct-booking site',
    p: 'A website for your properties built on established booking software, so dates and payments are handled properly — not a half-built system of our own.',
  },
  {
    h: 'A welcome card with a QR code',
    p: 'A card for each property. Guests scan it and book direct next time, straight from the kitchen table.',
  },
  {
    h: '“Book direct next time” emails',
    p: 'A short, friendly run of emails to guests who have agreed to hear from you — nudging the next stay towards a direct booking.',
  },
  {
    h: 'Monthly content and a report',
    p: 'A monthly email, a few social posts, and a one-page report so you can see what’s working. We run it; you get on with the guests.',
  },
];

const STEPS = [
  { n: '01', h: 'A 15-minute call', p: 'Tell us about your properties and how bookings come in now. No pressure, no jargon.' },
  { n: '02', h: 'We set it up', p: 'We build the direct-booking site, the welcome cards and the email run, and get it all live.' },
  { n: '03', h: 'We run it monthly', p: 'Each month: the email, the posts and the report. You can stop whenever you like.' },
];

const FAQS = [
  {
    q: 'Do I have to leave Airbnb?',
    a: 'No. Keep Airbnb and the other platforms for reaching new guests — they’re good at that. The aim is simply that guests who’ve already stayed come back direct next time, where there’s no commission to pay.',
  },
  {
    q: 'Do you guarantee bookings?',
    a: 'No. Nobody honestly can. We build the site, the welcome cards and the emails that make booking direct the easy choice, and we run the monthly content. What the bookings do from there depends on your properties, your rates and your area.',
  },
  {
    q: 'Who owns the site and the guest list?',
    a: 'You do. The website, the content and the guest list are yours. If you ever stop working with us, you keep all of it.',
  },
  {
    q: 'Can I cancel?',
    a: 'Yes — with 30 days’ notice, any time. There’s no long contract.',
  },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map(f => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

export default function HolidayLetsPage() {
  return (
    <>
      {/* ── Hero ──────────────────────────────────────────── */}
      <div className={styles.pageHeader}>
        <div className="container">
          <ScrollReveal stagger>
            <p className="eyebrow">
              <span className="point point--sm" aria-hidden="true" />
              Holiday lets · The Cotswolds
            </p>
            <h1 className={styles.pageTitle}>
              Stop renting your guests. <span className={styles.forge}>Start owning your bookings.</span>
            </h1>
            <p className={styles.pageIntro}>
              Airbnb now charges most hosts a{' '}
              <a href="https://www.airbnb.com/support/article/1857" target="_blank" rel="noopener noreferrer">
                15.5% service fee
              </a>
              . We help Cotswold holiday-let owners win more repeat and direct bookings, so
              less of every stay goes out in commission. Built for owners and managers with
              three or more properties.
            </p>
            <div className={styles.heroCtas}>
              <Link href={BOOKING_HREF} className="btn btn-primary" data-track="book_call_click" data-track-place="holiday-lets-hero">
                Book a 15-minute call
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* ── What you get ──────────────────────────────────── */}
      <section className={`section ${styles.section}`} aria-labelledby="get-heading">
        <div className="container">
          <ScrollReveal className="section-header" stagger direction="left">
            <p className="index-label">
              <span className="index-label__num">01</span>
              <span className="point point--sm" aria-hidden="true" />
              What you get
            </p>
            <h2 id="get-heading">Everything pointed at one thing: the direct booking.</h2>
          </ScrollReveal>
          <ScrollReveal className={styles.getGrid} stagger direction="scale">
            {WHAT_YOU_GET.map(item => (
              <article key={item.h} className={`card ${styles.getCard}`}>
                <h3 className={styles.getCardTitle}>{item.h}</h3>
                <p className={styles.getCardDesc}>{item.p}</p>
              </article>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* ── How it works ──────────────────────────────────── */}
      <section className={`section ${styles.section}`} aria-labelledby="how-heading">
        <div className="container">
          <ScrollReveal className="section-header" stagger direction="left">
            <p className="index-label">
              <span className="index-label__num">02</span>
              <span className="point point--sm" aria-hidden="true" />
              How it works
            </p>
            <h2 id="how-heading">Three steps, then it runs.</h2>
          </ScrollReveal>
          <ScrollReveal className={styles.steps} stagger>
            {STEPS.map(s => (
              <div key={s.n} className={styles.step}>
                <span className={styles.stepNum} aria-hidden="true">{s.n}</span>
                <h3 className={styles.stepTitle}>{s.h}</h3>
                <p className={styles.stepDesc}>{s.p}</p>
              </div>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* ── Price ─────────────────────────────────────────── */}
      <section className={`section ${styles.priceSection}`} aria-labelledby="price-heading">
        <div className="container">
          <ScrollReveal className="section-header" stagger direction="left">
            <p className="index-label">
              <span className="index-label__num">03</span>
              <span className="point point--sm" aria-hidden="true" />
              Price
            </p>
            <h2 id="price-heading">Simple, and yours to stop any time.</h2>
          </ScrollReveal>
          <ScrollReveal className={styles.priceCard}>
            <div className={styles.priceRow}>
              <div className={styles.priceItem}>
                <span className={styles.priceAmount}>£500</span>
                <span className={styles.priceUnit}>one-off setup</span>
              </div>
              <span className={styles.pricePlus} aria-hidden="true">then</span>
              <div className={styles.priceItem}>
                <span className={styles.priceAmount}>£150</span>
                <span className={styles.priceUnit}>a month</span>
              </div>
            </div>
            <p className={styles.priceNote}>
              Cancel with 30 days’ notice. Booking software and card-processing fees are
              charged separately by those providers, not by us.
            </p>
            <Link href={BOOKING_HREF} className="btn btn-primary" data-track="book_call_click" data-track-place="holiday-lets-price">
              Book a 15-minute call
            </Link>
          </ScrollReveal>

          {/* Who it's not for */}
          <ScrollReveal>
            <aside className={styles.notFor} aria-label="Who this isn't for">
              <p>
                <strong>Who it’s not for.</strong> If you have a single property, the
                saving on commission may not cover the cost — it’s built for owners and
                managers running three or more.
              </p>
            </aside>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Concept sample ────────────────────────────────── */}
      <section className={`section ${styles.sampleSection}`} aria-labelledby="sample-heading">
        <div className="container">
          <ScrollReveal className="section-header" stagger direction="left">
            <p className="index-label">
              <span className={styles.conceptTag}>Concept</span>
              <span className="point point--sm" aria-hidden="true" />
              A sample
            </p>
            <h2 id="sample-heading">What it looks like, on an invented collection.</h2>
            <p>
              Larkfield Cottages is a concept — the business is invented to show the
              standard of work. There are no working payments or calendar here.{' '}
              <Link href="/work/larkfield-cottages-cotswold-collection/" className={styles.sampleLink}>
                See the full sample →
              </Link>
            </p>
          </ScrollReveal>
        </div>
        <ScrollReveal>
          <LarkfieldAssets />
        </ScrollReveal>
      </section>

      {/* ── FAQ ───────────────────────────────────────────── */}
      <section className={`section ${styles.faqSection}`} aria-labelledby="faq-heading">
        <div className="container">
          <ScrollReveal className="section-header" stagger direction="left">
            <p className="index-label">
              <span className="index-label__num">04</span>
              <span className="point point--sm" aria-hidden="true" />
              FAQ
            </p>
            <h2 id="faq-heading">Good questions, straight answers.</h2>
          </ScrollReveal>
          <ScrollReveal className={styles.faqWrap}>
            <FaqAccordion items={FAQS} />
          </ScrollReveal>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      </section>

      {/* ── CTA ───────────────────────────────────────────── */}
      <section className="cta-band cta-band--forge" aria-label="Call to action">
        <div className="container">
          <div className="cta-band__inner">
            <p className="cta-band__statement">
              Fewer platform fees. Bookings you own.
            </p>
            <div className={styles.ctaPair}>
              <Link href={BOOKING_HREF} className="btn btn-ghost-light" data-track="book_call_click" data-track-place="holiday-lets-cta">
                Book a 15-minute call
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
