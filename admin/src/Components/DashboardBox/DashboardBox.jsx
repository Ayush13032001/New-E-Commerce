import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import {AiTwotoneGift, AiTwotonePieChart} from 'react-icons/ai'
import {BsBank} from 'react-icons/bs'




import { Navigation } from 'swiper/modules';
import { IoStatsChartSharp } from 'react-icons/io5';
import { RiProductHuntLine } from 'react-icons/ri';

const DashboardBox = () => {
  return (
    <>
    <Swiper
        slidesPerView={4}
        spaceBetween={10}
        navigation={true}
        modules={[Navigation]}
        className="dashboardBoxesSlider"
      >
        <SwiperSlide>
            <div className="box p-5 cursor-pointer hover:bg-[#f1f1f1] rounded-md border border-[rgba(0,0,0,0.1)] flex items-center gap-4">
                <AiTwotoneGift className='text-[40px] text-[#3872fa] '/>
                <div className="info w-[70%]">
                    <h3 className=''>New Orders</h3>
                    <b>1,300</b>
                </div>
                <IoStatsChartSharp className='text-[50px] text-[#3872fa]'/>
            </div>
        </SwiperSlide>
        <SwiperSlide>
            <div className="box p-5 cursor-pointer hover:bg-[#f1f1f1] rounded-md border border-[rgba(0,0,0,0.1)] flex items-center gap-4">
                <AiTwotonePieChart className='text-[40px] text-[#10b981]'/>
                <div className="info w-[70%]">
                    <h3>Sales</h3>
                    <b>1,300</b>
                </div>
                <IoStatsChartSharp className='text-[50px] text-[#10b981]'/>
            </div>
        </SwiperSlide>
        <SwiperSlide>
            <div className="box p-5 cursor-pointer hover:bg-[#f1f1f1] rounded-md border border-[rgba(0,0,0,0.1)] flex items-center gap-4">
                <BsBank className='text-[50px] text-[#7928ca]'/>
                <div className="info w-[70%]">
                    <h3>Revenues</h3>
                    <b>1,300</b>
                </div>
                <IoStatsChartSharp className='text-[50px] text-[#7928ca]'/>
            </div>
        </SwiperSlide>
        <SwiperSlide>
            <div className="box p-5 cursor-pointer hover:bg-[#f1f1f1] rounded-md border border-[rgba(0,0,0,0.1)] flex items-center gap-4">
                <RiProductHuntLine className='text-[50px] text-[#f7fd3c] '/>
                <div className="info w-[70%]">
                    <h3>Total Product</h3>
                    <b>1,300</b>
                </div>
                <IoStatsChartSharp className='text-[50px] text-[#f7fd3c]'/>
            </div>
        </SwiperSlide>
        

      </Swiper>

    </>
  )
}

export default DashboardBox