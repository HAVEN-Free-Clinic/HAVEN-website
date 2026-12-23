import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { PageHero } from "@/app/components/PageHero";
import { CreditsContent } from "@/app/components/CreditsContent";

export const metadata: Metadata = pageMetadata({
  title: "Contributions & Credits",
  description:
    "The people and partners who designed and built the HAVEN Free Clinic website.",
  path: "/about/credits",
});

export default function CreditsPage() {
  return (
    <>
      <PageHero
        imageSrc="/images/hero-newhaven.jpg"
        imageAlt="Contributions and Credits"
        title="Contributions & Credits"
      />
      <CreditsContent />
    </>
  );
}
