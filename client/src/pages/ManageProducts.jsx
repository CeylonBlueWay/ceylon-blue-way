
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Plus,
  Package,
  Pencil,
  Trash2,
  RefreshCw,
} from "lucide-react";
import AdminPageBackground from "../components/layout/AdminPageBackground";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function ManageProducts() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProducts = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/api/products`);
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to load products.");
      }

      setProducts(data.products || []);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    try {
      const token = localStorage.getItem("adminToken");

      const response = await fetch(`${API_URL}/api/products/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Product deletion failed.");
      }

      setProducts((prev) => prev.filter((product) => product._id !== id));
    } catch (err) {
      setError(err.message || "Unable to delete product.");
    }
  };

  return (
    <AdminPageBackground>
    <div className="min-h-screen">

      <header className="border-b border-white/10 bg-[#102B46]/75 px-5 py-5 text-white backdrop-blur-md sm:px-8">
        <button
          onClick={() => navigate("/admin/dashboard")}
          className="flex items-center gap-2 text-sm text-slate-200/75 hover:text-[#D5AD65]"
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </button>

        <div className="flex flex-wrap items-center justify-between gap-4 mt-4">
          <div>
            <h1 className="text-2xl font-bold text-white">
              Manage Products
            </h1>
            <p className="mt-1 text-sm text-slate-200/70">
              View and manage your export product catalogue.
            </p>
          </div>

          <button
            onClick={() => navigate("/admin/products/add")}
            className="flex items-center gap-2 rounded-lg bg-[#D5AD65] px-4 py-3 text-sm font-medium text-[#102B46] transition hover:bg-[#E5C58D]"
          >
            <Plus size={18} />
            Add Product
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-5 sm:p-8">

        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-sm text-slate-200/70">Total products</p>
            <h2 className="text-2xl font-bold text-white">
              {products.length}
            </h2>
          </div>

          <button
            onClick={fetchProducts}
            disabled={loading}
            className="flex items-center gap-2 text-sm text-[#E5C58D] hover:underline disabled:opacity-50"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg p-4 mb-5 text-sm">
            {error}
          </div>
        )}

        {loading ? (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center text-gray-500">
            Loading products...
          </div>
        ) : products.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <Package size={40} className="mx-auto text-gray-300 mb-4" />
            <h3 className="font-semibold text-gray-900">
              No products found
            </h3>
            <p className="text-sm text-gray-500 mt-2">
              Start by adding your first export product.
            </p>
            <button
              onClick={() => navigate("/admin/products/add")}
              className="mt-5 bg-[#123b32] text-white px-5 py-3 rounded-lg text-sm"
            >
              Add Your First Product
            </button>
          </div>
        ) : (
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-5 py-4 text-xs font-semibold text-gray-500 uppercase">
                      Product
                    </th>
                    <th className="px-5 py-4 text-xs font-semibold text-gray-500 uppercase">
                      Category
                    </th>
                    <th className="px-5 py-4 text-xs font-semibold text-gray-500 uppercase">
                      Status
                    </th>
                    <th className="px-5 py-4 text-xs font-semibold text-gray-500 uppercase">
                      Featured
                    </th>
                    <th className="px-5 py-4 text-xs font-semibold text-gray-500 uppercase text-right">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {products.map((product) => (
                    <tr key={product._id} className="hover:bg-gray-50">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3 min-w-[220px]">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-14 h-14 object-cover rounded-lg bg-gray-100"
                          />
                          <div>
                            <p className="font-semibold text-sm text-gray-900">
                              {product.name}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                              {product.gallery?.length || 0} gallery images
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-sm text-gray-600 whitespace-nowrap">
                        {product.category}
                      </td>

                      <td className="px-5 py-4">
                        <span className="rounded-full bg-[#F3E8D2] px-3 py-1 text-xs font-medium text-[#7C5A21]">
                          Active
                        </span>
                      </td>

                      <td className="px-5 py-4 text-sm text-gray-600">
                        {product.isFeatured ? "Yes" : "No"}
                      </td>

                      <td className="px-5 py-4 text-right">
                        <div className="inline-flex items-center gap-4">
                          <button
                            type="button"
                            onClick={() =>
                              navigate(`/admin/products/${product._id}/edit`)
                            }
                            className="text-[#1E5367] hover:text-[#102B46]"
                            aria-label={`Edit ${product.name}`}
                          >
                            <Pencil size={18} />
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDelete(product._id)}
                            className="inline-flex items-center gap-2 text-sm text-red-600 hover:text-red-800"
                          >
                            <Trash2 size={16} />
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
        )}

      </main>
    </div>
    </AdminPageBackground>
  );
}

export default ManageProducts;
