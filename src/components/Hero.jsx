import React from 'react'

const Hero = () => {
  return (
    <div className="w-full h-screen bg-[var(--main-bg-color)] flex ">

     <div className="hero-circle bg-transparent border-1 border-black/10 w-[150px] h-[150px] 
     relative top-[20vh] left-[35vw] rounded-[50%]">
 <div className="arrow-side absolute top-[10vh]  left-[-4vw] transition-all 0.1s ease-in-out cursor-pointer">
              <img id='rightArrow' src="./svg/arrow_black.svg" alt="Right Arrow " className='w-26   transition-all 0.1s ease-in'   />
 </div>
          <p className='leading-4 relative left-14  top-16 text-[14px]'><span id='circle-txt'>GET </span><br /> YOUR NOW</p>
     </div>

     <div className="hero-text absolute left-[5vw]  z-1 top-[48vh]">
          <div className='hero-heading text-[8.4vw] leading-20  font-[Elgoc] text-zinc-800 space-x-10'>
               <span>*YOUR</span><br />
               <span>PERSONALISED</span><br/>
               <span>SERUM TO</span><br />
               <span>PERFECT SKIN</span>  <br />
          </div>
     </div>

     <div className="red w-[45vw] h-[120vh]  bg-red-300 absolute right-0 top-[20vh]">
          <img src="./img/banner.jpg" alt="Hero Image - banner" className='object-cover h-full w-full ' />
     </div>
    </div>
  )
}

export default Hero