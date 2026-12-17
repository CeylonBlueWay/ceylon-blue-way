
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Our Products", href: "/products" },
  { name: "Contact Us", href: "/contact" },
];

const products = [
  "Coconut-Based Products",
  "Rubber & Industrial Products",
  "Ceylon Cinnamon Products",
  "Spices & Agricultural Products",
];

export default function Footer() {
  return (
    <footer className="text-white">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-10">

        {/* Main Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-14">

          {/* Company Info */}
          <div>
            <h2 className="text-2xl font-bold tracking-tight">
              Ceylon <span className="text-[#D5AD65]">Blue Way</span>
            </h2>

            <p className="mt-5 max-w-xs text-sm leading-7 text-slate-200/70">
              Connecting Sri Lankan products with global markets
              through reliable sourcing and trusted business
              relationships.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 mt-7">
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 transition-colors hover:bg-white/20"
              >
                <FaFacebookF size={19} />
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 transition-colors hover:bg-white/20"
              >
                <FaInstagram size={19} />
              </a>

              <a
                href="#"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 transition-colors hover:bg-white/20"
              >
                <FaLinkedinIn size={19} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-2 text-sm text-slate-200/70 transition-colors hover:text-[#D5AD65]"
                  >
                    {link.name}
                    <ArrowUpRight size={13} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Our Products</h3>

            <ul className="space-y-4">
              {products.map((product) => (
                <li key={product}>
                  <a
                    href="/products"
                    className="text-sm text-slate-200/70 transition-colors hover:text-[#D5AD65]"
                  >
                    {product}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Get In Touch</h3>

            <div className="space-y-5">

              <div className="flex items-start gap-3">
                <Mail size={19} className="mt-1 shrink-0 text-[#D5AD65]" />
                <span className="text-sm text-slate-200/70">
                  Contact us via our inquiry page.
                </span>
              </div>

              <div className="flex items-start gap-3">
                <Phone size={19} className="mt-1 shrink-0 text-[#D5AD65]" />
                <span className="text-sm text-slate-200/70">
                  Get in touch with our team.
                </span>
              </div>

              <div className="flex items-start gap-3">
                <MapPin size={19} className="mt-1 shrink-0 text-[#D5AD65]" />
                <span className="text-sm text-slate-200/70">
                  Sri Lanka
                </span>
              </div>

              <a
                href="/contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#D5AD65] transition-colors hover:text-white"
              >
                Contact Our Team
                <ArrowUpRight size={16} />
              </a>

            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/10 pt-7 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-center text-xs text-slate-300/60">
            © {new Date().getFullYear()} Ceylon Blue Way International Pvt Ltd.
            All rights reserved.
          </p>

          <p className="text-xs text-slate-300/60">
            Connecting Sri Lanka with the World.
          </p>

        </div>
      </div>
    </footer>
  );
}
