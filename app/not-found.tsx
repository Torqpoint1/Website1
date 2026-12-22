import Link from 'next/link';
import styles from './not-found.module.css';

export default function NotFound() {
  return (
    <section className={styles.wrap} aria-labelledby="nf-heading">
      <div className="container">
        <div className={styles.inner}>
          <p className="eyebrow">
            <span className="point point--sm" aria-hidden="true" />
            Error 404
          </p>
          <h1 id="nf-heading" className={styles.title}>
            Nothing at this address.
          </h1>
          <p className={styles.lead}>
            The page you were after has either moved or never existed. No harm done —
            here are the useful ways back in.
          </p>
          <div className={styles.links}>
            <Link href="/" className="btn btn-primary">Back to home</Link>
            <Link href="/work/" className="btn btn-ghost">See the work</Link>
          </div>
          <ul className={styles.more}>
            <li><Link href="/services/">Services</Link></li>
            <li><Link href="/holiday-lets/">Holiday lets</Link></li>
            <li><Link href="/journal/">Journal</Link></li>
            <li><Link href="/contact/">Contact</Link></li>
          </ul>
        </div>
      </div>
    </section>
  );
}
