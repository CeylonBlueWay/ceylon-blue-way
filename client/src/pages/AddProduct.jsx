
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Upload, Plus, Trash2 } from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function AddProduct() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    category: "Coconut Products",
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
    <div className="min-h-screen bg-[#f7f8f6]">
      <header className="bg-white border-b border-gray-200 px-5 sm:px-8 py-5">
        <button
          type="button"
          onClick={() => navigate("/admin/dashboard")}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-[#123b32]"
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </button>

        <h1 className="text-2xl font-bold text-gray-900 mt-4">
          Add New Product
        </h1>
        <p className="text-sm text-gray-500 mt-1">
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
                placeholder="e.g. Premium Ceylon Cinnamon"
                className="w-full h-11 px-4 border border-gray-200 rounded-lg outline-none focus:border-[#123b32]"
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
                className="w-full h-11 px-4 border border-gray-200 rounded-lg outline-none focus:border-[#123b32]"
              >
                <option value="Coconut Products">Coconut Products</option>
                <option value="Rubber Products">Rubber Products</option>
                <option value="Ceylon Cinnamon">Ceylon Cinnamon</option>
                <option value="Spices">Spices</option>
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
                className="w-full p-4 border border-gray-200 rounded-lg outline-none focus:border-[#123b32]"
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
                className="w-full p-4 border border-gray-200 rounded-lg outline-none focus:border-[#123b32]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Minimum Order Quantity
              </label>
              <input
                name="minimumOrderQuantity"
                value={form.minimumOrderQuantity}
                onChange={handleChange}
                placeholder="e.g. 100 kg"
                className="w-full h-11 px-4 border border-gray-200 rounded-lg outline-none focus:border-[#123b32]"
              />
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

            <label className="flex flex-col items-center justify-center gap-3 border-2 border-dashed border-gray-300 rounded-xl p-10 cursor-pointer hover:border-[#123b32] transition">
              <Upload size={28} className="text-[#123b32]" />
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
              <p className="text-sm text-[#123b32] font-medium">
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
                className="flex items-center gap-1 text-sm font-medium text-[#123b32]"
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
                  className="w-1/2 h-11 px-3 border border-gray-200 rounded-lg outline-none focus:border-[#123b32]"
                />

                <input
                  value={spec.value}
                  onChange={(e) =>
                    handleSpecificationChange(index, "value", e.target.value)
                  }
                  placeholder="Value (e.g. Sri Lanka)"
                  className="w-1/2 h-11 px-3 border border-gray-200 rounded-lg outline-none focus:border-[#123b32]"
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
                className="w-4 h-4 accent-[#123b32]"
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
            className="w-full h-12 bg-[#123b32] hover:bg-[#194b40] disabled:opacity-60 text-white font-semibold rounded-lg transition"
          >
            {loading ? "Uploading & Saving Product..." : "Save Product"}
          </button>

        </form>
      </main>
    </div>
  );
}

export default AddProduct;
