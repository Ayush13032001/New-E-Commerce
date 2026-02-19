import Checkbox from "@mui/material/Checkbox";
import ProgressBar from "../ProgressBar/ProgressBar";
import { AiOutlineEdit } from "react-icons/ai";
import { GoTrash } from "react-icons/go";
import Pagination from "@mui/material/Pagination";
import { Link } from "react-router-dom";
import React, { useContext, useState } from "react";
import Button from "@mui/material/Button";
import { FaRegEye } from "react-icons/fa";
import SearchBox from "../SearchBox/SearchBox";
import { MyContext } from "../../App";
import Chip from "@mui/material/Chip";

const label = { inputProps: { "aria-label": "Checkbox demo" } };

const SubCategoryList = () => {
  const [categoryFilter, setCategoryFilter] = useState("");

  const context = useContext(MyContext);
  return (
    <div className="card bg-white shadow-md rounded-md p-5">
      <div className="card my-4 shadow-md sm:rounded-lg bg-white">
        <div className="flex items-center justify-between px-3 py-5">
          <h2 className="text-[20px] font-[900]">Sub Category List</h2>
          <div className="col w-[25%] ml-auto flex items-center justify-end gap-3">
            <Button className="  !text-white btn-sm ">Export</Button>
            <Button
              className="btn-blue !text-white btn"
              onClick={() =>
                context.setIsOpenFullScreenPanel({
                  open: true,
                  model: "Add New Sub Category",
                })
              }
            >
              Add Sub Category
            </Button>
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
                  Category Name
                </th>
                <th className="px-6 py-3 whitespace-nowrap font-[700]">
                  SubCategory Name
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
                    <div className="img w-[110px] h-[100px] !rounded-md overflow-hidden bg-gray-100">
                      <Link to="/product/122">
                        <img
                          src="/Shoes.jpg"
                          alt="Banner"
                          className="w-full h-full object-cover"
                        />
                      </Link>
                    </div>
                  </div>
                </td>
                
                <td className="px-6 py-2">
                  <Chip label="Fashion" color="primary" />
                </td>
                <td className="px-6 py-2">
                  <div className="gap-3 flex items-center">
                    <Chip label="Mens" color="primary" />
                    <Chip label="Women" color="primary" />
                    <Chip label="kids" color="primary" />
                  </div>
                </td>
                <td className="px-6 py-2">
                  <div className="flex items-center gap-1">
                    <Button className="!w-[35px] !h-[35px] !min-w-[35px] !bg-[#f1f1f1] !border !border-[rgba(0,0,0,0.4)] !text-black">
                      <AiOutlineEdit className="!text-[rgba(0,0,0,0.7)] !text-[20px]" />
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

export default SubCategoryList;
