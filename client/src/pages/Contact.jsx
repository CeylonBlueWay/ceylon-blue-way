import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import PageLayout from "../components/layout/PageLayout";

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

function Contact() {
  return (
    <PageLayout>
      <section className="px-6 py-16 text-white md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#D5AD65]">
              Get In Touch
            </p>
            <h1 className="mb-5 text-4xl font-bold leading-tight text-white md:text-5xl">
              Let's Discuss Your Sourcing Requirements
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-200">
              Looking for quality Sri Lankan products? Contact our team and
              tell us what you need. We would be happy to assist you.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">
                Ceylon <span className="text-[#D5AD65]">Blue Way</span>
              </h2>
              <p className="mt-5 max-w-xs text-sm leading-7 text-slate-200/70">
                Connecting Sri Lankan products with global markets through
                reliable sourcing and trusted business relationships.
              </p>

              <div className="mt-7 flex items-center gap-3">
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

            <div>
              <h2 className="mb-6 text-lg font-semibold">Quick Links</h2>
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

            <div>
              <h2 className="mb-6 text-lg font-semibold">Our Products</h2>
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

            <div>
              <h2 className="mb-6 text-lg font-semibold">Get In Touch</h2>
              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <Mail
                    size={19}
                    className="mt-1 shrink-0 text-[#D5AD65]"
                  />
                  <span className="text-sm text-slate-200/70">
                    Contact us via our inquiry page.
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    size={19}
                    className="mt-1 shrink-0 text-[#D5AD65]"
                  />
                  <span className="text-sm text-slate-200/70">
                    Get in touch with our team.
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin
                    size={19}
                    className="mt-1 shrink-0 text-[#D5AD65]"
                  />
                  <span className="text-sm text-slate-200/70">Sri Lanka</span>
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

          <div className="flex flex-col items-center justify-between gap-4 pt-7 md:flex-row">
            <p className="text-center text-xs text-slate-300/60">
              © {new Date().getFullYear()} Ceylon Blue Way International Pvt
              Ltd. All rights reserved.
            </p>
            <p className="text-xs text-slate-300/60">
              Connecting Sri Lanka with the World.
            </p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}

export default Contact;
