import React from 'react'
import { TbTrash } from 'react-icons/tb'

function CartItem({title ,price }) {
    const totalPrice = 9000000;
    return (
        
        <div className='bg-radial-[at_0%_0%] shrink-0 from-coffee-latte/50 to-coffee-mocha to-40% border border-[#634832] w-97.5 h-37.5 rounded-2xl overflow-hidden flex relative'>
            <img src="@/../images/items.webp" className="h-full object-cover w-[60%] mask-product-img absolute zoom-110" alt="" />
            <div className='w-[70%] mr-auto  px-3 pt-5 z-120 flex flex-col'>
                <div className='w-full h-1/2 flex justify-between'>
                    <div className='w-[70%]'>
                        <p className='line-clamp-1 text-coffee-cream'>{title}</p>
                        <p className='mt-2 text-sm text-coffee-cream/60'>قیمت واحد: {price.toLocaleString("fa-IR")} تومان</p>
                    </div>
                    <button className='size-10 flex justify-center items-center rounded-full border border-red-500'><TbTrash className='text-3xl text-red-500' /></button>
                </div>
                <div className='mr-4 flex flex-1  justify-between items-center'>
                    <div className='w-[50%] h-full flex items-center justify-end '>
                        <p className='text-amber-400'>{totalPrice.toLocaleString("fa")} تومان</p>
                    </div>
                    <div className='h-[50%] w-[40%] rounded-2xl border border-[#634832] flex items-center justify-evenly pt-1'>
                        <span className='text-lg'>+</span>
                        <span className='text-lg'>1</span>
                        <span className='text-xl'>-</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CartItem