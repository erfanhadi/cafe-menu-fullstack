"use client"
import CartContext from '@/app/context/ShoppingCart'
import React, { useContext } from 'react'

function ModalContent() {
    const {cart} = useContext(CartContext);
    return (
        <div className='flex-1 flex flex-col justify-start items-center pt-5 overflow-x-hidden overflow-y-auto gap-5 custom-scrollbar'>
            {cart.map((item ,index) => <div key={index}>{item.title}</div>)}
        </div>
    )
}

export default ModalContent