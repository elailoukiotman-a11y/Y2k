import { getProductById, products } from '@/lib/products';
import { notFound } from 'next/navigation';
import Link from 'next/link';

export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = getProductById(params.id);

  if (!product) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-16">
        <Link 
          href="/products" 
          className="text-purple-600 hover:text-purple-800 font-semibold mb-8 inline-block"
        >
          ← Back to Products
        </Link>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-8">
          <div className="bg-gradient-to-br from-purple-400 to-cyan-400 rounded-2xl shadow-2xl flex items-center justify-center h-96 lg:h-auto">
            <div className="text-9xl">{product.image}</div>
          </div>
          
          <div className="flex flex-col justify-center">
            <h1 className="text-5xl font-bold text-purple-900 mb-4">
              {product.name}
            </h1>
            
            <div className="bg-green-100 border-2 border-green-400 rounded-lg px-4 py-2 inline-block mb-6 w-fit">
              <span className="text-green-800 font-bold">{product.cbdContent}</span>
            </div>
            
            <p className="text-2xl text-gray-700 mb-8 leading-relaxed">
              {product.longDescription}
            </p>
            
            <div className="flex items-center gap-6 mb-8">
              <span className="text-5xl font-bold text-green-600">
                ${product.price.toFixed(2)}
              </span>
            </div>
            
            <div className="flex gap-4">
              <button className="bg-gradient-to-r from-green-400 to-cyan-500 text-white px-8 py-4 rounded-full text-xl font-bold hover:from-green-500 hover:to-cyan-600 transition-all shadow-lg hover:shadow-2xl transform hover:scale-105">
                Add to Cart
              </button>
              
              <Link 
                href="/products"
                className="bg-purple-600 text-white px-8 py-4 rounded-full text-xl font-bold hover:bg-purple-700 transition-all shadow-lg hover:shadow-2xl transform hover:scale-105 flex items-center justify-center"
              >
                Browse More
              </Link>
            </div>
            
            <div className="mt-12 bg-yellow-50 border-2 border-yellow-400 rounded-lg p-6">
              <h3 className="text-xl font-bold text-yellow-900 mb-2">⚠️ Important Information</h3>
              <p className="text-yellow-800">
                This product contains CBD and is intended for adults 21 and over. 
                Not evaluated by the FDA. Not intended to diagnose, treat, cure, or prevent any disease. 
                Please consume responsibly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
