import React from 'react'
import Logo from "../../assets/logo.png"
import { IoMdSearch } from "react-icons/io";
import {FaCartShopping} from "react-icons/fa6"
import DarkMode from './DarkMode';
import {FaCaretDown} from "react-icons/fa"

const Menu=[
  {
    id:1,
    name:"Home",
    link:"/#",
  },
  {
    id:2,
    name:"Top Rated",
    link:"/#top_rated",
  },
  {
    id:3,
    name:"Kids Wear",
    link:"/#kids_wear",
  },
  {
    id:4,
    name:"Mens Wear",
    link:"/#mens_wear",
  },
  {
    id:5,
    name:"Electronics",
    link:"/#electronics",
  },
];

const DropdownLinks=[
  {
    id:1,
    name:"Trending Products",
    link:"/#",
  },
   {
    id:2,
    name:"Best Selling",
    link:"/#",
  },
   {
    id:3,
    name:"Top Rated",
    link:"/#",
  },
]

const Navbar = () => {
  return (
    <div className='shadow-md bg-white text-black dark:bg-gray-900 dark:text-white duration-200 relative z-40'>
        {/* upper navbar */}
      <div className= '  dark:bg-amber-900 bg-amber-300 py-2'>
        <div className='container mx-auto px-4 flex justify-between items-center'>
            <div>
                <a href="#" className='font-bold text-2xl sm:text-3xl flex gap-2'>
                    <img src={Logo} alt="Logo" 
                    className='w-10 '/>
                    Shopsy
                </a>
            </div>
           {/* search bar */}
           <div>
            <div className='relative group hidden sm:block'>
                <input type="text" 
                placeholder="Search" 
                className="w-50 sm:w-50 group-hover:w-75 transition-all duration-300 ease-in-out rounded-full border border-gray-300 px-2 py-1 focus:outline-none focus:border-gray bg-white text-black"
                />
                <IoMdSearch
                className='text-gray-500 group-hover:text-amber-100 absolute top-1/2 -translate-y-1/2 right-3' />
            </div>
           </div>
           {/* order button */}
           <button onClick={() => alert("Ordering not available yet")}
           className='bg-linear-to-r from-amber-300 to-orange-600 transition-all duration-200 text-white py-1 px-4 rounded-full flex items-center gap-3 group'
           >
            <span className='group-hover:block hidden transition-all duration-200'>Order</span>
            <FaCartShopping className='text-xl text-white drop-shadow-sm cursor-pointer'/>
            </button>

            {/* dark mode switch */}
            <div>
              <DarkMode/>
            </div>

        </div>
      </div>
       {/* lower navbar */}
       <div className='flex justify-center'>
        <ul className='sm:flex hidden items-center gap-4'>
          {Menu.map((data)=>(
              <li key={data.id}>
                <a href={data.link}
                className='inline-block py-1 px-4 hover:text-amber-200 duration-200  '
                >{data.name}</a>
              </li>
            ))
          }
          {/* simple dropdown and links */}
          {
            <li className="group relative cursor-pointer">
              <a href="#"
                 className="flex items-center gap-1 py-2 hover:text-amber-200 duration-200">
                <span>Trending Products</span>
                <FaCaretDown className="transition-all duration-200 group-hover:rotate-180" />
              </a>
              <div className='absolute z-9999 hidden group-hover:block w-150px rounded-md bg-white p-2 text-black shadow-md'>
                <ul>
                  {DropdownLinks.map((data)=>(
                    <li key={data.id}>
                     <a href={data.link}
                     className='inline-block w-full p-2 rounded-md hover:bg-amber-200 duration-200  '
                    >{data.name}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          }
          
        </ul>
        
       </div>
      <div>
       
      </div>
    </div>
  )
}

export default Navbar
