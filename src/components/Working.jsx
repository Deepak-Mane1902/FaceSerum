import React from 'react'

const Working = () => {
  return (
    <div className="working  w-[100vw] relative top-[65vh] h-[100vh] flex">

     <div className="working-left  w-[24vw] ml-14 h-full flex flex-col gap-6">
     <h2 className='text-7xl leading-14 font-[Elgoc] text-zinc-800'>How This Works</h2>
     <p>We take care of everything, you just have to test your skin and apply serum.</p>
     <img src="./img/how3.jpg" alt=" How its Works" className='h-[65.5vh] w-full' />
     </div>
     <div className="working-right  w-[64vw] ml-14 h-full">
          <div className="how flex justify-between items-center px-4 py-4  border-b-1 border-black/50">
               <h3 className='text-4xl font-[Elgoc] uppercase text-zinc-800'><span className='text-3xl text-black font-'>01 </span><br /> Test your Skin</h3>
               <p className='w-70 pt-1'>Use our at-home skin test to formulate your custom serum. Nothing to mail back!</p>
          </div>
          <div className="how flex justify-between items-center px-4 py-4  border-b-1 border-black/50">
               <h3 className='text-4xl font-[Elgoc] uppercase text-zinc-800'><span className='text-3xl text-black'>02 </span><br /> Preview Your Formula</h3>
               <p className='w-70 pt-1'>After completing your Skin Health Kit, you’ll see your Skin Report and preview the ingredients in your formula.</p>
          </div>
          <div className="how flex justify-between items-center px-4 py-4  border-b-1 border-black/50">
               <h3 className='text-4xl font-[Elgoc] uppercase text-zinc-800'><span className='text-3xl text-black'>03 </span><br /> Apply Serum</h3>
               <p className='w-70 pt-1'>Receive your custom serum in a few days. It’s designed to work with your existing routine.</p>
          </div>
          <div className="how flex justify-between items-center px-4 py-4  border-b-1 border-black/50">
               <h3 className='text-4xl font-[Elgoc] uppercase text-zinc-800'><span className='text-3xl text-black'>04 </span><br /> Adapt and Perfect</h3>
               <p className='w-70 pt-1'>Each month, we’ll adapt your formula so it continues to change as your skin changes.</p>
          </div>
     </div>

    </div>
  )
}

export default Working