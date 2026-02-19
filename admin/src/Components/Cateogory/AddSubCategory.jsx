import React, { useState } from "react";
import UploadBox from "../UploadBox/UploadBox";
import Button from "@mui/material/Button";
import { FaCloudUploadAlt } from "react-icons/fa";
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";

const AddSubCategory = () => {
  const [images, setImages] = useState([]);
  const [categoryName, setCategoryName] = useState("");
  const [productCategory, setProductCategory] = useState("");

  return (
    <section className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-5xl mx-auto bg-white rounded-xl border shadow-sm p-6">
        <form className="space-y-6">

          {/* Product Category Dropdown */}
          <div>
            <FormControl fullWidth size="small">
              <InputLabel id="product-category-label">
                Product Category
              </InputLabel>
              <Select
                labelId="product-category-label"
                value={productCategory}
                label="Product Category"
                onChange={(e) => setProductCategory(e.target.value)}
              >
                <MenuItem value="">
                  <em>Select Category</em>
                </MenuItem>
                <MenuItem value="electronics">Electronics</MenuItem>
                <MenuItem value="fashion">Fashion</MenuItem>
                <MenuItem value="mobile">Mobile</MenuItem>
                <MenuItem value="laptop">Laptop</MenuItem>
                <MenuItem value="home">Home & Kitchen</MenuItem>
              </Select>
            </FormControl>
          </div>

          {/* Sub Category Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Sub Category Name
            </label>
            <input
              type="text"
              placeholder="Enter sub category name"
              value={categoryName}
              onChange={(e) => setCategoryName(e.target.value)}
              className="w-full h-[42px] border border-gray-300 rounded-md px-3 text-sm outline-none focus:border-blue-500 transition"
            />
          </div>

          {/* Submit */}
          <div className="w-[250px]">
            <Button
              type="button"
              className="btn-blue btn-lg w-full flex gap-2"
            >
              <FaCloudUploadAlt className="text-[25px] text-white" />
              Publish And View
            </Button>
          </div>

        </form>
      </div>
    </section>
  );
};

export default AddSubCategory;
