import { client } from "@/sanity/client";
import { PortableText } from "@portabletext/react";
import PageViewTracker from "@/app/components/PageViewTracker";

// ✅ Generate dynamic metadata for each post (fix params typing)
export async function generateMetadata({ params }: { params: { slug: string } }) {
  const { slug } = params;

  const post = await client.fetch(
    `*[_type == "post" && slug.current == $slug][0]{ 
      "pageTitle": coalesce(pageTitle, title), 
      description 
    }`,
    { slug }
  );

  return {
    title: post?.pageTitle || "Default Title",
    description: post?.description || "",
  };
}

// ✅ Main page component
export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const { slug } = params;

  const query = `*[_type == "post" && slug.current == $slug][0]{
    "pageTitle": coalesce(pageTitle, title),
    title,
    publishedAt,
    description,
    image {
      asset->{ url }
    },
    body
  }`;

  const post = await client.fetch(query, { slug });

  if (!post) {
    return <div className="p-8 text-center text-red-500">Post not found</div>;
  }

  return (
    <>
      {/* 🔹 Pass pageTitle to PageViewTracker */}
      <PageViewTracker page_type="blog_post" slug={slug} page_title={post.pageTitle} />

      <article className="max-w-3xl mx-auto px-4 py-10 prose prose-blue">
        <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
        <p className="text-sm text-gray-500 mb-4">
          Published on {new Date(post.publishedAt).toLocaleDateString()}
        </p>

        {post.image?.asset?.url && (
          <img
            src={post.image.asset.url}
            alt={post.title}
            className="w-full h-auto mb-6 rounded"
          />
        )}

        {post.description && (
          <p className="text-lg text-gray-700 mb-4">{post.description}</p>
        )}

        {post.body && <PortableText value={post.body} />}
      </article>
    </>
  );
}
