import { Truck, Settings, Package } from 'lucide-react';

export default function AdminShippingPage() {
  const shippingPartners = [
    {
      id: 1,
      name: 'Shiprocket',
      status: 'Active',
      apiKey: 'sk_live_••••••••••••1234',
      totalShipments: 567,
      avgDeliveryTime: '4-6 days',
    },
    {
      id: 2,
      name: 'Shadowfax',
      status: 'Active',
      apiKey: 'sf_live_••••••••••••5678',
      totalShipments: 234,
      avgDeliveryTime: '3-5 days',
    },
    {
      id: 3,
      name: 'DTDC',
      status: 'Inactive',
      apiKey: 'dt_live_••••••••••••9012',
      totalShipments: 89,
      avgDeliveryTime: '5-7 days',
    },
  ];

  const shippingZones = [
    { id: 1, zone: 'Metro Cities', states: 'Delhi, Mumbai, Bangalore, Kolkata', rate: 0, deliveryTime: '2-3 days' },
    { id: 2, zone: 'North Zone', states: 'Punjab, Haryana, UP, Uttarakhand', rate: 50, deliveryTime: '3-5 days' },
    { id: 3, zone: 'South Zone', states: 'TN, Kerala, AP, Telangana', rate: 75, deliveryTime: '4-6 days' },
    { id: 4, zone: 'East Zone', states: 'WB, Bihar, Odisha, Assam', rate: 75, deliveryTime: '5-7 days' },
    { id: 5, zone: 'West Zone', states: 'Maharashtra, Gujarat, Rajasthan, Goa', rate: 60, deliveryTime: '4-6 days' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Shipping Settings</h1>
        <p className="text-gray-600">Configure shipping partners and delivery zones</p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-md">
          <div className="flex items-center gap-3 mb-3">
            <Truck className="w-8 h-8 text-green-600" />
            <p className="text-gray-600 text-sm">Total Shipments</p>
          </div>
          <p className="text-3xl font-bold text-green-700">890</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md">
          <div className="flex items-center gap-3 mb-3">
            <Package className="w-8 h-8 text-blue-600" />
            <p className="text-gray-600 text-sm">In Transit</p>
          </div>
          <p className="text-3xl font-bold text-blue-700">67</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md">
          <div className="flex items-center gap-3 mb-3">
            <Settings className="w-8 h-8 text-purple-600" />
            <p className="text-gray-600 text-sm">Active Partners</p>
          </div>
          <p className="text-3xl font-bold text-purple-700">2</p>
        </div>
      </div>

      {/* Shipping Partners */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Shipping Partners</h2>
          <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition font-semibold">
            Add Partner
          </button>
        </div>

        <div className="space-y-4">
          {shippingPartners.map((partner) => (
            <div key={partner.id} className="border-2 border-gray-200 rounded-lg p-6 hover:border-green-300 transition">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-green-200 rounded-lg flex items-center justify-center">
                    <Truck className="w-8 h-8 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">{partner.name}</h3>
                    <p className="text-sm text-gray-600">API Key: {partner.apiKey}</p>
                  </div>
                </div>
                <span
                  className={`px-4 py-2 rounded-full text-sm font-semibold ${
                    partner.status === 'Active'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  {partner.status}
                </span>
              </div>

              <div className="grid md:grid-cols-3 gap-6 mb-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Shipments</p>
                  <p className="text-2xl font-bold text-green-700">{partner.totalShipments}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Avg Delivery Time</p>
                  <p className="text-lg font-semibold">{partner.avgDeliveryTime}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Success Rate</p>
                  <p className="text-lg font-semibold text-green-700">98.5%</p>
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t">
                <button className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition font-semibold">
                  Configure API
                </button>
                <button className="flex-1 border-2 border-green-600 text-green-600 py-2 rounded-lg hover:bg-green-50 transition font-semibold">
                  View Shipments
                </button>
                <button className="flex-1 border-2 border-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-50 transition font-semibold">
                  {partner.status === 'Active' ? 'Deactivate' : 'Activate'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Shipping Zones & Rates */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Shipping Zones & Rates</h2>
          <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition font-semibold">
            Add Zone
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Zone Name</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">States Covered</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Shipping Rate</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Delivery Time</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {shippingZones.map((zone) => (
                <tr key={zone.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <p className="font-semibold">{zone.zone}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-gray-700">{zone.states}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-semibold text-green-700">
                      {zone.rate === 0 ? 'FREE' : `₹${zone.rate}`}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-gray-700">{zone.deliveryTime}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button className="text-blue-600 hover:text-blue-700 font-semibold text-sm">
                        Edit
                      </button>
                      <button className="text-red-600 hover:text-red-700 font-semibold text-sm">
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Free Shipping Settings */}
      <div className="mt-8 bg-white rounded-xl shadow-md p-6">
        <h2 className="text-2xl font-bold mb-6">Free Shipping Settings</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold mb-2">Minimum Order Value for Free Shipping</label>
            <div className="flex items-center gap-2">
              <span className="text-gray-600">₹</span>
              <input
                type="number"
                defaultValue={500}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Enable Free Shipping</label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" className="w-5 h-5 text-green-600 rounded" defaultChecked />
              <span className="text-gray-700">Enable free shipping on orders above threshold</span>
            </label>
          </div>
        </div>
        <button className="mt-6 bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition font-semibold">
          Save Settings
        </button>
      </div>
    </div>
  );
}
