import React, { useRef } from "react";
import { GoTrash } from "react-icons/go";

const UploadBox = ({ images, setImages }) => {
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);

    const previewFiles = files.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));

    setImages((prev) => [...prev, ...previewFiles]);
  };

  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="mb-5">
      <h3 className="text-[14px] font-[800] mb-2">Product Images</h3>

      {/* Upload Button */}
      <div
        onClick={() => fileInputRef.current.click()}
        className="w-full h-[120px] border-2 border-dashed rounded-md
                   flex items-center justify-center cursor-pointer
                   hover:border-blue-500 transition"
      >
        <span className="text-sm text-gray-500">
          Click to upload images
        </span>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/*"
        hidden
        onChange={handleFileChange}
      />

      {/* Preview */}
      {images.length > 0 && (
        <div className="grid grid-cols-5 gap-3 mt-4 max-w-full">
          {images.map((img, index) => (
            <div
              key={index}
              className="relative w-full aspect-square
                         border rounded-md overflow-hidden group"
            >
              <img
                src={img.preview}
                alt="preview"
                loading="lazy"
                onLoad={(e) =>
                  e.target.classList.remove("blur-sm")
                }
                className="w-full h-full object-cover
                           blur-sm transition-all duration-500"
              />

              <button
                type="button"
                onClick={() => removeImage(index)}
                className="absolute top-1 right-1 bg-white p-1 rounded-full shadow
                           opacity-0 group-hover:opacity-100 transition"
              >
                <GoTrash className="text-red-500 text-sm" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UploadBox;
