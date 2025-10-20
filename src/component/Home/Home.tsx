import SectionTitile from "./SectionTitile";
import OurService from "./OurService";
import Video from "./Video";
import Slider from "./Slider";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "./Home.css"
import { useEffect } from "react";

import AOS from "aos";
import "aos/dist/aos.css";


function Home() {
  
  useEffect(() => {
    AOS.init()
  }, [])
  


  return (
    <section style={{ minHeight: "100vh" }}>
      {/* section bg */}
      <Video />

      {/* section top products */}
      <div className="bg-gray-50 py-5"  data-aos="zoom-in" data-aos-duration="1000">

        <div className="my-5 flex flex-col justify-center container m-auto ">
          <SectionTitile title={"Top Products"} />
          
          <Slider />
          
        </div>
      </div>
      
      {/* section our service */}
      <OurService />
    </section>
  );
}

export default Home;
