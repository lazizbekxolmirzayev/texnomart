import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";
export default function HeaderCarousel() {
  return (
    <div className="w-full max-w-[1300px] mx-auto mt-6 pb-10">
      <Swiper
        modules={[Pagination, Autoplay]}
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000 }}
        loop
        className="h-[350px] rounded-xl overflow-hidden"
      >
        <SwiperSlide>
          <img
            src="https://mini-io-api.texnomart.uz/newcontent/slider/418/ou3DXbBW56fEWx3xfGLf6zOsP0w7rZTR3UXTCbjC.webp"
            className="w-full h-full object-cover"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            src="https://mini-io-api.texnomart.uz/newcontent/slider/417/tup4bOPIHxNMwFZticlbFUr3lMkdYOrg5boAfKBa.webp"
            className="w-full h-full object-cover"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            src="https://mini-io-api.texnomart.uz/newcontent/slider/353/xnoV6GH7LvFlDRpDpsshAaebZk9RQ4t6oVQLq83i.webp"
            className="w-full h-full object-cover"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            src="https://mini-io-api.texnomart.uz/newcontent/slider/390/X3Pn55QvuZBUKLg0R9qMoKghZT9WoeFu5UqBJmPK.webp"
            className="w-full h-full object-cover"
          />
        </SwiperSlide>
      </Swiper>
    </div>
  );
}