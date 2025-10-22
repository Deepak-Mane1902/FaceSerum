import React from 'react'

const MockupBottle = () => {
  return (
    <div className="contain-mockup bg-[var(--main-bg-color)] w-[100vw] relative top-[65vh] h-[100vh]">

    <div className="section-mockup flex justify-between items-center  ">
    <h2 className='relative left-20 top-[-10vh] text-7xl font-[Elgoc] text-zinc-800'>WHERE <br />
<span className='mockup-h2'>SCIENCE</span> <br />
MEETS <br />
NATURE</h2>
<div className="container w-[28vw] h-[86vh] bg-[var(--main-secondary-color)] rotate-6  relative  left-16">
<img src="./img/serum.png" alt="Serum Bottle" className='absolute left-4 top-14 h-110' />
<div className="mockup-petals">

  <img src="./img/peelpet.png" alt="Peelpet Img" className='absolute h-[80vh] right-[-138px] rotate-[-10deg] ' />
  <img src="./img/flopet.png" alt="Flopet Img" className='absolute h-[80vh] top-[50px] left-[-10vw] rotate-[-10deg]' />
</div>
</div>

<p className='relative right-10 bottom-[-20vh] text-[1vw] w-80 '>
Each and every formula contains ingredients in the dosages that will do the most for your skin right now. Your formula keeps changing as your skin changes! mco sint eiumod culpa consuat en Mollit nostrud qui magna moollit nisi est officialin eudsece ecat adipisicing fugiat.</p>
    </div>

    </div>
  )
}

export default MockupBottle