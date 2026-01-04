import React from 'react'
import TestimonialCard from './TestimonialCard'

const Customers =()=> {
  return (
    <div className='flex flex-col justify-center items-center text-center mt-18'>
        <h1 className='font-semibold text-[36px]'>What Our Customers Say</h1>
        <p className='text-gray-500 text-sm mt-2 max-w-156 px-2'>Discover why discerning travelers choose StayVenture for their luxury accommodations around the world.</p>

        <div className='grid grid-cols-1 gap-8 mt-18'>
            <TestimonialCard
             name= "Emma Rodriguez"
             location="Barcelona, Spain"
             image="./src/assets/img/testimonial_image_1-CoRIPhVu.png"
             >
                "I've rented cars from various companies, but the experience with CarRental was exceptional."
             </TestimonialCard>

             <TestimonialCard
             name= "John Smith"
             location="New York, USA"
             image="./src/assets/img/testimonial_image_2-CKWN3yCB.png"

             >
              "CarRental made my trip so much easier. The car was delivered right to my door, and the customer service was fantastic!"
             </TestimonialCard>

             <TestimonialCard
             name="Ava Johnson"
             location="Sydney, Australia"
             image='./src/assets/img/testimonial_image_1-CoRIPhVu.png'
             >
              "I highly recommend CarRental! Their fleet is amazing, and I always feel like I'm getting the best deal with excellent service."
             </TestimonialCard>

        </div>
    </div>
    
  )
}

export default Customers