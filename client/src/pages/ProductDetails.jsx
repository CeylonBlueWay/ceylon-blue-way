
import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Send } from "lucide-react";
import PageLayout from "../components/layout/PageLayout";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    country: "",
    phone: "",
    quantity: "",
    message: "",
  });

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`${API_URL}/api/products/${id}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Product not found.");
        }

        setProduct(data.product);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSuccess("");
    setError("");

    if (!form.name.trim() || form.name.trim().length < 2) {
      setError("Please enter a valid full name.");
      setSubmitting(false);
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      setError("Please enter a valid email address.");
      setSubmitting(false);
      return;
    }

    if (form.phone && !/^[+\d][\d\s()-]{6,19}$/.test(form.phone.trim())) {
      setError("Please enter a valid phone number.");
      setSubmitting(false);
      return;
    }

    const quantity = Number(String(form.quantity).trim().replace(/\s*kg$/i, ""));
    if (!form.quantity || !Number.isFinite(quantity) || quantity <= 0) {
      setError("Required Quantity must be greater than 0.");
      setSubmitting(false);
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/inquiries`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          quantity: `${quantity} Kg`,
          product: product._id,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Inquiry submission failed.");
      }

      navigate("/products", {
        state: { inquirySubmitted: true },
        replace: true,
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <PageLayout hideNavOnScroll>
        <div className="p-16 text-center text-white">Loading product...</div>
      </PageLayout>
    );
  }

  if (error && !product) {
    return (
      <PageLayout hideNavOnScroll>
        <div className="p-16 text-center text-red-300">{error}</div>
      </PageLayout>
    );
  }

  if (!product) return null;

  return (
    <PageLayout hideNavOnScroll>
      <section className="min-h-screen px-6 py-12 text-white md:py-16">
        <div className="mx-auto max-w-7xl">

        <Link
          to="/products"
          className="mb-8 inline-flex items-center gap-2 text-sm text-slate-200 transition-colors hover:text-[#D5AD65]"
        >
          <ArrowLeft size={18} />
          Back to Products
        </Link>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(380px,0.92fr)]">

          {/* Product Information */}
          <div className="rounded-2xl border border-white/10 bg-white p-5 shadow-xl sm:p-8">
            <div className="overflow-hidden rounded-xl bg-slate-100">
              <img
                src={product.image}
                alt={product.name}
                className="h-[350px] w-full object-cover sm:h-[460px]"
              />
            </div>

            {product.gallery?.length > 0 && (
              <div className="mt-4 grid grid-cols-4 gap-3">
                {product.gallery.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="h-24 w-full rounded-lg object-cover"
                  />
                ))}
              </div>
            )}

            <div className="mt-8">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#B8893E]">
                {product.category}
              </p>

              <h1 className="mt-3 text-3xl font-bold text-[#102B46] sm:text-4xl">
                {product.name}
              </h1>

              <p className="mt-4 leading-7 text-slate-600">
                {product.shortDescription}
              </p>

              <div className="mt-6">
                <h2 className="text-xl font-bold text-[#102B46]">
                  Product Description
                </h2>
                <p className="mt-3 whitespace-pre-line leading-7 text-slate-600">
                  {product.description}
                </p>
              </div>

              {product.minimumOrderQuantity && (
                <div className="mt-6 rounded-xl border border-[#D5AD65]/30 bg-[#D5AD65]/10 p-5">
                  <p className="text-sm text-slate-500">
                    Minimum Order Quantity
                  </p>
                  <p className="mt-1 font-bold text-[#102B46]">
                    {product.minimumOrderQuantity}
                  </p>
                </div>
              )}

              {product.specifications?.length > 0 && (
                <div className="mt-8">
                  <h2 className="text-xl font-bold text-[#102B46]">
                    Specifications
                  </h2>

                  <div className="mt-4 divide-y divide-slate-200">
                    {product.specifications.map((spec, index) => (
                      <div
                        key={index}
                        className="flex justify-between gap-4 py-3 text-sm"
                      >
                        <span className="font-medium text-slate-600">
                          {spec.label}
                        </span>
                        <span className="text-right text-slate-900">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Inquiry Form */}
          <div>
            <div className="sticky top-28 rounded-2xl border border-[#D5AD65]/30 bg-white p-6 shadow-xl sm:p-8">
              <div className="mb-7">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#B8893E]">
                  Request a Quotation
                </p>
                <h2 className="mt-2 text-2xl font-bold text-[#102B46]">
                  Interested in this product?
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Share your requirements with us. Our export team will get in touch.
                </p>
              </div>

              {success && (
                <div className="mb-5 flex gap-2 rounded-lg bg-emerald-50 p-4 text-sm text-emerald-700">
                  <CheckCircle2 size={20} className="shrink-0" />
                  {success}
                </div>
              )}

              {error && (
                <div className="mb-5 rounded-lg bg-red-50 p-4 text-sm text-red-600">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">

                {[
                  { name: "name", label: "Full Name", required: true },
                  { name: "email", label: "Business Email", type: "email", required: true },
                  { name: "company", label: "Company Name" },
                  { name: "country", label: "Country", required: true },
                  { name: "phone", label: "Phone Number" },
                ].map((field) => (
                  <div key={field.name}>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      {field.label}
                      {field.required && " *"}
                    </label>

                    <input
                      type={field.type || "text"}
                      name={field.name}
                      value={form[field.name]}
                      onChange={handleChange}
                      required={field.required}
                      minLength={field.name === "name" ? 2 : undefined}
                      pattern={
                        field.name === "phone"
                          ? "[+0-9() -]{7,20}"
                          : field.name === "email"
                            ? "[^@\\s]+@[^@\\s]+\\.[^@\\s]+"
                            : undefined
                      }
                      className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#D5AD65] focus:ring-2 focus:ring-[#D5AD65]/30"
                    />
                  </div>
                ))}

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Required Quantity *
                  </label>
                  <div className="flex">
                    <input
                      type="number"
                      min="0.01"
                      step="any"
                      name="quantity"
                      value={form.quantity}
                      onChange={handleChange}
                      required
                      className="w-full rounded-l-lg border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#D5AD65] focus:ring-2 focus:ring-[#D5AD65]/30"
                    />
                    <span className="flex items-center rounded-r-lg border border-l-0 border-slate-300 bg-slate-100 px-4 text-sm font-semibold text-slate-700">
                      Kg
                    </span>
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Your Message *
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tell us about your requirements..."
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#D5AD65] focus:ring-2 focus:ring-[#D5AD65]/30"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#D5AD65] px-5 py-4 font-semibold text-[#102B46] transition hover:bg-[#E5C58D] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send size={18} />
                  {submitting ? "Submitting..." : "Submit Inquiry"}
                </button>

                <p className="text-center text-xs text-slate-400">
                  Your information will only be used to respond to your inquiry.
                </p>
              </form>
            </div>
          </div>

        </div>
        </div>
      </section>
    </PageLayout>
  );
}

export default ProductDetails;
