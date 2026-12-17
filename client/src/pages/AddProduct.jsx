
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Upload, Plus, Trash2 } from "lucide-react";
import AdminPageBackground from "../components/layout/AdminPageBackground";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const normalizeQuantity = (value) =>
  String(value).trim().replace(/\s*(kg)$/i, "").trim();

function AddProduct() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    category: "",
    shortDescription: "",
    description: "",
    minimumOrderQuantity: "",
    isFeatured: false,
  });

  const [images, setImages] = useState([]);
  const [specifications, setSpecifications] = useState([
    { label: "", value: "" },
  ]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleImages = (e) => {
    const selectedImages = Array.from(e.target.files || []);

    if (selectedImages.length > 5) {
      setError("Please select a maximum of 5 images.");
      e.target.value = "";
      return;
    }

    const invalidImage = selectedImages.find(
      (file) => !file.type.startsWith("image/") || file.size > 5 * 1024 * 1024
    );

    if (invalidImage) {
      setError("Please select valid images. Each image must be under 5MB.");
      e.target.value = "";
      return;
    }

    setError("");
    setImages(selectedImages);
  };

  const handleSpecificationChange = (index, field, value) => {
    const updated = [...specifications];
    updated[index][field] = value;
    setSpecifications(updated);
  };

  const addSpecification = () => {
    setSpecifications([...specifications, { label: "", value: "" }]);
  };

  const removeSpecification = (index) => {
    setSpecifications(specifications.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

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

    if (images.length === 0) {
      setError("Please select at least one product image.");
      return;
    }

    setLoading(true);

    try {
      // Step 1: Upload images to Cloudinary
      const imageData = new FormData();

      images.forEach((image) => {
        imageData.append("images", image);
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

      // Step 2: Save product details in MongoDB
      const uploadedUrls = uploadResult.images.map(
        (image) => image.imageUrl
      );

      const productData = {
        ...form,
        minimumOrderQuantity: form.minimumOrderQuantity
          ? `${normalizeQuantity(form.minimumOrderQuantity)} Kg`
          : "",
        image: uploadedUrls[0],
        gallery: uploadedUrls.slice(1),
        specifications: specifications.filter(
          (spec) => spec.label.trim() && spec.value.trim()
        ),
        isActive: true,
      };

      const productResponse = await fetch(`${API_URL}/api/products`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(productData),
      });

      const productResult = await productResponse.json();

      if (!productResponse.ok || !productResult.success) {
        throw new Error(productResult.message || "Product creation failed.");
      }

      setSuccess("Product added successfully!");
      setTimeout(() => navigate("/admin/dashboard"), 1200);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminPageBackground>
    <div className="min-h-screen">
      <header className="border-b border-white/10 bg-[#102B46]/75 px-5 py-5 text-white backdrop-blur-md sm:px-8">
        <button
          type="button"
          onClick={() => navigate("/admin/dashboard")}
          className="flex items-center gap-2 text-sm text-slate-200/75 hover:text-[#D5AD65]"
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </button>

        <h1 className="mt-4 text-2xl font-bold text-white">
          Add New Product
        </h1>
        <p className="mt-1 text-sm text-slate-200/70">
          Add a new product to your export catalogue.
        </p>
      </header>

      <main className="max-w-4xl mx-auto p-5 sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-7">

          <section className="bg-white border border-gray-200 rounded-xl p-6 space-y-5">
            <h2 className="text-lg font-semibold text-gray-900">
              Product Information
            </h2>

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
                placeholder="e.g. Premium Ceylon Cinnamon"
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
                required
                className="h-11 w-full rounded-lg border border-gray-200 px-4 outline-none focus:border-[#102B46] focus:ring-2 focus:ring-[#D5AD65]/40"
              >
                <option value="" disabled>Choose a category</option>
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
                placeholder="A short introduction to this product..."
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
                placeholder="Provide detailed product information..."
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
            <h2 className="text-lg font-semibold text-gray-900">
              Product Images *
            </h2>

            <p className="text-sm text-gray-500">
              Select up to 5 images. Maximum 5MB per image.
              The first image will be the main product image.
            </p>

            <label className="flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-gray-300 p-10 transition hover:border-[#D5AD65]">
              <Upload size={28} className="text-[#102B46]" />
              <span className="text-sm font-medium text-gray-700">
                Click to select product images
              </span>
              <span className="text-xs text-gray-400">
                PNG, JPG, WEBP
              </span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleImages}
                className="hidden"
              />
            </label>

            {images.length > 0 && (
              <p className="text-sm font-medium text-[#102B46]">
                {images.length} image(s) selected
              </p>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {images.map((image, index) => (
                <div key={`${image.name}-${index}`} className="space-y-1">
                  <img
                    src={URL.createObjectURL(image)}
                    alt={image.name}
                    className="w-full h-32 object-cover rounded-lg"
                  />
                  <p className="text-xs text-gray-500 truncate">
                    {index === 0 ? "Main Image" : `Gallery Image ${index}`}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white border border-gray-200 rounded-xl p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">
                Specifications
              </h2>

              <button
                type="button"
                onClick={addSpecification}
                className="flex items-center gap-1 text-sm font-medium text-[#102B46] hover:text-[#9A6A1F]"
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
                  placeholder="Label (e.g. Origin)"
                  className="h-11 w-1/2 rounded-lg border border-gray-200 px-3 outline-none focus:border-[#102B46] focus:ring-2 focus:ring-[#D5AD65]/40"
                />

                <input
                  value={spec.value}
                  onChange={(e) =>
                    handleSpecificationChange(index, "value", e.target.value)
                  }
                  placeholder="Value (e.g. Sri Lanka)"
                  className="h-11 w-1/2 rounded-lg border border-gray-200 px-3 outline-none focus:border-[#102B46] focus:ring-2 focus:ring-[#D5AD65]/40"
                />

                {specifications.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeSpecification(index)}
                    className="text-red-500 hover:text-red-700"
                    aria-label="Remove specification"
                  >
                    <Trash2 size={18} />
                  </button>
                )}
              </div>
            ))}
          </section>

          <section className="bg-white border border-gray-200 rounded-xl p-6">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                name="isFeatured"
                checked={form.isFeatured}
                onChange={handleChange}
                className="h-4 w-4 accent-[#D5AD65]"
              />
              <span className="text-sm font-medium text-gray-700">
                Feature this product on the homepage
              </span>
            </label>
          </section>

          {error && (
            <p className="bg-red-50 border border-red-200 text-red-600 rounded-lg p-4 text-sm">
              {error}
            </p>
          )}

          {success && (
            <p className="bg-green-50 border border-green-200 text-green-700 rounded-lg p-4 text-sm">
              {success}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="h-12 w-full rounded-lg bg-[#D5AD65] font-semibold text-[#102B46] transition hover:bg-[#E5C58D] disabled:opacity-60"
          >
            {loading ? "Uploading & Saving Product..." : "Save Product"}
          </button>

        </form>
      </main>
    </div>
    </AdminPageBackground>
  );
}

export default AddProduct;
