import Image from 'next/image'
import React from 'react'
import { options } from './VideoStyle'

const captionOptions = [
  {
    name: 'Youtuber',
    style: 'text-yellow-400 text-3xl font-extrabold uppercase'
  },
  {
    name: 'Superme',
    style: 'text-white text-3xl font-bold italic drop-shadow-lg'
  },
  {
    name: 'Neon',
    style: 'text-green-500 text-3xl font-extrabold uppercase'
  },
  {
    name: 'Glitch',
    style: 'text-pink-500 text-3xl font-extrabold uppercase'
  },
  {
    name: 'Fire',
    style: 'text-red-500 text-3xl font-extrabold uppercase'
  }
];

function Preview({formData}) {
    const selectVideoStyle = formData&&options.find((item=>item?.name==formData?.videoStyle))
    const selectedCaptionStyle = formData?.captionStyle && captionOptions.find((item=>item?.name==formData?.captionStyle))
  return (
    <>
    <div>
          <Image src={selectVideoStyle?.image} alt={selectVideoStyle?.name} width={1000} height={300} className='w-full h-[70vh] object-cover rounded-xl ' />
      </div>
      <h2 className={`text-center mt-2 ${selectedCaptionStyle?.style}`}>
              {formData?.captionStyle}
          </h2>
   </>
  )
}

export default Preview
