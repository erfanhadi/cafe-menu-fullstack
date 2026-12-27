'use client'
import { useState } from 'react'
import { BiSolidZap } from 'react-icons/bi'
import { FaHistory, FaShoppingCart } from 'react-icons/fa'
import { IoMdCloseCircleOutline } from 'react-icons/io'
import { RiFileList3Line } from 'react-icons/ri'

function ModalHeader() {
    return (
        <div className='z-105 w-full h-[12%] border-b-3 flex items-center justify-between px-4 border-coffee-latte shadow-lg shadow-coffee-latte'>
            <div className='w-[90%] h-full flex gap-2 items-center ps-1'>
                <div className='flex items-center h-5/10'>
                    <button className='text-sm transition-all duration-300 text-[#d8b995] hover:bg-[#d5a46b]/10 hover:text-[#f5d5a8] shrink-0 flex items-center gap-1 px-2 h-full rounded-full border border-coffee-latte cursor-pointer'>
                        <FaShoppingCart className='text-lg' /><span>سبد خرید</span>
                    </button>
                </div>
                <div className='flex items-center h-5/10'>
                    <button className='text-sm transition-all duration-300 text-[#d8b995] hover:bg-[#d5a46b]/10 hover:text-[#f5d5a8] shrink-0 flex items-center gap-1 px-2 h-full rounded-full border border-coffee-latte cursor-pointer'>
                        <BiSolidZap className='text-lg' /><span>سفارش سریع</span>
                    </button>
                </div>
                <div className='flex items-center h-5/10'>
                    <button className='text-sm transition-all duration-300  text-[#d8b995] hover:bg-[#d5a46b]/10 hover:text-[#f5d5a8] shrink-0 flex items-center gap-1 px-2 h-full rounded-full border border-coffee-latte cursor-pointer'>
                        <RiFileList3Line className='text-lg' /><span>سفارش های فعال</span>
                    </button>
                </div>
                <div className='flex items-center h-5/10'>
                    <button className='text-sm transition-all duration-300 text-[#d8b995] hover:bg-[#d5a46b]/10 hover:text-[#f5d5a8] shrink-0 flex items-center gap-1 px-2 h-full rounded-full border border-coffee-latte cursor-pointer'>
                        <FaHistory className='text-lg' /><span>تاریخچه سفارشات</span>
                    </button>
                </div>
            </div>
            <button><IoMdCloseCircleOutline className='size-10 text-red-500 cursor-pointer' /></button>
        </div>
    )
}

export default ModalHeader