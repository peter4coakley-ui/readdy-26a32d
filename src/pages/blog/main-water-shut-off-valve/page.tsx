import Layout from "@/components/feature/Layout";
import JsonLd from "@/seo/JsonLd";
import Reveal from "@/components/base/Reveal";
import { shutoffValvePost } from "@/mocks/blog";
import PostHeader from "./components/PostHeader";
import ArticleBody from "./components/ArticleBody";
import PostSidebar from "./components/PostSidebar";
import PostFooter from "./components/PostFooter";

const post = shutoffValvePost;

const H1 = "Finding Your Main Water Shut-Off Valve: A Guide for Anne Arundel County Homeowners";

export default function MainWaterShutOffValvePost() {
  return (
    <Layout>
      <JsonLd kind="postShutoff" id="jpi-shutoff-valve-post-jsonld" />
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