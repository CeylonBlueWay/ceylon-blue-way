
import {
  LayoutDashboard,
  Package,
  MessageSquare,
  Plus,
  LogOut,
  Globe,
  TrendingUp,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin/login");
  };

  const menuItems = [
    {
      name: "Dashboard",
      icon: LayoutDashboard,
      active: true,
      path: "/admin/dashboard",
    },
    {
      name: "Products",
      icon: Package,
      active: false,
      path: "/admin/products",
    },
    {
      name: "Inquiries",
      icon: MessageSquare,
      active: false,
      path: "/admin/inquiries",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f7f8f6] flex">

      {/* Sidebar */}
      <aside className="hidden md:flex w-64 bg-[#123b32] text-white flex-col">

        <div className="p-6 border-b border-white/10">
          <h1 className="text-lg font-bold">CEYLON BLUE WAY</h1>
          <p className="text-xs text-white/50 tracking-widest mt-1">
            ADMINISTRATION
          </p>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition ${
                  item.active
                    ? "bg-white/15 text-white"
                    : "text-white/60 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon size={19} />
                {item.name}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm text-white/70 hover:text-white transition"
          >
            <LogOut size={19} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">

        {/* Top Navbar */}
        <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-5 sm:px-8">

          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Dashboard
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Welcome to your administration panel.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:flex items-center gap-2 text-sm text-gray-500 hover:text-[#123b32]"
            >
              <Globe size={17} />
              View Website
            </a>

            <div className="w-10 h-10 rounded-full bg-[#eaf1ed] flex items-center justify-center text-[#123b32] font-bold">
              A
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-5 sm:p-8">

          <div className="mb-8">
            <h3 className="text-lg font-bold text-gray-900">
              Overview
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              Here is what's happening with your export business.
            </p>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">

            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-lg bg-[#eaf1ed] flex items-center justify-center text-[#123b32]">
                  <Package size={21} />
                </div>
                <TrendingUp size={19} className="text-gray-400" />
              </div>

              <p className="text-sm text-gray-500 mt-5">
                Total Products
              </p>
              <h3 className="text-3xl font-bold text-gray-900 mt-1">0</h3>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <div className="w-11 h-11 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                <Globe size={21} />
              </div>

              <p className="text-sm text-gray-500 mt-5">
                Active Products
              </p>
              <h3 className="text-3xl font-bold text-gray-900 mt-1">0</h3>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <div className="w-11 h-11 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600">
                <MessageSquare size={21} />
              </div>

              <p className="text-sm text-gray-500 mt-5">
                Buyer Inquiries
              </p>
              <h3 className="text-3xl font-bold text-gray-900 mt-1">0</h3>
            </div>

          </div>

          {/* Quick Actions */}
          <div className="mt-10">
            <h3 className="text-lg font-bold text-gray-900 mb-5">
              Quick Actions
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

              <button
                onClick={() => navigate("/admin/products/add")}
                className="bg-white border border-gray-200 rounded-xl p-6 text-left hover:border-[#123b32] hover:shadow-sm transition"
              >
                <div className="w-11 h-11 bg-[#eaf1ed] rounded-lg flex items-center justify-center text-[#123b32] mb-4">
                  <Plus size={22} />
                </div>

                <h4 className="font-semibold text-gray-900">
                  Add New Product
                </h4>

                <p className="text-sm text-gray-500 mt-2">
                  Add new export products to your catalogue.
                </p>
              </button>

              <button className="bg-white border border-gray-200 rounded-xl p-6 text-left hover:border-[#123b32] hover:shadow-sm transition">
                <div className="w-11 h-11 bg-amber-50 rounded-lg flex items-center justify-center text-amber-600 mb-4">
                  <MessageSquare size={22} />
                </div>

                <h4 className="font-semibold text-gray-900">
                  View Inquiries
                </h4>

                <p className="text-sm text-gray-500 mt-2">
                  Review messages from potential international buyers.
                </p>
              </button>

            </div>
          </div>

        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;
