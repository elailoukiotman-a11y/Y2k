export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-purple-900 via-indigo-900 to-purple-900 text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4 text-cyan-400">Interdimensional Brownies</h3>
            <p className="text-gray-300">
              Premium CBD brownies from across the multiverse. Wubba lubba dub dub!
            </p>
          </div>
          
          <div>
            <h4 className="text-xl font-bold mb-4 text-cyan-400">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-300 hover:text-yellow-300 transition-colors">Home</a></li>
              <li><a href="/products" className="text-gray-300 hover:text-yellow-300 transition-colors">Products</a></li>
              <li><a href="/about" className="text-gray-300 hover:text-yellow-300 transition-colors">About</a></li>
              <li><a href="/cart" className="text-gray-300 hover:text-yellow-300 transition-colors">Cart</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-xl font-bold mb-4 text-cyan-400">Legal</h4>
            <p className="text-gray-300 text-sm">
              These products contain CBD and are intended for adults 21+. 
              Not evaluated by the FDA. Not intended to diagnose, treat, cure, or prevent any disease.
            </p>
          </div>
        </div>
        
        <div className="border-t border-purple-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 Interdimensional Brownies. All dimensions reserved.</p>
          <p className="text-sm mt-2">Get schwifty responsibly.</p>
        </div>
      </div>
    </footer>
  );
}
