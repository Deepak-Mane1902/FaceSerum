import React from 'react'

const Footer = () => {
  return (
  
    <div className="foot-main mt-[60vh]  h-[80vw] w-[100%]">

      <div className="foot-container w-full h-full flex  ">
          <div className="foot-left w-[50%] h-[10vh] bg-red-500">
          <img src="./img/footer.jpg" alt="Footer Image" className='w-full h-[80vw] bg-center ab' />
     </div>

     <div className="foot-right w-[50%] h-[100vh]">
          <div className="foot-up w-full h-full  flex flex-col items-center ">
                <h2 className='relative  top-[15vh] leading-14 font-[100] uppercase text-7xl font-[Elgoc] '>

                Ready to<br />
                Transform <br />
                Your Skin?
                
                </h2>

              <button className='relative left-[-2vw] top-[20vh] w-[24vw] h-[10vh]   bg-[var(--main-secondary-color)] text-white text-xl'>See Product <i className="ri-arrow-right-line text-3xl relative right-[-1vw]  text-white top-1"></i></button>

              <div className="underline"></div>
          </div>
          <div className="foot-down w-full h-full  flex">
          <div className="foot-down-left w-85 h-full   flex  flex-col px-[5vw]  gap-5">

            <h4 className='text-3xl font-[elgoc]'>BICANO</h4>
            <ul className='flex flex-col font-medium uppercase '>
              <a className='text-black/50 hover:text-black' href="#">product</a>
              <a className='text-black/50 hover:text-black' href="#">how it works</a>
              <a className='text-black/50 hover:text-black' href="#">faq</a>
              <a className='text-black/50 hover:text-black' href="#">reviews </a>
              <a className='text-black/50 hover:text-black' href="#">blog</a>
            </ul>
            <p className='text-sm'>
              &copy; 2025 Bicano <br />
              Website Made by Deepak_Mane
            </p>
          </div>
          <div className="foot-down-right w-85 h-full flex  flex-col px-[5vw] py-15 gap-15">
              <ul className='flex flex-col font-medium'>
              <a className='text-black/50 hover:text-black' href="#"><i class="ri-instagram-line"></i> Instagram</a>
              
              <a className='text-black/50 hover:text-black' href="#"><i class="ri-whatsapp-line"></i> Whatsapp</a>
              <a className='text-black/50 hover:text-black' href="#"><i class="ri-instagram-line"></i> facebook</a>
            </ul>
              <ul className='flex flex-col font-medium text-sm'>
              <a className='hover:text-black/50 text-black' href="#">Privacy Policy</a>
              <a className='hover:text-black/50 text-black' href="#">Terms</a>

            </ul>
          </div>
          </div>
     </div>
</div>

    </div>
  )
}

export default Footer