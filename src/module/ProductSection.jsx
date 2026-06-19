import React from 'react'
import { NavLink } from 'react-router-dom'

const categories = [
  {
    title: "Aksiyalar va chegirmalar",
    img: "https://texnomart.uz/_nuxt/img/promotions-slider.f1bfb7b.png",
    isImage: true,
    category:"Aksiya"
  },
  {
    title: "Smartfonlar",
    img: "https://mini-io-api.texnomart.uz/catalog/special-category/4/aa4237cb-9bc4-4941-8535-277ca7831f48.png",
    category:"Smartfonlar"
  },
  {
    title: "Havo sovutgichlar",
    img: "https://mini-io-api.texnomart.uz/catalog/special-category/8/61521f46-27bb-4ba1-8fa7-34f3bc6e9530.png",
    category:"Havosovutgich"
  },
  {
    title: "Isitgichlar",
    img: "https://mini-io-api.texnomart.uz/catalog/special-category/24/d492c64a-61fa-48c3-8a7b-32fd09dbf5df.webp",
    category:"Isitgich"
  },
]

export default function ProductSection() {
  return (
    <div className="px-7 flex gap-5">
      {categories.map((item, index) => (
       <NavLink to={`/category/${item.category}`}>
         <div
          key={index}
          className={`relative bg-gray-100 w-44 h-30 rounded-2xl cursor-pointer ${
            !item.isImage &&
            "bg-no-repeat bg-right-bottom bg-contain"
          }`}
          style={
            !item.isImage
              ? { backgroundImage: `url(${item.img})` }
              : {}
          }
        >
          <h1
            className={`text-[14px] font-bold pt-2 ${
              item.isImage ? "text-center" : "pl-3"
            }`}
          >
            {item.title}
          </h1>

          {item.isImage && (
            <img
              className="absolute right-2 bottom-0 w-24"
              src={item.img}
              alt={item.title}
            />
          )}
        </div>
       </NavLink>
      ))}
    </div>
  )
}
