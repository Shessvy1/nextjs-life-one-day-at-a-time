// app/components/Header.tsx

'use client';  // This directive tells Next.js this is a client component

import { useState } from 'react';
import Link from 'next/link';

// Updated interface to match Sanity's data structure
interface NavigationItem {
  _id: string;
  title: string;
  slug: {
    current: string;  // Sanity stores slug as an object with a 'current' property
  };
  order: number;
  isEnabled: boolean;
}

interface HeaderProps {
  navigationItems: NavigationItem[];
}

export default function Header({ navigationItems = [] }: HeaderProps) {
  // This useState hook needs to run in the browser, which is why we marked this
  // as a client component with 'use client'
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const sortedItems = [...navigationItems]
    .filter(item => item.isEnabled)
    .sort((a, b) => a.order - b.order);

  // Helper function to get the correct path
  const getNavigationPath = (item: NavigationItem) => {
    // Handle home path
    if (!item.slug?.current || item.slug.current === '/') {
      return '/';
    }
    // Handle all other paths
    return `/${item.slug.current}`;
  };

  return (
    <header className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo/Brand Section */}
          <div className="flex items-center">
          <Link href="/" className="flex items-center gap-2">
          <img
  src="/logo.png"
  alt="Shessvy's Studio Logo"
  className="w-[180px] h-[77px] object-contain"
/>
  <span className="text-xl font-bold text-gray-800 hover:text-gray-600 transition-colors">
    Shessvy’s Studio
  </span>
</Link>

          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {sortedItems.map((item) => (
              <Link
                key={item._id}
                href={getNavigationPath(item)}
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                {item.title}
              </Link>
            ))}
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-600 hover:text-gray-900"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {sortedItems.map((item) => (
                <Link
                  key={item._id}
                  href={getNavigationPath(item)}
                  className="block px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md"
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}