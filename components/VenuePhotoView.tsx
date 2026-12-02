'use client';

import Image from 'next/image';
import { useState } from 'react';

type Photo = { src: string; alt: string; sourceUrl: string; credit: string };
type Props = {
  photo: Photo | null;
  illustration: string | null;
  variant: 'card' | 'detail' | 'editorial';
  eager: boolean;
};

export default function VenuePhotoView({ photo, illustration, variant, eager }: Props) {
  const [photoFailed, setPhotoFailed] = useState(false);
  const [illustrationFailed, setIllustrationFailed] = useState(false);
  const visiblePhoto = photoFailed ? null : photo;
  const src = visiblePhoto?.src ?? (illustrationFailed ? null : illustration);
  const detail = variant === 'detail';
  const editorial = variant === 'editorial';

  return (
    <figure id={detail ? 'venue-photo' : undefined} className={detail ? 'scroll-mt-20' : editorial ? '' : 'mb-4'}>
      {src && (
        <div className={'relative overflow-hidden bg-stone-100 ' + (editorial ? 'rounded-none ' : 'rounded-xl ') + (detail && photo ? 'aspect-[16/9]' : 'aspect-[16/10]')}>
          <Image key={src} src={src} alt={visiblePhoto?.alt ?? ''} fill loading={eager ? 'eager' : undefined} fetchPriority={eager ? 'high' : undefined} sizes={detail ? '(max-width: 768px) 100vw, 900px' : '(max-width: 768px) 100vw, 420px'} className="object-cover" onError={visiblePhoto ? () => setPhotoFailed(true) : () => setIllustrationFailed(true)} />
        </div>
      )}
      <figcaption className={'mt-1.5 text-xs ' + (detail ? 'text-stone-300' : editorial ? 'px-4 pb-1 text-stone-600' : 'text-stone-600')}>
        {visiblePhoto ? <a href={visiblePhoto.sourceUrl} target="_blank" rel="noopener noreferrer" className={detail ? 'inline-flex min-h-11 items-center underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300' : 'underline underline-offset-2'}>
          사진 출처 · {visiblePhoto.credit}
        </a> : <span>{src ? (detail ? 'KULT 일러스트 · 실제 공간 사진이 아니에요' : 'KULT 일러스트 · 실제 사진 아님') : '공간 이미지를 불러오지 못했어요.'}</span>}
      </figcaption>
    </figure>
  );
}
