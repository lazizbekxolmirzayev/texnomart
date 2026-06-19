import { FaFacebookF, FaTelegramPlane, FaInstagram, FaYoutube, FaEnvelope, FaArrowUp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-neutral-800 text-neutral-200 pt-12 mt-10">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-5 gap-8">
        <div>
          <p className="text-sm text-neutral-400">Savolingiz bormi? Qo‘ng‘iroq qiling</p>
          <p className="text-2xl font-bold mt-1">+998 99 057 05 54</p>
          <div className="flex gap-3 mt-4 text-lg">
            <a className="hover:text-white" href="#"><FaFacebookF /></a>
            <a className="hover:text-white" href="#"><FaTelegramPlane /></a>
            <a className="hover:text-white" href="#"><FaInstagram /></a>
            <a className="hover:text-white" href="#"><FaYoutube /></a>
            <a className="hover:text-white" href="#"><FaEnvelope /></a>
          </div>
        </div>

      
        <div>
          <h4 className="font-semibold mb-3">Kompaniya</h4>
          <ul className="space-y-2 text-sm text-neutral-400">
            <li>Yuridik shaxslar uchun</li>
            <li>Biz haqimizda</li>
            <li>Yangiliklar va bloglar</li>
            <li>IMEI ni tekshirish</li>
            <li>Texnomartda ishlash</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Ma'lumot</h4>
          <ul className="space-y-2 text-sm text-neutral-400">
            <li>Bepul yetkazib berish</li>
            <li>Xizmat ko‘rsatish markazlari</li>
            <li>Shaxsiy kabinet</li>
            <li>Aloqa raqamlari</li>
            <li>Ommaviy taklif shartnomasi</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Haridorga yordam</h4>
          <ul className="space-y-2 text-sm text-neutral-400">
            <li>Maxsulotni qaytarish</li>
            <li>Mahsulotlar uchun kafolat</li>
            <li>Do‘konlar manzillari</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Ilovani yuklab olish</h4>
          <div className="bg-white p-2 rounded w-28 h-28 mb-3"></div>
          <p className="text-xs text-neutral-400">Yuklab olish uchun QR-kodni skanerlang</p>
          <div className="flex gap-2 mt-3">
            <div className="w-10 h-10 bg-neutral-700 rounded"></div>
            <div className="w-10 h-10 bg-neutral-700 rounded"></div>
            <div className="w-10 h-10 bg-neutral-700 rounded"></div>
          </div>
        </div>
      </div>

      <div className="border-t border-neutral-700 mt-10 py-4 text-xs text-neutral-400 flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto px-4">
        <p>2016–2026 © texnomart.uz. Barcha huquqlar himoyalangan.Loyiha boshligi Lazizbek Xolmirzayev  </p>
        <button className="mt-3 md:mt-0 w-10 h-10 rounded-full bg-yellow-400 text-black flex items-center justify-center">
          <FaArrowUp />
        </button>
      </div>
    </footer>
  );
}
