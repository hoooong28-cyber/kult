import { notFound } from 'next/navigation';
import HomePage from '../../page';
import { pickPurposes, resolvePickPurpose } from '@/lib/editorialPicks';

export const dynamicParams = false;
export function generateStaticParams() {
  return pickPurposes.map(({ id }) => ({ purpose: id }));
}

export default async function PrerenderedAreaChoice({ params }: { params: Promise<{ purpose: string }> }) {
  const { purpose } = await params;
  if (!resolvePickPurpose(purpose)) notFound();
  return HomePage({ searchParams: Promise.resolve({ purpose }) });
}
