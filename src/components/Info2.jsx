import React from 'react'

const Info2 = () => {
  return (
<div className="info w-full mt-[120vh]  h-[86vh] flex justify-center px-[4%]  gap-[4%]  bg-no-repeat bg-cover relative">
    <img src="./img/ing.jpg" alt=" Banner Image" className='absolute w-full' />
  <div className="info-container w-[820px] h-[310px] relative left-[-14vw] top-[60vh] flex">
  <span className='w-[50%] h-full bg-[#F4E5CA] relative flex flex-col items-center px-4 pt-4 gap-5'>
        <h3 className='text-3xl font-semibold text-zinc-800'>ADAPTS TO <br />
YOUR NEEDS</h3>
<p className='text-sm px-6 text-center'>As you do your skin test with our Skin Health Kit each month, your formulation will continue to adapt to the changing needs of your skin.</p>
    <img src="./img/clock.png" alt="Clock Image" className='w-[180px] absolute left-[6vh] bottom-[-12vh]'/>
  </span>
  <span className='w-[50%] h-full bg-[#F4E5CA] relative flex flex-col items-center px-4 pt-4 gap-5'>
        <h3 className='text-3xl font-semibold text-zinc-800 text-center'>BEST
INGREDIENTS</h3>
<p className='text-sm px-6 text-center'>Developed with natural ingredients, the only scents you'll find in our products come from nature.</p>
    <img src="./img/leaf.png" alt="leaf Image" className='w-[180px] absolute right-[2vw] bottom-[-12vh]'/>
  </span>
  <span className='w-[50%] h-full bg-[#F4E5CA] relative flex flex-col items-center px-4 pt-4 gap-5'>
        <h3 className='text-3xl font-semibold text-zinc-800 text-center'>YOUR PERFECT
DOSE</h3>
<p className='text-sm px-6 text-center'>Each formula contains ingredients in the dosages that will do the most for your skin at that time.</p>
    <img src="./img/dropper.png" alt="dropper Image" className='w-[180px] absolute right-[14px] bottom-[-12vh]'/>
  </span>
  </div>
</div>
  )
}

export default Info2