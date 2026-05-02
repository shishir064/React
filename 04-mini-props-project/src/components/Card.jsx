import React from 'react'
import {Bookmark} from 'lucide-react'

const Card = (props) => {
  return (
    <div className='child flex flex-col justify-between w-80 mx-10 rounded-4xl p-6 h-100 border bg-[#EBE9E9]'>
        <div>

        <div className='Top flex  justify-between items-center'>
            <div className='border border-[#EBE9E9] rounded-full w-20 h-20 flex items-center justify-center'>
            <img src={props.brandLogo} alt="" className='w-14 h-14 rounded-full' />
            </div>
            <button className='px-4 py-1 flex justify-center items-center gap-1 font-medium bg-white text-sm text-[#6a6a6a] border-2 border-[#c1c1c1] rounded'>Save <Bookmark size={16} /></button>
        </div>
        <div className='main '>
            <h2 className='text-2xl'>{props.companyName} <span className='text-sm text-[#6a6a6a]'>{props.datePosted}</span></h2>
            
            <h1 className='text-2xl font-medium pb-1.5'>{props.post}</h1>
            <div className='flex gap-1'>
            <span className='px-3 py-1 bg-[#e8e8e8] rounded-lg font-medium'>{props.tag1}</span>
            <span className='px-3 py-1  bg-[#e8e8e8] rounded-lg font-medium'>{props.tag2}</span>
            </div>
        </div>
        </div>
        <div className='footer flex justify-between items-center border-t-2 pt-4'>
        
            <div className=''>
            <p className='text-3xl'>{props.pay}</p>
            <span>{props.location}</span>
            </div>
            <button className='bg-black text-white px-4 py-2 flex justify-center items-center rounded-lg'>Apply Now</button>
        </div>
    </div>
  )
}

export default Card