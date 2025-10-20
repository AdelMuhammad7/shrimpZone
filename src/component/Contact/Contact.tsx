import { FaPhoneAlt, FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaClock } from "react-icons/fa";
import { FaFacebook, FaInstagram, FaTiktok } from "react-icons/fa6";
import SectionTitle from "../Home/SectionTitile";
import { Link } from "react-router-dom";

function Contact() {
  return (
    <section className="min-h-screen p-6 bg-white text-gray-800 my-15">
      <div className="max-w-4xl mx-auto space-y-10">
        <SectionTitle title={"Contact Us"} />
        <p className="text-center text-lg font-bold text-orange-600">We’d love to hear from you!</p>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <FaMapMarkerAlt className="text-orange-600 mt-1" />
              <div>
                <h4 className="font-semibold">Our Location</h4>
                <p>123 Seafood Street, Cairo, Egypt</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <FaPhoneAlt className="text-orange-600 mt-1" />
              <div>
                <h4 className="font-semibold">Phone</h4>
                <p>+20 100 123 4567</p>
                <p>+20 122 987 6543</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <FaWhatsapp className="text-green-600 mt-1" />
              <div>
                <h4 className="font-semibold">WhatsApp</h4>
                <p>+20 100 123 4567 (12 PM – 12 AM)</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <FaEnvelope className="text-orange-600 mt-1" />
              <div>
                <h4 className="font-semibold">Email</h4>
                <p>info@shrimpzone.com</p>
                <p>orders@shrimpzone.com</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <FaClock className="text-orange-600 mt-1" />
              <div>
                <h4 className="font-semibold">Opening Hours</h4>
                <p>Every Day: 12:00 PM – 12:00 AM</p>
              </div>
            </div>

            {/* Social Media */}
            <div className="flex gap-4 pt-4">
              <Link to={""} target="_blank" rel="noopener noreferrer" className="text-blue-600 text-xl"><FaFacebook /></Link>
              <Link to={""} target="_blank" rel="noopener noreferrer" className="text-pink-500 text-xl"><FaInstagram /></Link>
              <Link to={""} target="_blank" rel="noopener noreferrer" className="text-black text-xl"><FaTiktok /></Link>
            </div>
          </div>

          {/* Contact Form */}
          <form className="space-y-4" onSubmit={(e)=> e.preventDefault()}>
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <textarea
              rows={5}
              placeholder="Your Message"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            ></textarea>
            <button
              type="submit"
              className="bg-orange-600 text-white px-6 cursor-pointer py-2 rounded-lg hover:bg-orange-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
