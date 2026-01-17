"use client"
import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { api } from '@/convex/_generated/api'
import { useAuthContext } from '@/app/provider'
import { useConvex } from 'convex/react'
import moment from 'moment'
import { RefreshCcw } from 'lucide-react'
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';

function VideoList() {
    const [videoList,setVideoList] = useState([]);
    const [openSheetIndex, setOpenSheetIndex] = useState(null);
    const convex = useConvex();
    const { user } = useAuthContext();
    useEffect(() => {
  if (user?._id) {
    GetUserVideoList();
  }
}, [user]);

    const GetUserVideoList = async() => {
        if (!user?._id) return;
        try {
            const result = await convex.query(api.videoData.GetUserVideos, {
                uid: user._id
            });
            setVideoList(Array.isArray(result) ? result : []);
            console.log(result);
        } catch (e) {
            setVideoList([]);
            // Handle error or pending video status here if needed
        }
    };

    const GetPendingVideoStatus = (pendingVideo) => {
        const intervalId = setInterval(async () => {
            // Polling logic for pending video status can be added here
            const result = await convex.query(api.videoData.GetVideoById, {
              videoId: pendingVideo._id
            })
            if( result?.status === 'completed') {
                clearInterval(intervalId);
                console.log('Video completed:', result);
                GetUserVideoList(); // Refresh the video list after completion
            }
            console.log('Pending video status:', result);
        }, 5000);
    };

  return (
    <div>
      {videoList?.length == 0 ?
      <div className='flex flex-col items-center justify-center mt-28 gap-5 p-5 border border-dashed rounded-xl py-16'>
        <Image src={'/logo.svg'} alt='logo' width={60} height={60}/>
        <h2 className='text-gray-400 text-lg'>You Dont have any video Created.Create New One</h2>
        <Link href={'/create-new-video'}>
        <Button>+ Create New Video</Button>
        </Link>
        </div>
        :
        <div className='grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mt-10'>
          {videoList.map((video, index) => {
            let images = [];
            try {
              images = Array.isArray(video.images)
                ? video.images
                : JSON.parse(video.images);
            } catch {
              images = [];
            }
            const firstImage = images[0] && typeof images[0] === 'string' && (images[0].startsWith('/') || images[0].startsWith('http'))
              ? images[0]
              : '/logo.svg';
            return (
              <div key={video._id || index}>
                <Link href={'/play-video/' + video?._id}>
                  <div className='relative'>
                    {video?.status == 'completed' ? (
                      <Image src={firstImage} alt={video?.title} width={500} height={500} className='w-full object-cover rounded-xl aspect-[2/3]' />
                    ) : (
                      <div className='aspect-[2/3] p-5 w-full rounded-xl bg-slate-900 flex items-center justify-center gap-2'>
                        <RefreshCcw className='animate-spin' />
                        <h2>Generating...</h2>
                      </div>
                    )}
                    <div className='absolute bottom-3 px-5 w-full'>
                      <h2>
                        {video?.title || 'Untitled Video'}
                      </h2>
                      <h2 className='text-sm'>
                        {moment(video?._creationTime).fromNow()}
                      </h2>
                    </div>
                  </div>
                </Link>
                {video?.status == 'completed' && images.length > 0 && (
                  <Sheet open={openSheetIndex === index} onOpenChange={open => setOpenSheetIndex(open ? index : null)}>
                    <SheetTrigger asChild>
                      <Button className='mt-2 w-full' variant='outline'>View AI Images</Button>
                    </SheetTrigger>
                    <SheetContent side='right'>
                      <SheetHeader>
                        <SheetTitle>AI Images for "{video?.title || 'Untitled Video'}"</SheetTitle>
                      </SheetHeader>
                      <div className='grid grid-cols-2 gap-4 mt-4'>
                        {images.map((img, i) => (
                          <Image key={i} src={img} alt={`AI Image ${i + 1}`} width={200} height={200} className='rounded-lg object-cover w-full h-40' />
                        ))}
                      </div>
                    </SheetContent>
                  </Sheet>
                )}
              </div>
            );
          })}

          
          </div>
        }
    </div>
  )
}

export default VideoList
