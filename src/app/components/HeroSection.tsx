'use client';

import { urlFor } from '@/sanity/imageBuilder';

interface HeroProps {
  hero: {
    headline: string;
    subtext: string;
    buttonText?: string;
    buttonLink?: string;
    image?: {
      asset?: {
        _ref: string;
        _type: string;
      };
    };
  };
}

export default function HeroSection({ hero }: HeroProps) {
  if (!hero) return null;

  console.log('🔍 HERO DATA:', hero); // Make sure this logs in the browser console

  const imageUrl =
    hero.image?.asset ? urlFor(hero.image).width(800).url() : null;

  return (
    <section className="bg-white py-16 px-0 text-center shadow mb-10">
    <div className="w-full">
        <h1 className="text-4xl font-bold mb-4">{hero.headline}</h1>
        <p className="text-lg text-gray-600 mb-6">{hero.subtext}</p>

        {imageUrl && (
       <img
       src={imageUrl}
       alt="Hero"
       className="w-full h-[400px] object-cover mb-6 rounded-none"
     />
        )}

{hero.buttonText && typeof hero.buttonLink === 'string' && hero.buttonLink.trim() !== '' && (
  <a
    href={hero.buttonLink}
    className="inline-block bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition"
  >
    {hero.buttonText}
          </a>
        )}
      </div>
    </section>
  );
}
