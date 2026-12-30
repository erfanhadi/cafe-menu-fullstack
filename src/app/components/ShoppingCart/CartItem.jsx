import clsx from 'clsx';
import React from 'react'
import { FaMinus, FaPlus } from 'react-icons/fa';
import { TbTrash } from 'react-icons/tb'

function CartItem({ title, price, quantity, _id, onQuantityChange }) {
    const totalPrice = price * quantity;
    return (

        <div className='bg-radial-[at_0%_0%] shrink-0 from-coffee-latte/50 to-coffee-mocha to-40% border border-[#634832] w-97.5 h-37.5 rounded-2xl overflow-hidden flex relative'>
            <img src="@/../images/items.webp" className="h-full object-cover w-[60%] mask-product-img absolute zoom-110" alt="" />
            <div className='w-[70%] mr-auto  px-3 pt-5 z-120 flex flex-col'>
                <div className='w-full h-1/2 flex justify-between'>
                    <div className='w-[70%]'>
                        <p className='line-clamp-1 text-coffee-cream'>{title}</p>
                        <p className='mt-2 text-sm text-coffee-cream/60'>قیمت واحد: {price.toLocaleString("fa-IR")} تومان</p>
                    </div>
                    <button className='size-10 flex justify-center items-center rounded-full border border-red-500 cursor-pointer'><TbTrash className='text-3xl text-red-500'/></button>
                </div>
                <div className='mr-4 flex flex-1  justify-between items-center'>
                    <div className='w-[50%] h-full flex items-center justify-end '>
                        {quantity > 1 && <p className='text-amber-400'>{totalPrice.toLocaleString("fa")} تومان</p>}
                    </div>
                    <div className="h-[50%] w-[40%] rounded-2xl border border-[#634832] grid grid-cols-3 overflow-hidden">
                        <button
                            className="flex items-center justify-center cursor-pointer h-full"
                            onClick={() => onQuantityChange(_id, 1)}
                        >
                            <FaPlus className="text-md text-green-500" />
                        </button>

                        <span className="flex items-center justify-center leading-none text-lg pt-1">
                            {quantity}
                        </span>

                        <button
                            className={clsx(
                                "flex items-center justify-center",
                                quantity <= 1 ? "cursor-not-allowed" : "cursor-pointer"
                            )}
                            onClick={() => onQuantityChange(_id, -1)}
                        >
                            <FaMinus className={clsx("text-md", quantity <= 1 ? "text-gray-500/20" : "text-red-500")} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CartItem