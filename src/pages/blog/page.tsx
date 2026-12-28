import { Link } from "react-router-dom";
import Layout from "@/components/feature/Layout";
import PageHero from "@/components/feature/PageHero";
import JsonLd from "@/seo/JsonLd";
import Reveal from "@/components/base/Reveal";
import { business } from "@/mocks/business";
import { posts } from "@/mocks/blog";
import PostCard from "./components/PostCard";

export default function Blog() {
  return (
    <Layout>
      <JsonLd kind="blog" />
      <PageHero
        title="Field notes from the work."
        crumb="Blog"
        intro="Plain-language notes on repairs, repipes and the decisions in between — written by the people who do the work across Anne Arundel County."
      />

      <section className="bg-white">
        <div className="w-full px-5 md:px-8 lg:px-12 py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-8">
              <Reveal direction="up">
                <div className="flex items-end justify-between gap-4 border-b border-line pb-4 mb-2">
                  <div className="text-[11px] uppercase tracking-[0.24em] text-muted font-bold">
                    {posts.length === 1 ? "1 article" : `${posts.length} articles`}
                  </div>
                  <span className="text-[11px] uppercase tracking-[0.16em] font-bold text-muted whitespace-nowrap">
                    Newest first
                  </span>
                </div>
              </Reveal>

              <div id="notes">
                {posts.map((post, i) => (
                  <Reveal key={post.slug} direction="up" delay={i * 80}>
                    <PostCard
                      slug={post.slug}
                      title={post.title}
                      excerpt={post.excerpt}
                      category={post.category}
                      dateDisplay={post.dateDisplay}
                      dateTime={post.date}
                      readTime={post.readTime}
                    />
                  </Reveal>
                ))}
              </div>

              <Reveal direction="up" delay={100}>
                <div className="mt-10 flex items-start gap-3 bg-mist border border-line px-5 py-5">
                  <i className="ri-draft-line text-brand text-xl mt-0.5"></i>
                  <p className="text-sm text-body leading-relaxed max-w-[56ch]">
                    This is a new section. Notes go up as jobs raise questions worth writing down — no schedule, no
                    filler. If you have a question you want covered, send it with your estimate request.
                  </p>
                </div>
              </Reveal>
            </div>

            <aside className="lg:col-span-4">
              <div className="space-y-6 lg:sticky lg:top-24">
                <div className="border border-line bg-white px-5 py-6">
                  <div className="text-[10px] uppercase tracking-[0.22em] text-muted font-bold mb-3">Who writes this</div>
                  <p className="text-sm text-body leading-relaxed">
                    {business.name} — a father and son owned and operated plumbing company working residential through
                    commercial across {business.region}. Rebuild, not patch.
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] font-bold text-brand">
                    <i className="ri-map-pin-2-line"></i>
                    {business.county}
                  </div>
                </div>

                <div className="border border-line bg-ink text-white relative overflow-hidden">
                  <div className="absolute inset-0 blueprint-grid-dark opacity-60 pointer-events-none"></div>
                  <div className="relative px-5 py-6">
                    <div className="w-10 h-10 flex items-center justify-center bg-brand text-white mb-4">
                      <i className="ri-phone-line text-lg"></i>
                    </div>
                    <div className="text-[10px] uppercase tracking-[0.22em] text-accent font-bold mb-2">
                      Questions about your own system
                    </div>
                    <p className="text-white/70 text-sm leading-relaxed">
                      Every estimate is free and in writing. Call and you&rsquo;ll reach the people doing the work.
                    </p>
                    <a
                      href={business.phoneHref}
                      className="mt-5 flex items-center gap-2 font-display font-extrabold text-lg text-white hover:text-accent cursor-pointer whitespace-nowrap transition-colors"
                    >
                      {business.phoneDisplay}
                    </a>
                    <Link
                      to="/contact"
                      className="mt-4 inline-flex items-center gap-2 bg-brand hover:bg-brand-dark text-white text-[11px] font-bold uppercase tracking-[0.14em] px-4 py-3 cursor-pointer whitespace-nowrap transition-colors"
                    >
                      Request an estimate
                      <i className="ri-arrow-right-line"></i>
                    </Link>
                  </div>
                </div>

                <div className="border border-line bg-mist px-5 py-5">
                  <div className="text-[10px] uppercase tracking-[0.22em] text-muted font-bold mb-3">Go straight there</div>
                  <ul className="space-y-2.5">
                    <li>
                      <Link
                        to="/services"
                        className="inline-flex items-start gap-2 text-sm text-ink hover:text-brand cursor-pointer transition-colors"
                      >
                        <i className="ri-arrow-right-up-line text-brand mt-0.5"></i>
                        Services
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/gallery"
                        className="inline-flex items-start gap-2 text-sm text-ink hover:text-brand cursor-pointer transition-colors"
                      >
                        <i className="ri-arrow-right-up-line text-brand mt-0.5"></i>
                        Our work
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/contact"
                        className="inline-flex items-start gap-2 text-sm text-ink hover:text-brand cursor-pointer transition-colors"
                      >
                        <i className="ri-arrow-right-up-line text-brand mt-0.5"></i>
                        Free estimate
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </Layout>
  );
}