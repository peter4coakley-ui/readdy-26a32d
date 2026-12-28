import { Link } from "react-router-dom";
import Layout from "@/components/feature/Layout";
import PageHero from "@/components/feature/PageHero";
import Reveal from "@/components/base/Reveal";
import JsonLd from "@/seo/JsonLd";
import { business } from "@/mocks/business";
import ScopeList from "./components/ScopeList";
import Approach from "./components/Approach";
import RepairReplace from "./components/RepairReplace";
import ResidentialCommercial from "./components/ResidentialCommercial";
import SewerProcess from "./components/SewerProcess";
import AreaBlock from "./components/AreaBlock";
import SewerFaq from "./components/SewerFaq";
import EndCta from "./components/EndCta";

export default function DrainsAndSewerLines() {
  return (
    <Layout>
      <JsonLd kind="drainsSewers" id="jpi-drains-sewers-jsonld" />
      <PageHero
        title={"Drain & sewer line work in Anne Arundel County."}
        crumb="Drains & Sewer Lines"
        intro="Sewer line repair starts with finding out what has actually failed. We locate and assess the line, tell you what we found in plain language, and put the price in writing before anything is opened up."
      />

      <section className="bg-white border-b border-line">
        <div className="w-full px-5 md:px-8 lg:px-12 py-10 md:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            <Reveal direction="up" className="lg:col-span-8">
              <p className="text-[16px] md:text-lg text-ink leading-[1.75] max-w-[72ch]">
                A drain that won't clear and a line that has failed underground are not the same problem, and they don't
                take the same fix. We start by locating and assessing the line, explain what we found in plain language,
                then walk you through repair versus replacement with the numbers in front of you — before anything gets
                opened up.
              </p>
            </Reveal>
            <Reveal direction="up" delay={120} className="lg:col-span-4">
              <div className="border border-line bg-mist px-5 py-5">
                <div className="text-[10px] uppercase tracking-[0.22em] text-muted font-bold">Talk to the crew</div>
                <a
                  href={business.phoneHref}
                  className="mt-2 inline-flex items-center gap-2 font-display font-extrabold text-xl text-ink hover:text-brand cursor-pointer whitespace-nowrap transition-colors"
                >
                  <i className="ri-phone-fill text-brand text-base"></i>
                  {business.phoneDisplay}
                </a>
                <Link
                  to="/contact"
                  className="mt-3 flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em] text-brand hover:text-ink cursor-pointer whitespace-nowrap transition-colors group"
                >
                  Free written estimate
                  <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform"></i>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <ScopeList />
      <Approach />
      <RepairReplace />
      <ResidentialCommercial />
      <SewerProcess />
      <AreaBlock />
      <SewerFaq />
      <EndCta />
    </Layout>
  );
}