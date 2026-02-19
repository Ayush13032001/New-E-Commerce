import React, { useState } from "react";
import DashboardBox from "../../Components/DashboardBox/DashboardBox";
import Button from "@mui/material/Button";
import { FaPlus, FaRegEye } from "react-icons/fa";
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import Badge from "../../components/Badge/Badge";
import Checkbox from "@mui/material/Checkbox";
import { Link } from "react-router-dom";
import ProgressBar from "../../Components/ProgressBar/ProgressBar";
import { AiOutlineEdit } from "react-icons/ai";
import { GoTrash } from "react-icons/go";
import Pagination from "@mui/material/Pagination";
import { useContext } from "react";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { MyContext } from "../../App";

const label = { inputProps: { "aria-label": "Checkbox demo" } };

const Dashboard = () => {
  const [isOpenOrderedProduct, setIsOpenOrderedProduct] = useState(null);
  const [chart1Data, setChart1Data] = useState();
  const context = useContext(MyContext);

  const isShowOrderedProduct = (index) => {
    if (isOpenOrderedProduct === index) {
      setIsOpenOrderedProduct(null);
    } else {
      setIsOpenOrderedProduct(index);
    }
  };

  const data = [
    {
      name: "JAN",
      uv: 4000,
      pv: 2400,
      amt: 2400,
    },
    {
      name: "FEB",
      uv: 3000,
      pv: 1398,
      amt: 2210,
    },
    {
      name: "MAR",
      uv: 2000,
      pv: 9800,
      amt: 2290,
    },
    {
      name: "APR",
      uv: 2780,
      pv: 3908,
      amt: 2000,
    },
    {
      name: "MAY",
      uv: 1890,
      pv: 4800,
      amt: 2181,
    },
    {
      name: "Page F",
      uv: 2390,
      pv: 3800,
      amt: 2500,
    },
    {
      name: "Page G",
      uv: 3490,
      pv: 4300,
      amt: 2100,
    },
  ];
  return (
    <>
      <div className="w-full px-5 py-2 border bg-[#f1faff] border-[rgba(0,0,0,0.1)] flex items-center gap-8 mb-5 justify-between rounded-md">
        <div className="info">
          <h1 className="text-[40px] font-bold leading-9 mb-3">
            Good Morning, <br />
            Ayush Jaiswal{" "}
          </h1>
          <br />

          <p>
            Here's What Happening on your Stire Today. see the statistics at
            once.{" "}
          </p>
          <br />
          <Button
            className="btn-blue !capitalize"
            onClick={() =>
              context.setIsOpenFullScreenPanel({
                open: true,
                model: "Add Product",
              })
            }
          >
            <FaPlus />
            Add Products
          </Button>
        </div>
        <img src="/numb.png" alt="" className="w-[250px]" />
      </div>

      <DashboardBox />
      <div className="card my-4 shadow-md sm:rounded-lg bg-white">
        <div className="flex items-center justify-between px-3 py-5">
          <h2 className="text-[18px] font-[800]">Products</h2>
        </div>
        <div className="flex items-center w-full pl-5">
          <div className="col w-[25%]">
            <h4 className="mb-1">Category</h4>

            <select className="w-full h-[35px] border border-gray-300 rounded-md px-3 text-[14px] outline-none focus:border-blue-500 transition-all duration-300">
              <option value="">All Categories</option>
              <option value="electronics">Electronics</option>
              <option value="fashion">Fashion</option>
              <option value="grocery">Grocery</option>
              <option value="sports">Sports</option>
            </select>
          </div>

          <div className="col w-[25%] ml-auto flex items-center gap-3">
            <Button className="  !text-white btn-sm ">Export</Button>
            <Button
              className="btn-blue !text-white "
              onClick={() =>
                context.setIsOpenFullScreenPanel({
                  open: true,
                  model: "Add Product",
                })
              }
            >
              Add Product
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

      {/* ✅ CHART (FIXED SIZE) */}
      <div className="card my-4 shadow-md sm:rounded-lg bg-white p-4">
        <div className="flex items-center justify-between px-5 py-5">
          <h2 className=" text-[18px] font-[800]">
            Total Sales Vs Total Users
          </h2>
        </div>
        <div className="flex items-center gap-3 px-5 py-5 pt-0 ">
          <span className="flex items-center gap-1 text-[15px]">
            <span className="block w-[8px] h-[8px] rounded-full bg-green-600"></span>
            Total Users
          </span>
          <span className="flex items-center gap-1 text-[15px]">
            <span className="block w-[8px] h-[8px] rounded-full bg-blue-600"></span>
            Total Sales
          </span>
        </div>

        <div style={{ width: 1000, height: 500 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="none" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="Total Users"
                stroke="#8884d8"
                strokeWidth={3}
              />
              <Line
                type="monotone"
                dataKey="Total Sales"
                stroke="#82ca9d"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
