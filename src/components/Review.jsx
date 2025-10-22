import React from 'react'
import { reviews } from '../../constants'

const Review = () => {
  return (
    <div className='review w-full h-[100vh] mt-[80vh] flex px-[5%] gap-[2vw]'>
      
      <div className="review-left w-[40%] h-full  px-10 py-10 flex flex-col gap-5">
        <h3 className='text-7xl font-[elgoc] text-zinc-800'>REVIEWS</h3>
      <div className="review-sec flex flex-col gap-4">
      {reviews.map(({id,para,author})=>(
        <div key={id} className='flex flex-col gap-1' >
          <img src="./img/fivestar.png" alt="FiveStar Rating" className='w-40' />
          <p className='text-zinc-800'>{para}</p>
          <h6>{author}</h6>
        </div>
      ))}
      </div>
      </div>
      <div className="review-right w-[70%] h-full    flex gap-[5%]">
        <div className="rev-left w-[50%] h-full  flex flex-col gap-3">
          <img src="./img/review1.jpg" alt="Review 1 img" className='h-[76vh] w-full rounded-xl' />
          <p className='text-sm text-zinc-800'>
            I don’t wear makeup very often, but when I do I go for a natural, no-makeup look. This skin tint and concealer gives exactly that. It helps even out my skin tone and looks very natural.
          </p>
          <h6>
            -Min
          </h6>
        </div>
        <div className="rev-left w-[50%] h-full flex flex-col gap-3">
          <img src="./img/review2.jpg" alt="Review 1 img" className='h-[76vh] w-full rounded-xl' />
          <p className='text-sm text-zinc-800'>
I don’t wear makeup very often, but when I do I go for a natural, no-makeup look. This skin tint and concealer gives exactly that.
          </p>
          <h6>
            -Casey
          </h6>
        </div>


      </div>
    </div>
  )
}

export default Review