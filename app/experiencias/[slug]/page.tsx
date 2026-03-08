import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EXPERIENCES, getExperienceBySlug } from "@/lib/experiences";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { ExperienceContent } from "./ExperienceContent";

export function generateStaticParams() {
  return EXPERIENCES.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const exp = getExperienceBySlug(slug);
  if (!exp) return {};
  return {
    title: `${exp.title} — VELOURS`,
    description: exp.shortDescription,
    openGraph: {
      title: exp.title,
      description: exp.tagline,
      images: [{ url: exp.heroImage }],
      type: "website",
    },
  };
}

export default async function ExperiencePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const exp = getExperienceBySlug(slug);
  if (!exp) notFound();

  return (
    <>
      <Navbar />
      <ExperienceContent slug={slug} />
      <Footer />
      <WhatsAppFab />
    </>
  );
}
