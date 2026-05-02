import React from 'react'
import HeroText from './HeroText'
import Arrow from './arrow'


const Page1Left = () => {
  return (
    <div className='text-black flex-wrap w-1/3 h-full flex p-4 flex-col justify-between '>
        
        <HeroText />
        <Arrow />

    </div>
  )
}

export default Page1Left