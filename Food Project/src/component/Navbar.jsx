import React, { useState } from 'react'


const Navbar = () => {
    
  return (
    <div className='bg-black text-white '>
        <div className='flex items-center justify-between px-6 py-4'>
            <div className="h-12 w-12 border border-white rounded-full overflow-hidden">
          <img
            src="https://tse1.mm.bing.net/th/id/OIP.zI8ce-Vb2B8XBROLQHZVewHaHa?pid=Api&P=0&h=180"
            alt="Food Logo"
            className="h-full w-full object-cover"
          />
        </div>
             <nav className="hidden md:flex items-center gap-10">
          {["Home", "Popular", "Starter", "Thali", "Dessert"].map((item) => (
            <div
              key={item}
              className="cursor-pointer hover:text-yellow-400 transition"
            >
              {item}
            </div>
          ))}
                <button
                 className='px-4 py-2 bg-white text-black rounded-xl font-semibold
                    hover:bg-yellow-400 transition'> Order Now
                </button>
                    
            </nav>

            <button className=' md:hidden text-3xl'
             onClick={()=>setOpen(!open)}
            >
               ☰
            </button>
        </div>
        {
            open && (
                <div className='md:hidden bg-black px-6 pb-6 space-y-4'>
                    {["Home","Popular","Starter","Thali","Dessert"].map((item)=>(
                        <div
                          key = {item}
                          className='cursor-pointer border-b border-gray-700 pb-2 hover:text-yellow-400'
                          onClick={()=>setOpen(false)}
                        > {item}
                        </div>
                    ))}
                    <button className='w-full mt-3 px-4 py-2 bg-white text-black rounded-xl font-semibold hover:bg-yellow-400 transition'>
                        Order Now
                    </button>
                </div>
            )
        }

    </div>
  )
}

export default Navbar
