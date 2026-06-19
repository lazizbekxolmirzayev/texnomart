import { Alert } from 'flowbite-react'
import React from 'react'
import { Navigate } from 'react-router-dom'

export default function Signup() {
  return (
    <div className='w-screen h-screen bg-gray-200 py-32 '>
      <div className='bg-white mx-auto w-96 h-72 rounded-2xl text-center px-5 '>
        <div className='pt-10 pb-5'>
          <form action="">
            <label className='text-2xl font-bold' >Kirish yoki ro'yxatdan o'tish</label>
            <div className='py-5 '>
              <input className='w-full  border-b border-gray-400 py-2 placeholder:px-2 rounded-2xl' type="number" placeholder='+998 |' />
            </div>
          </form>
          <div className='py-3 pb-5'>
            <button
              onClick={() => {
                alert("keyinroq ko‘rib chiqamiz")
              }}
              className="bg-yellow-300 w-full py-1.5 rounded">
              Kodni olish
            </button>
          </div>
          <a href="/"><button className='text-blue-600'>Ortga qaytish</button></a>
        </div>
      </div>
    </div>
  )
}
