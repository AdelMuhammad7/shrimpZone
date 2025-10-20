
import { FaStar } from "react-icons/fa";
import { FaStarHalfAlt } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";

type ProductType = {
  name: string;
  price: string;
  img: string;
};

function Item({img , name , price}: ProductType) {
  return (
    <div  className="bordermx-auto p-5 flex flex-col justify-center items-center rounded-xl bg-white  shadow-lg outline outline-black/5 dark:bg-slate-800 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10">
        <div>
            <img className="size-50 rounded-2xl" src={img} alt="" />
        </div>

        <div className="flex flex-col justify-center items-center gap-2">
            <strong> {name} </strong>

            <div className="flex justify-center items-center text-yellow-500">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStarHalfAlt />
            </div>
            
            <p className="font-bold text-blue-800">{price}.00 EGP</p>

            <button 
                className="flex justify-center items-center gap-2 text-orange-700 font-medium border border-amber-600 p-1 px-2 rounded-md cursor-pointer hover:bg-orange-400 hover:text-white transition duration-400 ease-linear uppercase"> 
                <i><FaCartShopping /></i> Add to Cart
            </button>

        </div>
    </div>
  )
}

export default Item