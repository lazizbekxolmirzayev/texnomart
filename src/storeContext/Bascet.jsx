import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import React, { useEffect, useState } from 'react'
import { FaArrowLeftLong, FaHeart } from "react-icons/fa6";
import axiosInstance from '../service/axiosInstance';
import { Link } from 'react-router-dom';
import { FiChevronRight, FiHeart, FiShoppingCart } from 'react-icons/fi';
import { FaShoppingCart } from 'react-icons/fa';

export default function Bascet() {
  const [all_count, setAllCount] = useState(0)
  const [newData, setNewData] = useState([])
  const queryClient = useQueryClient()
  const [payType, setPayType] = useState("now"); // "now" | "installment"

  const onLike = async (item) => {
    const likeData = {
      ...item,
      like: !item.like
    }
    console.log(likeData);

    try {
      const res = await axiosInstance.put(`/texnomart/${item.id}`, likeData)
      return res.data
    } catch (error) {
      console.log(error);
    }
  }




  const mutation = useMutation({
    mutationFn: onLike,
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ['Mahsulot'] })
    },
  })

  //farq qisin;


  const onBasket = async (item) => {
    const basketData = {
      ...item,
      basket: !item.basket
    }
    console.log(basketData);

    try {
      const res = await axiosInstance.put(`/texnomart/${item.id}`, basketData)
      return res.data
    } catch (error) {
      console.log(error);
    }
  }




  const mutatio = useMutation({
    mutationFn: onBasket,
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ['Mahsulot'] })
    },
  })

  const XitProduct = async () => {
    try {
      const res = await axiosInstance.get("/texnomart")
      return res.data
    } catch (error) {
      console.log(error)
    }
  }

  const formatNumber = (value) => {
    return new Intl.NumberFormat('uz-UZ').format(value);
  }



  const { data: products } = useQuery({ queryKey: ['Mahsulot'], queryFn: XitProduct })

  useEffect(() => {
    if (!products) return;

    const countData = products.map(el => ({
      ...el,
      count: 1
    }));

    setNewData(countData);
  }, [products]);

  const Increment = (id) => {
    setNewData(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, count: item.count + 1 }
          : item
      )
    );
  };

  const Decrement = (id) => {
    setNewData(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, count: item.count - 1 }
          : item
      )
    );
  };
  const totalPrice = newData
    ?.filter(el => el.basket === true)
    .reduce((sum, item) => sum + item.count * item.price, 0);

  const totalPrices = newData
    ?.filter(el => el.basket === true)
    .reduce((sum, item) => sum + item.count, 0);

  const monthlyPrice = Math.ceil(totalPrice / 18);

  return (
    <div className="w-full px-6 py-8  pr-7 ">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Link to="/">
            <FaArrowLeftLong size={20} />
          </Link>
          <span>Savatdagilar </span>
        </h2>
       
      </div>
      <div className='flex justify-between gap-10'>


        <div className=''>
          <div className="relative">


            <div className="flex flex-col gap-5">
              {newData?.filter(el => el.basket == true).map((item) => (
                <div className="  rounded-2xl p-4 shadow-sm hover:shadow-lg transition cursor-pointer w-full">

                  <div className="grid grid-cols-10 items-center justify-between   gap-20">
                    <div className='col-span-2'>
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-24 h-24 object-contain"
                      />
                    </div>

                    <div className='col-span-3'>
                      <Link to={`/product/${item.id}`}>
                        <h3 className="text-sm">{item.name}</h3>
                      </Link>
                    </div>
                    <div className='flex gap-1'>
                      <button onClick={() => Decrement(item.id)}>
                        -
                      </button>
                      <button>
                        {item.count}
                      </button>
                      <button onClick={() => Increment(item.id)}>+</button>
                    </div>
                    <div className="col-span-3">
                      <p className="text-lg font-bold mt-2">
                        {formatNumber(item.count * item.price)} so'm
                      </p>
                    </div>

                    <div className='col-span-1'>
                      <button
                        onClick={() => mutatio.mutate(item)}
                        className="border border-yellow-400 text-yellow-500 rounded-xl p-2">
                        {item.basket ? (
                          <FaShoppingCart className="text-amber-300" size={18} />
                        ) : (
                          <FiShoppingCart size={18} />
                        )}
                      </button>
                    </div>
                  </div>

                </div>
              ))}
            </div>


            
          </div>
        </div>
       
        <div>
          <div className="border border-gray-300 w-full rounded-2xl">
            <div className="px-3 py-5">
              {/* TOGGLE */}
              <div className="flex bg-gray-300 rounded-2xl">
                <button
                  onClick={() => setPayType("now")}
                  className={`px-2 rounded-2xl m-1 transition
                ${payType === "now" ? "bg-white" : "bg-transparent"}
              `}
                >
                  Hoziroq to'lash
                </button>

                <button
                  onClick={() => setPayType("installment")}
                  className={`px-2 rounded-2xl m-1 transition
                ${payType === "installment" ? "bg-white" : "bg-transparent"}
              `}
                >
                  Muddatli to'lov
                </button>
              </div>

              {payType === "now" ? (
                <div className="border-b border-b-gray-300 py-2">
                  <p>{totalPrices} ta mahsulot
                  </p>
                  <p className="text-lg font-bold">
                    {formatNumber(totalPrice)} so'm
                  </p>
                </div>
              ) : (
                <div className="border-b border-b-gray-300 py-2">
                  <p>Muddatli to'lov:</p>
                  <p className="text-lg font-bold">
                    {formatNumber(monthlyPrice)} so'm x 18
                  </p>
                </div>
              )}

              <div className="py-2">
                <p className="text-lg font-bold">
                  Jami: {formatNumber(totalPrice)} so'm
                </p>
              </div>
            </div>
          </div>

          <div className="py-2">
            <button className="bg-yellow-300 w-full py-1.5 rounded">
              rasmiylashtirish
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

