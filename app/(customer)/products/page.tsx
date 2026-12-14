import Link from 'next/link';
import { Filter, Leaf } from 'lucide-react';

export default function ProductsPage() {
  const products = [
    { id: 1, name: 'Ashwagandha Capsules', price: 499, category: 'Wellness', rating: 4.5, reviews: 234 },
    { id: 2, name: 'Triphala Powder', price: 299, category: 'Digestive Health', rating: 4.7, reviews: 189 },
    { id: 3, name: 'Neem Face Wash', price: 199, category: 'Skin Care', rating: 4.3, reviews: 567 },
    { id: 4, name: 'Brahmi Hair Oil', price: 349, category: 'Hair Care', rating: 4.6, reviews: 423 },
    { id: 5, name: 'Tulsi Drops', price: 149, category: 'Immunity', rating: 4.8, reviews: 891 },
    { id: 6, name: 'Aloe Vera Gel', price: 249, category: 'Skin Care', rating: 4.4, reviews: 678 },
    { id: 7, name: 'Amla Powder', price: 179, category: 'Hair Care', rating: 4.5, reviews: 345 },
    { id: 8, name: 'Giloy Tablets', price: 399, category: 'Immunity', rating: 4.6, reviews: 267 },
  ];

  const categories = ['All', 'Skin Care', 'Hair Care', 'Digestive Health', 'Wellness', 'Immunity'];
  const priceRanges = ['Under ₹200', '₹200 - ₹500', '₹500 - ₹1000', 'Above ₹1000'];

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">All Products</h1>
          <p className="text-gray-600">Explore our complete range of Ayurvedic products</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:col-span-1">
            <div className="bg-white p-6 rounded-lg shadow-md sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-bold text-lg">Filters</h2>
                <Filter className="w-5 h-5 text-gray-600" />
              </div>

              {/* Categories */}
              <div className="mb-6">
                <h3 className="font-semibold mb-3">Categories</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <label key={category} className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 text-green-600 rounded" />
                      <span className="text-sm">{category}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <h3 className="font-semibold mb-3">Price Range</h3>
                <div className="space-y-2">
                  {priceRanges.map((range) => (
                    <label key={range} className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="price" className="w-4 h-4 text-green-600" />
                      <span className="text-sm">{range}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Rating */}
              <div>
                <h3 className="font-semibold mb-3">Rating</h3>
                <div className="space-y-2">
                  {[4, 3, 2, 1].map((stars) => (
                    <label key={stars} className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 text-green-600 rounded" />
                      <span className="text-sm">{stars}★ & above</span>
                    </label>
                  ))}
                </div>
              </div>

              <button className="w-full mt-6 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition">
                Apply Filters
              </button>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-600">{products.length} Products found</p>
              <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
                <option>Sort by: Popular</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Rating</option>
                <option>Newest</option>
              </select>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <Link
                  key={product.id}
                  href={`/products/${product.id}`}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden group"
                >
                  <div className="h-56 bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center relative">
                    <Leaf className="w-24 h-24 text-green-600 opacity-30 group-hover:scale-110 transition" />
                    <span className="absolute top-3 right-3 bg-green-600 text-white text-xs px-3 py-1 rounded-full">
                      New
                    </span>
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-green-600 font-semibold mb-1">{product.category}</p>
                    <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-yellow-500">★</span>
                      <span className="text-sm font-semibold">{product.rating}</span>
                      <span className="text-xs text-gray-500">({product.reviews} reviews)</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-2xl font-bold text-green-700">₹{product.price}</p>
                      <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition text-sm">
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
