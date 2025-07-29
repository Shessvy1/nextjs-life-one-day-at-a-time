'use client';

import { useEffect, useState } from 'react';
import { getBlogLayoutFlag } from '../lib/amplitude';
import TrackBlogInAmplitude from './TrackBlogInAmplitude';

interface BlogPost {
  _id: string;
  title: string;
  pageTitle?: string; // 🔹 NEW FIELD
  slug: { current: string };
  publishedAt: string;
}

interface BlogLayoutFlag {
  layout: 'cards' | 'list' | 'carousel';
  titlePosition: 'above' | 'below' | 'center';
  gradient: boolean;
  showDescription: boolean;
  cardCount: number;
}

export default function BlogPostLayout({
  posts,
}: {
  posts: BlogPost[];
}) {
  const [flag, setFlag] = useState<BlogLayoutFlag | null>(null);

  useEffect(() => {
    getBlogLayoutFlag().then(setFlag);
  }, []);

  if (!flag) return null; // or a loading spinner

  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {posts.slice(0, flag.cardCount).map((post) => (
        <li
          key={post._id}
          className="bg-white rounded-lg shadow hover:shadow-md transition overflow-hidden"
        >
          <TrackBlogInAmplitude post={post} className="block p-4">
            {/* We will customize this layout in future steps */}
            {flag.titlePosition === 'above' && (
              <h2 className="text-lg font-semibold text-blue-800 mb-2">
                {post.title}
              </h2>
            )}
            <p className="text-sm text-gray-500">
              {new Date(post.publishedAt).toLocaleDateString()}
            </p>
          </TrackBlogInAmplitude>
        </li>
      ))}
    </ul>
  );
}
