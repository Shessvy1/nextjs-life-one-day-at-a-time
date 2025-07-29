'use client';

import { useEffect, useState } from 'react';
import BlogPostList from './BlogPostList';
import BlogPostCarousel from './BlogPostCarousel';
import BlogPostCards from './BlogPostCards';
import { getBlogLayoutFlag } from '../lib/amplitude';
import { urlFor } from '@/sanity/imageBuilder';

interface BlogPost {
  _id: string;
  title: string;
  slug: { current: string };
  publishedAt: string;
  image?: { asset: { _ref: string } };
  description?: string;
}

export default function BlogPostLayoutClient({ posts }: { posts: BlogPost[] }) {
  const [layoutFlag, setLayoutFlag] = useState<null | {
    layout: 'cards' | 'list' | 'carousel';
    titlePosition: 'above' | 'below' | 'center';
    gradient: boolean;
    showDescription: boolean;
    cardCount: number;
  }>(null);

  useEffect(() => {
    getBlogLayoutFlag().then((flag) => {
      console.log('🧪 Received Flag from Amplitude:', flag);
      if (flag) {
        setLayoutFlag(flag);
      } else {
        console.log('⚠️ No flag returned, falling back to default layout');
        setLayoutFlag({
          layout: 'cards',
          titlePosition: 'above',
          gradient: false,
          showDescription: true,
          cardCount: 3,
        });
      }
    });
  }, []);

  if (!layoutFlag) return null;
  if (!posts || posts.length === 0) {
    console.warn('⚠️ No blog posts available');
  } else {
    console.log('📝 Full Posts:', posts);
    console.log('🔢 Card Count:', layoutFlag.cardCount);
  }
  

  const limitedPosts =
  layoutFlag.layout === 'carousel' ? posts : posts.slice(0, layoutFlag.cardCount);


  return (
    <section className="px-4 sm:px-6 lg:px-8 py-8">
    

      {layoutFlag.layout === 'list' && (
        <>
          {console.log('🧱 Rendering list layout')}
          <BlogPostList posts={limitedPosts} />
        </>
      )}

      {layoutFlag.layout === 'cards' && (
        <>
          {console.log('🧱 Rendering cards layout')}
          <BlogPostCards
  posts={limitedPosts}
  titlePosition={layoutFlag.titlePosition}
  gradient={layoutFlag.gradient}
  showDescription={layoutFlag.showDescription}
  
/>

        </>
      )}

      {layoutFlag.layout === 'carousel' && (
        <>
          {console.log('🧱 Rendering carousel layout')}
          <BlogPostCarousel posts={limitedPosts} cardCount={layoutFlag.cardCount} />
        </>
      )}
    </section>
  );
}
