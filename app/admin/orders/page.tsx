import { Search, Download, Filter, Eye } from 'lucide-react';

export default function AdminOrdersPage() {
  const orders = [
    {
      id: 'ORD001234',
      customer: 'Rahul Sharma',
      email: 'rahul@example.com',
      date: '2024-12-05',
      total: 1595,
      status: 'Delivered',
      items: 3,
      payment: 'Razorpay',
    },
    {
      id: 'ORD001235',
      customer: 'Priya Singh',
      email: 'priya@example.com',
      date: '2024-12-08',
      total: 897,
      status: 'In Transit',
      items: 2,
      payment: 'Razorpay',
    },
    {
      id: 'ORD001236',
      customer: 'Amit Patel',
      email: 'amit@example.com',
      date: '2024-12-09',
      total: 548,
      status: 'Processing',
      items: 2,
      payment: 'COD',
    },
    {
      id: 'ORD001237',
      customer: 'Neha Gupta',
      email: 'neha@example.com',
      date: '2024-12-09',
      total: 1299,
      status: 'Processing',
      items: 4,
      payment: 'Razorpay',
    },
    {
      id: 'ORD001238',
      customer: 'Vikram Kumar',
      email: 'vikram@example.com',
      date: '2024-12-10',
      total: 699,
      status: 'Pending',
      items: 1,
      payment: 'Razorpay',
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
      case 'Pending':
        return 'bg-orange-100 text-orange-700';
      case 'Cancelled':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Orders</h1>
          <p className="text-gray-600">Manage and track customer orders</p>
        </div>
        <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition flex items-center gap-2 font-semibold">
          <Download className="w-5 h-5" />
          Export Orders
        </button>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white p-6 rounded-xl shadow-md">
          <p className="text-gray-600 text-sm mb-2">Total Orders</p>
          <p className="text-3xl font-bold text-green-700">1,234</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md">
          <p className="text-gray-600 text-sm mb-2">Pending</p>
          <p className="text-3xl font-bold text-orange-600">23</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md">
          <p className="text-gray-600 text-sm mb-2">Processing</p>
          <p className="text-3xl font-bold text-yellow-600">45</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md">
          <p className="text-gray-600 text-sm mb-2">In Transit</p>
          <p className="text-3xl font-bold text-blue-600">67</p>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-6">
        <div className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-[300px]">
            <div className="relative">
              <input
                type="text"
                placeholder="Search orders by ID or customer..."
                className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <Search className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
            </div>
          </div>
          <select className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
            <option>All Status</option>
            <option>Pending</option>
            <option>Processing</option>
            <option>In Transit</option>
            <option>Delivered</option>
            <option>Cancelled</option>
          </select>
          <select className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
            <option>All Payment Methods</option>
            <option>Razorpay</option>
            <option>COD</option>
          </select>
          <button className="bg-gray-100 px-6 py-3 rounded-lg hover:bg-gray-200 transition font-semibold flex items-center gap-2">
            <Filter className="w-5 h-5" />
            More Filters
          </button>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                  <input type="checkbox" className="w-4 h-4 rounded" />
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Order ID</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Customer</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Date</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Items</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Total</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Payment</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Status</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <input type="checkbox" className="w-4 h-4 rounded" />
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-semibold text-green-700">{order.id}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-semibold">{order.customer}</p>
                      <p className="text-sm text-gray-500">{order.email}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-700">
                    {new Date(order.date).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </td>
                  <td className="px-6 py-4 text-gray-700">{order.items}</td>
                  <td className="px-6 py-4 font-semibold text-green-700">₹{order.total}</td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-700">{order.payment}</span>
                  </td>
                  <td className="px-6 py-4">
                    <select
                      className={`px-3 py-1 rounded-full text-xs font-semibold border-0 ${getStatusColor(order.status)}`}
                      defaultValue={order.status}
                    >
                      <option>Pending</option>
                      <option>Processing</option>
                      <option>In Transit</option>
                      <option>Delivered</option>
                      <option>Cancelled</option>
                    </select>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:bg-gray-100 rounded-lg transition" title="View Details">
                        <Eye className="w-4 h-4 text-gray-600" />
                      </button>
                      <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition text-xs font-semibold">
                        Track
                      </button>
                      <button className="px-3 py-1 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition text-xs font-semibold">
                        Invoice
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 border-t flex items-center justify-between">
          <p className="text-sm text-gray-600">Showing 1-5 of 1,234 orders</p>
          <div className="flex gap-2">
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
              Previous
            </button>
            <button className="px-4 py-2 bg-green-600 text-white rounded-lg">1</button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">2</button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">3</button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
