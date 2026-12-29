import Modalcontext from '@/app/context/ModalManager';
import CartContext from '@/app/context/ShoppingCart';
import React, { useContext } from 'react'

function ModalFooter() {
    const { tab, tabs } = useContext(Modalcontext);
    const {cart} = useContext(CartContext);
    const totalPrice = cart.reduce(
    (total, item) => total + (item.price * (item.quantity ?? 1)),
    0
);
    
    
    return (
        <div className='z-105 w-full h-[12%] border-t-3 flex items-center justify-center px-4 border-coffee-latte shadow-[0_-8px_15px_#bc9e83]'>
            {tab === tabs.SHOPPING_CART && (
                <div className='flex justify-center items-center w-full px-4'>
                    <div className='flex justify-between items-center w-full'>
                        <button className='bg-coffee-caramel text-coffee-cream hover:bg-coffee-caramel text-sm transition-all duration-300 shrink-0 flex items-center gap-1 px-5 py-2 h-full rounded-lg border border-coffee-latte cursor-pointer'>
                            <span className='text-xl'>ثبت سفارش</span>
                        </button>
                        <span className='text-lg text-coffee-latte'>
                            مبلغ قابل پرداخت : {totalPrice.toLocaleString("fa-IR")} تومان
                        </span>
                    </div>
                </div>
            )}

            {tab === tabs.QUICK_ORDER && (
                <div className='flex justify-center items-center w-full px-4'>
                    <div className='flex justify-center items-center w-full'>
                        <button className='bg-coffee-caramel text-coffee-cream hover:bg-coffee-caramel text-sm transition-all duration-300 shrink-0 flex items-center gap-1 px-5 py-2 h-full rounded-lg border border-coffee-latte cursor-pointer'>
                            <span className='text-xl'>ثبت سفارش</span>
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}

export default ModalFooter