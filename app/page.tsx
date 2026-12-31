import Hero from "@/components/Hero";
import FeaturedWork from "@/components/FeaturedWork";
import CtaBand from "@/components/CtaBand";
import { site } from "@/data/site";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: site.role,
  sameAs: [site.linkedin, site.github, site.twitter, site.hashnode],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Hero />
      <FeaturedWork />
      <CtaBand />
    </>
  );
}
