import React, { useEffect, useState } from 'react'
import ProductSection from '../module/ProductSection'
import XitProducts from '../module/XitProducts'
import HeaderCarousel from '../module/HeaderCarousel'
import axiosInstance from '../service/axiosInstance'
import NewProduct from '../module/NewProduct'
import Ommabop from '../module/Ommabop'
import Toplamlar from '../module/Toplamlar'
import Bloglar from '../module/Bloglar'
import Static from '../module/Static'
import Muddatli from '../module/Muddatli'
import { useQuery } from '@tanstack/react-query'

export default function Home() {
  const XitProduct = async () => {
    try {
      const res = await axiosInstance.get("/texnomart")
      return res.data
    } catch (error) {
      console.log(error)
    }
  }
 


  const {data : products} = useQuery({ queryKey: ['Mahsulot'], queryFn: XitProduct })


  return (
    <div>
      <HeaderCarousel />
      <ProductSection />
      <XitProducts products={products?.filter(item => item.category === "Xit")} />
      <Ommabop />
      <NewProduct products={products?.filter(item => item.category === "New")} />
      <Toplamlar/>
      <Bloglar/>
      <Static/>
      <Muddatli/>
    </div>
  )
}
