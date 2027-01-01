import React from 'react'
import HeroDecoration from './HeroDecoration'
import { FaArrowRight } from 'react-icons/fa'
import Link from 'next/link'
import RotatingMenu from './RotatingMenu'

function HeroSection() {
    return (
        <section className='w-full h-screen relative flex justify-end overflow-hidden bg-linear-to-b from-coffee-cream to-coffee-dark'>
            <div className='h-full w-[80%] relative flex flex-col items-end p-4 z-40'>
                <HeroDecoration/>
                <div className=' relative z-50'>
                    <img src="@/../images/cafe-logo.svg" alt="" className='w-30' />
                </div>
                <div dir='ltr' className='w-1/2 flex-1 my-40 p-10 relative flex flex-col items-start z-50'>
                    <h1 className='text-6xl text-coffee-dark font-bold'>Good Coffee</h1>
                    <div className='flex gap-2'>
                        <h1 className='text-7xl text-coffee-caramel font-bold'>Better</h1>
                    <h1 className='text-7xl text-coffee-dark font-bold'>mood</h1>
                    </div>
                    <p className='text-lg text-zinc-300/60 ps-3 mt-2'>fresh coffee, delicious snacks</p>
                    <div className='w-full mt-10 ps-10'>
                        <Link href="#menu" className='flex items-center justify-center gap-2 w-45 py-3  text-coffee-cream text-lg bg-coffee-caramel transition-all duration-200 cursor-pointer
                        hover:gap-3 hover:bg-coffee-caramel/80 rounded-full shadow-lg shadow-black'>Explore Menu <FaArrowRight /></Link>
                    </div>
                </div>
                </div>
            <RotatingMenu/>
        </section>
    )
}

export default HeroSection