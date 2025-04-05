"use client";

import React from 'react'
import { useSession } from 'next-auth/react'
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import Link from 'next/link';
import Image from 'next/image';
import Carousel from './Carousel';
import Header from './Header';
import { cn } from '@/lib/utils';
import { useAudio } from '@/providers/AudioProvider';

const RightSidebar = () => {

  const { data: session, status } = useSession();
  
  const { audio } = useAudio();

  return (
    <section className={cn('right_sidebar h-[calc(100vh-5px)]', {
      'h-[calc(100vh-140px)]': audio?.audioUrl
    })}>
      {status === "authenticated" &&
        <Link href={`/profil/${session?.user?.id}`} className='flex gap-3 pb-12'>
          <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <div className='flex w-full items-center justify-between'>
            <h1 className='text-16 font-semibold text-white-1'>{session?.user.email}</h1>
            <Image src={"/icons/right-arrow.svg"} alt='arrow' width={24} height={24} />
          </div>
        </Link>}
      <section className='flex flex-col gap-4'>
        <Header headerTitle="Fans like you" titleClassNames='' />
        <Carousel fansLikeDetail={""} />
      </section>
      <section className='flex flex-col gap-8 pt-12'>
        <Header headerTitle='Top Podcastrs' />
        <div className='flex flex-col gap-6'>

          {/* {topPodcasters?.slice(0, 3).map((podcaster) => (
            <div key={podcaster._id} className="flex cursor-pointer justify-between" onClick={() => router.push(`/profile/${podcaster.clerkId}`)}>
              <figure className="flex items-center gap-2">
                <Image
                  src={podcaster.imageUrl}
                  alt={podcaster.name}
                  width={44}
                  height={44}
                  className="aspect-square rounded-lg"
                />
                <h2 className="text-14 font-semibold text-white-1">{podcaster.name}</h2>
              </figure>
              <div className="flex items-center">
                <p className="text-12 font-normal text-white-1">{podcaster.totalPodcasts} podcasts</p>
              </div>
            </div>
          ))} */}
        </div>
      </section>
    </section>
  )
}

export default RightSidebar
