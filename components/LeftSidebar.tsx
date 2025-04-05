"use client";

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { sidebarLinks } from '../constants'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Button } from './ui/button';
import { signOut, useSession } from "next-auth/react";
import { useAudio } from '@/providers/AudioProvider';

const LeftSidebar = () => {

    const pathname = usePathname();

    const { status } = useSession();

    const { audio } = useAudio()

    return (
        <section className={cn("left_sidebar h-[calc(100vh-5px)]", {
            'h-[calc(100vh-140px)]': audio?.audioUrl
        })}>            <nav className='flex flex-col gap-6'>
                <Link href='/' className='flex cursor-pointer items-center gap-1 pb-10 max-lg:justify-center'>
                    <Image src="/icons/logo.svg" alt="logo" width={23} height={27} />
                    <h1 className='text-24 font-extrabold text-white max-lg:hidden'>Podcastoe</h1>
                </Link>
                {sidebarLinks.map(({ route, label, imgURL }) => {
                    const isActive = pathname === route || pathname.startsWith(`${route}/`);
                    return (
                        <Link href={route} key={label} className={cn('flex gap-3 items-center py-4 max-lg:px-4 justify-center lg:justify-start', {
                            'bg-nav-focus border-r-4 border-orange-1': isActive
                        })}>
                            <Image src={imgURL} alt={label} width={24} height={24} />
                            <p>{label}</p>
                        </Link>
                    )
                })}
            </nav>
            {status === "unauthenticated" ?
                <div className='flex-center w-full pb-14 max-lg:px-4 lg:pr-8'>
                    <Button asChild className='text-16 w-full bg-orange-1'><Link href={'/sign-in'}>Sign In</Link></Button>
                </div> : status === "authenticated" ?
                    <div className='flex-center w-full pb-14 max-lg:px-4 lg:pr-8'>
                        <Button onClick={() => signOut({ callbackUrl: "/" })} className='text-16 w-full bg-orange-1'>Log Out</Button>
                    </div> : null}
        </section>
    )
}

export default LeftSidebar
