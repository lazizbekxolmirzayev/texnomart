import React from 'react'

export default function Bloglar() {
  return (
    <div>

        <div className='pb-10 px-7'>
                <div className="flex justify-between items-center">
                    <h3 className="text-2xl font-medium mb-7 pt-10">
                        Yangiliklar va bloglar
                    </h3>
                    
                </div>

                <div className="flex gap-6">
                    <div className="flex-1">
                        <div className="h-48 overflow-hidden rounded-2xl">
                            <img className="w-full h-full object-cover" src="https://mini-io-api.texnomart.uz/newcontent/image/news/BIK9vN5XmltukjZKopsukhFGTZbt2yec94iUC3FQ.webp" />
                        </div>
                        <p className="text-gray-500 text-sm py-3">09 Dekabr 2025</p>
                        <h4 className="text-xl">
                            Korparativ karta bilan texnomartda xarid qiling
                        </h4>
                    </div>

                    <div className="flex-1">
                        <div className="h-48 overflow-hidden rounded-2xl">
                            <img className="w-full h-full object-cover" src="https://mini-io-api.texnomart.uz/newcontent/image/news/HBjn3EBDquezOOivfUXqos2Fcmf7ainaK6Dvvp9c.webp" />
                        </div>
                        <p className="text-gray-500 text-sm py-3">15 Yanvar 2026</p>
                        <h4 className="text-xl">
                            Kir yuvish mashinasi qulflanganida uning lyukini qanday ochish mumki
                        </h4>
                    </div>

                    <div className="flex-1">
                        <div className="h-48 overflow-hidden rounded-2xl">
                            <img className="w-full h-full object-cover" src="https://mini-io-api.texnomart.uz/newcontent/image/news/62/tI6kYpp3tWMpV743xxP8Qsxywe8h445BpHvPvxMR.webp" />
                        </div>
                        <p className="text-gray-500 text-sm py-3">09 Yanvar 2026</p>
                        <h4 className="text-xl">
                            Yandex stansiyasini televizorga ulaymiz
                        </h4>
                    </div>

                    <div className="flex-1">
                        <div className="h-48 overflow-hidden rounded-2xl">
                            <img className="w-full h-full object-cover" src="https://mini-io-api.texnomart.uz/newcontent/image/news/61/FyHz4AQki96tyLGrnivNRmpFZMEQgtpDcbA06XzL.webp" />
                        </div>
                        <p className="text-gray-500 text-sm py-3">09 Yanvar 2026</p>
                        <h4 className="text-xl">
                            Honor 400 smartfoni tahlili: xususiyatlari, Pro va Lite versiyalari bilan qiyoslash
                        </h4>
                    </div>
                </div>
            </div>
    </div>
  )
}
