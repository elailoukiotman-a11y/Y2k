export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <section className="bg-gradient-to-r from-purple-600 to-cyan-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            About Us
          </h1>
          <p className="text-xl md:text-2xl text-cyan-100">
            The science behind the schwiftiness
          </p>
        </div>
      </section>
      
      <section className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 mb-8">
          <h2 className="text-4xl font-bold text-purple-900 mb-6">
            Our Interdimensional Story
          </h2>
          <p className="text-xl text-gray-700 mb-6 leading-relaxed">
            Founded by the smartest man in the universe, Interdimensional Brownies brings you 
            premium CBD-infused treats from across infinite realities. Each brownie is crafted 
            using advanced interdimensional science and the finest ingredients from multiple dimensions.
          </p>
          <p className="text-xl text-gray-700 mb-6 leading-relaxed">
            We believe that everyone deserves access to high-quality CBD products that actually work. 
            That&apos;s why we use only premium CBD extract, tested across 47 different dimensions for 
            quality and consistency. Wubba lubba dub dub!
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="bg-gradient-to-br from-green-400 to-cyan-500 rounded-2xl shadow-xl p-8 text-white">
            <div className="text-5xl mb-4">🔬</div>
            <h3 className="text-3xl font-bold mb-4">Our Science</h3>
            <p className="text-lg">
              Every brownie is formulated using quantum mechanics and interdimensional chemistry. 
              We don&apos;t just bake brownies, we engineer experiences.
            </p>
          </div>
          
          <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl shadow-xl p-8 text-white">
            <div className="text-5xl mb-4">🌿</div>
            <h3 className="text-3xl font-bold mb-4">Our CBD</h3>
            <p className="text-lg">
              Sourced from the finest hemp across the multiverse. Lab-tested, dimension-approved, 
              and guaranteed to help you relax without the interdimensional side effects.
            </p>
          </div>
        </div>
        
        <div className="bg-yellow-50 border-4 border-yellow-400 rounded-2xl p-8 md:p-12">
          <h2 className="text-3xl font-bold text-yellow-900 mb-4">
            ⚠️ Legal Disclaimer
          </h2>
          <p className="text-lg text-yellow-800 mb-4">
            These statements have not been evaluated by the Food and Drug Administration or 
            the Galactic Federation. These products are not intended to diagnose, treat, cure, 
            or prevent any disease.
          </p>
          <p className="text-lg text-yellow-800 mb-4">
            Our products contain CBD derived from hemp and contain less than 0.3% THC. 
            They are intended for adults 21 years of age and older.
          </p>
          <p className="text-lg text-yellow-800">
            Please consume responsibly and in accordance with local laws in your dimension. 
            Do not operate portal guns or spaceships while under the influence.
          </p>
        </div>
      </section>
    </div>
  );
}
