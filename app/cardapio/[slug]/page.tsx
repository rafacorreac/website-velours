import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MENU_ITEMS, getMenuItemBySlug } from "@/lib/menu";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { MenuItemContent } from "./MenuItemContent";

export function generateStaticParams() {
  return MENU_ITEMS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getMenuItemBySlug(slug);
  if (!item) return {};
  return {
    title: `${item.name} — VELOURS`,
    description: item.shortDescription,
    openGraph: {
      title: item.name,
      description: item.shortDescription,
      images: [{ url: item.heroImage }],
      type: "website",
    },
  };
}

export default async function MenuItemPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getMenuItemBySlug(slug);
  if (!item) notFound();

  return (
    <>
      <Navbar />
      <MenuItemContent slug={slug} />
      <Footer />
      <WhatsAppFab />
    </>
  );
}
