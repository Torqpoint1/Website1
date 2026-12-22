import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { LightString } from '@/components/festive/FestiveDecor';
import { getPost, getAllPosts } from '@/lib/content';
import { WorkPlaceholder } from '@/components/WorkPlaceholder';
import { BrandAssets } from '@/components/work-assets/BrandAssets';
import { marked } from 'marked';
import { pageMetadata, absoluteUrl, BASE_URL } from '@/lib/seo';
import { ORGANIZATION_ID } from '@/lib/schema';
import styles from './page.module.css';
import { Picture } from '@/components/Picture';

interface Props {
  params: { slug: string };
}

export const dynamicParams = false;

/** Map case-study service tags to their dedicated service pages. */
const SERVICE_SLUGS: Record<string, string> = {
  'Social posts': 'social-posts',
  'Case studies': 'case-studies',
  'Email & newsletters': 'email-newsletters',
  'Blog articles': 'blog-articles',
  'Google Business posts': 'google-business-posts',
  'Profiles & setup': 'profiles-setup',
  'Website design & build': 'website-design-build',
  'Job Story': 'job-story',
  Engine: 'engine',
};

function serviceHref(name: string): string {
  const slug = SERVICE_SLUGS[name];
  return slug ? `/services/${slug}` : '/services';
}

export async function generateStaticParams() {
  return getAllPosts('work').map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost('work', params.slug);
  if (!post) return {};
  const base = [post.client, post.sector].filter(Boolean).join(' — ') || post.title;
  const descBase = post.summary ?? post.excerpt ?? '';
  return pageMetadata({
    path: `/work/${params.slug}/`,
    title: post.concept ? `${base} (concept project)` : base,
    description: post.concept
      ? `Concept project — an invented business shown to demonstrate the standard of work. ${descBase}`.trim()
      : descBase,
    og: 'work',
    image: post.coverImage,
  });
}

export default async function WorkPage({ params }: Props) {
  const post = getPost('work', params.slug);
  if (!post) notFound();

  const html = await marked(post.content);

  const images = [post.coverImage, ...(post.galleryImages ?? [])].filter(Boolean) as string[];
  const caseStudyLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: post.title,
    description: post.summary ?? post.excerpt,
    url: absoluteUrl(`/work/${post.slug}/`),
    creator: { '@id': ORGANIZATION_ID },
    about: [post.sector, post.location].filter(Boolean).join(', ') || undefined,
    image: images.map(src => ({
      '@type': 'ImageObject',
      contentUrl: `${BASE_URL}${src}`,
      caption: [post.client, post.sector, post.location].filter(Boolean).join(' — '),
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudyLd) }} />
      <div className={styles.hero}>
        <div className="container">
          <Link href="/work" className={styles.back}>
            <span aria-hidden="true">←</span> Back to work
          </Link>

          {post.concept && (
            <p className={styles.conceptNotice}>
              <span className={styles.conceptTag}>Concept project</span>
              Sample work — not a real client. This shows what we&rsquo;d create for a
              business like this one.
            </p>
          )}

          {(post.sector || post.location) && (
            <p className={styles.meta}>
              {[post.sector, post.location].filter(Boolean).join(' · ')}
            </p>
          )}
          <h1 className={`${styles.title} font-serif`}>{post.title}</h1>
          {post.summary && <p className={styles.excerpt}>{post.summary}</p>}

          {post.services && post.services.length > 0 && (
            <ul className={styles.tags} aria-label="What we made">
              {post.services.map(s => (
                <li key={s}>
                  <Link href={serviceHref(s)} className={styles.tag}>{s}</Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="container">
        <div className={styles.cover}>
          {post.coverImage ? (
            <Picture
              src={post.coverImage}
              alt={[post.client, post.sector, post.location].filter(Boolean).join(' — ')}
              className={styles.coverImg}
              loading="eager"
            />
          ) : (
            <WorkPlaceholder label={post.client} />
          )}
        </div>
      </div>

      <BrandAssets post={post} />

      <article className="section">
        <div className="container">
          <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />

          {post.gallery && post.gallery.length > 0 && (
            <div className={styles.gallery}>
              {post.gallery.map((g, i) => (
                <div key={i} className={styles.galleryItem}>
                  {post.galleryImages?.includes(g) ? (
                    <Picture
                      src={g}
                      alt={`${post.client ?? 'Project'} — project photo`}
                      className={styles.galleryImg}
                      loading="lazy"
                    />
                  ) : (
                    <WorkPlaceholder />
                  )}
                </div>
              ))}
            </div>
          )}

          <p className={styles.landingNote}>
            Want your next finished project written up like this? That&rsquo;s a{' '}
            <Link href="/services/job-story/" className={styles.landingLink}>
              Job Story
            </Link>{' '}
            — or see what we do for{' '}
            <Link href="/marketing-agency-gloucestershire" className={styles.landingLink}>
              Gloucestershire businesses
            </Link>.
          </p>
        </div>
      </article>

      <section className="cta-band cta-band--forge" aria-label="Call to action">
        <LightString units={18} wire="rgba(255,255,255,0.42)" tones={['cream', 'gold', 'cream']} />
        <div className="container">
          <div className="cta-band__inner">
            <p className="cta-band__statement">
              This is what we&rsquo;d do with your work.
            </p>
            <Link href="/contact" className="btn btn-ghost-light">
              Start a project
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
