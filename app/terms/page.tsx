import type { Metadata } from 'next';
import Link from 'next/link';
import { ScrollReveal } from '@/components/ScrollReveal';
import { pageMetadata } from '@/lib/seo';
import styles from './page.module.css';

export const metadata: Metadata = pageMetadata({
  path: '/terms/',
  title: 'Terms of Use',
  description:
    'The terms for using the Torqpoint website, including how our content and concept work may be used.',
});

const LAST_UPDATED = '22 December 2026';

export default function TermsPage() {
  return (
    <>
      <div className={styles.pageHeader}>
        <div className="container">
          <ScrollReveal stagger>
            <p className="eyebrow">
              <span className="point point--sm" aria-hidden="true" />
              Terms
            </p>
            <h1 className={styles.pageTitle}>Terms of Use</h1>
            <p className={styles.updated}>Last updated: {LAST_UPDATED}</p>
          </ScrollReveal>
        </div>
      </div>

      <section className={`section ${styles.bodySection}`} aria-label="Terms of use">
        <div className="container">
          <div className={styles.prose}>
            <p className={styles.draftNote}>
              <strong>Draft for review.</strong> This page is a working draft. Please
              have it checked against your business details before you rely on it as your
              final terms.
            </p>

            <p className={styles.lead}>
              These terms cover your use of the Torqpoint website at torqpoint.com. By
              using the site you accept them. If you don&rsquo;t, please don&rsquo;t use
              the site.
            </p>

            <h2>Who we are</h2>
            <p>
              This website is run by Torqpoint, a content and marketing studio based in
              Gloucestershire, United Kingdom. You can reach us at{' '}
              <a href="mailto:info@torqpoint.com">info@torqpoint.com</a>.
            </p>

            <h2>Using this website</h2>
            <p>
              You may use this site for your own information and to get in touch with us.
              Please don&rsquo;t misuse it — that includes trying to break or disrupt it,
              copying it wholesale, or using it for anything unlawful.
            </p>

            <h2>Our content</h2>
            <p>
              The text, design, images and code on this site belong to Torqpoint, or are
              used with permission, unless stated otherwise. You&rsquo;re welcome to share
              links to our pages. Please don&rsquo;t reproduce or republish our content
              without asking us first.
            </p>

            <h2>About the concept projects</h2>
            <p>
              Some of the work shown on this site is marked <em>Concept</em>. These are
              sample projects created to show the standard of our work. The businesses in
              them are invented, and the projects don&rsquo;t describe real clients or
              real results. Anything not marked Concept is our own work or is used with
              permission.
            </p>

            <h2>Enquiries, prices and quotes</h2>
            <p>
              Nothing on this site is a binding offer. Any prices shown are a guide, and
              the details of any work we do for you are set out and agreed separately
              before we start. If something on the site and something we&rsquo;ve agreed
              with you ever disagree, what we&rsquo;ve agreed with you comes first.
            </p>

            <h2>Links to other sites</h2>
            <p>
              Where we link to other websites, we do so for convenience. We don&rsquo;t
              control them and aren&rsquo;t responsible for their content.
            </p>

            <h2>Liability</h2>
            <p>
              We take reasonable care to keep this site accurate and available, but we
              can&rsquo;t promise it will always be error-free or uninterrupted, and we
              provide it &ldquo;as is&rdquo;. As far as the law allows, we&rsquo;re not
              liable for any loss arising from your use of the site. Nothing in these
              terms limits any liability that can&rsquo;t be limited under law.
            </p>

            <h2>Changes</h2>
            <p>
              We may update the site and these terms from time to time. When we do,
              we&rsquo;ll change the &ldquo;last updated&rdquo; date above. This is the
              current version.
            </p>

            <h2>Governing law</h2>
            <p>
              These terms are governed by the law of England and Wales, and any dispute
              will be dealt with by the courts of England and Wales.
            </p>

            <p className={styles.footNote}>
              Questions about any of this? Just{' '}
              <Link href="/contact">get in touch</Link>. See also our{' '}
              <Link href="/privacy">Privacy Policy</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
