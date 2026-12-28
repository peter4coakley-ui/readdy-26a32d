import Layout from "@/components/feature/Layout";
import JsonLd from "@/seo/JsonLd";
import Hero from "./components/Hero";
import QuickNav from "./components/QuickNav";
import Intro from "./components/Intro";
import ServicesPreview from "./components/ServicesPreview";
import FieldReel from "./components/FieldReel";
import Process from "./components/Process";
import Faq from "./components/Faq";
import TaglineBand from "./components/TaglineBand";
import ServiceArea from "./components/ServiceArea";
import EstimateSection from "./components/EstimateSection";

export default function Home() {
  return (
    <Layout>
      <JsonLd kind="home" />
      <Hero />
      <QuickNav />
      <Intro />
      <ServicesPreview />
      <FieldReel />
      <Process />
      <Faq />
      <TaglineBand />
      <ServiceArea />
      <EstimateSection />
    </Layout>
  );
}