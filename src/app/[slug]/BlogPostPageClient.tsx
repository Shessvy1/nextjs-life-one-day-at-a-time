'use client';

import { useEffect } from "react";
import amplitude from "amplitude-js";
import { PortableText } from '@portabletext/react';

export default function BlogPostPageClient({ post }: { post: any }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      amplitude.getInstance().logEvent("BLOG_POST_VIEWED", {
        postTitle: post.title,
        pageTitle: document.title, // Final browser tab title
        page_type: "blog-post",    // <-- Added page_type
        postId: post._id,
        slug: post.slug.current,
        publishedAt: post.publishedAt,
        referrer: document.referrer || null,
        timestamp: new Date().toISOString(),
      });
    }, 50); // wait a moment to ensure title is correct

    return () => clearTimeout(timer);
  }, [post]);

  return (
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
  );
}
