import React from "react";
import { FaHeart } from "react-icons/fa6";
import { FiHeart, FiShoppingCart, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import axiosInstance from "../service/axiosInstance";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { FaShoppingCart } from "react-icons/fa";

export default function XitProducts({ products }) {
    const queryClient = useQueryClient()
    const navigate = useNavigate();

    const formatNumber = (value) => {
        return new Intl.NumberFormat('uz-UZ').format(value);
    }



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

    return (
        <div className="w-full px-6 py-8">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Xit savdo</h2>
               
            </div>

            <div className="relative">


                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
                    {products?.map((item) => (
                        <div
                            // onClick={() => navigate(`/product/${item.id}`)}
                            className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-lg transition cursor-pointer"
                        >

                            <div className="relative">
                                <span className="absolute top-0 left-0 bg-blue-500 text-white text-xs px-2 py-1 rounded-2xl">
                                    50•0•2
                                </span>
                                <button onClick={() => mutation.mutate(item)} className="absolute top-0 right-0 bg-white rounded-full p-1 shadow">
                                    {
                                        item.like ? <FaHeart className="text-red-600" size={16} /> : <FiHeart size={16} />
                                    }

                                </button>
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-full h-44 object-contain"
                                />
                            </div>

                            <button className="mt-3 bg-orange-500 text-white text-xs px-3 py-1 rounded-full">
                                Xit savdo
                            </button>

                            <Link to={`/product/${item.id}`} className="relative z-10 block"><h3 className="mt-3 text-sm line-clamp-2">{item.name}</h3></Link>
                            <p className="text-gray-400 text-xs mt-1">★ Sharh yo'q</p>

                            <p className="text-xs bg-gray-100 inline-block px-2 py-1 rounded-2xl mt-2">
                                <span>{formatNumber(Math.floor(item.price / 12))} so'mdan</span>

                                <span className="ml-1">18 /oy</span>

                            </p>

                            <div className="flex items-center justify-between mt-3">
                                <p className="text-lg font-bold">{formatNumber(item.price)} so'm</p>
                                <button onClick={() => mutatio.mutate(item)} className="border border-yellow-400 text-yellow-500 rounded-xl p-2 ">
                                    {
                                        item.basket ? <FaShoppingCart className='text-amber-300' size={18} /> : <FiShoppingCart size={18} />
                                    }
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <button className="absolute -right-4 top-1/2 -translate-y-1/2 bg-white shadow rounded-full p-2">
                    <FiChevronRight />
                </button>
            </div>
        </div>
    );
}
