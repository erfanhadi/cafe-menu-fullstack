import React from 'react'

function RotatingMenu() {
    return (
        <div className='rotate-menu absolute bottom-0 right-0 translate-y-1/2 translate-x-1/2 size-300 rounded-full bg-linear-to-tl from-coffee-dark from-40%
        to-coffee-latte drop-shadow-xl drop-shadow-coffee-latte'>
            <div className='w-full h-full relative'>
                <img className='absolute top-0 left-0 size-80 object-cover' src="/images/lotus-caramel.webp" alt="" />
                <img className='absolute bottom-0 left-0 size-100 -rotate-90 object-cover' src="/images/noir-chocolate.webp" alt="" />
                <img className='absolute bottom-0 right-0 size-100 -rotate-180 object-cover' src="/images/rose-berry.webp" alt="" />
                <img className='absolute top-0 right-0 w-70 h-auto -rotate-270 object-cover' src="/images/pistachio-green.webp" alt="" />
            </div>
        </div>
    )
}

export default RotatingMenu