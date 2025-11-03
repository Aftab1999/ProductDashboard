import Link from 'next/link';

export default function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
      {/* Product Image */}
      <div className="h-48 bg-gray-200 flex items-center justify-center">
        <span className="text-gray-500">Product Image</span>
      </div>
      
      {/* Product Details */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          {product.name}
        </h3>
        <p className="text-gray-600 text-sm mb-3">
          {product.description}
        </p>
        
        <div className="flex justify-between items-center mb-3">
          <span className="text-blue-600 font-bold">${product.price}</span>
          <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
            {product.category}
          </span>
        </div>
        
        <Link 
          href={`/products/${product.id}`}
          className="block w-full bg-blue-500 hover:bg-blue-600 text-white text-center py-2 rounded transition"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}