import { FaMapMarkerAlt, FaUser, FaHeart, FaShoppingCart, FaBars, FaSearch } from "react-icons/fa";
import { Link, NavLink } from "react-router-dom";


export function NavBar() {
    return (
        <header className="w-full font-sans">
            {/* TOP BAR */}
            <div className="bg-[#2b2b2b] text-[#e5e5e5] text-[13px]">
                <div className="max-w-[1440px] mx-auto px-6 flex items-center justify-between h-10">
                    <div className="flex items-center gap-6">
                        <span className="flex items-center gap-1">
                            <FaMapMarkerAlt className="text-xs" /> Toshkent
                        </span>
                        <span className="hover:text-white cursor-pointer">Bizning do‘konlarimiz</span>
                        <span className="bg-[#3a3a3a] px-2 py-1 rounded cursor-pointer">Yuridik shaxslar uchun</span>
                        <span className="hover:text-white cursor-pointer">To‘lov usullari</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="font-medium">Aloqa markazi: <b>+99899 057 05 54</b></span>
                        <div className="flex items-center gap-1 border border-neutral-600 rounded px-2 py-1 cursor-pointer">
                            <span>O‘Z</span>
                        </div>
                    </div>
                </div>
            </div>


            <div className="bg-white">
                <div className="max-w-[1440px] mx-auto px-6 flex items-center gap-6 h-[88px]">
                    <div className="flex items-center gap-1 text-[30px] font-extrabold">
                        <Link to={"/"}><span className="text-black">texnomart</span></Link>
                        <span className="text-[#ffc400]">*</span>
                    </div>


                    <button className="flex items-center gap-2 bg-[#ffc400] hover:bg-[#ffb800] transition px-5 py-3 rounded-md font-medium text-sm">
                        <FaBars /> Katalog
                    </button>


                    <div className="flex flex-1 max-w-[720px]">
                        <input
                            type="text"
                            placeholder="Qidirish"
                            className="w-full border-[#ffc400] border-2 rounded-l-md px-4 py-2 text-sm focus:outline-none"
                        />
                        <button className="bg-[#ffc400] px-4 rounded-r-md flex items-center justify-center">
                            <FaSearch />
                        </button>
                    </div>


                    <div className="flex items-center gap-8 text-sm ml-auto">
                        <NavLink to={"Signup"}>
                            <div className="flex flex-col items-center gap-1 cursor-pointer">
                                <FaUser className="text-lg" />
                                <span>Kirish</span>
                            </div>
                        </NavLink>
                        <NavLink to={"Like"}>
                            <div className="flex flex-col items-center gap-1 cursor-pointer">
                                <FaHeart className="text-lg" />
                                <span>Sevimlilar</span>

                            </div>
                        </NavLink>
                        <NavLink to={"Bascet"}>
                            <div className="flex flex-col items-center gap-1 cursor-pointer">
                                <FaShoppingCart className="text-lg" />
                                <span>Savatcha</span>
                            </div>
                        </NavLink>
                    </div>
                </div>
            </div>
        </header>
    );
}

export default NavBar;