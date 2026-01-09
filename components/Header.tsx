/**
 * Header Component
 * Navigation and branding header
 */

'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [activeRoute, setActiveRoute] = useState<string>('');

  const isActive = (path: string) => activeRoute === path;

  return (
    <header className="bg-white border-b border-stone-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between gap-8">
          {/* Brand */}
          <Link href="/">
            <div className="flex items-center gap-2 group">
              <div className="w-8 h-8 bg-maroon-500 rounded-lg flex items-center justify-center group-hover:bg-maroon-600 transition-colors">
                <span className="text-white font-bold">NT</span>
              </div>
              <span className="text-xl font-bold text-maroon-500">
                NullTrust
              </span>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-8">
            <Link
              href="/login"
              onClick={() => setActiveRoute('/login')}
              className={`font-medium transition-colors ${
                isActive('/login')
                  ? 'text-maroon-500'
                  : 'text-stone-600 hover:text-maroon-500'
              }`}
            >
              Login
            </Link>
            <Link
              href="/contacts"
              onClick={() => setActiveRoute('/contacts')}
              className={`font-medium transition-colors ${
                isActive('/contacts')
                  ? 'text-maroon-500'
                  : 'text-stone-600 hover:text-maroon-500'
              }`}
            >
              Contacts
            </Link>
          </nav>

          {/* Tagline */}
          <div className="hidden md:block text-right">
            <p className="text-xs font-semibold text-stone-500 tracking-widest">
              ZERO-TRUST SECURITY
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
