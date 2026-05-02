import React from 'react'
// bg-[url(https://static.vecteezy.com/vite/assets/photo-masthead-375-BoK_p8LG.webp)]
const Card = (props) => {
  return (
    <div className='text-black h-full w-80 relative rounded-3xl overflow-hidden'>
    <img className='h-full w-full object-cover' src="https://static.vecteezy.com/vite/assets/photo-masthead-375-BoK_p8LG.webp" alt="" />
    <div className='absolute flex inset-0 p-4 flex-col justify-between'>
      <span className='w-8 h-8 rounded-full bg-white flex justify-center items-center'>{props.id+1}</span>
      <div className='text-white flex flex-col gap-y-4'>
        <p className='max-w-50 text-lg'>{props.intro}</p>
        <button className='bg-green-200 text-black px-4 py-2 rounded-full w-fit'>{props.tag}</button>
      </div>
    </div>
      
    </div>
  )
};

export default Card