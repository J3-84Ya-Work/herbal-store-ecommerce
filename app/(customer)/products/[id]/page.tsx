import Link from 'next/link';
import { ShoppingCart, Heart, Star, Truck, Shield, Leaf } from 'lucide-react';

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = {
    id: params.id,
    name: 'Ashwagandha Capsules',
    price: 499,
    originalPrice: 699,
    category: 'Wellness',
    rating: 4.5,
    reviews: 234,
    inStock: true,
    description: 'Premium quality Ashwagandha capsules made from organic roots. Helps reduce stress, improve energy levels, and boost immunity naturally.',
    benefits: [
      'Reduces stress and anxiety',
      'Boosts energy and stamina',
      'Improves sleep quality',
      'Enhances immunity',
      'Supports cognitive function',
    ],
    ingredients: ['Ashwagandha Root Extract (500mg)', 'Organic Turmeric', 'Black Pepper Extract'],
    usage: 'Take 1-2 capsules daily after meals with water or as directed by healthcare professional.',
    certifications: ['100% Organic', 'GMP Certified', 'No Artificial Colors', 'Vegetarian'],
  };

  const reviews = [
    { id: 1, name: 'Rahul Sharma', rating: 5, date: '2 weeks ago', comment: 'Excellent product! Noticed improvements in my energy levels within a week.' },
    { id: 2, name: 'Priya Singh', rating: 4, date: '1 month ago', comment: 'Good quality. Helps with stress management.' },
    { id: 3, name: 'Amit Patel', rating: 5, date: '1 month ago', comment: 'Highly recommend. Authentic ayurvedic product.' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <div className="mb-6 text-sm text-gray-600">
          <Link href="/" className="hover:text-green-600">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/products" className="hover:text-green-600">Products</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">{product.name}</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 bg-white p-8 rounded-xl shadow-md">
          {/* Product Images */}
          <div>
            <div className="h-96 bg-gradient-to-br from-green-100 to-green-200 rounded-xl flex items-center justify-center mb-4">
              <Leaf className="w-48 h-48 text-green-600 opacity-30" />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-24 bg-gradient-to-br from-green-100 to-green-200 rounded-lg cursor-pointer hover:opacity-75 transition" />
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div>
            <div className="mb-4">
              <p className="text-green-600 font-semibold mb-2">{product.category}</p>
              <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'fill-yellow-500 text-yellow-500' : 'text-gray-300'}`}
                    />
                  ))}
                </div>
                <span className="font-semibold">{product.rating}</span>
                <span className="text-gray-500">({product.reviews} reviews)</span>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-4xl font-bold text-green-700">₹{product.price}</span>
                <span className="text-xl text-gray-500 line-through">₹{product.originalPrice}</span>
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                  {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                </span>
              </div>
              <p className="text-green-600 font-semibold">In Stock</p>
            </div>

            <div className="mb-6">
              <h3 className="font-semibold mb-2">Description</h3>
              <p className="text-gray-700">{product.description}</p>
            </div>

            <div className="flex gap-4 mb-6">
              <button className="flex-1 bg-green-600 text-white py-4 rounded-lg font-semibold hover:bg-green-700 transition flex items-center justify-center gap-2">
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
              </button>
              <button className="bg-white border-2 border-green-600 text-green-600 px-6 py-4 rounded-lg hover:bg-green-50 transition">
                <Heart className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="flex items-center gap-3 p-4 bg-green-50 rounded-lg">
                <Truck className="w-6 h-6 text-green-600" />
                <div>
                  <p className="font-semibold text-sm">Free Delivery</p>
                  <p className="text-xs text-gray-600">On orders above ₹500</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-green-50 rounded-lg">
                <Shield className="w-6 h-6 text-green-600" />
                <div>
                  <p className="font-semibold text-sm">100% Authentic</p>
                  <p className="text-xs text-gray-600">Certified Products</p>
                </div>
              </div>
            </div>

            <div className="flex gap-2 flex-wrap">
              {product.certifications.map((cert) => (
                <span key={cert} className="bg-gray-100 px-3 py-1 rounded-full text-sm text-gray-700">
                  {cert}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Additional Info Tabs */}
        <div className="mt-8 bg-white p-8 rounded-xl shadow-md">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-bold text-xl mb-4">Benefits</h3>
              <ul className="space-y-2">
                {product.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">✓</span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-xl mb-4">Ingredients</h3>
              <ul className="space-y-2">
                {product.ingredients.map((ingredient, i) => (
                  <li key={i} className="text-gray-700">• {ingredient}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-xl mb-4">How to Use</h3>
              <p className="text-gray-700">{product.usage}</p>
            </div>
          </div>
        </div>

        {/* Reviews */}
        <div className="mt-8 bg-white p-8 rounded-xl shadow-md">
          <h3 className="font-bold text-2xl mb-6">Customer Reviews</h3>
          <div className="space-y-6">
            {reviews.map((review) => (
              <div key={review.id} className="border-b pb-6 last:border-0">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center font-semibold text-green-700">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold">{review.name}</p>
                      <p className="text-sm text-gray-500">{review.date}</p>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < review.rating ? 'fill-yellow-500 text-yellow-500' : 'text-gray-300'}`}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-gray-700 ml-13">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
