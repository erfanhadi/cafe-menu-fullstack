"use client"
import { useEffect, useState } from 'react'

function useShoppingCart(products) {
    const [cart , setCart] = useState([]);
    const addToCart = (id) => {
        const mainProduct = products.find((product)=> product._id === id);

        if (mainProduct) {
            setCart([...cart , mainProduct]);
        }
    };
    return{cart , setCart , addToCart};
}

export default useShoppingCart