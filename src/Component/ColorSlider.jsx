import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination,Navigation } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

function ColorSlider() {
  return (
    <div className="w-full max-w-5xl mx-auto">
      <Swiper
        modules={[Autoplay, Pagination]}
        slidesPerView={3}             // 👈 show 3 at once
        spaceBetween={20} 
        autoplay={{ delay: 2000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop={true}
        className="h-64 rounded-lg shadow-lg mt-4"
      >
        <SwiperSlide>
          <div className="w-full h-full bg-red-400 flex items-center justify-center rounded-2xl text-white text-2xl font-bold">
            Slide 1
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="w-full h-full bg-blue-400 flex items-center justify-center rounded-2xl text-white text-2xl font-bold">
            Slide 2
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="w-full h-full bg-green-400 flex items-center justify-center rounded-2xl text-white text-2xl font-bold">
            Slide 3
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="w-full h-full bg-yellow-400 flex items-center justify-center rounded-2xl text-white text-2xl font-bold">
            Slide 4
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="w-full h-full bg-purple-400 flex items-center justify-center rounded-2xl text-white text-2xl font-bold">
            Slide 5
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="w-full h-full bg-pink-400 flex items-center justify-center rounded-2xl text-white text-2xl font-bold">
            Slide 6
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}

export default ColorSlider;
