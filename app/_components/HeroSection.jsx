import React from 'react'
import { Button } from "@/components/ui/button";
import Authentication from './authentication';

function HeroSection() {
  return (
    <div className='p-10 flex flex-col items-center justify-center mt-24 md:px-20 lg:px-36 xl:px-48'>
      <h2 className='font-bold text-6xl text-center'>AI Youtube Short Video Generator</h2>
      <p className='mt-4 text-2xl text-center text-gray-500'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quidem, quo. Aliquam adipisci nesciunt cum tenetur vero. Aspernatur in iusto, nulla sint esse natus!</p>
      <div>
        <Authentication>
          <Button size='lg'  className='mt-5 '>Get Started</Button>
        </Authentication>
        
      </div>
    </div>
  )
}

export default HeroSection
