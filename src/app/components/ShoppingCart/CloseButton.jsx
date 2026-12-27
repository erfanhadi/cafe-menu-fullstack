import Modalcontext from '@/app/context/ModalManager';
import React, { useContext } from 'react'
import { IoMdCloseCircleOutline } from 'react-icons/io';

function CloseButton() {
    const {setIsModalOpen} = useContext(Modalcontext);
    const handleClose = () => {
        setIsModalOpen(false);
    };

    return (
        <button onClick={handleClose}>
            <IoMdCloseCircleOutline className='size-10 text-red-500 cursor-pointer' />
        </button>
    )
}

export default CloseButton;