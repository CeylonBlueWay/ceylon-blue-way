import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Products", path: "/products" },
  { name: "About Us", path: "/about" },
  { name: "Our Services", path: "/services" },
  { name: "Contact", path: "/contact" },
];

function Navbar({ hideOnScroll = false }) {
  const location = useLocation();
  const [isHidden, setIsHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    if (!hideOnScroll) {
      return undefined;
    }

    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= 80) {
        setIsHidden(false);
        lastScrollY.current = currentScrollY;
        return;
      }

      if (Math.abs(currentScrollY - lastScrollY.current) >= 8) {
        setIsHidden(currentScrollY > lastScrollY.current);
        lastScrollY.current = currentScrollY;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, [hideOnScroll]);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-[#D5AD65]/25 bg-[#102B46]/95 backdrop-blur-md transition-transform duration-300 ${
        hideOnScroll && isHidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-5 gap-y-3 px-4 py-3 xl:flex-nowrap xl:px-8 xl:py-4">

        {/* Brand */}
        <Link to="/" className="flex items-center gap-3">
          <img
            src="/images/logo.jpeg"
            alt="Ceylon Blue Way logo"
            className="h-11 w-11 rounded-lg object-cover"
          />

          <div>
            <h1 className="text-lg font-bold tracking-tight text-white">
              CEYLON BLUE WAY
            </h1>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-slate-300">
              International Pvt Ltd
            </p>
          </div>
        </Link>

        <div className="flex w-full flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-white/15 pt-3 sm:justify-start xl:w-auto xl:gap-6 xl:border-t-0 xl:pt-0">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-base font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D5AD65] ${
                location.pathname === link.path
                  ? "font-bold text-[#D5AD65]"
                  : "text-white/85 hover:text-[#E5C58D]"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

      </nav>
    </header>
  );
}

export default Navbar;
