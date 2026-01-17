"use client"
import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { SidebarMenu, SidebarMenuButton } from '@/components/ui/sidebar';
import Link from 'next/link';
import { Gem } from 'lucide-react';
import { useAuthContext } from '@/app/provider';


import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarGroup,
  SidebarFooter,
  SidebarGroupContent,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { HomeIcon, LucideFileVideo, Search, Wallet } from 'lucide-react';
import { usePathname } from 'next/navigation';

const AppSidebar = () => {
    const path = usePathname();
    const {user} = useAuthContext();
    console.log(path);
    const MenuItems = [
        {
        title:'Home',
        url:'/dashboard',
        icon:HomeIcon
    },

     {
        title:'Create New Video',
        url:'/create-new-video',
        icon:LucideFileVideo
    },

     {
        title:'Explore',
        url:'/Explore',
        icon:Search
    },

     {
        title:'Billing',
        url:'/billing',
        icon:Wallet
    },
    
]
  return (
    <Sidebar>
        <SidebarHeader>
            <div>  
            <div className='flex items-center gap-3 font-bold text-2xl w-full justify-center mt-5'>
            <Image src={'/logo.svg'} alt='logo' width={40} height={40}/>
            <h2>Video Gen</h2>
           </div>
           <h2 className='text-lg text-gray-400 text-center mt-3'>AI Short Video Generator</h2>
           </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
            <SidebarGroupContent>
            <div className='mx-5 mt-8'>
                <Button className="w-full">
                    <Link href={'/create-new-video'}>
                    +Create New Video
                    </Link>
                </Button>
            </div>
            <SidebarMenu>
                {MenuItems.map((menu,index)=>(
                    <SidebarMenuItem className="mt-3" key={index}>
                        <SidebarMenuButton isActive={path == menu.url} className='p-5'>
                            <Link href={menu.url} className='flex items-center gap-4 p-3'>
                            <menu.icon/>
                            <span>{menu.title}</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                ))}
            </SidebarMenu>
            </SidebarGroupContent>
        </SidebarGroup >
      </SidebarContent>
      <SidebarFooter>
        <div className='p-5 border rounded-lg mb-6 bg-gray-900'>
            <div className='flex item-center justify-between'>
                <Gem className='text-gray-400' />
                <h2 className='text-gray-400'>
                   {user?.credits} credits left 
                </h2>
            </div>
            <Button className='w-full mt-3'>Buy More Credits </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
};

export default AppSidebar; // ✅ default export
