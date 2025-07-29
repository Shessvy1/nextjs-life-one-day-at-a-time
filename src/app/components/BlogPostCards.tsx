'use client';

import { urlFor } from '@/sanity/imageBuilder';
import TrackBlogInAmplitude from './TrackBlogInAmplitude';

interface BlogPost {
  _id: string;
  title: string;
  slug: { current: string };
  publishedAt: string;
  image?: { asset: { _ref: string } };
  description?: string;
}

interface BlogPostCardsProps {
  posts: BlogPost[];
  titlePosition: 'above' | 'below' | 'center';
  gradient: boolean;
  showDescription: boolean;
}

export default function BlogPostCards({
  posts,
  titlePosition,
  gradient,
  showDescription,
}: BlogPostCardsProps) {
  return (
    <>
      {console.log('🧱 Rendering cards layout')}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {posts.map((post) => (
          <div
            key={post._id}
            className="relative bg-white rounded-lg shadow overflow-hidden"
          >
            {post.image && (
              <img
                src={urlFor(post.image).width(800).url()}
                alt={post.title}
                className="w-full h-48 object-cover"
              />
            )}

            {titlePosition === 'above' && (
              <h2 className="p-4 font-bold text-lg">{post.title}</h2>
            )}

            {titlePosition === 'center' && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className={`text-white text-xl font-bold ${
                    gradient ? 'bg-gradient-to-t from-black/60 to-transparent p-4' : ''
                  }`}
                >
                  {post.title}
                </div>
              </div>
            )}

            {titlePosition === 'below' && (
              <h2 className="p-4 font-bold text-lg">{post.title}</h2>
            )}

            {showDescription && post.description && (
              <p className="px-4 pb-4 text-sm text-gray-600">{post.description}</p>
            )}

            <TrackBlogInAmplitude
              post={post}
              className="block text-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 mt-auto"
            >
              Read More
            </TrackBlogInAmplitude>
          </div>
        ))}
      </div>
    </>
  );
}
