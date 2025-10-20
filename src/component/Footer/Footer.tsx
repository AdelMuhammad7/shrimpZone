import { Link, useNavigate } from "react-router-dom";

import img1 from "../../photo/food/1.jpg";
import img2 from "../../photo/food/2.jpg";
import img3 from "../../photo/food/3.jpg";
import img4 from "../../photo/food/4.jpg";
import img5 from "../../photo/food/5.jpg";
import img6 from "../../photo/food/6.jpg";

interface GalleryImage {
  src: string;
  alt: string;
}

function Footer() {
  const galleryImages: GalleryImage[] = [
    { src: img1, alt: "Delicious shrimp dish 1" },
    { src: img2, alt: "Delicious shrimp dish 2" },
    { src: img3, alt: "Delicious shrimp dish 3" },
    { src: img4, alt: "Delicious shrimp dish 4" },
    { src: img5, alt: "Delicious shrimp dish 5" },
    { src: img6, alt: "Delicious shrimp dish 6" }
  ];

  const nav = useNavigate()

  return (
    <footer className="py-8 px-4 sm:px-6 lg:px-12 xl:px-20 bg-blue-950 text-white">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 max-w-7xl mx-auto">
        {/* About Us Section */}
        <div className="flex flex-col gap-3 sm:gap-4">
          <h3 className="text-xl sm:text-2xl font-bold text-orange-300">
            About Us
          </h3>
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
            It was popularised in the 1960s with the release of Latest sheets containing Lorem Ipsum passage.
          </p>
          <button 
            onClick={()=> {
              nav("about")
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="bg-orange-600 text-white w-fit px-4 py-2 rounded-2xl cursor-pointer hover:bg-white hover:text-orange-600 transition duration-300 ease-linear text-sm sm:text-base font-medium self-start"
          >
            Read More
          </button>
        </div>

        {/* Quick Links Section */}
        <div className="flex flex-col gap-3 sm:gap-4">
          <h3 className="text-xl sm:text-2xl font-bold text-orange-300">
            Quick Links
          </h3>
          <nav>
            <ul className="space-y-2">
              <li>
                <Link 
                  onClick={()=> window.scrollTo({ top: 0, behavior: "smooth" })}
                  to="/" 
                  className="text-gray-300 hover:underline transition duration-300 ease-linear hover:text-orange-500 text-sm sm:text-base block py-1"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link 
                onClick={()=> window.scrollTo({ top: 0, behavior: "smooth" })}
                  to="/menu" 
                  className="text-gray-300 hover:underline transition duration-300 ease-linear hover:text-orange-500 text-sm sm:text-base block py-1"
                >
                  Menu
                </Link>
              </li>
              <li>
                <Link 
                onClick={()=> window.scrollTo({ top: 0, behavior: "smooth" })}
                  to="/about" 
                  className="text-gray-300 hover:underline transition duration-300 ease-linear hover:text-orange-500 text-sm sm:text-base block py-1"
                >
                  About
                </Link>
              </li>
              <li>
                <Link 
                onClick={()=> window.scrollTo({ top: 0, behavior: "smooth" })}
                  to="/contact" 
                  className="text-gray-300 hover:underline transition duration-300 ease-linear hover:text-orange-500 text-sm sm:text-base block py-1"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        {/* Follow Us Section */}
        <div className="flex flex-col gap-3 sm:gap-4">
          <h3 className="text-xl sm:text-2xl font-bold text-orange-300">
            Follow Us
          </h3>
          <nav>
            <ul className="space-y-2">
              <li>
                <Link 
                   to={""}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:underline transition duration-300 ease-linear hover:text-orange-500 text-sm sm:text-base block py-1"
                >
                  Facebook
                </Link>
              </li>
              <li>
                <Link 
                  to={""}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:underline transition duration-300 ease-linear hover:text-orange-500 text-sm sm:text-base block py-1"
                >
                  Instagram
                </Link>
              </li>
              <li>
                <Link 
                  to={""}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:underline transition duration-300 ease-linear hover:text-orange-500 text-sm sm:text-base block py-1"
                >
                  Twitter
                </Link>
              </li>
              <li>
                <Link 
                  to={""}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:underline transition duration-300 ease-linear hover:text-orange-500 text-sm sm:text-base block py-1"
                >
                  YouTube
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        {/* Gallery Section */}
        <div className="flex flex-col gap-3 sm:gap-4 sm:col-span-2 lg:col-span-1">
          <h3 className="text-xl sm:text-2xl font-bold text-orange-300">
            Gallery
          </h3>
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {galleryImages.map((image: GalleryImage, index: number) => (
              <div 
                key={index} 
                className="aspect-square overflow-hidden rounded-lg hover:scale-105 transition-transform duration-300 ease-in-out cursor-pointer group"
              >
                <img 
                  src={image.src} 
                  alt={image.alt}
                  className="w-full h-full object-cover group-hover:brightness-110 transition-all duration-300"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Copyright Section */}
      <div className="mt-8 pt-6 border-t border-blue-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm text-center sm:text-left">
            © {new Date().getFullYear()} Shrimp Zone. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm">
            <Link 
              to="/privacy" 
              className="text-gray-400 hover:text-orange-500 transition duration-300"
            >
              Privacy Policy
            </Link>
            <Link 
              to="/terms" 
              className="text-gray-400 hover:text-orange-500 transition duration-300"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;