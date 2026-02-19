import React from "react";
import { FiSearch } from "react-icons/fi";

const SearchBox = ({ value, onChange, placeholder = "Search products..." }) => {
  return (
    <div className="relative w-full">
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full h-[35px] border border-gray-300 rounded-md pl-9 pr-3 text-[14px] outline-none focus:border-blue-500 transition-all"
      />
      <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-[16px]" />
    </div>
  );
};

export default SearchBox;
