import Layout from "@/components/feature/Layout";
import PageHero from "@/components/feature/PageHero";
import JsonLd from "@/seo/JsonLd";
import QuoteForm from "./components/QuoteForm";
import ContactInfo from "./components/ContactInfo";

export default function Contact() {
  return (
    <Layout>
      <JsonLd kind="contact" />
      <PageHero
        title="Get a free estimate."
        crumb="Contact"
        intro="Tell us what's going on and where the property is. We'll come look at the actual problem and put the price in writing."
      />

      <section className="bg-white">
        <div className="w-full px-5 md:px-8 lg:px-12 py-12 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
            <div className="lg:col-span-3">
              <div className="mb-7">
                <div className="text-[11px] uppercase tracking-[0.26em] text-brand font-bold mb-3">Estimate request</div>
                <h2 className="font-display font-extrabold text-2xl md:text-4xl leading-[1.08] tracking-tight text-ink">
                  Tell us about the job.
                </h2>
                <p className="mt-3 text-[15px] text-muted max-w-[48ch] leading-relaxed">
                  A few details are all we need to get started. Fields marked with a question are the ones that help us
                  most.
                </p>
              </div>
              <QuoteForm />
            </div>
            <div className="lg:col-span-2">
              <ContactInfo />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}