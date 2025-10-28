"use client"
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import Image from "next/image";
import Navbar from "../Navbar/Navbar";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade"
export default function Home() {
  const imageSlidesHeroSection = [
    {
      id: 1,
      image: "/dietician.jpg",
    },
    {
      id: 2,
      image: "/nurse.png",
    },
  ]
  return (
    <section>
      <div className="relative w-full h-96">
        {/* Slider as the background */}
        <Swiper
          spaceBetween={10}
          slidesPerView={1}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          modules={[Autoplay, Pagination, Navigation, EffectFade]}
          // pagination={{ clickable: true }}
          // navigation
          className="w-full h-full"
          effect="fade"
        >
          {imageSlidesHeroSection.map((image) => (
            <SwiperSlide key={image.id}>
                <Image
                  src={image.image}
                  alt="slide"
                  fill
                  priority
                  // width={1920}
                  // height={1080}
                  className="object-cover"
                />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Text overlay */}
        <div className="bg-black/50 absolute inset-0 flex flex-col items-center justify-center text-white z-10 text-center">
          <h1 className=" text-lg md:text-2xl drop-shadow-md mb-3">Welcome to</h1>
          <h2 className="text-2xl md:text-5xl font-bold mb-4 drop-shadow-lg">
            IMMACULATE HEART OF MARY SPECIALIST HOSPITAL, NKPOR
          </h2>
        </div>
      </div>
    </section>
  );
}
