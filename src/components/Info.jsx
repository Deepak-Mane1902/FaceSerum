import React from 'react'

const Info = () => {
  return (
<div className="info w-full  relative top-[100vh] h-[84vh] flex justify-center px-[4%] gap-[4%]">

     <div className="section1  w-[30%] h-full">
     <ul className='text-sm font-medium uppercase flex  flex-col py-20 items-center gap-1'>
     <img className='w-15' src="./svg/frag.svg" alt="" />
     <li className='text-black/50'>No Added Fragrance</li>
     </ul>
     <ul className='text-sm font-medium uppercase flex  flex-col py-20 items-center gap-1'>
     <img className='w-15' src="./svg/sulp.svg" alt="" />
     <li className='text-black/50'>Sulphate Free</li>
     </ul>
     </div>

      <img src="./img/info.jpg" alt="" className="section1 bg-[url('')] w-[30%] h-[90vh]" />


     <div className="section1  w-[30%] h-full">
     <ul className='text-sm font-medium uppercase flex  flex-col py-20 items-center gap-1'>
     <img className='w-15' src="./svg/glut.svg" alt="" />
     <li className='text-black/50'>Gluten-free</li>
     </ul>
     <ul className='text-sm font-medium uppercase flex  flex-col py-20 items-center gap-1'>
     <img className='w-15' src="./svg/crue.svg" alt="" />
     <li className='text-black/50'>Cruelty-free</li>
     </ul>
     </div>

    </div>
  )
}

export default Info