import Link from 'next/link';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';

export default function CartPage() {
  const cartItems = [
    { id: 1, name: 'Ashwagandha Capsules', price: 499, quantity: 2, image: '/products/ashwagandha.jpg' },
    { id: 2, name: 'Triphala Powder', price: 299, quantity: 1, image: '/products/triphala.jpg' },
    { id: 3, name: 'Neem Face Wash', price: 199, quantity: 3, image: '/products/neem.jpg' },
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 500 ? 0 : 50;
  const discount = 100;
  const total = subtotal + shipping - discount;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <div className="bg-white p-12 rounded-xl shadow-md text-center">
            <ShoppingBag className="w-24 h-24 text-gray-300 mx-auto mb-6" />
            <h2 className="text-2xl font-semibold mb-4">Your cart is empty</h2>
            <p className="text-gray-600 mb-6">Add some products to get started!</p>
            <Link
              href="/products"
              className="inline-block bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="bg-white p-6 rounded-xl shadow-md">
                  <div className="flex gap-6">
                    <div className="w-32 h-32 bg-gradient-to-br from-green-100 to-green-200 rounded-lg flex-shrink-0" />
                    <div className="flex-1">
                      <div className="flex justify-between mb-2">
                        <Link href={`/products/${item.id}`} className="font-semibold text-lg hover:text-green-600">
                          {item.name}
                        </Link>
                        <button className="text-red-500 hover:text-red-700">
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                      <p className="text-2xl font-bold text-green-700 mb-4">₹{item.price}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <button className="w-8 h-8 rounded-full border-2 border-green-600 flex items-center justify-center hover:bg-green-50">
                            <Minus className="w-4 h-4 text-green-600" />
                          </button>
                          <span className="font-semibold w-8 text-center">{item.quantity}</span>
                          <button className="w-8 h-8 rounded-full bg-green-600 flex items-center justify-center hover:bg-green-700">
                            <Plus className="w-4 h-4 text-white" />
                          </button>
                        </div>
                        <p className="font-bold text-xl">₹{item.price * item.quantity}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white p-6 rounded-xl shadow-md sticky top-24">
                <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

                {/* Coupon Code */}
                <div className="mb-6">
                  <label className="text-sm font-semibold mb-2 block">Have a coupon?</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Enter code"
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                    <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition">
                      Apply
                    </button>
                  </div>
                </div>

                <div className="space-y-3 mb-6 pb-6 border-b">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-semibold">₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Shipping</span>
                    <span className="font-semibold">{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount</span>
                      <span className="font-semibold">-₹{discount}</span>
                    </div>
                  )}
                </div>

                <div className="flex justify-between mb-6">
                  <span className="text-xl font-bold">Total</span>
                  <span className="text-2xl font-bold text-green-700">₹{total}</span>
                </div>

                <Link
                  href="/checkout"
                  className="w-full bg-green-600 text-white py-4 rounded-lg font-semibold hover:bg-green-700 transition flex items-center justify-center gap-2"
                >
                  Proceed to Checkout
                  <ArrowRight className="w-5 h-5" />
                </Link>

                <div className="mt-4 text-center">
                  <Link href="/products" className="text-green-600 hover:underline text-sm">
                    Continue Shopping
                  </Link>
                </div>

                {subtotal < 500 && (
                  <div className="mt-4 p-3 bg-green-50 rounded-lg text-sm text-green-700">
                    Add ₹{500 - subtotal} more for FREE shipping!
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
