import Modalcontext from '@/app/context/ModalManager';
import React, { useContext } from 'react'
import { MdClose } from 'react-icons/md';

function CloseButton() {
    const {setIsModalOpen} = useContext(Modalcontext);
    const handleClose = () => {
        setIsModalOpen(false);
    };

    return (
        <button onClick={handleClose}>
            <MdClose className='size-10 text-red-500 cursor-pointer' />
        </button>
    )
}

export default CloseButton;