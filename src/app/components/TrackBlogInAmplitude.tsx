'use client';

import { ReactNode } from 'react';
import Link from 'next/link';
import { amplitude } from '../lib/amplitude';

interface BlogPost {
  _id: string;
  title: string;
  pageTitle?: string;  // 🔹 Added pageTitle support
  slug: { current: string };
  publishedAt: string;
}

interface TrackBlogInAmplitudeProps {
  post: BlogPost;
  children?: ReactNode;
  className?: string;
}

export default function TrackBlogInAmplitude({
  post,
  children,
  className
}: TrackBlogInAmplitudeProps) {
  const handleClick = () => {
    amplitude.track('BLOG_POST_CLICKED', {
      postTitle: post.title,
      pageTitle: post.pageTitle || post.title, // 🔹 Now included in analytics payload
      postId: post._id,
      slug: post.slug.current,
      publishedAt: post.publishedAt,
      timestamp: new Date().toISOString(),
    });
  };

  return (
    <Link
      href={`/${post.slug.current}`}
      onClick={handleClick}
      className={className}
    >
      {children}
    </Link>
  );
}
