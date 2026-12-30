"use client"
import CartContext from '@/app/context/ShoppingCart'
import React, { useContext } from 'react'
import CartItem from './CartItem';
import Modalcontext from '@/app/context/ModalManager';

function ModalContent() {
    const {tab ,tabs} = useContext(Modalcontext);
    const {cart , changeQuantity} = useContext(CartContext);
    return (
        <div className='flex-1 flex flex-col justify-start items-center pt-5 overflow-x-hidden overflow-y-auto gap-5 custom-scrollbar'>
            {tab === tabs.SHOPPING_CART && (
                cart.length === 0 ? (
                    <div className='flex flex-col justify-center items-center gap-2'>
                        <p className='text-lg text-coffee-latte'>
                            سبد خرید شما خالی است.
                        </p>
                    </div>
                ) : (
                    cart.map((item, index) => (
                        <CartItem key={index} {...item} onQuantityChange={changeQuantity} />
                    ))
                )
            )}
            {tab === tabs.QUICK_ORDER && (
                <div className='flex flex-col justify-center items-center gap-2'>
                    <p className='text-lg text-coffee-latte'>
                        سفارش سریع
                    </p>
                </div>
            )}
            {tab === tabs.ACTIVE_ORDERS && (
                <div className='flex flex-col justify-center items-center gap-2'>
                    <p className='text-lg text-coffee-latte'>
                        سفارش های فعال
                    </p>
                </div>
            )}
            {tab === tabs.ORDERS_HISTORY && (
                <div className='flex flex-col justify-center items-center gap-2'>
                    <p className='text-lg text-coffee-latte'>
                        تاریخچه سفارشات
                    </p>
                </div>
            )}
        </div>
    )
}

export default ModalContent