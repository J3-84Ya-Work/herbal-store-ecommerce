import Link from 'next/link';
import { Package, MapPin, Clock } from 'lucide-react';

export default function OrdersPage() {
  const orders = [
    {
      id: 'ORD001234',
      date: '2024-12-05',
      status: 'Delivered',
      total: 1595,
      items: [
        { name: 'Ashwagandha Capsules', quantity: 2, price: 499 },
        { name: 'Triphala Powder', quantity: 1, price: 299 },
      ],
      trackingId: 'SHIP123456',
    },
    {
      id: 'ORD001235',
      date: '2024-12-08',
      status: 'In Transit',
      total: 897,
      items: [
        { name: 'Neem Face Wash', quantity: 3, price: 199 },
        { name: 'Brahmi Hair Oil', quantity: 1, price: 349 },
      ],
      trackingId: 'SHIP123457',
      expectedDelivery: '2024-12-12',
    },
    {
      id: 'ORD001236',
      date: '2024-12-09',
      status: 'Processing',
      total: 548,
      items: [
        { name: 'Tulsi Drops', quantity: 1, price: 149 },
        { name: 'Giloy Tablets', quantity: 1, price: 399 },
      ],
      trackingId: null,
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered':
        return 'bg-green-100 text-green-700';
      case 'In Transit':
        return 'bg-blue-100 text-blue-700';
      case 'Processing':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">My Orders</h1>

        {orders.length === 0 ? (
          <div className="bg-white p-12 rounded-xl shadow-md text-center">
            <Package className="w-24 h-24 text-gray-300 mx-auto mb-6" />
            <h2 className="text-2xl font-semibold mb-4">No orders yet</h2>
            <p className="text-gray-600 mb-6">Start shopping to see your orders here!</p>
            <Link
              href="/products"
              className="inline-block bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order.id} className="bg-white rounded-xl shadow-md overflow-hidden">
                {/* Order Header */}
                <div className="bg-gray-50 px-6 py-4 border-b flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-6">
                    <div>
                      <p className="text-sm text-gray-600">Order ID</p>
                      <p className="font-semibold">{order.id}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Order Date</p>
                      <p className="font-semibold">
                        {new Date(order.date).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Total</p>
                      <p className="font-semibold text-green-700">₹{order.total}</p>
                    </div>
                  </div>
                  <span className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                </div>

                {/* Order Items */}
                <div className="p-6">
                  <div className="space-y-4 mb-6">
                    {order.items.map((item, index) => (
                      <div key={index} className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-green-200 rounded-lg flex-shrink-0" />
                        <div className="flex-1">
                          <p className="font-semibold">{item.name}</p>
                          <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                        </div>
                        <p className="font-semibold">₹{item.price * item.quantity}</p>
                      </div>
                    ))}
                  </div>

                  {/* Order Actions */}
                  <div className="flex flex-wrap gap-4 pt-4 border-t">
                    {order.trackingId && (
                      <Link
                        href={`/orders/${order.id}`}
                        className="flex-1 min-w-[200px] bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition text-center font-semibold"
                      >
                        Track Order
                      </Link>
                    )}
                    <Link
                      href={`/orders/${order.id}`}
                      className="flex-1 min-w-[200px] border-2 border-green-600 text-green-600 py-3 rounded-lg hover:bg-green-50 transition text-center font-semibold"
                    >
                      View Details
                    </Link>
                    {order.status === 'Delivered' && (
                      <button className="flex-1 min-w-[200px] border-2 border-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-50 transition font-semibold">
                        Download Invoice
                      </button>
                    )}
                  </div>

                  {/* Expected Delivery */}
                  {order.expectedDelivery && (
                    <div className="mt-4 p-4 bg-blue-50 rounded-lg flex items-center gap-3">
                      <Clock className="w-5 h-5 text-blue-600" />
                      <div>
                        <p className="text-sm font-semibold text-blue-900">Expected Delivery</p>
                        <p className="text-sm text-blue-700">
                          {new Date(order.expectedDelivery).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric',
                          })}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
