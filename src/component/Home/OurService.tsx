import SectionTitle from "./SectionTitile"
import img1 from "../../photo/transport.svg"
import img2 from "../../photo/bag.svg"
import img3 from "../../photo/usd.svg"
import { useEffect } from "react"

import AOS from "aos";
import "aos/dist/aos.css";


function OurService() {

  useEffect(() => {
      AOS.init()
    }, [])


  return (
    <div className="my-5 flex flex-col justify-center container m-auto">
        <SectionTitle title={"Our Services"} />
        

        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-20 sm:px-14 md:px-20 lg:px-28 mt-20 mb-5">

          {/* item one */}
          <div  data-aos="fade-right" data-aos-duration="1000" className="group px-2 bg-gray-50 pt-20 pb-10 flex flex-col justify-center items-center gap-3 shadow-xl rounded-2xl hover:shadow-sm hover:shadow-amber-300 transition duration-300 ease-linear relative hover:rounded-3xl ">
            <b className="font-bold text-2xl text-blue-900 ">Free Home Delivery</b>

            <p className="text-center mb-6">Free delivery on all orders across Cairo</p>

            <button className="px-3 py-2 cursor-pointer  rounded-md bg-blue-950 text-white font-semibold hover:bg-amber-400 hover:text-blue-950 transition duration-300 ease-linear">Read More</button>

            <div className="absolute left-.5 -top-11 transition duration-300 ease-linear group-hover:-translate-y-2 ">
              <img src= {img1} alt="" />
            </div>
          </div>

          {/* item two */}
          <div  data-aos="zoom-in" data-aos-duration="1000" className="group px-2 bg-gray-50 pt-20 pb-10 flex flex-col justify-center items-center gap-3 shadow-xl rounded-2xl hover:shadow-sm hover:shadow-blue-900 transition duration-300 ease-linear relative hover:rounded-3xl ">
            <b className="font-bold text-2xl text-amber-400 ">Fast Service</b>

            <p className="text-center">Enjoy lightning-fast delivery we guarantee speed and satisfaction</p>

            <button className="px-3 py-2 cursor-pointer  rounded-md bg-amber-400 text-white font-semibold hover:bg-blue-950  transition duration-300 ease-linear">Read More</button>

            <div className="absolute left-.5 -top-11 transition duration-300 ease-linear group-hover:-translate-y-2 ">
              <img src= {img2} alt="" />
            </div>
          </div>

          {/* item three */}
          <div data-aos="fade-left" data-aos-duration="1000" className="group px-2 bg-gray-50 pt-20 pb-10 flex flex-col justify-center items-center gap-3 shadow-xl rounded-2xl hover:shadow-sm hover:shadow-amber-300 transition duration-300 ease-linear relative hover:rounded-3xl ">
            <b className="font-bold text-2xl text-blue-900 ">High Quality</b>

            <p className="text-center">We offer high-quality products you can trust with best offer</p>

            <button className="px-3 py-2 cursor-pointer  rounded-md bg-blue-950 text-white font-semibold hover:bg-amber-400 hover:text-blue-950 transition duration-300 ease-linear">Read More</button>

            <div className="absolute left-.5 -top-11 transition duration-300 ease-linear group-hover:-translate-y-2 ">
              <img src= {img3} alt="" />
            </div>
          </div>
          
          
        </div>

    </div>
  )
}

export default OurService