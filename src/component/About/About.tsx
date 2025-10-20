import OurService from "../Home/OurService"
import SectionTitle from "../Home/SectionTitile"

function About() {
  return (
    <div style={{minHeight: "100vh"}}>

        <div className="mt-25 mb-10 sm-mx-5 lg:container lg:mx-auto">
            <SectionTitle title={"About Us"} />
            
            <div className="w-full px-4 py-6 my-5 bg-gray-200 rounded-2xl flex flex-col items-center gap-4 sm:px-6 md:px-8 lg:px-10 max-w-3xl mx-auto">
              
                <h2 className="text-center text-lg sm:text-xl md:text-2xl lg:text-3xl text-orange-500 font-bold leading-snug">
                  Welcome to Shrimp Zone — the home of fresh seafood and unforgettable flavors!
                </h2>

                <p className="text-center text-sm sm:text-base md:text-lg text-gray-700 font-medium leading-relaxed">
                  From the heart of the sea to your plate, we bring you a unique dining experience that blends top-quality ingredients, rich taste, and exceptional service.
                </p>

                <p className="text-center text-sm sm:text-base md:text-lg text-gray-700 font-medium leading-relaxed">
                  At Shrimp Zone, we are passionate about everything shrimp and seafood. Our dishes are prepared by skilled chefs using only the freshest ingredients to ensure every bite is delicious and satisfying.
                </p>
          </div>


        </div>

        <OurService />

    </div>
  )
}

export default About
