import Layout from "@/components/feature/Layout";
import JsonLd from "@/seo/JsonLd";
import Reveal from "@/components/base/Reveal";
import { commercialMaintenancePost } from "@/mocks/blog";
import PostHeader from "./components/PostHeader";
import ArticleBody from "./components/ArticleBody";
import PostSidebar from "./components/PostSidebar";
import PostFooter from "./components/PostFooter";

const post = commercialMaintenancePost;

const H1 = "Commercial Plumbing Maintenance in Anne Arundel County";

export default function CommercialMaintenancePost() {
  return (
    <Layout>
      <JsonLd kind="postCommercial" id="jpi-commercial-maintenance-post-jsonld" />
      <PostHeader
        title={H1}
        category={post.category}
        dateDisplay={post.dateDisplay}
        dateTime={post.date}
        readTime={post.readTime}
      />

      <section className="bg-white">
        <div className="w-full px-5 md:px-8 lg:px-12 py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <Reveal as="div" direction="up" className="lg:col-span-8 max-w-[70ch]">
              <ArticleBody />
              <PostFooter />
            </Reveal>

            <aside className="lg:col-span-4">
              <PostSidebar />
            </aside>
          </div>
        </div>
      </section>
    </Layout>
  );
}