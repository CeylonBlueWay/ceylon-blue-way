
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LockKeyhole, Mail, ArrowLeft, ShieldCheck } from "lucide-react";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Login failed.");
      }

      localStorage.setItem("adminToken", data.token);
      navigate("/admin/dashboard");
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f8f6] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">

        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 mb-8 transition"
        >
          <ArrowLeft size={16} />
          Back to website
        </button>

        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-8 sm:p-10">

          <div className="flex items-center gap-3 mb-10">
            <div className="w-12 h-12 rounded-xl bg-[#123b32] flex items-center justify-center">
              <span className="text-white font-bold text-xl">CB</span>
            </div>

            <div>
              <h1 className="text-lg font-bold text-gray-900">
                CEYLON BLUE WAY
              </h1>
              <p className="text-xs tracking-widest text-gray-500">
                INTERNATIONAL EXPORTS
              </p>
            </div>
          </div>

          <div className="mb-8">
            <div className="w-11 h-11 rounded-xl bg-[#eaf1ed] flex items-center justify-center mb-5">
              <LockKeyhole className="text-[#123b32]" size={21} />
            </div>

            <h2 className="text-2xl font-bold text-gray-900">
              Admin Portal
            </h2>

            <p className="text-sm text-gray-500 mt-2">
              Sign in to manage your products and buyer inquiries.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@example.com"
                  className="w-full h-12 pl-10 pr-4 border border-gray-200 rounded-lg outline-none focus:border-[#123b32] focus:ring-2 focus:ring-[#123b32]/10 transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>

              <div className="relative">
                <LockKeyhole
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full h-12 pl-10 pr-4 border border-gray-200 rounded-lg outline-none focus:border-[#123b32] focus:ring-2 focus:ring-[#123b32]/10 transition"
                />
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg p-3">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 bg-[#123b32] hover:bg-[#194b40] disabled:opacity-60 text-white font-semibold rounded-lg transition"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>

          </form>

          <div className="flex items-center justify-center gap-2 mt-8 pt-6 border-t border-gray-100">
            <ShieldCheck size={16} className="text-[#123b32]" />
            <p className="text-xs text-gray-500">
              Secure access for authorized administrators only.
            </p>
          </div>

        </div>

        <p className="text-center text-xs text-gray-400 mt-6">
          © {new Date().getFullYear()} Ceylon Blue Way International Pvt Ltd.
        </p>

      </div>
    </div>
  );
}

export default AdminLogin;
