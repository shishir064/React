import React, { useState } from 'react'

const App = () => {
  // const [a, setA] = useState(10)

  // function changeNum(){
  //   setA(40)
  // }

  const [num, setnum] = useState(0)
  function increaseNum(){
    setnum(num+1)
  }
  function decreaseNum(){
    setnum(num-1)
  }

  return (
    <div className='box'>
      <h1>the value of num is {num}</h1>
      <button onClick={increaseNum}>+</button>
      <button onClick={decreaseNum}>-</button>
    </div>
  )
}

export default App