import Layout from "@/components/feature/Layout";
import PageHero from "@/components/feature/PageHero";
import JsonLd from "@/seo/JsonLd";
import WorkReel from "./components/WorkReel";
import ScopeNotes from "./components/ScopeNotes";
import CallToQuote from "@/pages/home/components/CallToQuote";

export default function Gallery() {
  return (
    <Layout>
      <JsonLd kind="gallery" />
      <PageHero
        title="Our work, in the field."
        crumb="Our Work"
        intro="Real footage from real jobs around Anne Arundel County — plus the scopes we run most often."
      />
      <WorkReel />
      <ScopeNotes />
      <CallToQuote />
    </Layout>
  );
}