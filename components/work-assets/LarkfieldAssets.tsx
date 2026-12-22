import type { Post } from '@/lib/content';
import styles from './LarkfieldAssets.module.css';

/* Decorative, non-functional QR block for the welcome-card mock-up.
   Deterministic pattern — it is a mock-up, not a scannable code. */
function FauxQR() {
  const cells = 11;
  let s = 20241210;
  const on = (r: number, c: number) => {
    // finder squares in three corners
    const finder = (br: number, bc: number) =>
      r >= br && r < br + 3 && c >= bc && c < bc + 3;
    if (finder(0, 0) || finder(0, cells - 3) || finder(cells - 3, 0)) {
      const inset = (br: number, bc: number) => r === br + 1 && c === bc + 1;
      const edge = (br: number, bc: number) =>
        r === br || r === br + 2 || c === bc || c === bc + 2;
      if (finder(0, 0)) return edge(0, 0) || inset(0, 0);
      if (finder(0, cells - 3)) return edge(0, cells - 3) || inset(0, cells - 3);
      return edge(cells - 3, 0) || inset(cells - 3, 0);
    }
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296 > 0.55;
  };
  const rects: React.ReactNode[] = [];
  for (let r = 0; r < cells; r++)
    for (let c = 0; c < cells; c++)
      if (on(r, c)) rects.push(<rect key={`${r}-${c}`} x={c} y={r} width={1} height={1} />);
  return (
    <svg className={styles.qr} viewBox={`0 0 ${cells} ${cells}`} aria-hidden="true">
      {rects}
    </svg>
  );
}

/* Sample brand assets for the Larkfield Cottages concept: a direct-booking
   page, a welcome card with a QR code, and a guest email. Self-contained;
   `post` is accepted so it can render from the BrandAssets dispatcher. */
export function LarkfieldAssets(_props: { post?: Post }) {
  return (
    <section className={styles.lark} aria-label="Sample assets for Larkfield Cottages">
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;1,9..144,400&family=Jost:wght@300;400;500&display=swap"
      />
      <div className={styles.inner}>
        {/* 01 Identity */}
        <p className={styles.kicker}><span>01</span> Identity</p>
        <div className={styles.identity}>
          <p className={styles.wordmark}>Larkfield<br />Cottages</p>
          <p className={styles.tagline}>Self-catering · The Cotswolds</p>
          <ul className={styles.swatches} aria-hidden="true">
            <li><span style={{ background: '#2C2A24' }} />Ink</li>
            <li><span style={{ background: '#5E6A4E' }} />Moss</li>
            <li><span style={{ background: '#9C6B3F' }} />Clay</li>
            <li><span style={{ background: '#B8AE9C' }} />Stone</li>
            <li><span style={{ background: '#F2ECE0', border: '1px solid #E3DAC9' }} />Oat</li>
          </ul>
        </div>

        {/* 02 Booking page */}
        <p className={styles.kicker}><span>02</span> Direct-booking page</p>
        <div className={styles.browser}>
          <div className={styles.browserBar}>
            <span /><span /><span />
            <p className={styles.url}>larkfieldcottages.co.uk</p>
          </div>
          <div className={styles.site}>
            <div className={styles.siteHero}>
              <p className={styles.siteEyebrow}>Four stone cottages · near Northleach</p>
              <p className={styles.siteTitle}>Book direct. No middleman.</p>
              <p className={styles.siteLead}>
                Four cottages around an old Cotswold farmyard, let by the people who look
                after them. Check dates and book the one that suits.
              </p>
              <span className={styles.siteBtn}>Check dates →</span>
            </div>
            <div className={styles.siteGrid}>
              {['The Barn', 'Lark', 'Swift', 'Wren'].map((n, i) => (
                <div key={n} className={styles.cot}>
                  <div className={styles.cotPhoto} data-i={i} />
                  <p className={styles.cotName}>{n}</p>
                  <p className={styles.cotMeta}>{i === 0 ? 'Sleeps 6' : 'Sleeps 2'}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 03 Welcome card + QR */}
        <p className={styles.kicker}><span>03</span> Welcome card</p>
        <div className={styles.card}>
          <div className={styles.cardText}>
            <p className={styles.cardHead}>Loved it?</p>
            <p className={styles.cardBody}>
              Skip the booking sites next time — scan to book direct with us. Same
              cottages, booked straight with the owners.
            </p>
            <p className={styles.cardSign}>— Larkfield Cottages</p>
          </div>
          <div className={styles.cardQr}>
            <FauxQR />
            <p className={styles.qrLabel}>Scan to book direct</p>
          </div>
        </div>

        {/* 04 Guest email */}
        <p className={styles.kicker}><span>04</span> Guest email</p>
        <div className={styles.email}>
          <div className={styles.emailHead}>
            <p><b>Larkfield Cottages</b></p>
            <p className={styles.emailSub}>Your cottage is still here when you want it</p>
          </div>
          <div className={styles.emailBody}>
            <p>Hello again —</p>
            <p>
              Thanks for staying at Larkfield earlier this year. If you fancy coming
              back, you can book straight with us next time — just reply, or use the
              button below. We&rsquo;ll always hold a date where we can.
            </p>
            <span className={styles.emailBtn}>Book direct →</span>
          </div>
        </div>
      </div>
    </section>
  );
}
