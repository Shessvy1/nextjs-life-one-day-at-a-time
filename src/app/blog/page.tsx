import { client } from '@/sanity/client';
import { urlFor } from '@/sanity/imageBuilder';
import BlogPostLayoutWrapper from '../components/BlogPostLayoutWrapper';
import SectionHeading from '../components/SectionHeading';
import PageViewTracker from '../components/PageViewTracker'; // 🔹 Added
import { type SanityDocument } from 'next-sanity';

const POSTS_QUERY = `*[
  _type == "post" && defined(slug.current)
]|order(publishedAt desc)[0...100]{
  _id,
  title,
  "pageTitle": coalesce(pageTitle, title), // 🔹 Added pageTitle fallback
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

const HEADING_QUERY = `*[_type == "sectionHeading" && slug.current == "all-of-our-posts"][0]`;

export default async function BlogPage({ searchParams }: { searchParams: Promise<{ month?: string }> }) {
  const [data, heading] = await Promise.all([
    client.fetch<SanityDocument[]>(POSTS_QUERY),
    client.fetch(HEADING_QUERY)
  ]);

  const params = await searchParams;
  const filtered = params?.month
    ? data.filter((post) => {
        const month = new Date(post.publishedAt).getMonth() + 1;
        return month.toString().padStart(2, '0') === searchParams.month;
      })
    : data;

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 px-4 py-10">
      <PageViewTracker page_type="blog" page_title="Blog" /> {/* 🔹 Added */}
      
      {heading && <SectionHeading heading={heading} />}
      <BlogPostLayoutWrapper posts={filtered} />
    </main>
  );
}
