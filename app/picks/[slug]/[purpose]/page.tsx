import { notFound } from 'next/navigation';
import { pickPurposes, picks, resolvePickPurpose } from '@/lib/editorialPicks';
import NeighborhoodPage, { generateMetadata as neighborhoodMetadata } from '../page';
import CityPage, { generateMetadata as cityMetadata } from '../../page';

type Props = { params: Promise<{ slug: string; purpose: string }> };
const citySlug = 'all';

export const dynamicParams = false;

// Public catalog contents are bundled with the deployment and need no live
// request data. Leave existing ?purpose= shared links and their semantics intact.
export function generateStaticParams() {
  return [citySlug, ...picks.map(pick => pick.slug)].flatMap(slug =>
    pickPurposes.map(({ id }) => ({ slug, purpose: id })));
}

async function inputs({ params }: Props) {
  const { slug, purpose } = await params;
  if (!resolvePickPurpose(purpose)) notFound();
  const searchParams = Promise.resolve({ purpose });
  return { slug, searchParams, params: Promise.resolve({ slug }) };
}

export async function generateMetadata(props: Props) {
  const input = await inputs(props);
  const metadata = input.slug === citySlug ? await cityMetadata(input) : await neighborhoodMetadata(input);
  const purpose = (await input.searchParams).purpose;
  return { ...metadata, alternates: { canonical: (input.slug === citySlug ? '/picks' : '/picks/' + input.slug) + '?purpose=' + purpose } };
}

export default async function StaticPurposeResults(props: Props) {
  const input = await inputs(props);
  return input.slug === citySlug ? CityPage(input) : NeighborhoodPage(input);
}
