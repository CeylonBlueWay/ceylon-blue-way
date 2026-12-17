import { useEffect, useState } from "react";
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
import AdminPageBackground from "../components/layout/AdminPageBackground";

function AdminDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalInquiries: 0,
    newInquiries: 0,
  });
  const [loadingStats, setLoadingStats] = useState(true);

  useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        const token = localStorage.getItem("adminToken");
        const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";

        const [productResponse, inquiryResponse] = await Promise.all([
          fetch(`${apiUrl}/api/products/admin`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),
          fetch(`${apiUrl}/api/inquiries`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),
        ]);

        if (!productResponse.ok || !inquiryResponse.ok) {
          throw new Error("Failed to load dashboard statistics.");
        }

        const productData = await productResponse.json();
        const inquiryData = await inquiryResponse.json();
        const products = productData.products || [];
        const inquiries = inquiryData.inquiries || [];

        setStats({
          totalProducts: products.length,
          totalInquiries: inquiries.length,
          newInquiries: inquiries.filter(
            (inquiry) => inquiry.status === "New"
          ).length,
        });
      } catch (error) {
        console.error("Dashboard statistics error:", error);
      } finally {
        setLoadingStats(false);
      }
    };

    fetchDashboardStats();
  }, []);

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
    <AdminPageBackground>
    <div className="flex min-h-screen">

      {/* Sidebar */}
      <aside className="hidden w-64 flex-col bg-[#102B46]/95 text-white md:flex">

        <div className="border-b border-white/10 p-6">
          <h1 className="text-lg font-bold">
            CEYLON <span className="text-[#D5AD65]">BLUE WAY</span>
          </h1>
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
                    ? "bg-[#D5AD65] text-[#102B46]"
                    : "text-white/70 hover:bg-white/10 hover:text-[#E5C58D]"
                }`}
              >
                <Icon size={19} />
                {item.name}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-4">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 px-4 py-3 text-sm text-white/70 transition hover:text-[#E5C58D]"
          >
            <LogOut size={19} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">

        {/* Top Navbar */}
        <header className="flex h-20 items-center justify-between border-b border-white/10 bg-[#102B46]/75 px-5 text-white backdrop-blur-md sm:px-8">

          <div>
            <h2 className="text-xl font-bold text-white">
              Dashboard
            </h2>
            <p className="mt-1 text-xs text-slate-200/70">
              Welcome to your administration panel.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-2 text-sm text-slate-200/80 hover:text-[#D5AD65] sm:flex"
            >
              <Globe size={17} />
              View Website
            </a>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D5AD65] font-bold text-[#102B46]">
              A
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-5 sm:p-8">

          <div className="mb-8">
            <h3 className="text-lg font-bold text-white">
              Overview
            </h3>
            <p className="mt-1 text-sm text-slate-200/70">
              Here is what's happening with your export business.
            </p>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#F3E8D2] text-[#102B46]">
                  <Package size={21} />
                </div>
                <TrendingUp size={19} className="text-[#D5AD65]" />
              </div>

              <p className="text-sm text-gray-500 mt-5">
                Total Products
              </p>
              <h3 className="text-3xl font-bold text-gray-900 mt-1">
                {loadingStats ? "..." : stats.totalProducts}
              </h3>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#F3E8D2] text-[#9A6A1F]">
                <MessageSquare size={21} />
              </div>

              <p className="text-sm text-gray-500 mt-5">
                Buyer Inquiries
              </p>
              <h3 className="text-3xl font-bold text-gray-900 mt-1">
                {loadingStats ? "..." : stats.totalInquiries}
              </h3>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#F3E8D2] text-[#9A6A1F]">
                <MessageSquare size={21} />
              </div>

              <p className="mt-5 text-sm text-gray-500">New Inquiries</p>
              <h3 className="mt-1 text-3xl font-bold text-gray-900">
                {loadingStats ? "..." : stats.newInquiries}
              </h3>
            </div>

          </div>

          {/* Quick Actions */}
          <div className="mt-10">
            <h3 className="mb-5 text-lg font-bold text-white">
              Quick Actions
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

              <button
                onClick={() => navigate("/admin/products/add")}
                className="rounded-xl border border-gray-200 bg-white p-6 text-left transition hover:border-[#D5AD65] hover:shadow-sm"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-[#F3E8D2] text-[#102B46]">
                  <Plus size={22} />
                </div>

                <h4 className="font-semibold text-gray-900">
                  Add New Product
                </h4>

                <p className="text-sm text-gray-500 mt-2">
                  Add new export products to your catalogue.
                </p>
              </button>

              <button className="rounded-xl border border-gray-200 bg-white p-6 text-left transition hover:border-[#D5AD65] hover:shadow-sm">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-[#F3E8D2] text-[#9A6A1F]">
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
    </AdminPageBackground>
  );
}

export default AdminDashboard;