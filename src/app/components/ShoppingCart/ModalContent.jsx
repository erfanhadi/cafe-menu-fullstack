"use client"
import CartContext from '@/app/context/ShoppingCart'
import React, { useContext } from 'react'
import CartItem from './CartItem';

function ModalContent() {
    const {cart} = useContext(CartContext);
    return (
        <div className='flex-1 flex flex-col justify-start items-center pt-5 overflow-x-hidden overflow-y-auto gap-5 custom-scrollbar'>
            {cart.map((item ,index) => <CartItem key={index} {...item}></CartItem>)}
        </div>
    )
}

export default ModalContent