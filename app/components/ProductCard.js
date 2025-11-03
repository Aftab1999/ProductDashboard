import Link from 'next/link';
import Image from 'next/image';

export default function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300">
      {/* Product Image */}
      <div className="h-48 bg-gray-200 relative">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      
      {/* Product Details */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-1">
          {product.name}
        </h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {product.description}
        </p>
        
        <div className="flex justify-between items-center mb-3">
          <span className="text-blue-600 font-bold text-lg">${product.price}</span>
          <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs font-medium">
            {product.category}
          </span>
        </div>
        
        <Link 
          href={`/products/${product.id}`}
          className="block w-full bg-blue-500 hover:bg-blue-600 text-white text-center py-2 rounded transition duration-200 font-medium"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}