import './App.css'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Dashboard from './Pages/Dashboard/Dashboard';
import Header from './Components/Header/Header';
import SideBar from './Components/SideBar/SideBar';
import { createContext, useState } from 'react';
import Login from './Pages/Login/Login';
import SIGNUP from './Pages/SIGNUP/SIGNUP.JSX';
import Products from './Pages/Products/Products';
import AddProduct from './Pages/Products/addProduct';

import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import {IoMdClose} from 'react-icons/io';
import Slide from '@mui/material/Slide';
import React from 'react';
import HomeSliderBanner from './Components/HomeSliderBanner/HomeSliderBanner';
import AddHomeSlide from './Components/HomeSliderBanner/AddHomeSlide';
import CategoryList from './Components/Cateogory/HomeSliderBanner';
import AddCategory from './Components/Cateogory/AddCategory';
import SubCategoryList from './Components/Cateogory/SubCategoryList';
import AddSubCategory from './Components/Cateogory/AddSubCategory';


const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});


export const MyContext = createContext();
function App() {
  const [isSideBarOpen, setIsSideBarOpen] = useState(true);
  const [isLogin, setIsLogin] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const[isOpenFullScreenPanel,setIsOpenFullScreenPanel ] = useState({
    open:false,
    model:''
  });

  const values = {
    isSideBarOpen,
    setIsSideBarOpen,
    isLogin,
    setIsLogin,
    isSignUp,
    setIsSignUp,
    isOpenFullScreenPanel,
    setIsOpenFullScreenPanel
  };

  const router = createBrowserRouter([
    {
      path: '/',
      element: (
        <section className='main'>
          <Header />
          <div className="contentMain flex transition-all duration-300">
            
            {/* Sidebar */}
            <div
              className={`sideWrapper transition-all duration-300 overflow-hidden ${
                isSideBarOpen ? "w-[18%]" : "w-0"
              }`}
            >
              {isSideBarOpen && <SideBar />}
            </div>

            {/* Content */}
            <div
              className={`contentRight py-4 px-5 transition-all duration-300 ${
                isSideBarOpen ? "w-[81%]" : "w-full"
              }`}
            >
              <Dashboard />
            </div>

          </div>
        </section>
      )
    },
    {
      path: '/login',
      element: (
        <Login />
      )
    },
    {
      path: '/signup',
      element: (
        <SIGNUP/>
      )
    },
    {
      path: '/products',
      element: (
        <section className='main'>
          <Header />
          <div className="contentMain flex transition-all duration-300">
            
            {/* Sidebar */}
            <div
              className={`sideWrapper transition-all duration-300 overflow-hidden ${
                isSideBarOpen ? "w-[18%]" : "w-0"
              }`}
            >
              {isSideBarOpen && <SideBar />}
            </div>

            {/* Content */}
            <div
              className={`contentRight py-4 px-5 transition-all duration-300 ${
                isSideBarOpen ? "w-[81%]" : "w-full"
              }`}
            >
              <Products/>
            </div>

          </div>
        </section>
      )
    },
    {
      path: '/homeSlider/list',
      element: (
        <section className='main'>
          <Header />
          <div className="contentMain flex transition-all duration-300">
            
            {/* Sidebar */}
            <div
              className={`sideWrapper transition-all duration-300 overflow-hidden ${
                isSideBarOpen ? "w-[18%]" : "w-0"
              }`}
            >
              {isSideBarOpen && <SideBar />}
            </div>

            {/* Content */}
            <div
              className={`contentRight py-4 px-5 transition-all duration-300 ${
                isSideBarOpen ? "w-[81%]" : "w-full"
              }`}
            >
              <HomeSliderBanner/>
            </div>

          </div>
        </section>
      )
    },
    {
      path: '/category/list',
      element: (
        <section className='main'>
          <Header />
          <div className="contentMain flex transition-all duration-300">
            
            {/* Sidebar */}
            <div
              className={`sideWrapper transition-all duration-300 overflow-hidden ${
                isSideBarOpen ? "w-[18%]" : "w-0"
              }`}
            >
              {isSideBarOpen && <SideBar />}
            </div>

            {/* Content */}
            <div
              className={`contentRight py-4 px-5 transition-all duration-300 ${
                isSideBarOpen ? "w-[81%]" : "w-full"
              }`}
            >
              <CategoryList/>
            </div>

          </div>
        </section>
      )
    },
    {
      path: '/subcategory/list',
      element: (
        <section className='main'>
          <Header />
          <div className="contentMain flex transition-all duration-300">
            
            {/* Sidebar */}
            <div
              className={`sideWrapper transition-all duration-300 overflow-hidden ${
                isSideBarOpen ? "w-[18%]" : "w-0"
              }`}
            >
              {isSideBarOpen && <SideBar />}
            </div>

            {/* Content */}
            <div
              className={`contentRight py-4 px-5 transition-all duration-300 ${
                isSideBarOpen ? "w-[81%]" : "w-full"
              }`}
            >
              <SubCategoryList/>
            </div>

          </div>
        </section>
      )
    },
    

  ]);

  
  

  return (
    <MyContext.Provider value={values}>
      <RouterProvider router={router} />
      <Dialog
        fullScreen
        open={isOpenFullScreenPanel.open}
        onClose={() => setIsOpenFullScreenPanel({
          open:false,
          model:'',

        })}
        slots={{
          transition: Transition,
        }}
      >
        <AppBar sx={{ position: 'relative' }}>
          <Toolbar>
            <IconButton
              edge="start"
              color="inherit"
              onClick={() => setIsOpenFullScreenPanel({
                open:false,
                model: "",
              })}
              aria-label="close"
            >
              <IoMdClose className='text-gray-800' />
            </IconButton>
            <Typography sx={{ ml: 2, flex: 1 }} variant="h6" component="div">
              <span className='text-gray-800'>{isOpenFullScreenPanel?.model}</span>
            </Typography>
            <Button autoFocus color="inherit"  onClick={() => setIsOpenFullScreenPanel({
              open:false,
              model: "",
            })}>
              <span className='text-gray-800'>save</span>
            </Button>
          </Toolbar>
        </AppBar>
        {
          isOpenFullScreenPanel?.model === "Add Product" && <AddProduct/>
        }
        {
          isOpenFullScreenPanel?.model === "Add Home Slide" && <AddHomeSlide/>
        }
        {
          isOpenFullScreenPanel?.model === "Add New Category" && <AddCategory/>
        }
        {
          isOpenFullScreenPanel?.model === "Add New Sub Category" && <AddSubCategory/>
        }
      </Dialog>
    </MyContext.Provider>
  );
}

export default App;
