
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, LockKeyhole, Mail, ShieldCheck } from "lucide-react";
import AdminPageBackground from "../components/layout/AdminPageBackground";
import BackButton from "../components/layout/BackButton";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    const normalizedEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(normalizedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!password.trim()) {
      setError("Password is required.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email: normalizedEmail, password }),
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
    <AdminPageBackground>
      <div className="flex min-h-screen items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">

          <BackButton
            to="/"
            label="Back to website"
            className="mb-8"
          />

          <div className="rounded-2xl border border-white/15 bg-white p-8 shadow-2xl sm:p-10">

            <div className="mb-10 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#102B46]">
                <span className="text-xl font-bold text-[#D5AD65]">CB</span>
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
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#F3E8D2]">
                <LockKeyhole className="text-[#102B46]" size={21} />
              </div>

              <h2 className="text-2xl font-bold text-gray-900">
                Admin Portal
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Sign in to manage your products and buyer inquiries.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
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
                    pattern="[^@\s]+@[^@\s]+\.[^@\s]+"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@example.com"
                    className="h-12 w-full rounded-lg border border-gray-200 pl-10 pr-4 outline-none transition focus:border-[#102B46] focus:ring-2 focus:ring-[#D5AD65]/40"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Password
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="h-12 w-full rounded-lg border border-gray-200 pl-10 pr-12 outline-none transition focus:border-[#102B46] focus:ring-2 focus:ring-[#D5AD65]/40"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-gray-400 transition hover:bg-gray-100 hover:text-[#102B46] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5AD65]"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    aria-pressed={showPassword}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="h-12 w-full rounded-lg bg-[#D5AD65] font-semibold text-[#102B46] transition hover:bg-[#E5C58D] disabled:opacity-60"
              >
                {loading ? "Signing in..." : "Sign In"}
              </button>

            </form>

            <div className="mt-8 flex items-center justify-center gap-2 border-t border-gray-100 pt-6">
              <ShieldCheck size={16} className="text-[#102B46]" />
              <p className="text-xs text-gray-500">
                Secure access for authorized administrators only.
              </p>
            </div>

          </div>

          <p className="mt-6 text-center text-xs text-slate-300/70">
            © {new Date().getFullYear()} Ceylon Blue Way International Pvt Ltd.
          </p>

        </div>
      </div>
    </AdminPageBackground>
  );
}

export default AdminLogin;
