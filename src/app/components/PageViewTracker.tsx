'use client';

import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { track } from '@amplitude/analytics-browser';

interface PageViewTrackerProps {
  page_type?: string;
  page_title?: string;
  slug?: string;
}

export default function PageViewTracker({
  page_type = 'page',
  page_title,
  slug,
}: PageViewTrackerProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    // 🔹 Use prop value if passed, else fallback to document.title
    const titleToSend = page_title || document.title || 'No title';

    console.log('PageViewTracker -> page_title:', titleToSend);

    track('PAGE_VIEW', {
      page_title: titleToSend,
      page_path: pathname,
      page_url: window.location.href,
      referrer: document.referrer || null,
      page_type,
      slug: slug || null,
    });
  }, [pathname, searchParams, page_title, page_type, slug]);

  return null;
}
