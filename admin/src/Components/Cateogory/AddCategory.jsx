import React, { useState } from 'react'
import UploadBox from '../UploadBox/UploadBox'
import Button from '@mui/material/Button';
import { FaCloudUploadAlt } from 'react-icons/fa';

const AddCategory = () => {
  const [images, setImages] = useState([]);
  const [categoryName, setCategoryName] = useState("");

  return (
    <section className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-5xl mx-auto bg-white rounded-xl border shadow-sm p-6">

        <form className="space-y-6">

          {/* Category Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category Name
            </label>
            <input
              type="text"
              placeholder="Enter category name"
              value={categoryName}
              onChange={(e) => setCategoryName(e.target.value)}
              className="w-full h-[42px] border border-gray-300 rounded-md px-3 text-sm outline-none focus:border-blue-500 transition"
            />
          </div>

          {/* Media & Images */}
          <div className="pt-6">
            <h3 className="font-semibold text-lg text-gray-800 mb-4">
              Media & Images
            </h3>
            <UploadBox images={images} setImages={setImages} />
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
  )
}

export default AddCategory;
