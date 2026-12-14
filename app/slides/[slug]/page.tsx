import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { SlideViewer } from "@/components/SlideViewer";
import { supplements } from "@/content/decks";

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(supplements).map((slug) => ({ slug }));
}

export const viewport: Viewport = { viewportFit: "cover" };

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  return { title: supplements[slug]?.title };
}

/** A supporting deck that a case-study slide links to. */
export default async function SlidesPage({ params }: { params: Params }) {
  const { slug } = await params;
  const deck = supplements[slug];
  if (!deck) notFound();

  return (
    <Container className="flex flex-col gap-6 pt-3">
      <h1 className="text-[28px] font-semibold leading-[1.1] tracking-[-0.28px] text-headline">
        {deck.title}
      </h1>
      <SlideViewer deck={deck} title={deck.title} />
    </Container>
  );
}
