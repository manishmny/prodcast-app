import { cn } from '@/lib/utils';
import Link from 'next/link';
import React, { FC } from 'react'

interface HeaderProps {
    headerTitle?: string;
    titleClassNames?: string
}

const Header: FC<HeaderProps> = ({ headerTitle, titleClassNames }) => {
    return (
        <header className='flex items-center justify-between'>
            {headerTitle ? <h1 className={cn('text-18 font-bold text-white-1', {
                titleClassNames
            })}>{headerTitle}</h1> : <div />}
            <Link href={"/discover"} className='text-16 font-semibold text-orange-1'>See all</Link>
        </header>
    )
}

export default Header;