import React, { useState } from "react";
import Rating from "@mui/material/Rating";
import UploadBox from "../../Components/UploadBox/UploadBox";

const addProduct = () => {
  const [images, setImages] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    subcategory: "",
    price: "",
    oldPrice: "",
    stock: "",
    brand: "",
    isFeatured: false,
    size: "",
    weight: "",
    rating: 0,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
      ...(name === "category" && { subcategory: "" }),
    }));
  };

  const handleRatingChange = (_, newValue) => {
    setFormData((prev) => ({
      ...prev,
      rating: newValue,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Product Data:", formData, images);
  };

  return (
    <section className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-5xl mx-auto bg-white rounded-xl border shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-6">
          Add New Product
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Product Name */}
          <div>
            <label className="text-sm font-semibold text-gray-700">
              Product Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full h-[42px] rounded-md border border-gray-300
                         px-3 text-sm mt-1
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Description */}
          <div>
            <label className="text-sm font-semibold text-gray-700">
              Product Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full h-[140px] rounded-md border border-gray-300
                         px-3 py-2 text-sm mt-1 resize-none
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Category */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-semibold text-gray-700">
                Category
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full h-[42px] rounded-md border border-gray-300
                           px-3 text-sm mt-1
                           focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select</option>
                <option value="mobile">Mobile</option>
                <option value="laptop">Laptop</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-semibold text-gray-700">
                Sub Category
              </label>
              <select
                name="subcategory"
                value={formData.subcategory}
                onChange={handleChange}
                disabled={!formData.category}
                className="w-full h-[42px] rounded-md border border-gray-300
                           px-3 text-sm mt-1 disabled:bg-gray-100
                           focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select</option>

                {formData.category === "mobile" && (
                  <>
                    <option value="android">Android</option>
                    <option value="iphone">iPhone</option>
                  </>
                )}

                {formData.category === "laptop" && (
                  <>
                    <option value="gaming">Gaming</option>
                    <option value="ultrabook">Ultrabook</option>
                  </>
                )}
              </select>
            </div>
          </div>

          {/* Pricing */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-semibold text-gray-700">
                Price
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                className="w-full h-[42px] rounded-md border border-gray-300
                           px-3 text-sm mt-1 focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="text-sm font-semibold text-gray-700">
                Old Price
              </label>
              <input
                type="number"
                name="oldPrice"
                value={formData.oldPrice}
                onChange={handleChange}
                className="w-full h-[42px] rounded-md border border-gray-300
                           px-3 text-sm mt-1 focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Stock & Brand */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-semibold text-gray-700">
                Stock
              </label>
              <input
                type="number"
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                className="w-full h-[42px] rounded-md border border-gray-300
                           px-3 text-sm mt-1 focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="text-sm font-semibold text-gray-700">
                Brand
              </label>
              <input
                type="text"
                name="brand"
                value={formData.brand}
                onChange={handleChange}
                className="w-full h-[42px] rounded-md border border-gray-300
                           px-3 text-sm mt-1 focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Size & Weight */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-semibold text-gray-700">
                Size
              </label>
              <select
                name="size"
                value={formData.size}
                onChange={handleChange}
                className="w-full h-[42px] rounded-md border border-gray-300
                           px-3 text-sm mt-1"
              >
                <option value="">Select</option>
                <option value="S">Small</option>
                <option value="M">Medium</option>
                <option value="L">Large</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-semibold text-gray-700">
                Weight
              </label>
              <select
                name="weight"
                value={formData.weight}
                onChange={handleChange}
                className="w-full h-[42px] rounded-md border border-gray-300
                           px-3 text-sm mt-1"
              >
                <option value="">Select</option>
                <option value="0.5kg">0.5 Kg</option>
                <option value="1kg">1 Kg</option>
                <option value="2kg">2 Kg</option>
              </select>
            </div>
          </div>

          {/* Featured */}
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              name="isFeatured"
              checked={formData.isFeatured}
              onChange={handleChange}
              className="w-4 h-4 accent-blue-600"
            />
            <span className="text-sm text-gray-700">
              Featured Product
            </span>
          </div>

          {/* Rating */}
          <div>
            <label className="text-sm font-semibold text-gray-700 block mb-2">
              Rating
            </label>
            <div className="inline-block bg-gray-50 border rounded-md p-3">
              <Rating
                value={formData.rating}
                precision={0.5}
                onChange={handleRatingChange}
              />
            </div>
          </div>

          {/* Images */}
          <div className="border-t pt-6">
            <h3 className="font-semibold text-lg text-gray-800 mb-4">
              Media & Images
            </h3>
            <UploadBox images={images} setImages={setImages} />
          </div>

          {/* Submit */}
          <div className="flex justify-end pt-6">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700
                         text-white px-8 py-2.5 rounded-md
                         text-sm font-semibold transition"
            >
              Save Product
            </button>
          </div>

        </form>
      </div>
    </section>
  );
};

export default addProduct;
