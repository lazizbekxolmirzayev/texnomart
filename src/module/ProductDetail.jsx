import React, { useEffect, useState } from 'react'
import { FaArrowLeftLong } from "react-icons/fa6";
import { Link, useParams } from 'react-router-dom';
import { FaRegCheckCircle } from "react-icons/fa";
import { MdOutlineContentCopy } from 'react-icons/md';
import { FiHeart } from 'react-icons/fi';
import { FaBalanceScale } from "react-icons/fa";
import { GoQuestion } from 'react-icons/go';
import axiosInstance from '../service/axiosInstance';


export default function ProductDetail() {
  const { id } = useParams()
  const [product, setProducts] = useState([])
  const XitProduct = async () => {
    try {
      const res = await axiosInstance.get(`/texnomart/${id}`)
      setProducts(res.data)
    } catch (error) {
      console.log(error)
    }
  }
  useEffect(() => {
    XitProduct()
  }, [])
  const formatNumber = (value) => {
    return new Intl.NumberFormat('uz-UZ').format(value);
  }
  return (
    <div className='mt-5'>
      <div className='px-7 flex items-center gap-4'>
        <div>
          <span><FaArrowLeftLong className='cursor-pointer' /></span>
        </div>
        <div className='flex items-center gap-2'>
          <Link to={"/"} className='bg-gray-200 w-30 h-7 text-center rounded'>Bosh sahifa</Link>
          <Link className='bg-gray-200 w-40 h-7 text-center rounded'>Mahsulotlar katalogi</Link>
          <Link className='bg-gray-200 w-40 h-7 text-center rounded'>Audiotexnika va Hi-Fi</Link>
        </div>
      </div>

      <div className="px-7 mt-10 flex items-center justify-between">
        <h1 className="text-xl font-medium">
          {product.name}
        </h1>

        <div className="flex items-center gap-3">
          <p className="text-gray-400 flex items-center">
            Kod: 00007204 <MdOutlineContentCopy className='ml-1' />
          </p>

          <span className="bg-green-100 text-green-700 rounded-xl px-3 py-1 flex items-center gap-1 text-sm cursor-pointer">
            <FaRegCheckCircle />
            Mavjud
          </span>
        </div>
      </div>
      <div className="mx-7 mt-5 border-b border-gray-200"></div>

      <div className="mt-5 px-7 flex gap-5">
        <div>
          <p className="flex items-center gap-2">
            <FiHeart />
            Sevimlilarga
          </p>
        </div>

        <div>
          <p className="flex items-center gap-2">
            <FaBalanceScale />
            Taqaqoslashga
          </p>
        </div>

        <div>
          <p className="flex items-center gap-2">
            ⭐ Sharh yo'q
          </p>
        </div>
      </div>

      <div className="px-7 flex justify-between gap-6 items-start">

        <div className="mt-10 col-span-1 w-24 h-24 border border-yellow-400 rounded-xl overflow-hidden flex items-center justify-center">
          <img
            src={product.image}
            alt="Batareyka"
            className="w-full h-full object-contain"
          />
        </div>

        <div className="mt-5 col-span-7 flex justify-start">
          <img
            src={product.image}
            alt="Batareyka"
            className="w-96 object-contain"
          />
        </div>


        <div className="ml-6">
          <div className="shadow-lg rounded-2xl w-96 h-96">
            <h1 className="text-2xl font-bold ml-4 pt-4">
              {product.price}
            </h1>

            <div className="ml-4 mt-4 mr-4 bg-gray-100 rounded-xl p-3">
              <div className="flex items-center gap-2 text-sm">
                <span>Muddatli to'lov</span>

                <span className="bg-blue-500 text-white px-2 py-1 rounded">
                  {formatNumber(Math.floor(product.price / 18))} so'm
                </span>

                <span>18 /oy</span>

                <GoQuestion className="text-gray-600 cursor-pointer ml-auto" />
              </div>
            </div>

            <div className='px-4 mt-3 '>
              <p className='text-[14px] text-gray-500'>Buyurtmani rasmiylashtirishda 12 oydan 24 oygacha
                muddatli to‘lovni tanlashingiz mumkin</p>
            </div>

            <div className='px-4 mt-4 flex gap-4'>
              <button className='bg-amber-400 px-10 py-4 rounded-xl font-semibold'>Savatchaga</button>
              <button className='bg-gray-100 w-52 px-7 py-4 rounded-xl font-semibold text-[14px]'>Birgina klik orqali xarid</button>
            </div>

            <div className='mx-4 mt-5 border-b border-gray-300'></div>

            <div className='px-4 mt-3 '>
              <p className='text-[14px] text-gray-500'>Muddatli to'lov rasmiylashtirayotganingizda bizdan va hamkorlardan eng ma'qul takliflarga ega bo'ling.</p>
            </div>
          </div>
        </div>

      </div>
      <div className='mt-5'>
        <p className='px-7 text-2xl font-semibold'>Tavsif</p>
        <p className='px-7 text-lg font-light text-gray-500 mt-2'>{product.description}</p>
      </div>
    </div>
  )
}
