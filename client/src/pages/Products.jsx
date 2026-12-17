
import { useEffect, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageLayout from "../components/layout/PageLayout";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

const productCategories = [
  "Ceylon Tea & Beverage Products",
  "Spices & Agricultural Products",
  "Coconut-Based Products",
  "Food & Food Ingredients",
  "Apparel & Textile Products",
  "Rubber & Industrial Products",
  "Packaging Materials",
  "Handicrafts & Lifestyle Products",
  "Herbal Products",
  "Other Products Based on Buyer Requirements",
  "Ceylon Cinnamon Products",
];

function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const selectedCategory = searchParams.get("category");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError("");
      try {
        const response = await fetch(
          `${API_URL}/api/products${
            selectedCategory
              ? `?category=${encodeURIComponent(selectedCategory)}`
              : ""
          }`
        );

        if (response.status === 429) {
          throw new Error("Too many requests. Please try again shortly.");
        }

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load products.");
        }

        setProducts(data.products || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [selectedCategory]);

  const handleCategoryChange = (category) => {
    if (category) {
      setSearchParams({ category });
    } else {
      setSearchParams({});
    }
  };

  return (
    <PageLayout hideNavOnScroll>
      <section className="min-h-screen px-6 py-16 text-white md:py-20">
        <div className="mx-auto max-w-7xl">

          {/* Page Heading */}
          <div className="mb-14 grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-end">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#D5AD65]">
                Our Products
              </p>

              <h1 className="mb-5 text-4xl font-bold text-white md:text-5xl">
                Explore Our Export Products
              </h1>

              <p className="max-w-2xl text-lg leading-8 text-slate-200">
                Discover premium-quality Sri Lankan products sourced with care
                and delivered to international markets.
              </p>
            </div>

            <div className="w-full lg:mb-1">
              <label
                htmlFor="category-filter"
                className="mb-3 block text-sm font-semibold text-[#D5AD65]"
              >
                Filter by Category
              </label>
              <select
                id="category-filter"
                value={selectedCategory || ""}
                onChange={(event) =>
                  handleCategoryChange(event.target.value || null)
                }
                className="w-full rounded-lg border border-white/25 bg-white px-4 py-3 text-sm font-medium text-slate-900 shadow-lg outline-none focus:border-[#D5AD65] focus:ring-2 focus:ring-[#D5AD65]/30"
              >
                <option value="">All Categories</option>
                {productCategories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {location.state?.inquirySubmitted && (
            <div className="mb-8 rounded-lg bg-emerald-50 p-4 text-sm font-medium text-emerald-700">
              Your inquiry has been submitted successfully!
            </div>
          )}

          {/* Loading */}
          {loading && (
            <p className="py-16 text-center text-slate-300">
              Loading products...
            </p>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="rounded-xl bg-red-50 p-6 text-center text-red-600">
              {error}
            </div>
          )}

          {/* Empty Products */}
          {!loading && !error && products.length === 0 && (
            <div className="rounded-xl border border-white/20 bg-white/5 p-12 text-center">
              <h2 className="text-2xl font-semibold">
                No Products Available
              </h2>
              <p className="mt-3 text-slate-300">
                Our export products will be available soon.
              </p>
            </div>
          )}

          {/* Product Grid */}
          {!loading && !error && products.length > 0 && (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

              {products.map((product) => (
                <div
                  key={product._id}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
                >
                  <div className="relative h-64 overflow-hidden bg-slate-100">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />

                    <span className="absolute left-4 top-4 rounded-full bg-[#D5AD65] px-4 py-2 text-xs font-semibold text-slate-900">
                      {product.category}
                    </span>
                  </div>

                  <div className="p-6">
                    <h2 className="text-xl font-bold text-slate-900">
                      {product.name}
                    </h2>

                    <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-600">
                      {product.shortDescription}
                    </p>

                    {product.minimumOrderQuantity && (
                      <p className="mt-4 text-sm font-medium text-slate-700">
                        Minimum Order: {product.minimumOrderQuantity}
                      </p>
                    )}

                    <Link
                      to={`/products/${product._id}`}
                      className="mt-6 inline-flex items-center gap-2 font-semibold text-emerald-800 transition hover:gap-3"
                    >
                      View Details
                      <ArrowRight size={18} />
                    </Link>
                  </div>
                </div>
              ))}

            </div>
          )}

        </div>
      </section>
    </PageLayout>
  );
}

export default Products;
