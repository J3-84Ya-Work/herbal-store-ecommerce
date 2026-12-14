import { TrendingUp, BarChart3, DollarSign, ShoppingBag, Users, Package } from 'lucide-react';

export default function AdminAnalyticsPage() {
  const revenueData = [
    { month: 'Jan', revenue: 45890, orders: 123 },
    { month: 'Feb', revenue: 52340, orders: 145 },
    { month: 'Mar', revenue: 61230, orders: 167 },
    { month: 'Apr', revenue: 58900, orders: 156 },
    { month: 'May', revenue: 72450, orders: 189 },
    { month: 'Jun', revenue: 81230, orders: 201 },
  ];

  const topProducts = [
    { name: 'Ashwagandha Capsules', revenue: 116766, sales: 234, growth: '+12%' },
    { name: 'Tulsi Drops', revenue: 28161, sales: 189, growth: '+8%' },
    { name: 'Neem Face Wash', revenue: 33233, sales: 167, growth: '+15%' },
    { name: 'Brahmi Hair Oil', revenue: 50605, sales: 145, growth: '+6%' },
    { name: 'Triphala Powder', revenue: 56511, sales: 189, growth: '+10%' },
  ];

  const categoryPerformance = [
    { category: 'Wellness', revenue: 125690, percentage: 35, color: 'bg-green-500' },
    { category: 'Skin Care', revenue: 89450, percentage: 25, color: 'bg-blue-500' },
    { category: 'Hair Care', revenue: 71560, percentage: 20, color: 'bg-purple-500' },
    { category: 'Digestive Health', revenue: 53670, percentage: 15, color: 'bg-orange-500' },
    { category: 'Immunity', percentage: 5, revenue: 17890, color: 'bg-pink-500' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Analytics & Reports</h1>
        <p className="text-gray-600">Track your business performance and insights</p>
      </div>

      {/* Date Range Filter */}
      <div className="bg-white rounded-xl shadow-md p-4 mb-6 flex items-center justify-between">
        <div className="flex gap-4">
          <button className="px-4 py-2 bg-green-600 text-white rounded-lg font-semibold">
            Last 30 Days
          </button>
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            Last 90 Days
          </button>
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            This Year
          </button>
        </div>
        <div className="flex gap-2">
          <input
            type="date"
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <span className="flex items-center">to</span>
          <input
            type="date"
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-md">
          <div className="flex items-center justify-between mb-4">
            <DollarSign className="w-10 h-10 text-green-600" />
            <span className="text-sm font-semibold text-green-600">+12.5%</span>
          </div>
          <h3 className="text-3xl font-bold mb-1 text-green-700">₹3,58,260</h3>
          <p className="text-gray-600 text-sm">Total Revenue</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <div className="flex items-center justify-between mb-4">
            <ShoppingBag className="w-10 h-10 text-blue-600" />
            <span className="text-sm font-semibold text-blue-600">+8.2%</span>
          </div>
          <h3 className="text-3xl font-bold mb-1 text-blue-700">981</h3>
          <p className="text-gray-600 text-sm">Total Orders</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <div className="flex items-center justify-between mb-4">
            <Users className="w-10 h-10 text-purple-600" />
            <span className="text-sm font-semibold text-purple-600">+23</span>
          </div>
          <h3 className="text-3xl font-bold mb-1 text-purple-700">892</h3>
          <p className="text-gray-600 text-sm">Total Customers</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <div className="flex items-center justify-between mb-4">
            <Package className="w-10 h-10 text-orange-600" />
            <span className="text-sm font-semibold text-orange-600">+3</span>
          </div>
          <h3 className="text-3xl font-bold mb-1 text-orange-700">156</h3>
          <p className="text-gray-600 text-sm">Total Products</p>
        </div>
      </div>

      {/* Revenue Chart */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        <h2 className="text-2xl font-bold mb-6">Revenue Overview</h2>
        <div className="h-80 flex items-end justify-between gap-4 border-b border-l border-gray-200 pb-4 pl-4">
          {revenueData.map((data, index) => {
            const maxRevenue = Math.max(...revenueData.map((d) => d.revenue));
            const height = (data.revenue / maxRevenue) * 100;
            return (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div className="relative w-full group cursor-pointer">
                  <div
                    className="bg-gradient-to-t from-green-600 to-green-400 rounded-t-lg hover:from-green-700 hover:to-green-500 transition"
                    style={{ height: `${height * 2.5}px` }}
                  />
                  <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-3 py-2 rounded-lg text-sm opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
                    <p className="font-semibold">₹{data.revenue.toLocaleString()}</p>
                    <p className="text-xs text-gray-300">{data.orders} orders</p>
                  </div>
                </div>
                <p className="mt-4 text-sm font-semibold text-gray-700">{data.month}</p>
              </div>
            );
          })}
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4">
          <div className="bg-green-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Average Order Value</p>
            <p className="text-2xl font-bold text-green-700">₹1,365</p>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Growth Rate</p>
            <p className="text-2xl font-bold text-blue-700">+12.5%</p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Top Products */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Top Products</h2>
            <BarChart3 className="w-6 h-6 text-green-600" />
          </div>
          <div className="space-y-4">
            {topProducts.map((product, index) => (
              <div key={product.name} className="flex items-center gap-4">
                <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-700 rounded-full flex items-center justify-center text-white font-bold">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="font-semibold mb-1">{product.name}</p>
                  <p className="text-sm text-gray-600">{product.sales} sales</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-700">₹{product.revenue.toLocaleString()}</p>
                  <p className="text-xs text-green-600">{product.growth}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Category Performance */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Category Performance</h2>
            <TrendingUp className="w-6 h-6 text-green-600" />
          </div>
          <div className="space-y-4">
            {categoryPerformance.map((cat) => (
              <div key={cat.category}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold">{cat.category}</span>
                  <div className="text-right">
                    <p className="font-bold text-green-700">₹{cat.revenue.toLocaleString()}</p>
                    <p className="text-xs text-gray-600">{cat.percentage}%</p>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className={`${cat.color} h-3 rounded-full transition-all`}
                    style={{ width: `${cat.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Export Reports */}
      <div className="mt-8 bg-white rounded-xl shadow-md p-6">
        <h2 className="text-2xl font-bold mb-6">Export Reports</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <button className="border-2 border-green-600 text-green-600 px-6 py-4 rounded-lg hover:bg-green-50 transition font-semibold">
            Export Sales Report
          </button>
          <button className="border-2 border-blue-600 text-blue-600 px-6 py-4 rounded-lg hover:bg-blue-50 transition font-semibold">
            Export Customer Data
          </button>
          <button className="border-2 border-purple-600 text-purple-600 px-6 py-4 rounded-lg hover:bg-purple-50 transition font-semibold">
            Export Product Report
          </button>
        </div>
      </div>
    </div>
  );
}
