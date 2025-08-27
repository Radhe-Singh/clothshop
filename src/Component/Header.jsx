import React from 'react'
import { useState } from 'react'
import Image from  './../assets/logo.webp'
import { Link } from 'react-router-dom'
const Menu = () => {
     const [open, setOpen] = useState(false);

  return (
    <>
    <div className='h-20 w-full flex items-center  justify-start '>
    <div className='w-[500px] h-[100%] flex items-center justeify-center '>
             <img src={Image} alt="some this is wrong" className='h-18 w-18 ml-2 ' />
                <div className='ml-2  w-[400px] border-r-1 text-amber-700'>
                    <p>The key new to me</p>
                    <p>make over me</p>
                </div>
                <div className='ml-2   w-[400px]'>
                    <p className='p-0.5 m-3 mt-2'>Express delivery to</p>
                    
                    <select name="location" id="location"  className='border-2 rounded-lg p-1 m-0.5'>
                      
                        <option>Your City</option>
                        <option value="kathmandu">Kathmandu</option>
                        <option value="butwal">Butwal</option>
                        <option value="chitwan">Chitwan</option>
                        <option value="biratnagar">Biratnagar</option>
                        <option value="dhangadhi">Dhangadhi</option>
                        <option value="nepalgunj">Nepalgunj</option>
                        <option value="janakpur">Janakpur</option>
                        <option value="birgunj">Birgunj</option>
                        <option value="ilam">Ilam</option>
                    </select>
                     
                      
                      
                         
                </div>
               
        </div>
         <div className='flex items-center  justify-center  relative'>
                  <Link to='/login'>Hello,login</Link>
                  <Link to='/offer' className='ml-4'>Offer</Link>
                  <Link to='/offer' className='ml-4'>Wish List</Link>
                  <Link to='/offer' className='ml-4'>Profile</Link>
        </div> 
    </div>
    <div className='h-6 w-full m-0 p-0 flex items-center justify-center bg-red-700 text-white space-x-6 text-sm mt-6'>
        <div>✨ Exclusive deals curated just for you</div>
          <div>🎁 Free gift with every purchase</div>
            <div>🚗 Free delivery over Rs. 1,000 (Pokhara only)</div>
              <div>🎟️ Vouchers worth up to Rs. 1,000</div>
    </div>
    <div className='h-12 w-full flex items-center justify-center bg-amber-100 shadow-xl/30 text-black space-x-6 text-sm mt-0'>
        <div>Skincare</div>
          <div>HairCare</div>
            <div>Makeup</div>
              <div>Nailcare</div>
              <div>Body&Bath</div>
              <div>Fragrances</div>
              <div>Men's Grooming</div>
              <div>Tools & Accessories</div>
    </div>
    </>
  )
}

export default Menu