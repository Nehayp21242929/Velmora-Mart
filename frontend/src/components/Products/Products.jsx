import React from 'react'
import img1 from '../../assets/Products/Woman_ethnic.png'
import img2 from '../../assets/Products/Women Western.png'
import img3 from '../../assets/Products/Goggles.png'
import img4 from '../../assets/Products/Yellow T-shirt.png'
import img5 from '../../assets/Products/Kurtas.png'
import {FaStar} from "react-icons/fa6";

const ProductsData =[
    {
        id:1,
        img:img1,
        title: "Women Ethnic",
        ratings: 5.0,
        author:"white",
        aosDelay:"0",
    },
    {
        id:2,
        img:img2,
        title: "Women Western",
        ratings: 4.5,
        author:"Red",
        aosDelay:"200",
    },
    {
        id:3,
        img:img3,
        title: "Goggles",
        ratings: 4.7,
        author:"brown",
        aosDelay:"400",
    },
    {
        id:4,
        img:img4,
        title: "Printed T-shirt",
        ratings: 4.0,
        author:"Yellow",
        aosDelay:"600",
    },
    {
        id:5,
        img:img5,
        title: "Kurtas",
        ratings: 4.2,
        author:"Black",
        aosDelay:"800",
    },
]

const Products = () => {

  return (
    <div className='mt-14 mb-12'>
      <div className='container'>
        {/* Header section */}
        <div className='text-center mb-10 max-w-150 mx-auto '>
           <p className='text-sm text-amber-300'>Top Selling Products for you</p>
           <h1 className='font-bold text-3xl'>Products</h1>
           <p className='text-xs'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cupiditate exercitationem omnis architecto asperiores iure debitis ex ratione perspiciatis iusto voluptas!</p>
        </div>
        {/* Body section */}
        <div>
            <div className='grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 place-items-center gap-1'>
                {/* Card section */}
                {
                    ProductsData.map((data) => (
                        <div>
                            <img src={data.img} alt="" 
                            className='h-55 w-38 object-cover rounded-md '/>
                            <div>
                                <h3  className='font-semibold '>{data.title}</h3>
                                <p className='text-sm text-gray-600'>{data.author}</p>
                                <FaStar/>
                            </div>
                        </div>
                    ))
                }

            </div>
        </div>
      </div>
    </div>
  )
}

export default Products
