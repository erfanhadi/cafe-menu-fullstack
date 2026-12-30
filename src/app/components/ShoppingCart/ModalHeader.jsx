'use client'
import { BiSolidZap } from 'react-icons/bi'
import { FaHistory, FaShoppingCart } from 'react-icons/fa'
import { RiFileList3Line } from 'react-icons/ri'
import CloseButton from './CloseButton'
import { useContext } from 'react'
import Modalcontext from '../../context/ModalManager'
import clsx from 'clsx'

function ModalHeader() {
    const { tab, tabs, setTab } = useContext(Modalcontext);

    const handleTabClick = (selectedTab) => {
        if (selectedTab !== tab) {
            setTab(selectedTab);
        }
    };

    return (
        <div className='z-105 w-full h-[12%] border-b-3 flex items-center justify-between px-4 border-coffee-latte shadow-lg shadow-coffee-latte'>
            <div className='w-[90%] h-full flex gap-2 items-center ps-1'>
                <div className='flex items-center h-5/10'>
                    <button onClick={() => handleTabClick(tabs.SHOPPING_CART)}
                    className={clsx(
                        tab === tabs.SHOPPING_CART && 'bg-coffee-caramel text-coffee-cream hover:bg-coffee-caramel',
                        'text-sm transition-all duration-300 text-[#d8b995] hover:bg-[#d5a46b]/10 hover:text-[#f5d5a8] shrink-0 flex items-center gap-1 px-2 h-full rounded-full border border-coffee-latte cursor-pointer')}>
                        <FaShoppingCart className='text-lg' /><span>سبد خرید</span>
                    </button>
                </div>
                <div className='flex items-center h-5/10'>
                    <button onClick={() => handleTabClick(tabs.QUICK_ORDER)}
                    className={clsx(
                        tab === tabs.QUICK_ORDER && 'bg-coffee-caramel text-coffee-cream hover:bg-coffee-caramel',
                        'text-sm transition-all duration-300 text-[#d8b995] hover:bg-[#d5a46b]/10 hover:text-[#f5d5a8] shrink-0 flex items-center gap-1 px-2 h-full rounded-full border border-coffee-latte cursor-pointer')}>
                        <BiSolidZap className='text-lg' /><span>سفارش سریع</span>
                    </button>
                </div>
                <div className='flex items-center h-5/10'>
                    <button onClick={() => handleTabClick(tabs.ACTIVE_ORDERS)}
                    className={clsx(
                        tab === tabs.ACTIVE_ORDERS && 'bg-coffee-caramel text-coffee-cream hover:bg-coffee-caramel',
                        'text-sm transition-all duration-300  text-[#d8b995] hover:bg-[#d5a46b]/10 hover:text-[#f5d5a8] shrink-0 flex items-center gap-1 px-2 h-full rounded-full border border-coffee-latte cursor-pointer')}>
                        <RiFileList3Line className='text-lg' /><span>سفارش های فعال</span>
                    </button>
                </div>
                <div className='flex items-center h-5/10'>
                    <button onClick={() => handleTabClick(tabs.ORDERS_HISTORY)}
                    className={clsx(
                        tab === tabs.ORDERS_HISTORY && 'bg-coffee-caramel text-coffee-cream hover:bg-coffee-caramel',
                        'text-sm transition-all duration-300 text-[#d8b995] hover:bg-[#d5a46b]/10 hover:text-[#f5d5a8] shrink-0 flex items-center gap-1 px-2 h-full rounded-full border border-coffee-latte cursor-pointer')}>
                        <FaHistory className='text-lg' /><span>تاریخچه سفارشات</span>
                    </button>
                </div>
            </div>
            <CloseButton />
        </div>
    )
}

export default ModalHeader