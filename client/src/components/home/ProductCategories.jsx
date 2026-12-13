import { Link } from "react-router-dom";

const categories = [
  {
    id: 1,
    name: "Coconut Products",
    description: "Premium coconut-based products sourced from Sri Lanka.",
    image: "/images/coconut.jpg",
    count: "Explore Products",
  },
  {
    id: 2,
    name: "Rubber Products",
    description: "Quality natural rubber and industrial rubber products.",
    image: "/images/rubber.jpg",
    count: "Explore Products",
  },
  {
    id: 3,
    name: "Ceylon Cinnamon",
    description: "Authentic Ceylon cinnamon with exceptional quality.",
    image: "/images/cinnamon.jpg",
    count: "Explore Products",
  },
  {
    id: 4,
    name: "Spices",
    description: "Aromatic and premium spices from Sri Lanka.",
    image: "/images/spices.jpeg",
    count: "Explore Products",
  },
];

export default function ProductCategories() {
  return (
    <section className="py-20 text-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-10">
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D5AD65]">
              What We Export
            </span>

            <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">
              Explore Our Product Categories
            </h2>

            <p className="mt-4 max-w-2xl leading-relaxed text-slate-200">
              Discover a diverse range of premium Sri Lankan products,
              carefully sourced to meet international quality standards.
            </p>
          </div>

          <Link
            to="/products"
            className="font-semibold text-[#D5AD65] transition-colors hover:text-[#E5C58D]"
          >
            View All Products →
          </Link>
        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              to="/products"
              className="group relative overflow-hidden rounded-2xl bg-slate-100"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-xl font-bold mb-2">
                  {category.name}
                </h3>

                <p className="text-sm text-white/80 leading-relaxed mb-4">
                  {category.description}
                </p>

                <span className="inline-flex items-center gap-2 text-sm font-semibold">
                  {category.count}
                  <span className="transition-transform duration-300 group-hover:translate-x-2">
                    →
                  </span>
                </span>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
