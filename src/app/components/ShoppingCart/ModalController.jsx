'use client';

import Modalcontext from '@/app/context/ModalManager';
import { useContext } from 'react';
import Modal from './Modal';

function ModalController() {
    const { isModalOpen } = useContext(Modalcontext);

    return (
        <div>
            {isModalOpen && <Modal />}
        </div>
    );
}

export default ModalController;