import React, { useEffect, useState } from 'react'
import NewProduct from './NewProduct'
import axiosInstance from '../service/axiosInstance';

export default function Toplamlar({ products }) {
  const [data, setData] = useState([]);

  const axiosData = async () => {
    try {
      const res = await axiosInstance.get("/texnomart");
      setData(res.data); // 👈 MUHIM
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    axiosData(); // 👈 MUHIM
  }, []);

  return (
    <div className="px-7">
      <div className="flex justify-between items-center mb-6 pt-10">
        <h3 className="text-2xl font-semibold">To'plamlar</h3>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="bg-amber-400 text-black rounded-full px-4 py-2 text-sm font-medium cursor-pointer hover:bg-amber-500 transition">
          1+1
        </div>
        <div className="border border-gray-300 rounded-full px-4 py-2 text-sm cursor-pointer hover:bg-gray-100 transition">
          Toza va sof havo
        </div>
      </div>

      <NewProduct products={data.filter(item => item.category === "New")} />
    </div>
  );
}
