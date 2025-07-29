'use client';

import { useEffect, useState } from 'react';
import BlogPostList from './BlogPostList';
import { getBlogLayoutFlag } from '../lib/amplitude';

interface BlogPost {
  _id: string;
  title: string;
  slug: { current: string };
  publishedAt: string;
  image?: { asset: { url: string } };
  description?: string;
}

interface BlogPostLayoutProps {
  posts: BlogPost[];
  onPostClick?: (post: BlogPost) => void;
}

export default function BlogPostLayout({ posts, onPostClick }: BlogPostLayoutProps) {
  const [layoutFlag, setLayoutFlag] = useState<null | {
    layout: 'cards' | 'list' | 'carousel';
    titlePosition: 'above' | 'below' | 'center';
    gradient: boolean;
    showDescription: boolean;
    cardCount: number;
  }>(null);

  useEffect(() => {
    getBlogLayoutFlag().then(setLayoutFlag);
  }, []);

  if (!layoutFlag) return null;

  const limitedPosts = posts.slice(0, layoutFlag.cardCount);

  return (
    <div className="space-y-4">
      {layoutFlag.layout === 'list' && (
        <BlogPostList posts={limitedPosts} onPostClick={onPostClick} />
      )}

      {layoutFlag.layout === 'cards' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {limitedPosts.map((post) => (
            <div
              key={post._id}
              className="relative bg-white rounded-lg shadow overflow-hidden"
            >
              {post.image?.asset?.url && (
                <img
                  src={post.image.asset.url}
                  alt={post.title}
                  className="w-full h-48 object-cover"
                />
              )}

              {layoutFlag.titlePosition === 'above' && (
                <h2 className="p-4 font-bold text-lg">{post.title}</h2>
              )}

              {layoutFlag.titlePosition === 'center' && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className={`text-white text-xl font-bold ${layoutFlag.gradient ? 'bg-gradient-to-t from-black/60 to-transparent p-4' : ''}`}>
                    {post.title}
                  </div>
                </div>
              )}

              {layoutFlag.titlePosition === 'below' && (
                <h2 className="p-4 font-bold text-lg">{post.title}</h2>
              )}

              {layoutFlag.showDescription && post.description && (
                <p className="px-4 pb-4 text-sm text-gray-600">{post.description}</p>
              )}

              <a
                href={`/${post.slug.current}`}
                onClick={() => onPostClick?.(post)}
                className="block text-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 mt-auto"
              >
                Read More
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
