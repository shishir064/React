import React from 'react'
import Page1Left from './Page1Left'
import Page1Right from './Page1Right'
const Page1Main = (props) => {
  return (
    <div className='flex h-[85vh] pt-10 justify-between'>
      <Page1Left />
      <Page1Right users={props.users}/>
    </div>
  )
}

export default Page1Main