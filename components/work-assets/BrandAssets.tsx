import type { Post } from '@/lib/content';
import { FoxgloveAssets } from './FoxgloveAssets';
import { MaeveAssets } from './MaeveAssets';
import { FieldhouseAssets } from './FieldhouseAssets';
import { CartshedAssets } from './CartshedAssets';
import { LarkfieldAssets } from './LarkfieldAssets';
import { AshcroftAssets } from './AshcroftAssets';
import { MarshValeAssets } from './MarshValeAssets';
import { JobStoryAssets } from './JobStoryAssets';

/* Renders the per-brand sample-asset section for a concept case study,
   each in its own scoped brand identity. */
export function BrandAssets({ post }: { post: Post }) {
  switch (post.slug) {
    case 'foxglove-and-fern-wedding-florist':
      return <FoxgloveAssets post={post} />;
    case 'maeve-clarke-interiors-townhouse':
      return <MaeveAssets post={post} />;
    case 'fieldhouse-landscapes-cotswold-garden':
      return <FieldhouseAssets post={post} />;
    case 'the-old-cartshed-holiday-let':
      return <CartshedAssets post={post} />;
    case 'larkfield-cottages-cotswold-collection':
      return <LarkfieldAssets post={post} />;
    case 'ashcroft-joinery-oak-staircase':
      return <AshcroftAssets post={post} />;
    case 'marsh-vale-bathrooms-wet-room':
      return <MarshValeAssets post={post} />;
    default:
      return <JobStoryAssets post={post} />;
  }
}
