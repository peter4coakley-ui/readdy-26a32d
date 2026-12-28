import Layout from "@/components/feature/Layout";
import JsonLd from "@/seo/JsonLd";
import Reveal from "@/components/base/Reveal";
import { waterBillPost } from "@/mocks/blog";
import PostHeader from "./components/PostHeader";
import ArticleBody from "./components/ArticleBody";
import PostSidebar from "./components/PostSidebar";
import PostFooter from "./components/PostFooter";

const post = waterBillPost;

const H1 = "Why Is My Water Bill So High? What to Check Before You Call a Plumber";

export default function WaterBillPost() {
  return (
    <Layout>
      <JsonLd kind="postWaterBill" id="jpi-water-bill-post-jsonld" />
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