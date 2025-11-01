'use client';

import Link from 'next/link';

export default function CartPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <section className="bg-gradient-to-r from-purple-600 to-cyan-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Your Cart
          </h1>
          <p className="text-xl md:text-2xl text-cyan-100">
            Review your interdimensional selections
          </p>
        </div>
      </section>
      
      <section className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center">
          <div className="text-6xl mb-6">🛒</div>
          <h2 className="text-3xl font-bold text-purple-900 mb-4">
            Your cart is empty
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Looks like you haven&apos;t added any brownies to your cart yet. 
            Let&apos;s fix that!
          </p>
          <Link 
            href="/products"
            className="inline-block bg-gradient-to-r from-green-400 to-cyan-500 text-white px-8 py-4 rounded-full text-xl font-bold hover:from-green-500 hover:to-cyan-600 transition-all shadow-lg hover:shadow-2xl transform hover:scale-105"
          >
            Browse Products
          </Link>
        </div>
      </section>
    </div>
  );
}
