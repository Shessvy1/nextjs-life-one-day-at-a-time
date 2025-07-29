'use client';

import { useKeenSlider } from 'keen-slider/react';
import 'keen-slider/keen-slider.min.css';
import { useEffect, useState } from 'react';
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

export default function BlogPostCarousel({
  posts,
  cardCount,
}: {
  posts: BlogPost[];
  cardCount: number;
}) {
  const [perView, setPerView] = useState(1);

  // Dynamically update based on screen size
  useEffect(() => {
    const updatePerView = () => {
      const width = window.innerWidth;
      if (width < 640) setPerView(1);
      else if (width < 768) setPerView(2);
      else if (width < 1024) setPerView(3);
      else if (width < 1280) setPerView(4);
      else if (width < 1536) setPerView(5);
      else setPerView(Math.min(cardCount, posts.length));
    };

    updatePerView();
    window.addEventListener('resize', updatePerView);
    return () => window.removeEventListener('resize', updatePerView);
  }, [cardCount, posts.length]);

  const [sliderRef, instanceRef] = useKeenSlider<HTMLDivElement>({
    loop: true,
    slides: {
      perView,
      spacing: 5,
      origin: 'center',
    },
  });

  useEffect(() => {
    if (!instanceRef.current || posts.length === 0) return;
    const interval = setInterval(() => {
      try {
        instanceRef.current?.next();
      } catch (err) {
        console.warn('Slider autoplay error:', err);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [instanceRef, posts]);

  const prev = () => instanceRef.current?.prev();
  const next = () => instanceRef.current?.next();

  return (
    <div className="relative w-full overflow-hidden">
      <div
        ref={sliderRef}
        className="keen-slider w-full max-w-screen-2xl mx-auto px-4"
      >
        {posts.map((post) => (
          <div
            key={post._id}
            className="keen-slider__slide bg-white rounded-lg shadow flex flex-col justify-between min-h-[460px] max-w-xs mx-auto"
          >
            {post.image && (
              <img
                src={urlFor(post.image).width(800).url()}
                alt={post.title}
                className="w-full h-48 object-cover"
              />
            )}

            <div className="flex flex-col flex-grow p-4">
              <h2 className="font-bold text-lg mb-2 line-clamp-2 min-h-[3rem]">
                {post.title}
              </h2>

              {post.description && (
                <p className="text-sm text-gray-600 mb-4 line-clamp-2 min-h-[3rem]">
                  {post.description}
                </p>
              )}

              <div className="mt-auto">
                <TrackBlogInAmplitude
                  post={post}
                  className="block w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded"
                >
                  Read More
                </TrackBlogInAmplitude>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prev}
        className="absolute top-1/2 left-0 transform -translate-y-1/2 bg-gray-800 text-white px-3 py-2 rounded-r z-10"
      >
        ◀
      </button>
      <button
        onClick={next}
        className="absolute top-1/2 right-0 transform -translate-y-1/2 bg-gray-800 text-white px-3 py-2 rounded-l z-10"
      >
        ▶
      </button>
    </div>
  );
}
