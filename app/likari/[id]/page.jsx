import { notFound } from 'next/navigation';
import { BRAND, DOCTORS } from '../../client';
import DoctorView from './DoctorView';

export function generateStaticParams() {
  return DOCTORS.map((d) => ({ id: d.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const d = DOCTORS.find((x) => x.id === id);
  return { title: d ? `${d.named ? d.name : d.full} — ${BRAND.name}` : BRAND.name };
}

export default async function Page({ params }) {
  const { id } = await params;
  if (!DOCTORS.some((d) => d.id === id)) notFound();
  return <DoctorView id={id} />;
}
