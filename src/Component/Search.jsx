import React from 'react'

const Search = () => {
  return (
    <div className='h-[200px] w-full flex row items-center justify-center' >
        <div className='items-center justify-center  flex flex-col'>
        <h1 className='w-[400px] text-2xl font-bold ml-3'>What Are You Looking for?</h1>
        <input type="search" placeholder='Search for beauty services' className='w-[700px] mt-1  border-none bg-slate-200 shadow-black  rounded-2xl h-[50px] ' />
        </div>
      
           
    </div>
  )
}

export default Search