import Link from 'next/link';
import { Leaf, ShoppingBag, Truck, Shield } from 'lucide-react';

export default function HomePage() {
  const featuredProducts = [
    { id: 1, name: 'Ashwagandha Capsules', price: 499, image: '/products/ashwagandha.jpg', category: 'Wellness' },
    { id: 2, name: 'Triphala Powder', price: 299, image: '/products/triphala.jpg', category: 'Digestive Health' },
    { id: 3, name: 'Neem Face Wash', price: 199, image: '/products/neem.jpg', category: 'Skin Care' },
    { id: 4, name: 'Brahmi Hair Oil', price: 349, image: '/products/brahmi.jpg', category: 'Hair Care' },
  ];

  const categories = [
    { name: 'Skin Care', icon: '🌿', count: 24 },
    { name: 'Hair Care', icon: '💆', count: 18 },
    { name: 'Digestive Health', icon: '🌱', count: 32 },
    { name: 'Immunity Boost', icon: '💪', count: 15 },
    { name: 'Wellness', icon: '🧘', count: 28 },
    { name: 'Pain Relief', icon: '💊', count: 12 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-green-600 to-green-800 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-6">
                Pure Ayurvedic <br />
                <span className="text-green-200">Herbal Products</span>
              </h1>
              <p className="text-xl mb-8 text-green-100">
                Experience the power of nature with our authentic Ayurvedic products.
                100% natural, certified, and trusted by thousands.
              </p>
              <Link
                href="/products"
                className="inline-block bg-white text-green-700 px-8 py-4 rounded-lg font-semibold hover:bg-green-50 transition"
              >
                Shop Now
              </Link>
            </div>
            <div className="flex justify-center">
              <Leaf className="w-64 h-64 text-green-300 opacity-50" />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-12 px-6 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8">
          <div className="text-center">
            <ShoppingBag className="w-12 h-12 text-green-600 mx-auto mb-4" />
            <h3 className="font-semibold mb-2">Easy Shopping</h3>
            <p className="text-gray-600 text-sm">Quick checkout in 2-3 clicks</p>
          </div>
          <div className="text-center">
            <Truck className="w-12 h-12 text-green-600 mx-auto mb-4" />
            <h3 className="font-semibold mb-2">Fast Delivery</h3>
            <p className="text-gray-600 text-sm">Pan-India shipping partners</p>
          </div>
          <div className="text-center">
            <Shield className="w-12 h-12 text-green-600 mx-auto mb-4" />
            <h3 className="font-semibold mb-2">100% Authentic</h3>
            <p className="text-gray-600 text-sm">Certified herbal products</p>
          </div>
          <div className="text-center">
            <Leaf className="w-12 h-12 text-green-600 mx-auto mb-4" />
            <h3 className="font-semibold mb-2">Natural Ingredients</h3>
            <p className="text-gray-600 text-sm">Pure ayurvedic formulations</p>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((category) => (
              <Link
                key={category.name}
                href={`/products?category=${category.name}`}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition text-center"
              >
                <div className="text-4xl mb-3">{category.icon}</div>
                <h3 className="font-semibold text-sm mb-1">{category.name}</h3>
                <p className="text-xs text-gray-500">{category.count} products</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Featured Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden"
              >
                <div className="h-48 bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center">
                  <Leaf className="w-20 h-20 text-green-600 opacity-30" />
                </div>
                <div className="p-4">
                  <p className="text-xs text-green-600 font-semibold mb-1">{product.category}</p>
                  <h3 className="font-semibold mb-2">{product.name}</h3>
                  <p className="text-xl font-bold text-green-700">₹{product.price}</p>
                  <button className="w-full mt-3 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition">
                    Add to Cart
                  </button>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-green-700 text-white text-center">
        <h2 className="text-4xl font-bold mb-6">Start Your Wellness Journey Today</h2>
        <p className="text-xl mb-8 text-green-100">Join thousands of happy customers experiencing natural healing</p>
        <Link
          href="/products"
          className="inline-block bg-white text-green-700 px-10 py-4 rounded-lg font-semibold hover:bg-green-50 transition text-lg"
        >
          Explore All Products
        </Link>
      </section>
    </div>
  );
}
