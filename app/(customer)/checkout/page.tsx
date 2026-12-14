import { CreditCard, Truck, MapPin, Check } from 'lucide-react';

export default function CheckoutPage() {
  const cartItems = [
    { id: 1, name: 'Ashwagandha Capsules', price: 499, quantity: 2 },
    { id: 2, name: 'Triphala Powder', price: 299, quantity: 1 },
    { id: 3, name: 'Neem Face Wash', price: 199, quantity: 3 },
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = 0;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Checkout</h1>

        {/* Progress Steps */}
        <div className="mb-8 flex items-center justify-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center font-semibold">
              <Check className="w-5 h-5" />
            </div>
            <span className="font-semibold text-green-600">Cart</span>
          </div>
          <div className="w-16 h-1 bg-green-600" />
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center font-semibold">
              2
            </div>
            <span className="font-semibold text-green-600">Checkout</span>
          </div>
          <div className="w-16 h-1 bg-gray-300" />
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center font-semibold">
              3
            </div>
            <span className="text-gray-600">Payment</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Delivery Address */}
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="flex items-center gap-3 mb-6">
                <MapPin className="w-6 h-6 text-green-600" />
                <h2 className="text-2xl font-bold">Delivery Address</h2>
              </div>
              <form className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Full Name *</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    placeholder="+91 9876543210"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold mb-2">Address Line 1 *</label>
                  <input
                    type="text"
                    placeholder="House No, Building Name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold mb-2">Address Line 2</label>
                  <input
                    type="text"
                    placeholder="Street, Area"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">City *</label>
                  <input
                    type="text"
                    placeholder="Noida"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">State *</label>
                  <input
                    type="text"
                    placeholder="Uttar Pradesh"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">PIN Code *</label>
                  <input
                    type="text"
                    placeholder="201301"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
              </form>
            </div>

            {/* Shipping Method */}
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="flex items-center gap-3 mb-6">
                <Truck className="w-6 h-6 text-green-600" />
                <h2 className="text-2xl font-bold">Shipping Method</h2>
              </div>
              <div className="space-y-3">
                <label className="flex items-center justify-between p-4 border-2 border-green-600 bg-green-50 rounded-lg cursor-pointer">
                  <div className="flex items-center gap-3">
                    <input type="radio" name="shipping" className="w-5 h-5 text-green-600" defaultChecked />
                    <div>
                      <p className="font-semibold">Standard Delivery (FREE)</p>
                      <p className="text-sm text-gray-600">Delivery in 5-7 business days</p>
                    </div>
                  </div>
                  <span className="font-bold text-green-600">₹0</span>
                </label>
                <label className="flex items-center justify-between p-4 border-2 border-gray-300 rounded-lg cursor-pointer hover:border-green-300">
                  <div className="flex items-center gap-3">
                    <input type="radio" name="shipping" className="w-5 h-5 text-green-600" />
                    <div>
                      <p className="font-semibold">Express Delivery</p>
                      <p className="text-sm text-gray-600">Delivery in 2-3 business days</p>
                    </div>
                  </div>
                  <span className="font-bold">₹99</span>
                </label>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="flex items-center gap-3 mb-6">
                <CreditCard className="w-6 h-6 text-green-600" />
                <h2 className="text-2xl font-bold">Payment Method</h2>
              </div>
              <div className="space-y-3">
                <label className="flex items-center gap-3 p-4 border-2 border-green-600 bg-green-50 rounded-lg cursor-pointer">
                  <input type="radio" name="payment" className="w-5 h-5 text-green-600" defaultChecked />
                  <div>
                    <p className="font-semibold">Razorpay (UPI / Card / Netbanking)</p>
                    <p className="text-sm text-gray-600">Pay securely using Razorpay</p>
                  </div>
                </label>
                <label className="flex items-center gap-3 p-4 border-2 border-gray-300 rounded-lg cursor-pointer hover:border-green-300">
                  <input type="radio" name="payment" className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="font-semibold">Cash on Delivery (COD)</p>
                    <p className="text-sm text-gray-600">Pay when you receive</p>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-xl shadow-md sticky top-24">
              <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-gray-700">
                      {item.name} x {item.quantity}
                    </span>
                    <span className="font-semibold">₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 mb-6 pb-6 border-t pt-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-semibold">₹{subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-semibold text-green-600">FREE</span>
                </div>
              </div>

              <div className="flex justify-between mb-6 pb-6 border-b">
                <span className="text-xl font-bold">Total</span>
                <span className="text-2xl font-bold text-green-700">₹{total}</span>
              </div>

              <button className="w-full bg-green-600 text-white py-4 rounded-lg font-semibold hover:bg-green-700 transition">
                Place Order
              </button>

              <p className="text-xs text-gray-500 text-center mt-4">
                By placing order, you agree to our Terms & Conditions
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
