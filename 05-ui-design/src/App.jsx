import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'

const App = () => {

  const users = [
    {
      img : 'https://static.vecteezy.com/vite/assets/photo-masthead-375-BoK_p8LG.webp',
      intro: 'Prime customers,that have access to bank credit and are satisfied with the current product',
      tag: 'Saticfied'
    },
    {
      img: 'https://static.vecteezy.com/vite/assets/photo-masthead-375-BoK_p8LG.webp',
      intro: 'Prime customers,that have access to bank credit and are satisfied with the current product',
      tag: 'Saticfied'
    },
    {
      img: 'https://static.vecteezy.com/vite/assets/photo-masthead-375-BoK_p8LG.webp',
      intro: 'Prime customers,that have access to bank credit and are satisfied with the current product',
      tag: 'Saticfied'
    },
    {
      img: 'https://static.vecteezy.com/vite/assets/photo-masthead-375-BoK_p8LG.webp',
      intro: 'Prime customers,that have access to bank credit and are satisfied with the current product',
      tag: 'Saticfied'
    },
    {
      img: 'https://static.vecteezy.com/vite/assets/photo-masthead-375-BoK_p8LG.webp',
      intro: 'Prime customers,that have access to bank credit and are satisfied with the current product',
      tag: 'Saticfied'
    }
  ];

  return (
    <div className='text-black px-12 py-8'>
      <Section1 users={users} />
      <Section2 />
    </div>
  )
}

export default App