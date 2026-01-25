'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, Phone } from 'lucide-react';
import { siteConfig, navLinks } from '@/lib/siteConfig';
import { cn } from '@/lib/utils';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/95 backdrop-blur-sm shadow-md"
          : "bg-cream-50/80 backdrop-blur-sm"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="hidden lg:grid lg:grid-cols-3 items-center h-20">
          <Link href="/" className="flex items-center space-x-3">
            <Image
              src="/logo.png"
              alt={siteConfig.name}
              width={180}
              height={80}
              className="h-16 w-auto"
              priority
            />
          </Link>

          <nav className="flex items-center justify-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-forest-900 hover:text-forest-600 font-medium transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center justify-end space-x-4">
            <a
              href={`tel:${siteConfig.phone}`}
              className="flex items-center space-x-2 bg-forest-600 text-white px-6 py-3 rounded-lg hover:bg-forest-700 transition-colors shadow-md"
            >
              <Phone className="w-5 h-5" />
              <span className="font-medium">{siteConfig.phone}</span>
            </a>
          </div>
        </div>

        <div className="flex lg:hidden items-center justify-between h-20">
          <Link href="/" className="flex items-center space-x-3">
            <Image
              src="/logo.png"
              alt={siteConfig.name}
              width={180}
              height={80}
              className="h-16 w-auto"
              priority
            />
          </Link>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 text-forest-900 hover:text-forest-600"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-cream-200 shadow-lg">
          <nav className="px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block text-forest-900 hover:text-forest-600 font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <a
              href={`tel:${siteConfig.phone}`}
              className="flex items-center justify-center space-x-2 bg-forest-600 text-white px-6 py-3 rounded-lg hover:bg-forest-700 transition-colors w-full"
            >
              <Phone className="w-5 h-5" />
              <span className="font-medium">{siteConfig.phone}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
