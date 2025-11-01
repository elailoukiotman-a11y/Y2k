import Link from 'next/link';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
}

export default function ProductCard({ id, name, price, description, image }: ProductCardProps) {
  return (
    <Link href={`/products/${id}`}>
      <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-4 border-transparent hover:border-cyan-400">
        <div className="h-64 bg-gradient-to-br from-purple-400 to-cyan-400 flex items-center justify-center">
          <div className="text-6xl">{image}</div>
        </div>
        
        <div className="p-6">
          <h3 className="text-2xl font-bold text-purple-900 mb-2">{name}</h3>
          <p className="text-gray-600 mb-4 line-clamp-2">{description}</p>
          
          <div className="flex items-center justify-between">
            <span className="text-3xl font-bold text-green-600">${price.toFixed(2)}</span>
            <button className="bg-gradient-to-r from-green-400 to-cyan-500 text-white px-6 py-2 rounded-full font-bold hover:from-green-500 hover:to-cyan-600 transition-all">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
