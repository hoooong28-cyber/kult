import VenuePhotoView from './VenuePhotoView';
import { getVenueIllustration, getVenuePhoto } from '@/lib/venuePhotos';
import type { Cafe } from '@/lib/types';

export default function VenuePhoto({ cafe, variant = 'card', eager = false }: { cafe: Cafe; variant?: 'card' | 'detail' | 'editorial'; eager?: boolean }) {
  const photo = getVenuePhoto(cafe);
  const illustration = getVenueIllustration(cafe);
  if (!photo && !illustration) return null;

  const photoDetails = photo && { src: photo.src, alt: photo.alt, sourceUrl: photo.source_url, credit: photo.credit };
  return <VenuePhotoView key={JSON.stringify([cafe.id, photo?.src, illustration])} photo={photoDetails} illustration={illustration} variant={variant} eager={eager} />;
}
