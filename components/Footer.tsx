import Link from 'next/link';
import { Logo } from './Logo';
import { EMAIL, INSTAGRAM_URL, PHONE_DISPLAY, hasPhone, telHref, whatsappHref } from '@/lib/contact';
import { FESTIVE } from '@/lib/festive';
import { TINSEL_BG, TINSEL_TILE } from './FairyLights';
import styles from './Footer.module.css';

function Snowflake({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M12 2v20M3.34 7l17.32 10M20.66 7L3.34 17" />
        <path d="M12 6l-2.2 2.2M12 6l2.2 2.2M12 18l-2.2-2.2M12 18l2.2-2.2" />
        <path d="M5.1 8.2l.8 3M18.9 15.8l-.8-3M18.9 8.2l-.8 3M5.1 15.8l.8-3" />
      </g>
    </svg>
  );
}

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className={styles.footer} role="contentinfo">
      {FESTIVE && (
        <div
          className={styles.tinsel}
          aria-hidden="true"
          style={{ backgroundImage: TINSEL_BG, backgroundSize: TINSEL_TILE }}
        />
      )}
      <div className={`container ${styles.inner}`}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Logo size="lg" dark />
            <p className={styles.tagline}>
              Proof you own, not leads you rent. Content and marketing for businesses across{' '}
              <Link href="/marketing-agency-gloucestershire" className={styles.location}>
                Gloucestershire.
              </Link>
            </p>
            {FESTIVE && (
              <p className={styles.festive}>
                <Snowflake className={styles.festiveIcon} />
                Season&rsquo;s greetings — we&rsquo;re here right through the new year.
              </p>
            )}
          </div>

          <div className={styles.columns}>
            <div className={styles.col}>
              <p className={styles.colHeading}>Pages</p>
              <ul className={styles.colLinks}>
                {[
                  { href: '/services', label: 'Services' },
                  { href: '/holiday-lets', label: 'Holiday lets' },
                  { href: '/pricing', label: 'Pricing' },
                  { href: '/work', label: 'Work' },
                  { href: '/journal', label: 'Journal' },
                  { href: '/about', label: 'About' },
                  { href: '/contact', label: 'Contact' },
                ].map(({ href, label }) => (
                  <li key={href}>
                    <Link href={href} className={styles.colLink}>{label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.col}>
              <p className={styles.colHeading}>Get in touch</p>
              <ul className={styles.colLinks}>
                <li>
                  <Link href="/contact" className={styles.colLink}>Contact us</Link>
                </li>
                {hasPhone && (
                  <>
                    <li>
                      <a href={telHref} className={styles.colLink} data-track-place="footer">{PHONE_DISPLAY}</a>
                    </li>
                    <li>
                      <a href={whatsappHref} className={styles.colLink} data-track-place="footer" target="_blank" rel="noopener noreferrer">
                        WhatsApp us
                      </a>
                    </li>
                  </>
                )}
                <li>
                  <a href={`mailto:${EMAIL}`} className={styles.colLink}>
                    {EMAIL}
                  </a>
                </li>
                <li>
                  <a
                    href={INSTAGRAM_URL}
                    className={styles.colLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    @torqpoint.co
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.legal}>
            &copy; {year} Torqpoint. All rights reserved.
            <span className={styles.legalSep} aria-hidden="true">·</span>
            <Link href="/privacy" className={styles.legalLink}>Privacy Policy</Link>
            <span className={styles.legalSep} aria-hidden="true">·</span>
            <Link href="/terms" className={styles.legalLink}>Terms of Use</Link>
          </p>
          <p className={styles.built}>
            Designed &amp; built in-house by{' '}
            <Link href="/services" className={styles.builtLink}>Torqpoint</Link>
            <span className="point point--sm" aria-hidden="true" />
          </p>
        </div>
      </div>
    </footer>
  );
}
