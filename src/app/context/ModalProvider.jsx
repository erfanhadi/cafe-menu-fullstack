"use client"

import { useState } from 'react'
import Modalcontext from './ModalManager';

function ModalProvider({ children }) {
    const [isModalOpen ,setIsModalOpen] = useState(false);
    const tabs = {SHOPPING_CART: "shoppingCart", QUICK_ORDER: "quickOrder", ACTIVE_ORDERS: "activeOrders", ORDERS_HISTORY: "ordersHistory"};
    const [tab ,setTab] = useState(tabs.SHOPPING_CART);


    return (
        <Modalcontext.Provider value={{isModalOpen , setIsModalOpen ,tab ,tabs ,setTab}}>
            {children}
        </Modalcontext.Provider>
    )
}

export default ModalProvider