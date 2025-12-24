import React from 'react'
import image1 from "../../assets/woman_shopping(2).png"
import image2 from "../../assets/Sales PNG.png"
import image3 from "../../assets/Shopping Cart(1).png"
import Slider from "react-slick";

const imageList = [
  {
    id:1,
    img: image1,
    title: "Upto 50% off on all Men's Wear",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum in corporis at eum, maiores tempora, harum sit doloremque dolorum laboriosam officia minima illum suscipit aliquam dolore explicabo eius consequatur error.",
  },
   {
    id:2,
    img: image3,
    title: "30% off on all Women's Wear",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum in corporis at eum, maiores tempora, harum sit doloremque dolorum laboriosam officia minima illum suscipit aliquam dolore explicabo eius consequatur error.",
  },
   {
    id:3,
    img: image2,
    title: "70% off on all Products Sale",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum in corporis at eum, maiores tempora, harum sit doloremque dolorum laboriosam officia minima illum suscipit aliquam dolore explicabo eius consequatur error.",
  },
]
const Hero = () => {
  var settings ={
    dots:false,
    arrows:false,
    infinite:true,
    speed:800,
    slidesToScroll:1,
    autoplay:true,
    autoplatSpeed:4000,
    cssEase:"ease-int-out",
    pauseOnHover:false,
    pauseOnFocus:true,
  };
  return (
    <div className="relative min-h-180 sm:min-h-140 bg-gray-100 flex justify-center items-center dark:bg-gray-950 dark:text-white duration-200">
      
      {/* background pattern */}
      <div className="absolute w-160 h-155 bg-amber-300 -top-5/12 right-0 rounded-2xl rotate-45 z-0 dark:bg-amber-900"></div>

      {/* hero content goes here */}
      <div className='container pb-8 sm:pb-0 relative z-10'>
        <Slider {...settings}>
          {imageList.map((item) => (
            <div>
          <div className='grid grid-cols-1 sm:grid-cols-2'>
            {/* text content section */}
            <div
            className='flex flex-col justify-center gap-4 pt-12 sm:pt-0 text-center sm:text-left order-2 sm:order-1 relative z-10'
            >
              <h1 className='text-5xl sm:text-6xl lg:text-7xl'>
                {item.title}
              </h1>
              <p className='text-sm'>
                {item.description}
              </p>
              <div>
                <button className='bg-gradient-to-r from-amber-400 to-orange-600  hover:scale-105 duration-200 text-white py-2 px-4 rounded-full'>Order Now</button>
              </div>
            </div>
            {/* image content section */}
            <div className='order-1 sm:order-2'>
            <div className='relative z-10'>
              <img src={item.img} alt="" 
              className='w-75 h-75 sm:h-90 sm:w-112.5 sm:scale-125 lg:scale-120 object-contain mx-auto'/>
            </div>
            </div>

          </div>
        </div>
          ))}
        
        </Slider>
      </div>

    </div>
  )
}


export default Hero
