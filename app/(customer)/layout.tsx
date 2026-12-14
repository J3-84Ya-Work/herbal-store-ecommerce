import Link from 'next/link';
import { ShoppingCart, User, Search, Menu } from 'lucide-react';

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center text-white font-bold">
                V
              </div>
              <span className="text-xl font-bold text-green-800">Verdant Roots</span>
            </Link>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Search for products..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <Search className="absolute right-3 top-2.5 w-5 h-5 text-gray-400" />
              </div>
            </div>

            {/* Navigation */}
            <nav className="flex items-center gap-6">
              <Link href="/products" className="hidden md:block hover:text-green-600 font-medium">
                Products
              </Link>
              <Link href="/cart" className="relative hover:text-green-600">
                <ShoppingCart className="w-6 h-6" />
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  3
                </span>
              </Link>
              <Link href="/profile" className="hover:text-green-600">
                <User className="w-6 h-6" />
              </Link>
              <button className="md:hidden">
                <Menu className="w-6 h-6" />
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-4">Ayurvedic Store</h3>
            <p className="text-gray-400 text-sm">
              Your trusted source for authentic Ayurvedic and herbal products.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link href="/products" className="hover:text-white">Products</Link></li>
              <li><Link href="/about" className="hover:text-white">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Categories</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link href="/products?category=skin" className="hover:text-white">Skin Care</Link></li>
              <li><Link href="/products?category=hair" className="hover:text-white">Hair Care</Link></li>
              <li><Link href="/products?category=wellness" className="hover:text-white">Wellness</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Noida, India</li>
              <li>support@ayurvedic.com</li>
              <li>+91 1234567890</li>
            </ul>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-8 pt-8 border-t border-gray-800 text-center text-gray-400 text-sm">
          <p>&copy; 2024 Ayurvedic Store. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
