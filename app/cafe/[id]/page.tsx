import { naverMapSearchUrl, naverVenueMapLink } from '@/lib/naverPlaceLinks';
import VenuePhoto from '@/components/VenuePhoto';
import VenueMenu from '@/components/VenueMenu';
import { getVenueMenu } from '@/lib/venueMenus';
import { getVenueIllustration, getVenuePhoto } from '@/lib/venuePhotos';
import React from 'react';
import CatalogDetailSave from '@/components/CatalogDetailSave';
import StoryCards from '@/components/StoryCards';
import { storiesForPlace } from '@/lib/stories';
import { PageInteraction, MapLink, SourceLink, ShareButton } from '@/components/Interaction';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCafeById } from '@/lib/curators';
import FreshnessBadge from '@/components/FreshnessBadge';
import NaverMap from '@/components/map/NaverMap';
import {
  ArrowLeft,
  MapPin,
  Clock,
  Quote,
  ExternalLink,
  ShieldCheck,
  Volume2,
  Globe,
  CreditCard,
  Baby,
  Plug,
  HelpCircle,
  ArrowRight,
} from 'lucide-react';

interface PageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ save?: string | string[] }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  const cafe = await getCafeById(id);
  if (!cafe) return { title: 'Cafe Not Found — Seoul Expat Cafes' };
  if (cafe.business_status === 'closed') return {
    title: `${cafe.name_local} · 영업 종료 | KULT`,
    description: '영업을 종료한 지점의 보관 기록입니다.',
    robots: { index: false, follow: true },
  };

  const images = (cafe as { images?: string[] }).images || [];

  return {
    title: `${cafe.name} (${cafe.name_local}) — Seoul Expat Cafe Review | KULT`,
    description: `Curated recommendation for ${cafe.name} in ${cafe.neighborhood}, Seoul. ${cafe.notes}`,
    other: {
      ...(cafe.lat !== null && cafe.lng !== null ? { 'geo.position': `${cafe.lat};${cafe.lng}` } : {}),
      'geo.region': 'KR-11',
      'geo.placename': `${cafe.neighborhood}, Seoul`,
    },
    openGraph: {
      title: `${cafe.name} (${cafe.name_local}) — KULT Magazine`,
      description: `Curated recommendation for ${cafe.name} in ${cafe.neighborhood}, Seoul. ${cafe.notes}`,
      images: images.length > 0 ? [images[0]] : [],
    },
  };
}

