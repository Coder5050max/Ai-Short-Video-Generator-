"use client"
import React from 'react'
import Image from 'next/image'
import { Button } from "@/components/ui/button";
import Authentication from './Authentication';
import { useAuthContext } from '../provider';
import Link from 'next/link';

function Header() {
  const {user} = useAuthContext();
  return (
    <div className='p-4 shadow-md flex items-center justify-between'>

    
    <div className='flex items-center gap-1'>
      <Image src={'/logo.svg'} alt='logo' width={50} height={50} />
      <h2 className='font-bold text-2xl text-orange-500'>Gen</h2>
       <h2 className='font-bold text-2xl text-blue-500'>Video</h2>
        <h2 className='font-bold text-2xl text-green-500'>Generator</h2>
     
     
    </div>
  
  <div>
   {!user?  <Authentication>
          <Button>Get Started</Button>
    </Authentication>
    : <div className='flex items-center gap-3'>
      <Link href={'/dashboard'}>
       <Button>Dashboard</Button>
       </Link>
     
       <Image className='rounded-full '  src={user?.photoURL} alt='userImage' width={40} height={40}/>
      </div>}
    
  </div>

    </div>
  )
}

export default Header
