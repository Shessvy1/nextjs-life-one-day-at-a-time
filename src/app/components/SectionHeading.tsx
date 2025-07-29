'use client';

import React from 'react';

interface SectionHeadingProps {
  heading: {
    title: string;
    htmlTag?: string;
    url?: string;
    slug?: {
      current: string;
    };
  };
}

export default function SectionHeading({ heading }: SectionHeadingProps) {
  if (!heading?.title) return null;

  const Tag = (heading.htmlTag || 'h2') as keyof JSX.IntrinsicElements;
  const content = heading.url ? (
    <a href={heading.url} className="hover:underline text-blue-600">
      {heading.title}
    </a>
  ) : (
    heading.title
  );

  return (
    <Tag
      id={heading.slug?.current}
      className="text-2xl font-bold mb-6 text-center"
    >
      {content}
    </Tag>
  );
}
