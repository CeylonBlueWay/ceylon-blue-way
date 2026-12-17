
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, RefreshCw, Mail, Phone } from "lucide-react";
import AdminPageBackground from "../components/layout/AdminPageBackground";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

function ManageInquiries() {
  const navigate = useNavigate();

  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchInquiries = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("adminToken");

      const response = await fetch(`${API_URL}/api/inquiries`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load inquiries.");
      }

      setInquiries(data.inquiries || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      const token = localStorage.getItem("adminToken");

      const response = await fetch(`${API_URL}/api/inquiries/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update status.");
      }

      setInquiries((previous) =>
        previous.map((inquiry) =>
          inquiry._id === id
            ? { ...inquiry, status: data.inquiry.status }
            : inquiry
        )
      );
    } catch (err) {
      alert(err.message);
    }
  };

  const getAvailableStatuses = (currentStatus) => {
    if (currentStatus === "New") {
      return ["New", "Contacted"];
    }

    if (currentStatus === "Contacted") {
      return ["Contacted", "Completed"];
    }

    return ["Completed"];
  };

  return (
    <AdminPageBackground>
    <div className="min-h-screen p-6 md:p-10">
      <div className="mx-auto max-w-7xl">

        <button
          onClick={() => navigate("/admin/dashboard")}
          className="mb-6 flex items-center gap-2 text-sm font-medium text-slate-200/80 hover:text-[#D5AD65]"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white">
              Buyer Inquiries
            </h1>
            <p className="mt-2 text-sm text-slate-200/70">
              View and manage inquiries from potential buyers.
            </p>
          </div>

          <button
            onClick={fetchInquiries}
            className="flex items-center gap-2 rounded-lg border border-white/20 bg-[#102B46]/85 px-4 py-2.5 text-sm font-medium text-white transition hover:border-[#D5AD65] hover:text-[#D5AD65]"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        <div className="mb-6 rounded-xl border border-white/20 bg-white p-6">
          <p className="text-sm text-slate-500">Total Inquiries</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {inquiries.length}
          </p>
        </div>

        {loading ? (
          <p className="py-10 text-center text-slate-200">
            Loading inquiries...
          </p>
        ) : error ? (
          <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-600">
            {error}
            <button
              onClick={fetchInquiries}
              className="ml-3 font-semibold underline"
            >
              Try again
            </button>
          </div>
        ) : inquiries.length === 0 ? (
          <div className="rounded-xl border border-white/20 bg-white p-10 text-center">
            <h2 className="text-lg font-semibold text-slate-800">
              No inquiries yet
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Buyer inquiries will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {inquiries.map((inquiry) => (
              <div
                key={inquiry._id}
                className="rounded-xl border border-white/20 bg-white p-6 shadow-lg"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      {inquiry.name}
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      {inquiry.company || "Individual Buyer"} · {inquiry.country}
                    </p>
                  </div>

                  <select
                    value={inquiry.status}
                    onChange={(e) =>
                      handleStatusChange(inquiry._id, e.target.value)
                    }
                    disabled={inquiry.status === "Completed"}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-[#102B46] focus:ring-2 focus:ring-[#D5AD65]/40"
                  >
                    {getAvailableStatuses(inquiry.status).map((status) => (
                      <option
                        key={status}
                        value={status}
                        disabled={status === inquiry.status}
                      >
                        {status}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-5 grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
                  <p className="flex items-center gap-2">
                    <Mail size={16} />
                    {inquiry.email}
                  </p>

                  <p className="flex items-center gap-2">
                    <Phone size={16} />
                    {inquiry.phone || "Not provided"}
                  </p>
                </div>

                <div className="mt-5 rounded-lg bg-[#F3E8D2]/50 p-4">
                  <p className="text-xs font-semibold uppercase text-slate-500">
                    Interested Product
                  </p>
                  <p className="mt-1 font-semibold text-slate-900">
                    {inquiry.product?.name || "Product unavailable"}
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    Quantity: {inquiry.quantity}
                  </p>
                </div>

                <div className="mt-4">
                  <p className="text-xs font-semibold uppercase text-slate-500">
                    Buyer Message
                  </p>
                  <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-700">
                    {inquiry.message}
                  </p>
                </div>

                <p className="mt-5 text-xs text-slate-400">
                  Received:{" "}
                  {new Date(inquiry.createdAt).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
    </AdminPageBackground>
  );
}

export default ManageInquiries;
