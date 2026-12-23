"use client"
import React, { useState } from 'react'
import CartContext from './ShoppingCart'

function CartProvider({children}) {
    const [cart , setCart] = useState([]);

    return (
        <CartContext.Provider value={{cart , setCart}}>
            {children}
        </CartContext.Provider>
    )
}

export default CartProvider