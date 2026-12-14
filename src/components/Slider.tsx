"use client";

import Image from "next/image";
import { A11y, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import slide01Img from "@/../public/img/slide01.jpg";
import slide02Img from "@/../public/img/slide02.jpg";
import slide03Img from "@/../public/img/slide03.jpg";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Slider = () => {
  const slideImgArr = [
    { src: slide01Img, className: "", message: "徹底した情報管理と秘密厳守", message2: "" },
    {
      src: slide02Img,
      className: "opacity-40",
      message: "地域に密着、地域と共に歩む",
      message2: "",
    },
    {
      src: slide03Img,
      className: "opacity-40",
      message: "問題やトラブルの解決に向け",
      message2: "全力でサポートいたします。",
    },
  ];

  return (
    <>
      {/* スライダー本体 */}
      <Swiper
        id="swiper"
        modules={[Navigation, Pagination, A11y]}
        loop={true}
        spaceBetween={50}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
      >
        {slideImgArr.map((item, i) => {
          return (
            <SwiperSlide key={i}>
              <div className="relative text-[0px] -tracking-[0px] leading-[0px] bg-gray-800">
                <Image
                  src={item.src}
                  alt=""
                  width={1900}
                  height={600}
                  sizes="100vw"
                  className={`w-full h-auto ${item.className}`}
                />
                <div className="flex absolute top-0 bottom-0 justify-center items-center w-full text-lg font-bold tracking-widest leading-normal text-white md:text-3xl">
                  {`${item.message}`}
                  <br />
                  {`${item.message2}`}
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </>
  );
};

export default Slider;
