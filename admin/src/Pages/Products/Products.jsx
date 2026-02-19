import Checkbox from "@mui/material/Checkbox";
import ProgressBar from "../../Components/ProgressBar/ProgressBar";
import { AiOutlineEdit } from "react-icons/ai";
import { GoTrash } from "react-icons/go";
import Pagination from "@mui/material/Pagination";
import { Link } from "react-router-dom";
import React, { useContext, useState } from "react";
import Button from "@mui/material/Button";
import {FaRegEye } from "react-icons/fa";
import SearchBox from "../../Components/SearchBox/SearchBox";
import { MyContext } from "../../App";

const label = { inputProps: { "aria-label": "Checkbox demo" } };

const Products = () => {
  const [categoryFilter, setCategoryFilter] = useState("");

  const context = useContext(MyContext);
  return (
    <div className="card bg-white shadow-md rounded-md p-5">
      <div className="card my-4 shadow-md sm:rounded-lg bg-white">
        <div className="flex items-center justify-between px-3 py-5">
          <h2 className="text-[20px] font-[900]">Products</h2>
          <div className="col w-[25%] ml-auto flex items-center justify-end gap-3">
            <Button className="  !text-white btn-sm ">Export</Button>
            <Button className="btn-blue !text-white" onClick={() => context.setIsOpenFullScreenPanel({
              open:true,
              model:'Add Product'
            })}>Add Product</Button>
          </div>

        </div>
        <div className="flex items-center w-full pl-5 justify-between pr-3">
          <div className="col w-[20%]">
            <h4 className="mb-2 text-[13px]">Category By</h4>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full h-[35px] border border-gray-300 rounded-md px-3 text-[14px] outline-none focus:border-blue-500 transition-all duration-300"
            >
              <option value="">All Categories</option>
              <option value="electronics">Electronics</option>
              <option value="fashion">Fashion</option>
              <option value="grocery">Grocery</option>
              <option value="sports">Sports</option>
            </select>
            
          </div>
          <div className="col w-[20%] ml-auto">
                <SearchBox/>
            </div>
        </div>

        <div className="relative overflow-x-auto mt-5 pb-5">
          <table className="w-full text-sm text-left text-gray-500">
            <thead className="text-xs uppercase bg-gray-50 text-gray-600">
              <tr>
                <th className="px-6 py-3" width="10%">
                  <div className="w-[60px]">
                    <Checkbox {...label} size="small" />
                  </div>
                </th>
                <th className="px-6 py-3 whitespace-nowrap font-[700]">
                  PRODUCT
                </th>
                <th className="px-6 py-3 whitespace-nowrap font-[700]">
                  CATEGORY
                </th>
                <th className="px-6 py-3 whitespace-nowrap font-[700]">
                  SUB CATEGORY
                </th>

                <th className="px-6 py-3 whitespace-nowrap font-[700]">
                  PRICE
                </th>
                <th className="px-6 py-3 whitespace-nowrap font-[700]">
                  SALES
                </th>
                <th className="px-6 py-3 whitespace-nowrap font-[700]">
                  ACTION
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="px-6 py-2">
                  <div className="w-[60px]">
                    <Checkbox {...label} size="small" />
                  </div>
                </td>
                <td className="px-6 py-2">
                  <div className="flex items-center gap-4 w-[350px]">
                    <div className="img w-[65px] h-[65px] rounded-md overflow-hidden group">
                      <Link to="/product/122">
                        <img
                          src="/Shoes.jpg"
                          alt=""
                          className="w-full object-cover h-[60px] rounded-md group-hover:scale-105 transition-all"
                        />
                      </Link>
                    </div>
                    <div className="info w-[75%]">
                      <h3 className="font-[600] text-[12px] leading-4 hover:text-[#3872fa]">
                        <Link to="/product/122">
                          Lorem ipsum dolor, sit amet consectetur adipisicing
                          elit. Magnam sunt.
                        </Link>
                      </h3>
                      <span className="text-[12px]">Books</span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-2">Electronics</td>
                <td className="px-6 py-2">Women</td>

                <td className="px-6 py-2">
                  <div className="flex gap-1 flex-col">
                    <span className="oldPrice line-through leading-3 text-gray-500 text-[14px] font-[500] ">
                      $58.00
                    </span>
                    <span className="price text-[#ff5252] text-[14px] font-[600]">
                      $54.00
                    </span>
                  </div>
                </td>
                <td className="px-6 py-2">
                  <p className="text-[14px] w-[100px]">
                    <span className="font-[600]">234</span>sales
                  </p>
                  <ProgressBar value={80} />
                </td>
                <td className="px-6 py-2">
                  <div className="flex items-center gap-1">
                    <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !text-black">
                      <AiOutlineEdit className="!text-[rgba(0,0,0,0.7)] !text-[20px]" />
                    </Button>
                    <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !text-black">
                      <FaRegEye className="!text-[rgba(0,0,0,0.7)] !text-[18px]" />
                    </Button>
                    <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !text-black">
                      <GoTrash className="!text-[rgba(0,0,0,0.7)] !text-[18px]" />
                    </Button>
                  </div>
                </td>
              </tr>
              <tr>
                <td className="px-6 py-2">
                  <div className="w-[60px]">
                    <Checkbox {...label} size="small" />
                  </div>
                </td>
                <td className="px-6 py-2">
                  <div className="flex items-center gap-4 w-[350px]">
                    <div className="img w-[65px] h-[65px] rounded-md overflow-hidden group">
                      <Link to="/product/122">
                        <img
                          src="/Shoes.jpg"
                          alt=""
                          className="w-full object-cover h-[60px] rounded-md group-hover:scale-105 transition-all"
                        />
                      </Link>
                    </div>
                    <div className="info w-[75%]">
                      <h3 className="font-[600] text-[12px] leading-4 hover:text-[#3872fa]">
                        <Link to="/product/122">
                          Lorem ipsum dolor, sit amet consectetur adipisicing
                          elit. Magnam sunt.
                        </Link>
                      </h3>
                      <span className="text-[12px]">Books</span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-2">Electronics</td>
                <td className="px-6 py-2">Women</td>

                <td className="px-6 py-2">
                  <div className="flex gap-1 flex-col">
                    <span className="oldPrice line-through leading-3 text-gray-500 text-[14px] font-[500] ">
                      $58.00
                    </span>
                    <span className="price text-[#ff5252] text-[14px] font-[600]">
                      $54.00
                    </span>
                  </div>
                </td>
                <td className="px-6 py-2">
                  <p className="text-[14px] w-[100px]">
                    <span className="font-[600]">234</span>sales
                  </p>
                  <ProgressBar value={80} />
                </td>
                <td className="px-6 py-2">
                  <div className="flex items-center gap-1">
                    <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !text-black">
                      <AiOutlineEdit className="!text-[rgba(0,0,0,0.7)] !text-[20px]" />
                    </Button>
                    <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !text-black">
                      <FaRegEye className="!text-[rgba(0,0,0,0.7)] !text-[18px]" />
                    </Button>
                    <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !text-black">
                      <GoTrash className="!text-[rgba(0,0,0,0.7)] !text-[18px]" />
                    </Button>
                  </div>
                </td>
              </tr>
              <tr>
                <td className="px-6 py-2">
                  <div className="w-[60px]">
                    <Checkbox {...label} size="small" />
                  </div>
                </td>
                <td className="px-6 py-2">
                  <div className="flex items-center gap-4 w-[350px]">
                    <div className="img w-[65px] h-[65px] rounded-md overflow-hidden group">
                      <Link to="/product/122">
                        <img
                          src="/Shoes.jpg"
                          alt=""
                          className="w-full object-cover h-[60px] rounded-md group-hover:scale-105 transition-all"
                        />
                      </Link>
                    </div>
                    <div className="info w-[75%]">
                      <h3 className="font-[600] text-[12px] leading-4 hover:text-[#3872fa]">
                        <Link to="/product/122">
                          Lorem ipsum dolor, sit amet consectetur adipisicing
                          elit. Magnam sunt.
                        </Link>
                      </h3>
                      <span className="text-[12px]">Books</span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-2">Electronics</td>
                <td className="px-6 py-2">Women</td>

                <td className="px-6 py-2">
                  <div className="flex gap-1 flex-col">
                    <span className="oldPrice line-through leading-3 text-gray-500 text-[14px] font-[500] ">
                      $58.00
                    </span>
                    <span className="price text-[#ff5252] text-[14px] font-[600]">
                      $54.00
                    </span>
                  </div>
                </td>
                <td className="px-6 py-2">
                  <p className="text-[14px] w-[100px]">
                    <span className="font-[600]">234</span>sales
                  </p>
                  <ProgressBar value={80} />
                </td>
                <td className="px-6 py-2">
                  <div className="flex items-center gap-1">
                    <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !text-black">
                      <AiOutlineEdit className="!text-[rgba(0,0,0,0.7)] !text-[20px]" />
                    </Button>
                    <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !text-black">
                      <FaRegEye className="!text-[rgba(0,0,0,0.7)] !text-[18px]" />
                    </Button>
                    <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !text-black">
                      <GoTrash className="!text-[rgba(0,0,0,0.7)] !text-[18px]" />
                    </Button>
                  </div>
                </td>
              </tr>
              <tr>
                <td className="px-6 py-2">
                  <div className="w-[60px]">
                    <Checkbox {...label} size="small" />
                  </div>
                </td>
                <td className="px-6 py-2">
                  <div className="flex items-center gap-4 w-[350px]">
                    <div className="img w-[65px] h-[65px] rounded-md overflow-hidden group">
                      <Link to="/product/122">
                        <img
                          src="/Shoes.jpg"
                          alt=""
                          className="w-full object-cover h-[60px] rounded-md group-hover:scale-105 transition-all"
                        />
                      </Link>
                    </div>
                    <div className="info w-[75%]">
                      <h3 className="font-[600] text-[12px] leading-4 hover:text-[#3872fa]">
                        <Link to="/product/122">
                          Lorem ipsum dolor, sit amet consectetur adipisicing
                          elit. Magnam sunt.
                        </Link>
                      </h3>
                      <span className="text-[12px]">Books</span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-2">Electronics</td>
                <td className="px-6 py-2">Women</td>

                <td className="px-6 py-2">
                  <div className="flex gap-1 flex-col">
                    <span className="oldPrice line-through leading-3 text-gray-500 text-[14px] font-[500] ">
                      $58.00
                    </span>
                    <span className="price text-[#ff5252] text-[14px] font-[600]">
                      $54.00
                    </span>
                  </div>
                </td>
                <td className="px-6 py-2">
                  <p className="text-[14px] w-[100px]">
                    <span className="font-[600]">234</span>sales
                  </p>
                  <ProgressBar value={80} />
                </td>
                <td className="px-6 py-2">
                  <div className="flex items-center gap-1">
                    <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !text-black">
                      <AiOutlineEdit className="!text-[rgba(0,0,0,0.7)] !text-[20px]" />
                    </Button>
                    <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !text-black">
                      <FaRegEye className="!text-[rgba(0,0,0,0.7)] !text-[18px]" />
                    </Button>
                    <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !text-black">
                      <GoTrash className="!text-[rgba(0,0,0,0.7)] !text-[18px]" />
                    </Button>
                  </div>
                </td>
              </tr>
              <tr>
                <td className="px-6 py-2">
                  <div className="w-[60px]">
                    <Checkbox {...label} size="small" />
                  </div>
                </td>
                <td className="px-6 py-2">
                  <div className="flex items-center gap-4 w-[350px]">
                    <div className="img w-[65px] h-[65px] rounded-md overflow-hidden group">
                      <Link to="/product/122">
                        <img
                          src="/Shoes.jpg"
                          alt=""
                          className="w-full object-cover h-[60px] rounded-md group-hover:scale-105 transition-all"
                        />
                      </Link>
                    </div>
                    <div className="info w-[75%]">
                      <h3 className="font-[600] text-[12px] leading-4 hover:text-[#3872fa]">
                        <Link to="/product/122">
                          Lorem ipsum dolor, sit amet consectetur adipisicing
                          elit. Magnam sunt.
                        </Link>
                      </h3>
                      <span className="text-[12px]">Books</span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-2">Electronics</td>
                <td className="px-6 py-2">Women</td>

                <td className="px-6 py-2">
                  <div className="flex gap-1 flex-col">
                    <span className="oldPrice line-through leading-3 text-gray-500 text-[14px] font-[500] ">
                      $58.00
                    </span>
                    <span className="price text-[#ff5252] text-[14px] font-[600]">
                      $54.00
                    </span>
                  </div>
                </td>
                <td className="px-6 py-2">
                  <p className="text-[14px] w-[100px]">
                    <span className="font-[600]">234</span>sales
                  </p>
                  <ProgressBar value={80} />
                </td>
                <td className="px-6 py-2">
                  <div className="flex items-center gap-1">
                    <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !text-black">
                      <AiOutlineEdit className="!text-[rgba(0,0,0,0.7)] !text-[20px]" />
                    </Button>
                    <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !text-black">
                      <FaRegEye className="!text-[rgba(0,0,0,0.7)] !text-[18px]" />
                    </Button>
                    <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !text-black">
                      <GoTrash className="!text-[rgba(0,0,0,0.7)] !text-[18px]" />
                    </Button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-end pt-4 pb-4">
          <Pagination count={10} color="primary" />
        </div>
      </div>
    </div>
  );
};

export default Products;
