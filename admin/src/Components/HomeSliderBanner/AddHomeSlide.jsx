import React, { useState } from 'react'
import UploadBox from '../UploadBox/UploadBox'
import Button from '@mui/material/Button';
import { FaCloudUploadAlt } from 'react-icons/fa';

const AddHomeSlide = () => {
    const [images, setImages] = useState([]);
    
  return (
     <section className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-5xl mx-auto bg-white rounded-xl border shadow-sm p-6">

        <form  className="space-y-5">
            <div className="border-t pt-6">
            <h3 className="font-semibold text-lg text-gray-800 mb-4">
              Media & Images
            </h3>
            <UploadBox images={images} setImages={setImages} />
          </div>
          <div className="w-[250px]">
            <Button type='button' className='btn-blue btn-lg w-full flex gap-2'>
                <FaCloudUploadAlt className='text-[25px] text-white'/>
                Publish And View
            </Button>
          </div>

        </form>
        </div>
        </section>
  )
}

export default AddHomeSlide