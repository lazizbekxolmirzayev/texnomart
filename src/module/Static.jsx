import React from 'react'

export default function Static() {
    return (
        <div className='px-7'>            
            <div className='bg-gray-100  rounded-2xl flex  justify-evenly px-20'>
                <div>
                    <img src="https://texnomart.uz/_nuxt/img/phone-min.f0f6444.png" alt="" />
                </div>
                <div>
                    <h4 className='text-5xl font-bold pt-10'>Ilovani yuklang</h4>
                    <p className='text-[18px] py-10'>Haridlarni uydan chiqmagan holda mobil ilova orqali amalga oshiring!</p>
                    <div className='flex items-center '>
                        <img className='w-28' src="https://texnomart.uz/_nuxt/img/app-qr-code-2x.a7afd32.png" alt="" />
                        <p className='text-gray-600'>QR kodni skanerlang va ilovani yuklab oling</p>
                    </div>
                    <div className='pt-10 flex gap-6 '>
                        <img src="https://texnomart.uz/_nuxt/img/googleplay-uz.cef911a.svg" alt="" /><img src="https://texnomart.uz/_nuxt/img/appstore-uz.6b05900.svg"alt="" /><img src="https://texnomart.uz/_nuxt/img/appgallery-uz.cfa0554.svg" alt="" />
                    </div>
                </div>
            </div>
        </div>
    )
}
