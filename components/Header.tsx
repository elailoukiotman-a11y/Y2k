'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [cartCount] = useState(0);

  return (
    <header className="bg-gradient-to-r from-green-400 via-cyan-500 to-purple-600 shadow-lg sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-3xl font-bold text-white hover:text-yellow-300 transition-colors">
            <span className="drop-shadow-lg">Interdimensional Brownies</span>
          </Link>
          
          <div className="flex items-center gap-8">
            <Link href="/" className="text-white hover:text-yellow-300 transition-colors font-semibold">
              Home
            </Link>
            <Link href="/products" className="text-white hover:text-yellow-300 transition-colors font-semibold">
              Products
            </Link>
            <Link href="/about" className="text-white hover:text-yellow-300 transition-colors font-semibold">
              About
            </Link>
            <Link href="/cart" className="text-white hover:text-yellow-300 transition-colors font-semibold relative">
              Cart
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-yellow-400 text-purple-900 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
