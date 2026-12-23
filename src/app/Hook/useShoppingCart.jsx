"use client"
import { useContext } from 'react'
import CartContext from '../context/ShoppingCart';

function useShoppingCart(products) {
    const {cart ,setCart} = useContext(CartContext)
    const addToCart = (id) => {
        const mainProduct = Array.isArray(products)
            ? products.find((product) => product._id === id)
            : products?._id === id
                ? products
                : null;

        if (mainProduct) {
            setCart([...cart , mainProduct]);
        }
    };
    return{addToCart};
}

export default useShoppingCart