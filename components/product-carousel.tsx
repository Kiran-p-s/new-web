"use client"

import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation } from "swiper/modules"
import "swiper/css"
import "swiper/css/navigation"

const categories = [
  { name: "Earrings", image: "/ear.png" },
  { name: "Necklace", image: "/MKNGRN01-300x300.webp" },
  { name: "Ring ", image: "/KDRWHT01-300x300.webp" },
  { name: "Bracelet", image: "/ADBMLT01-300x300.webp" },
  { name: "Anklets", image: "/ANSKBLU01-1-300x300.webp" },
  { name: "Bangles", image: "/bangles-showcase.png" },
  { name: "Hair Accessories", image: "/hair-accessories-showcase.png" },
  { name: "MANGALSUTHRA", image: "/man.png" },
  { name: "LOCKETS", image: "/pen.png" },
  { name: "NOSE PIN", image: "/nose.png" },
]

export default function ProductsCarousel() {
  return (
    <div className="w-full px-6 py-12 bg-gray-50">
      <h2 className="text-center text-2xl md:text-3xl font-bold mb-8">Our Products</h2>
      
      <Swiper
        modules={[Navigation]}
        spaceBetween={30}
        slidesPerView={5}
        loop={true}
        navigation={true}
        breakpoints={{
          320: { slidesPerView: 2, spaceBetween: 15 },
          640: { slidesPerView: 3, spaceBetween: 20 },
          1024: { slidesPerView: 5, spaceBetween: 30 },
        }}
        className="pb-12"
      >
        {categories.map((category, index) => (
          <SwiperSlide key={index}>
            <div className="group text-center">
              <div className="relative overflow-hidden rounded-full w-24 h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 mx-auto mb-4 shadow-lg border-4 border-white bg-white">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <h3 className="text-sm md:text-base font-semibold text-black group-hover:text-red-600 transition-colors duration-300 font-serif">
                {category.name}
              </h3>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}
