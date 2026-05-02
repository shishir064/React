import React from 'react'
import Navbar from './Navbar'
import Page1Main from './Page1Main'
const Section1 = (props) => {
  return (
    <div className='h-screen w-full  text-white'>
        <Navbar />
        <Page1Main users={props.users} />
    </div>
  )
}

export default Section1