import { type SanityDocument } from "next-sanity";
import HeroSection from "./components/HeroSection";
import BlogPostLayoutWrapper from "./components/BlogPostLayoutWrapper"; // ✅ Use the wrapper
import { client } from "@/sanity/client";
import PageViewTracker from "./components/PageViewTracker"; // 🔹 Added import

const POSTS_QUERY = `*[
  _type == "post"
  && defined(slug.current)
]|order(publishedAt desc)[0...12]{
  _id,
  title,
  slug,
  publishedAt,
  description,
  image {
    asset->{
      _id,
      url
    }
  }
}`;

const HERO_QUERY = `*[_type == "heroSection"][0]`;

const SECTION_HEADING_QUERY = `*[_type == "sectionHeading" && slug.current == "our-latest-posts"][0]`;

const options = { next: { revalidate: 30 } };

export default async function IndexPage() {
  const [posts, hero, sectionHeading] = await Promise.all([
    client.fetch<SanityDocument[]>(POSTS_QUERY, {}, options),
    client.fetch(HERO_QUERY, {}, options),
    client.fetch(SECTION_HEADING_QUERY, {}, options),
  ]);

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      <PageViewTracker page_type="homepage" page_title="Home" /> {/* 🔹 Fixed tracker */}

      {/* ✅ Hero Section */}
      {hero && <HeroSection hero={hero} />}
      <h2 className="text-2xl font-bold mb-6 text-center">Our Latest Posts</h2>

      {/* ✅ Blog Posts via Wrapper */}
      <section className="w-screen px-4 sm:px-6 lg:px-8 py-10">
        <BlogPostLayoutWrapper posts={posts} />
      </section>

      <footer className="text-center py-6 text-sm text-gray-500 border-t border-gray-200 mt-12">
        Powered by <strong>Sanity.io</strong> & <strong>Amplitude</strong> · Crafted by Shessvy
      </footer>
    </main>
  );
}
