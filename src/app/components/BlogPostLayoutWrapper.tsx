'use client';

import BlogPostLayout from './BlogPostLayoutClient';

interface BlogPost {
  _id: string;
  title: string;
  slug: { current: string };
  publishedAt: string;
  image?: {
    asset: {
      _ref: string;
      url?: string;
    };
  };
  description?: string;
}

export default function BlogPostLayoutWrapper({ posts }: { posts: BlogPost[] }) {
  return <BlogPostLayout posts={posts} />;
}
