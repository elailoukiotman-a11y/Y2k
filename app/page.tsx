import Hero from '@/components/Hero';
import ProductCard from '@/components/ProductCard';
import { getFeaturedProducts } from '@/lib/products';

export default function Home() {
  const featuredProducts = getFeaturedProducts();

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <Hero />
      
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-purple-900 mb-4">
            Featured Interdimensional Treats
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Handpicked from across infinite realities. Each brownie is scientifically proven to be delicious.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              price={product.price}
              description={product.description}
              image={product.image}
            />
          ))}
        </div>
      </section>
      
      <section className="bg-gradient-to-r from-purple-600 to-cyan-600 py-16 mt-16">
        <div className="container mx-auto px-4 text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Why Choose Interdimensional Brownies?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-5xl mb-4">🔬</div>
              <h3 className="text-2xl font-bold mb-2">Scientifically Formulated</h3>
              <p>Created by the smartest man in the universe using advanced interdimensional science.</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-5xl mb-4">🌿</div>
              <h3 className="text-2xl font-bold mb-2">Premium CBD</h3>
              <p>Only the finest CBD from across the multiverse. Lab-tested and dimension-approved.</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-5xl mb-4">✨</div>
              <h3 className="text-2xl font-bold mb-2">Infinite Flavors</h3>
              <p>Taste combinations that exist nowhere else in your dimension. Guaranteed to blow your mind.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
