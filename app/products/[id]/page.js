'use client';
import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { isAuthenticated } from '../../lib/auth';
import { products } from '../../lib/data';
import Image from 'next/image';

export default function ProductDetails() {
  const router = useRouter();
  const params = useParams();
  const productId = parseInt(params.id);
  const [isClient, setIsClient] = useState(false);

  const product = products.find(p => p.id === productId);

  useEffect(() => {
    setIsClient(true);
    if (!isAuthenticated()) {
      router.push('/login');
    }
  }, [router]);

  if (!isClient || !isAuthenticated()) {
    return (
      <div className="text-center">
        <p>Redirecting to login...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
        <p className="text-gray-600">The product you're looking for doesn't exist.</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="md:flex">
          {/* Product Image */}
          {/* <div className="md:w-1/2 bg-gray-200 h-64 md:h-auto flex items-center justify-center">
            <span className="text-gray-500">Product Image: {product.name}</span>
          </div> */}

           <div className="md:w-1/2 bg-gray-200 h-64 md:h-auto relative">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          
          {/* Product Details */}
          <div className="md:w-1/2 p-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-4">
              {product.name}
            </h1>
            
            <div className="mb-4">
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                {product.category}
              </span>
            </div>
            
            <p className="text-gray-600 mb-6 leading-relaxed">
              {product.description}
            </p>
            
            <div className="flex items-center justify-between mb-6">
              <span className="text-3xl font-bold text-green-600">
                ${product.price}
              </span>
              <span className="text-sm text-gray-500">
                Product ID: {product.id}
              </span>
            </div>
            
            <button className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 px-6 rounded-lg transition">
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      <div className="mt-8 text-center">
        <button 
          onClick={() => router.back()}
          className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded transition"
        >
          Back to Products
        </button>
      </div>
    </div>
  );
}