export default async function CafeDetailPage({ params, searchParams }: PageProps) {
  const { id } = await params;
  const cafe = await getCafeById(id);

  if (!cafe) {
    notFound();
  }

  if (cafe.business_status === 'closed') {
    return (
      <main className="min-h-screen bg-stone-950 text-stone-100">
        <div className="mx-auto max-w-3xl space-y-5 px-5 py-12">
          <Link href="/archive" className="inline-flex items-center gap-2 text-sm text-amber-300 underline">
            <ArrowLeft className="h-4 w-4" /> 내 KULT로 돌아가기
          </Link>
          <p className="inline-block rounded-lg border border-stone-700 bg-stone-800 px-3 py-1 text-sm font-semibold">영업 종료</p>
          <h1 className="font-serif text-3xl font-bold max-md:text-[clamp(1.625rem,1.2rem_+_2vw,1.875rem)] max-md:leading-[1.23] max-md:tracking-[-.038em] max-md:[overflow-wrap:anywhere]">{cafe.name_local}</h1>
          <p className="text-sm text-stone-400">이전 주소: {cafe.address}</p>
          <p className="text-stone-300">이 지점은 영업을 종료했습니다. 기존에 저장한 장소를 다시 볼 수 있도록 이 기록은 남겨두었어요.</p>
          {cafe.closure_source_url && (
            <a href={cafe.closure_source_url} target="_blank" rel="noopener noreferrer" className="inline-block text-sm text-stone-300 underline">
              영업 종료 안내 출처 보기 ↗
            </a>
          )}
        </div>
      </main>
    );
  }

  const map = naverVenueMapLink(cafe);
  const saveStatus = (await searchParams).save;
  const primaryCurator = cafe.curators[0];
  const hasVenueMenu = Boolean(getVenueMenu(cafe));
  const hasVenuePhoto = Boolean(getVenuePhoto(cafe));
  const visualLabel = hasVenuePhoto ? '공간 이미지 보기' : getVenueIllustration(cafe) ? 'KULT 일러스트 보기' : null;
  const images = (cafe as { images?: string[] }).images || [];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CafeOrCoffeeShop',
    name: cafe.name,
    alternateName: cafe.name_local,
    description: cafe.notes,
    image: images,
    address: {
      '@type': 'PostalAddress',
      streetAddress: cafe.address,
      addressLocality: cafe.neighborhood,
      addressRegion: 'Seoul',
      addressCountry: 'KR',
    },
    geo: cafe.lat !== null && cafe.lng !== null ? {
      '@type': 'GeoCoordinates',
      latitude: cafe.lat,
      longitude: cafe.lng,
    } : undefined,
    hasMap: map.href,
    servesCuisine: 'Coffee, Desserts, Speciality Drinks',
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageInteraction key={id} event="place_open" place_id={id} />
      {/* Top Header Navigation */}
      <nav className="sticky top-0 z-40 bg-stone-950/90 backdrop-blur-md border-b border-stone-850 px-4 sm:px-8 py-3.5">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-stone-400 hover:text-amber-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Spots</span>
          </Link>
          <div className="flex items-center gap-2">
            <FreshnessBadge
              isDemo={cafe.is_demo}
              isDiscovery={cafe.content_status === 'discovered'}
              lastVerifiedDate={cafe.last_verified_date}
              monthsAgo={cafe.freshness.months_ago}
              isStale={cafe.freshness.is_stale}
              badgeLabel={cafe.freshness.badge_label}
            />
          </div>
        </div>
      </nav>

      {/* Main Content Container */}
      <main className="max-w-5xl mx-auto px-4 sm:px-8 py-8 sm:py-12 flex-1 w-full space-y-8">
        <div className="flex flex-wrap gap-3"><CatalogDetailSave key={id} placeId={id} status={saveStatus === 'retry' || saveStatus === 'login' ? saveStatus : undefined} /><ShareButton context={{place_id:id}} /><Link href="/archive" className="min-h-11 px-4 py-3 text-sm underline">내 KULT 보기</Link></div>
        {/* Title Header */}
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 uppercase tracking-widest mb-2">
            <MapPin className="w-3.5 h-3.5" />
            <span>{cafe.neighborhood} District</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
            <div>
              <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-stone-100 tracking-tight max-md:text-[clamp(1.625rem,1.2rem_+_2vw,1.875rem)] max-md:leading-[1.23] max-md:tracking-[-.038em] max-md:[overflow-wrap:anywhere]">
                {cafe.name}
              </h1>
              <p className="text-xl font-medium text-stone-400 mt-1 max-md:text-base max-md:[overflow-wrap:anywhere]">
                {cafe.name_local}
              </p>
            </div>

            <MapLink placeId={id}
              href={map.href}
              className="inline-flex min-h-11 items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 text-stone-950 font-semibold text-xs hover:bg-amber-300 shadow-md transition-colors self-start"
            >
              <span>{map.kind === 'place' ? '네이버 지도에서 보기' : '네이버 지도에서 상호 검색'}</span>
              <ExternalLink className="w-4 h-4" />
            </MapLink>
          </div>

          <p className="text-sm text-stone-300 mt-3 flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-stone-500 shrink-0" />
            <span>{cafe.address}</span>
            {map.kind === 'search' && cafe.address?.trim() && <MapLink placeId={id}
              href={naverMapSearchUrl(cafe.address)} className="inline-flex min-h-11 shrink-0 items-center underline underline-offset-4">주소로 검색</MapLink>}
          </p>
          {map.kind === 'search' && cafe.address?.trim() && <p className="mt-1 text-xs text-stone-400">같은 이름의 장소가 보이면 위 주소와 비교해 주세요.</p>}
          <div className="mt-2 flex flex-wrap items-center gap-x-5 text-sm text-stone-200">
            {(visualLabel || hasVenueMenu) && <nav aria-label="공간 이미지와 메뉴 바로 가기" className="flex flex-wrap gap-x-5">
              {visualLabel && <a href="#venue-photo" className="inline-flex min-h-11 items-center underline underline-offset-4">{visualLabel}</a>}
              {hasVenueMenu && <a href="#venue-menu" className="inline-flex min-h-11 items-center underline underline-offset-4">메뉴와 출처</a>}
            </nav>}
            {!hasVenueMenu && <p className="text-stone-400">아직 확인된 메뉴 정보가 없어요.</p>}
          </div>
        </div>

        <VenuePhoto cafe={cafe} variant="detail" eager />
        <VenueMenu cafe={cafe} />

        {/* Highlighted Curator Interview Commentary Quote Box */}
        <section className="p-6 sm:p-8 rounded-2xl bg-stone-900 border border-stone-800 shadow-xl relative overflow-hidden space-y-6">
          <div className="absolute top-0 right-0 w-36 h-36 bg-amber-400/5 rounded-full blur-3xl pointer-events-none" />

          <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider">
            <Quote className="w-4 h-4" />
            <span>{cafe.content_status === 'discovered' ? 'DISCOVERY NOTE · 발견 기록' : cafe.is_demo ? '테스트 장소 안내' : 'Curator Interview Commentary'}</span>
          </div>

          <blockquote className="font-serif text-xl sm:text-2xl text-stone-100 italic leading-relaxed max-md:text-base max-md:[overflow-wrap:anywhere] border-l-4 border-amber-400 pl-4 py-1">
            "{cafe.notes}"
          </blockquote>

          {cafe.discovery_source && <div className="text-sm text-stone-400 space-y-2">
            <p>기사 소개 기준의 정보입니다. 현재 운영·메뉴·공간 특징은 아직 검증하지 않았습니다.</p>
            <a className="underline underline-offset-4 text-amber-300" href={cafe.discovery_source.url} target="_blank" rel="noopener noreferrer">{cafe.discovery_source.title} · {cafe.discovery_source.published_at}</a>
            <Link href="/discoveries" className="block underline py-2">발견한 공간 모두 보기</Link>
          </div>}
          {/* Curator Profile Attribution Card */}
          {primaryCurator && (
            <div className="pt-6 border-t border-stone-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 text-stone-950 flex items-center justify-center font-serif font-extrabold text-lg shadow-md shrink-0 border border-amber-300">
                  {primaryCurator.display_name.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-serif font-bold text-stone-100 text-base">
                      {primaryCurator.display_name}
                    </p>
                    <span className="text-[11px] font-semibold text-amber-300 px-2 py-0.5 rounded bg-amber-400/10 border border-amber-400/20">
                      {primaryCurator.identity_tag}
                    </span>
                  </div>
                  <p className="text-stone-400 text-xs mt-0.5 line-clamp-1">
                    {primaryCurator.bio}
                  </p>
                </div>
              </div>

              <SourceLink source="curator"
                href={`/curator/${primaryCurator.id}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-stone-800 text-stone-200 hover:bg-stone-750 border border-stone-700 transition-colors shrink-0"
              >
                <span>{cafe.is_demo ? '테스트 공간의 전체 장소' : 'Full Curator Interview & Picks'}</span>
                <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
              </SourceLink>
            </div>
          )}
        </section>

        {/* Detailed Metadata Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Tag Specifications */}
          <div className="p-6 rounded-2xl bg-stone-900 border border-stone-800 space-y-4">
            <h3 className="font-serif text-lg font-bold text-stone-100 border-b border-stone-800 pb-3">
              Expat Friendly Specifications
            </h3>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="space-y-1">
                <span className="text-stone-400 block font-medium">Noise Level</span>
                <span className="font-semibold text-stone-200 capitalize flex items-center gap-1.5">
                  <Volume2 className="w-4 h-4 text-amber-400" />
                  {cafe.tags.noise_level}
                </span>
              </div>

              <div className="space-y-1">
                <span className="text-stone-400 block font-medium">Power Outlets</span>
                {cafe.tags.outlet_availability === 'unknown' ? (
                  <span className="text-stone-400 flex items-center gap-1">
                    <HelpCircle className="w-3.5 h-3.5 text-stone-500" /> Unverified (미확인)
                  </span>
                ) : (
                  <span className="font-semibold text-stone-200 capitalize flex items-center gap-1.5">
                    <Plug className="w-4 h-4 text-amber-400" />
                    {cafe.tags.outlet_availability}
                  </span>
                )}
              </div>

              <div className="space-y-1">
                <span className="text-stone-400 block font-medium">English Menu</span>
                <span className="font-semibold text-stone-200 flex items-center gap-1.5">
                  <Globe className="w-4 h-4 text-emerald-400" />
                  {cafe.tags.english_menu ? 'Available' : 'Korean only / Unverified'}
                </span>
              </div>

              <div className="space-y-1">
                <span className="text-stone-400 block font-medium">Price Range</span>
                <span className="font-semibold text-amber-300">
                  {cafe.tags.price_range}
                </span>
              </div>

              <div className="space-y-1">
                <span className="text-stone-400 block font-medium">Kid-Free Zone</span>
                <span className="font-semibold text-stone-200 flex items-center gap-1.5">
                  <Baby className="w-4 h-4 text-amber-400" />
                  {cafe.tags.kid_free_zone === null ? 'Unverified (미확인)' : cafe.tags.kid_free_zone ? 'Yes (Adults only)' : 'No / All ages'}
                </span>
              </div>

              <div className="space-y-1">
                <span className="text-stone-400 block font-medium">Card Payments</span>
                <span className="font-semibold text-stone-200 flex items-center gap-1.5">
                  <CreditCard className="w-4 h-4 text-emerald-400" />
                  {cafe.tags.card_only === null ? 'Unverified (미확인)' : cafe.tags.card_only ? 'Card Preferred' : 'Card & Cash'}
                </span>
              </div>
            </div>

            <div className="pt-3 border-t border-stone-800/80">
              <span className="text-stone-400 text-xs block mb-2 font-medium">Recommended For</span>
              <div className="flex flex-wrap gap-2">
                {cafe.tags.good_for.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-lg text-xs font-semibold bg-amber-400/15 text-amber-300 border border-amber-400/30 capitalize"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Operating Hours & Location Map */}
          <div className="p-6 rounded-2xl bg-stone-900 border border-stone-800 space-y-4 flex flex-col justify-between">
            <div>
              <h3 className="font-serif text-lg font-bold text-stone-100 border-b border-stone-800 pb-3 flex items-center justify-between">
                <span>Location & Hours</span>
                <Clock className="w-4 h-4 text-amber-400" />
              </h3>

              <div className="my-3 space-y-1 text-xs">
                <span className="text-stone-400 block font-medium">Operating Hours:</span>
                <p className="font-semibold text-stone-200 text-sm">{cafe.hours}</p>
              </div>
            </div>

            <div className="pt-2">
              <span className="text-xs text-stone-400 block mb-2 font-medium">Interactive Map Location</span>
              {cafe.lat !== null && cafe.lng !== null ? <NaverMap cafes={[cafe]} selectedCafeId={cafe.id} height="220px" /> : <p className="text-sm text-stone-400">지도 위치가 표시되지 않으면 위의 네이버 지도 링크를 이용해 주세요.</p>}
            </div>
          </div>
        </section>
        <StoryCards stories={storiesForPlace(id)} source="editorial" />
      </main>
    </div>
  );
}
