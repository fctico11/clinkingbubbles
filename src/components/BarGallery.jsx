import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { TiChevronLeftOutline, TiChevronRightOutline } from "react-icons/ti";

const BarGallery = () => {
  const [swiperInstance, setSwiperInstance] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    if (swiperInstance) swiperInstance.slidePrev();
  };

  const handleNext = () => {
    if (swiperInstance) swiperInstance.slideNext();
  };

  return (
    <div className="mb-4">
                <Swiper
                  spaceBetween={10}
                  slidesPerView={1}
                  pagination={{ clickable: true }}
                  onSwiper={(swiper) => {
                    setSwiperInstance(swiper);
                    setActiveIndex(swiper.activeIndex);
                  }}
                  onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
                >
                  {[
                    {
                      src: "/images/bar1.webp",
                      alt: "Wooden Bar 1",
                      className: "object-[center_90%] sm:object-[center_65%]",
                      text: "Our signature solid wood bar with sleek finishes and customizable decor, captured in its full charm at night.",
                    },
                    {
                      src: "/images/bar2.webp",
                      alt: "Wooden Bar 2",
                      className: "object-center sm:object-[center_30%]",
                      text: "Seen here during the day, a closer look at the premium craftsmanship and attention to detail that sets our bar apart.",
                    },
                    {
                      src: "/images/ariparty.webp",
                      alt: "Wooden Bar Decorated",
                      className: "object-center sm:object-[center_30%]",
                      text: "An example of how we tailor every detail ~ from florals to flair ~ to match your party’s personality and vibe.",
                    },
                    {
                      src: "/images/bar3.webp",
                      alt: "Wooden Bar 3",
                      className: "object-center",
                      text: "Stylish from every angle and an elegant look for any event.",
                    },
                  ].map(({ src, alt, text, className }, i) => (
                    <SwiperSlide key={i}>
                      <div className="relative">
                        <img
                          src={src}
                          alt={alt}
                          className={`w-full h-[350px] sm:h-[500px] object-cover ${className} rounded-md`}
                        />
                        <div className="absolute bottom-0 left-0 right-0 px-4 py-2 backdrop-blur-xs bg-white/10 text-white rounded-b-md text-center">
                          <p className="bubbles-font drop-shadow-[0_0_2px_black] text-sm sm:text-base">
                            {text}
                          </p>
                        </div>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
                <div className="flex items-center justify-center gap-4 mt-3">
                  <button
                    onClick={handlePrev}
                    aria-label="Previous"
                    className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-[#f5f0e6] text-orange-400 text-xl sm:text-2xl"
                  >
                    <TiChevronLeftOutline />
                  </button>
                  <div className="flex gap-2">
                    {[0, 1, 2, 3].map((i) => (
                      <span
                        key={i}
                        className={`w-3 h-3 sm:w-4 sm:h-4 rounded-full ${
                          activeIndex === i
                            ? "bg-orange-400"
                             : "bg-gray-400"
                        }`}
                      ></span>
                    ))}
                  </div>
                  <button
                    onClick={handleNext}
                    aria-label="Next"
                    className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-[#f5f0e6] text-orange-500 text-xl sm:text-2xl"
                  >
                    <TiChevronRightOutline />
                  </button>
                </div>
              </div>
  );
};

export default BarGallery;
