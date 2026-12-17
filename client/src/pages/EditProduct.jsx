
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Upload, Plus, Trash2 } from "lucide-react";
import AdminPageBackground from "../components/layout/AdminPageBackground";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const normalizeQuantity = (value) =>
  String(value).trim().replace(/\s*(kg)$/i, "").trim();

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    category: "Coconut-Based Products",
    shortDescription: "",
    description: "",
    minimumOrderQuantity: "",
    isFeatured: false,
    isActive: true,
  });

  const [existingImage, setExistingImage] = useState("");
  const [existingGallery, setExistingGallery] = useState([]);
  const [newImages, setNewImages] = useState([]);
  const [specifications, setSpecifications] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`${API_URL}/api/products/${id}`);
        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Product not found.");
        }

        const product = data.product;

        setForm({
          name: product.name || "",
          category: product.category || "Coconut-Based Products",
          shortDescription: product.shortDescription || "",
          description: product.description || "",
          minimumOrderQuantity: normalizeQuantity(product.minimumOrderQuantity || ""),
          isFeatured: product.isFeatured || false,
          isActive: product.isActive ?? true,
        });

        setExistingImage(product.image || "");
        setExistingGallery(product.gallery || []);
        setSpecifications(
          product.specifications?.length
            ? product.specifications
            : [{ label: "", value: "" }]
        );
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleNewImages = (e) => {
    const selected = Array.from(e.target.files || []);

    if (selected.length > 5) {
      setError("Please select a maximum of 5 new images.");
      e.target.value = "";
      return;
    }

    if (
      selected.some(
        (file) =>
          !file.type.startsWith("image/") ||
          file.size > 5 * 1024 * 1024
      )
    ) {
      setError("Each image must be valid and under 5MB.");
      e.target.value = "";
      return;
    }

    setError("");
    setNewImages(selected);
  };

  const handleSpecificationChange = (index, field, value) => {
    const updated = [...specifications];
    updated[index][field] = value;
    setSpecifications(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const token = localStorage.getItem("adminToken");

    if (!token) {
      navigate("/admin/login");
      return;
    }

    if (!form.name.trim() || form.name.trim().length < 2) {
      setError("Product Name must contain at least 2 characters.");
      return;
    }

    if (!form.category) {
      setError("Please choose a product category.");
      return;
    }

    const quantity = Number(normalizeQuantity(form.minimumOrderQuantity));
    if (!form.minimumOrderQuantity || !Number.isFinite(quantity) || quantity <= 0) {
      setError("Minimum Order Quantity must be greater than 0.");
      return;
    }

    setSaving(true);

    try {
      let image = existingImage;
      let gallery = existingGallery;

      // Upload new images if selected
      if (newImages.length > 0) {
        const imageData = new FormData();

        newImages.forEach((file) => {
          imageData.append("images", file);
        });

        const uploadResponse = await fetch(`${API_URL}/api/upload`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: imageData,
        });

        const uploadResult = await uploadResponse.json();

        if (!uploadResponse.ok || !uploadResult.success) {
          throw new Error(uploadResult.message || "Image upload failed.");
        }

        const uploadedUrls = uploadResult.images.map(
          (item) => item.imageUrl
        );

        if (!image) {
          image = uploadedUrls[0];
          gallery = [...gallery, ...uploadedUrls.slice(1)];
        } else {
          gallery = [...gallery, ...uploadedUrls];
        }
      }

      const productData = {
        ...form,
        minimumOrderQuantity: form.minimumOrderQuantity
          ? `${normalizeQuantity(form.minimumOrderQuantity)} Kg`
          : "",
        image,
        gallery,
        specifications: specifications.filter(
          (spec) => spec.label.trim() && spec.value.trim()
        ),
      };

      const response = await fetch(`${API_URL}/api/products/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(productData),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Product update failed.");
      }

      navigate("/admin/products");
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <AdminPageBackground>
        <p className="p-10 text-center text-white">Loading product...</p>
      </AdminPageBackground>
    );
  }

  return (
    <AdminPageBackground>
    <div className="min-h-screen">
      <header className="border-b border-white/10 bg-[#102B46]/75 px-5 py-5 text-white backdrop-blur-md sm:px-8">
        <button
          type="button"
          onClick={() => navigate("/admin/products")}
          className="flex items-center gap-2 text-sm text-slate-200/75 hover:text-[#D5AD65]"
        >
          <ArrowLeft size={17} />
          Back to Products
        </button>

        <h1 className="mt-4 text-2xl font-bold text-white">
          Edit Product
        </h1>
        <p className="mt-1 text-sm text-slate-200/70">
          Update your export product information.
        </p>
      </header>

      <main className="max-w-4xl mx-auto p-5 sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-6">

          <section className="bg-white border border-gray-200 rounded-xl p-6 space-y-5">
            <h2 className="text-lg font-semibold">Product Information</h2>

            <div>
              <label className="block text-sm font-medium mb-2">
                Product Name *
              </label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                minLength={2}
                className="h-11 w-full rounded-lg border border-gray-200 px-4 outline-none focus:border-[#102B46] focus:ring-2 focus:ring-[#D5AD65]/40"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Category *
              </label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="h-11 w-full rounded-lg border border-gray-200 px-4 outline-none focus:border-[#102B46] focus:ring-2 focus:ring-[#D5AD65]/40"
              >
                <option value="Ceylon Tea &amp; Beverage Products">Ceylon Tea &amp; Beverage Products</option>
                <option value="Ceylon Cinnamon Products">Ceylon Cinnamon Products</option>
                <option value="Spices &amp; Agricultural Products">Spices &amp; Agricultural Products</option>
                <option value="Coconut-Based Products">Coconut-Based Products</option>
                <option value="Food &amp; Food Ingredients">Food &amp; Food Ingredients</option>
                <option value="Apparel &amp; Textile Products">Apparel &amp; Textile Products</option>
                <option value="Rubber &amp; Industrial Products">Rubber &amp; Industrial Products</option>
                <option value="Packaging Materials">Packaging Materials</option>
                <option value="Handicrafts &amp; Lifestyle Products">Handicrafts &amp; Lifestyle Products</option>
                <option value="Herbal Products">Herbal Products</option>
                <option value="Other Products Based on Buyer Requirements">Other Products Based on Buyer Requirements</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Short Description *
              </label>
              <textarea
                name="shortDescription"
                value={form.shortDescription}
                onChange={handleChange}
                required
                rows={2}
                className="w-full rounded-lg border border-gray-200 p-4 outline-none focus:border-[#102B46] focus:ring-2 focus:ring-[#D5AD65]/40"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Full Description *
              </label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                required
                rows={5}
                className="w-full rounded-lg border border-gray-200 p-4 outline-none focus:border-[#102B46] focus:ring-2 focus:ring-[#D5AD65]/40"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Minimum Order Quantity
              </label>
              <div className="flex">
                <input
                  type="number"
                  min="0.01"
                  step="any"
                  name="minimumOrderQuantity"
                  value={form.minimumOrderQuantity}
                  onChange={handleChange}
                  required
                  placeholder="e.g. 100"
                  className="h-11 w-full rounded-l-lg border border-gray-200 px-4 outline-none focus:border-[#102B46] focus:ring-2 focus:ring-[#D5AD65]/40"
                />
                <span className="flex h-11 items-center rounded-r-lg border border-l-0 border-gray-200 bg-gray-100 px-4 text-sm font-semibold text-gray-700">
                  Kg
                </span>
              </div>
            </div>
          </section>

          <section className="bg-white border border-gray-200 rounded-xl p-6 space-y-4">
            <h2 className="text-lg font-semibold">Product Images</h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {existingImage && (
                <div>
                  <img
                    src={existingImage}
                    alt="Main product"
                    className="w-full h-32 object-cover rounded-lg"
                  />
                  <p className="text-xs text-gray-500 mt-1">Main Image</p>
                </div>
              )}

              {existingGallery.map((url, index) => (
                <div key={`${url}-${index}`}>
                  <img
                    src={url}
                    alt={`Gallery ${index + 1}`}
                    className="w-full h-32 object-cover rounded-lg"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Gallery Image {index + 1}
                  </p>
                </div>
              ))}
            </div>

            <label className="flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-gray-300 p-8 transition hover:border-[#D5AD65]">
              <Upload size={26} className="text-[#102B46]" />
              <span className="text-sm font-medium">
                Select additional images
              </span>
              <span className="text-xs text-gray-400">
                Maximum 5 new images, 5MB each
              </span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleNewImages}
                className="hidden"
              />
            </label>

            {newImages.length > 0 && (
              <p className="text-sm text-[#102B46]">
                {newImages.length} new image(s) selected
              </p>
            )}
          </section>

          <section className="bg-white border border-gray-200 rounded-xl p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Specifications</h2>

              <button
                type="button"
                onClick={() =>
                  setSpecifications([
                    ...specifications,
                    { label: "", value: "" },
                  ])
                }
                className="flex items-center gap-1 text-sm text-[#102B46] hover:text-[#9A6A1F]"
              >
                <Plus size={17} />
                Add Specification
              </button>
            </div>

            {specifications.map((spec, index) => (
              <div key={index} className="flex gap-3 items-center">
                <input
                  value={spec.label}
                  onChange={(e) =>
                    handleSpecificationChange(index, "label", e.target.value)
                  }
                  placeholder="Label"
                  className="h-11 w-1/2 rounded-lg border border-gray-200 px-3 outline-none focus:border-[#102B46] focus:ring-2 focus:ring-[#D5AD65]/40"
                />

                <input
                  value={spec.value}
                  onChange={(e) =>
                    handleSpecificationChange(index, "value", e.target.value)
                  }
                  placeholder="Value"
                  className="h-11 w-1/2 rounded-lg border border-gray-200 px-3 outline-none focus:border-[#102B46] focus:ring-2 focus:ring-[#D5AD65]/40"
                />

                <button
                  type="button"
                  onClick={() =>
                    setSpecifications(
                      specifications.filter((_, i) => i !== index)
                    )
                  }
                  className="text-red-500"
                  aria-label="Remove specification"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            ))}
          </section>

          <section className="bg-white border border-gray-200 rounded-xl p-6 space-y-5">
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                name="isFeatured"
                checked={form.isFeatured}
                onChange={handleChange}
                className="accent-[#D5AD65]"
              />
              <span className="text-sm font-medium">
                Featured product
              </span>
            </label>

            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                name="isActive"
                checked={form.isActive}
                onChange={handleChange}
                className="accent-[#D5AD65]"
              />
              <span className="text-sm font-medium">
                Active product
              </span>
            </label>
          </section>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg p-4 text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={saving}
            className="h-12 w-full rounded-lg bg-[#D5AD65] font-semibold text-[#102B46] transition hover:bg-[#E5C58D] disabled:opacity-60"
          >
            {saving ? "Saving Changes..." : "Update Product"}
          </button>

        </form>
      </main>
    </div>
    </AdminPageBackground>
  );
}

export default EditProduct;
