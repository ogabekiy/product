import Image from 'next/image'
import React from 'react'

export default function Hero() {
  return (
    <div className='bg-[#DDECF7]'>
        <div className='max-w-[1200px] bg-["./bgs/herobg.png"]'>
            <div>

                <div className='flex'>
                    <Image src={'./items/apple-icon.svg'}  alt='apple icon'/>
                    <p>MacBook Air</p>
                </div>
                <div>SAVE UP TO R2500
                </div>
                <button className='p-4 bg-black rounded-xl'>Shop now</button>
                <span>Applicable to M4 chip</span>
            </div>
            <div>
                <Image src={'//MacBookAir.png'} alt='air m4' />
            </div>
        </div>
    </div>
  )
}
