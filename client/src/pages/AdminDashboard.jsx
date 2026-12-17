import { useEffect, useState } from "react";
import {
  Package,
  MessageSquare,
  Plus,
  TrendingUp,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import AdminPageBackground from "../components/layout/AdminPageBackground";
import AdminPageHeader from "../components/layout/AdminPageHeader";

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

  return (
    <AdminPageBackground>
    <div className="min-h-screen">
      <main className="min-w-0">
        <AdminPageHeader
          activePage="Dashboard"
          title="Dashboard"
          description="Here is what's happening with your export business."
        />

        {/* Dashboard Content */}
        <div className="px-5 pb-8 sm:px-8">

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

              <button
                onClick={() => navigate("/admin/inquiries")}
                className="rounded-xl border border-gray-200 bg-white p-6 text-left transition hover:border-[#D5AD65] hover:shadow-sm"
              >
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