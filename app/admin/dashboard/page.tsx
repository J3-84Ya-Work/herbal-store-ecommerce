import { TrendingUp, Package, ShoppingCart, Users, IndianRupee } from 'lucide-react';

export default function AdminDashboard() {
  const stats = [
    { label: 'Total Revenue', value: '₹2,45,890', change: '+12.5%', icon: IndianRupee, trend: 'up' },
    { label: 'Total Orders', value: '1,234', change: '+8.2%', icon: ShoppingCart, trend: 'up' },
    { label: 'Products', value: '156', change: '+3', icon: Package, trend: 'up' },
    { label: 'Customers', value: '892', change: '+23', icon: Users, trend: 'up' },
  ];

  const recentOrders = [
    { id: 'ORD001234', customer: 'Rahul Sharma', amount: 1595, status: 'Delivered', date: '2024-12-05' },
    { id: 'ORD001235', customer: 'Priya Singh', amount: 897, status: 'In Transit', date: '2024-12-08' },
    { id: 'ORD001236', customer: 'Amit Patel', amount: 548, status: 'Processing', date: '2024-12-09' },
    { id: 'ORD001237', customer: 'Neha Gupta', amount: 1299, status: 'Processing', date: '2024-12-09' },
    { id: 'ORD001238', customer: 'Vikram Kumar', amount: 699, status: 'Pending', date: '2024-12-10' },
  ];

  const topProducts = [
    { name: 'Ashwagandha Capsules', sales: 234, revenue: '₹1,16,766' },
    { name: 'Tulsi Drops', sales: 189, revenue: '₹28,161' },
    { name: 'Neem Face Wash', sales: 167, revenue: '₹33,233' },
    { name: 'Brahmi Hair Oil', sales: 145, revenue: '₹50,605' },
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
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex items-center justify-between mb-4">
              <stat.icon className="w-10 h-10 text-green-600" />
              <span className={`text-sm font-semibold ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                {stat.change}
              </span>
            </div>
            <h3 className="text-2xl font-bold mb-1">{stat.value}</h3>
            <p className="text-gray-600 text-sm">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">Recent Orders</h2>
            <a href="/admin/orders" className="text-green-600 hover:text-green-700 text-sm font-semibold">
              View All
            </a>
          </div>
          <div className="space-y-4">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between pb-4 border-b last:border-0">
                <div className="flex-1">
                  <p className="font-semibold mb-1">{order.id}</p>
                  <p className="text-sm text-gray-600">{order.customer}</p>
                  <p className="text-xs text-gray-500 mt-1">{order.date}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-700 mb-2">₹{order.amount}</p>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">Top Products</h2>
            <a href="/admin/analytics" className="text-green-600 hover:text-green-700 text-sm font-semibold">
              View Analytics
            </a>
          </div>
          <div className="space-y-4">
            {topProducts.map((product, index) => (
              <div key={product.name} className="flex items-center gap-4">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center font-bold text-green-700">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="font-semibold mb-1">{product.name}</p>
                  <p className="text-sm text-gray-600">{product.sales} sales</p>
                </div>
                <p className="font-bold text-green-700">{product.revenue}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Revenue Chart Placeholder */}
      <div className="mt-6 bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-bold mb-6">Revenue Overview</h2>
        <div className="h-64 bg-gradient-to-br from-green-50 to-green-100 rounded-lg flex items-center justify-center">
          <div className="text-center text-gray-600">
            <TrendingUp className="w-16 h-16 mx-auto mb-4 text-green-600" />
            <p className="font-semibold">Revenue Chart</p>
            <p className="text-sm">Integration with charting library needed</p>
          </div>
        </div>
      </div>
    </div>
  );
}
