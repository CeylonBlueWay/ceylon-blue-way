
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Upload, Plus, Trash2 } from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    category: "Coconut Products",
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
          category: product.category || "Coconut Products",
          shortDescription: product.shortDescription || "",
          description: product.description || "",
          minimumOrderQuantity: product.minimumOrderQuantity || "",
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
    return <div className="p-10 text-center">Loading product...</div>;
  }

  return (
    <div className="min-h-screen bg-[#f7f8f6]">
      <header className="bg-white border-b border-gray-200 px-5 sm:px-8 py-5">
        <button
          type="button"
          onClick={() => navigate("/admin/products")}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-[#123b32]"
        >
          <ArrowLeft size={17} />
          Back to Products
        </button>

        <h1 className="text-2xl font-bold text-gray-900 mt-4">
          Edit Product
        </h1>
        <p className="text-sm text-gray-500 mt-1">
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

            <label className="flex flex-col items-center justify-center gap-3 border-2 border-dashed border-gray-300 rounded-xl p-8 cursor-pointer hover:border-[#123b32]">
              <Upload size={26} className="text-[#123b32]" />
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
              <p className="text-sm text-[#123b32]">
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
                className="flex items-center gap-1 text-sm text-[#123b32]"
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
                  className="w-1/2 h-11 px-3 border border-gray-200 rounded-lg outline-none"
                />

                <input
                  value={spec.value}
                  onChange={(e) =>
                    handleSpecificationChange(index, "value", e.target.value)
                  }
                  placeholder="Value"
                  className="w-1/2 h-11 px-3 border border-gray-200 rounded-lg outline-none"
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
                className="accent-[#123b32]"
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
                className="accent-[#123b32]"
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
            className="w-full h-12 bg-[#123b32] hover:bg-[#194b40] disabled:opacity-60 text-white font-semibold rounded-lg transition"
          >
            {saving ? "Saving Changes..." : "Update Product"}
          </button>

        </form>
      </main>
    </div>
  );
}

export default EditProduct;
