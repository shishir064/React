import React from 'react'
import Card from './components/Card'


const App = () => {
  return (
    <div className='Parent flex flex-wrap justify-center items-center'>
      <Card user='shishir' para='Lorem ipsum dolor sit amet consectetur adipisicing elit. Est, atque.'/>
      <Card user='mohan' para='hello world my name is mohan.im a front-end developer.'/>
      
    </div>
  )
}

export default App