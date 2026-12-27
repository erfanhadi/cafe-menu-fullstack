"use client"

import { useState } from 'react'
import Modalcontext from './ModalManager';

function ModalProvider({ children }) {
    const [isModalOpen ,setIsModalOpen] = useState(false);
    const [tab ,setTab] = useState("shoppingCart");


    return (
        <Modalcontext.Provider value={{isModalOpen , setIsModalOpen ,tab ,setTab}}>
            {children}
        </Modalcontext.Provider>
    )
}

export default ModalProvider