import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-purple-900 via-indigo-900 to-cyan-900 text-white py-20 overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-32 h-32 bg-green-400 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-cyan-400 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-48 h-48 bg-purple-400 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-6xl md:text-7xl font-bold mb-6 drop-shadow-lg">
            Get Schwifty with CBD Brownies
          </h1>
          
          <p className="text-2xl md:text-3xl mb-8 text-cyan-300">
            Premium brownies from across infinite dimensions
          </p>
          
          <p className="text-xl mb-12 text-gray-300 max-w-2xl mx-auto">
            Scientifically formulated by the smartest man in the universe. 
            Each brownie contains premium CBD for maximum relaxation. 
            Wubba lubba dub dub!
          </p>
          
          <div className="flex gap-4 justify-center flex-wrap">
            <Link 
              href="/products"
              className="bg-gradient-to-r from-green-400 to-cyan-500 text-white px-8 py-4 rounded-full text-xl font-bold hover:from-green-500 hover:to-cyan-600 transition-all shadow-lg hover:shadow-2xl transform hover:scale-105"
            >
              Shop Now
            </Link>
            
            <Link 
              href="/about"
              className="bg-purple-600 text-white px-8 py-4 rounded-full text-xl font-bold hover:bg-purple-700 transition-all shadow-lg hover:shadow-2xl transform hover:scale-105"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
