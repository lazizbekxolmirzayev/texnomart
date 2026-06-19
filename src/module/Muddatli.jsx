import React from 'react'

export default function Muddatli() {
    return (
        <div className='px-7 mt-10 pb-5'>
            <h3 className="text-2xl text-center font-medium mb-7 pt-10">
                Smartfonlar va maishiy texnika muddatli to'lovga
            </h3>
            <div className='flex justify-between py-5'>
                <div className='flex items-center gap-2'>
                    <div>
                        <img src="https://texnomart.uz/_nuxt/img/diagram.8268449.svg" alt="" />
                    </div>
                    <div>
                        <p className='font-medium'>Muddatli to'lovga sotib olish</p>
                        <p className='text-gray-600'>Qulay bo'lib to'lash</p>
                    </div>
                </div>
                <div className='flex items-center gap-2'>
                    <div>
                        <img src="https://texnomart.uz/_nuxt/img/truck.771714e.svg" alt="" />
                    </div>
                    <div>
                        <p className='font-medium'>Bepul yetkazib berish</p>
                        <p className='text-gray-600'>500 000 so‘mdan yuqori buyurtmalar uchun.</p>
                    </div>
                </div>
                <div className='flex items-center gap-2'>
                    <div>
                        <img src="https://texnomart.uz/_nuxt/img/warranty.1819e8f.svg" alt="" />
                    </div>
                    <div>
                        <p className='font-medium'>Mahsulotlar uchun kafolat</p>
                        <p className='text-gray-600'>Vakolatli ta’mirlash yoki almashtirish</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
