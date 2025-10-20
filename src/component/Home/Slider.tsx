import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "./Home.css"
import Item from "./Item";

import img1 from "../../photo/food/1.jpg"
import img2 from "../../photo/food/2.jpg"
import img3 from "../../photo/food/3.jpg"
import img4 from "../../photo/food/4.jpg"
import img5 from "../../photo/food/5.jpg"
import img6 from "../../photo/food/6.jpg"
import { useNavigate } from "react-router";


function Slider() {

    const nav = useNavigate()


  return (

          <div className="Slider">
            <Swiper
              modules={[Autoplay, Pagination, Navigation]}
              autoplay={{
                delay: 2000,
                pauseOnMouseEnter: true,
              }}
              pagination={{
                clickable: true
              }}
              loop={true}

              navigation={{
                prevEl: '.FeaturedProducts .SecTitle .navigation .slideToLeft',
                nextEl: '.FeaturedProducts .SecTitle .navigation .slideToRight'
              }}


              spaceBetween={40}

              breakpoints={{  // used to how many slides are showen in more responsive
                480: {
                  slidesPerView: 1
                },
                640: {
                  slidesPerView: 2
                },
                768: {
                  slidesPerView: 3
                },
                1024: {
                  slidesPerView: 4
                }
              }}
            >
              <SwiperSlide>
                <Item img={img1} name={"صنية ماريا 2"} price={"1000"}/>
              </SwiperSlide>
              <SwiperSlide>
                <Item img={img2} name={"صنية البحر الاعظم"} price={"1300"}/>
              </SwiperSlide>
              <SwiperSlide>
                <Item img={img3} name={"صنية ماريا 4"} price={"1100"}/>
              </SwiperSlide>
              <SwiperSlide>
                <Item img={img4} name={"صنية ماريا 3"} price={"1100"}/>
              </SwiperSlide>
              <SwiperSlide>
                <Item img={img5} name={"صنية شرمباوى"} price={"1350"}/>
              </SwiperSlide>
              <SwiperSlide>
                <Item img={img6} name={"صنية بنت البلد"} price={"1200"}/>
              </SwiperSlide>
            </Swiper>

              <div className="flex justify-center items-center my-2">
                <button className="view " onClick={()=> nav("menu")}>View More</button>
              </div>
          </div>
  )
}

export default Slider