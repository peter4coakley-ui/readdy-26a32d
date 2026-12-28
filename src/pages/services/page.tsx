import Layout from "@/components/feature/Layout";
import PageHero from "@/components/feature/PageHero";
import JsonLd from "@/seo/JsonLd";
import ServicesGrid from "./components/ServicesGrid";
import CtaBanner from "./components/CtaBanner";

export default function Services() {
  return (
    <Layout>
      <JsonLd kind="services" />
      <PageHero
        title="Plumbing services, residential to commercial."
        crumb="Services"
        intro="Repairs, replacements, repipes and system rebuilds across Anne Arundel County — handled by the father and son who own the company."
      />
      <ServicesGrid />
      <CtaBanner />
    </Layout>
  );
}