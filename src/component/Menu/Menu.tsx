import ProductList from "../../Supabase/ProductList"
// import Card from "../Home/Card"
import SectionTitle from "../Home/SectionTitile"


function Menu() {
  return (
    <div className="container mt-20 mx-auto" style={{minHeight: "100vh"}}>
        <div className="mt-25 mb-10"> 
            <SectionTitle title={"Products"} />
        </div>

            <ProductList />
            


    </div>
  )
}

export default Menu