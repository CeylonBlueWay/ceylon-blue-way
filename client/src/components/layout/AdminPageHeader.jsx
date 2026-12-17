import { useNavigate } from "react-router-dom";
import {
  Globe,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Package,
} from "lucide-react";

const sections = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/admin/dashboard" },
  { name: "Products", icon: Package, path: "/admin/products" },
  { name: "Inquiries", icon: MessageSquare, path: "/admin/inquiries" },
];

function AdminPageHeader({ activePage, title, description }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin/login");
  };

  return (
    <>
      <header className="flex min-h-20 items-center justify-between gap-4 border-b border-white/10 bg-[#102B46]/75 px-5 py-4 text-white backdrop-blur-md sm:px-8">
        <div className="flex items-center gap-3">
          <img
            src="/images/logo.jpeg"
            alt="Ceylon Blue Way logo"
            className="h-12 w-12 rounded-lg object-cover"
          />
          <div>
            <h1 className="text-base font-bold tracking-tight text-white sm:text-lg">
              CEYLON BLUE WAY
            </h1>
            <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-slate-300">
              International Pvt Ltd
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 text-sm text-slate-200/80 hover:text-[#D5AD65] sm:flex"
          >
            <Globe size={17} />
            View Website
          </a>
          <button
            type="button"
            onClick={handleLogout}
            className="flex h-10 items-center gap-2 rounded-lg border border-white/15 px-3 text-sm text-white/80 transition hover:border-[#D5AD65]/60 hover:text-[#D5AD65]"
          >
            <LogOut size={18} />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      <div className="p-5 sm:p-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-white">{title}</h2>
          <p className="mt-1 text-sm text-slate-200/70">{description}</p>
        </div>

        <nav
          className="grid grid-cols-1 gap-3 sm:grid-cols-3"
          aria-label="Administration sections"
        >
          {sections.map((section) => {
            const Icon = section.icon;
            const active = section.name === activePage;

            return (
              <button
                key={section.name}
                type="button"
                onClick={() => {
                  if (!active) navigate(section.path);
                }}
                className={`group flex items-center gap-3 rounded-xl border px-4 py-3 text-sm font-semibold shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5AD65] focus-visible:ring-offset-2 focus-visible:ring-offset-[#102B46] ${
                  active
                    ? "border-[#D5AD65] bg-[#D5AD65] text-[#102B46] shadow-[#D5AD65]/20 hover:bg-[#E5C58D]"
                    : "border-white/15 bg-[#102B46]/70 text-white/80 hover:border-[#D5AD65] hover:bg-[#183b61] hover:text-[#D5AD65] hover:shadow-[#D5AD65]/15"
                }`}
              >
                <Icon
                  size={19}
                  className="transition-transform duration-200 group-hover:scale-110"
                />
                {section.name}
              </button>
            );
          })}
        </nav>
      </div>
    </>
  );
}

export default AdminPageHeader;
