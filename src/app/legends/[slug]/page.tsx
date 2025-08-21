import { getLegendBySlug } from "@/data/legends";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LegendPageClient from "./LegendPageClient";

type PageProps = {
  params?: Promise<{ slug: string }>;
  searchParams?: Promise<Record<string, any>>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = params ? await params : ({} as any);
  const legend = getLegendBySlug(slug);
  if (!legend) return { title: "Leyenda no encontrada" };
  return {
    title: `${legend.nombre} — Initial D`,
    description: `${legend.nombre}: logros e influencia en Initial D y el automovilismo`,
  };
}

export default async function LegendPage({ params }: PageProps) {
  const { slug } = params ? await params : ({} as any);
  const legend = getLegendBySlug(slug);
  if (!legend) return notFound();
  
  return <LegendPageClient legend={legend} />;
}