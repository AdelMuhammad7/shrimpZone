import { createBrowserRouter, RouterProvider } from "react-router"
import Layout from "./Layout"
import Home from "./component/Home/Home"
import Menu from "./component/Menu/Menu"
import About from "./component/About/About"
import Contact from "./component/Contact/Contact"
import ErrorPage from "./component/ErrorPage"



function App() {


  const router = createBrowserRouter([{
    path: "" ,
    element : <Layout /> ,
    errorElement: <ErrorPage />, // ← هنا
    children : [
      {path: "", element : <Home />} ,
      {path: "menu" , element : <Menu />},
      {path: "about" , element : <About />},
      {path: "contact" , element : <Contact />},
    ]
  }])


  return (
    <main style={{overflowX : "hidden"}}>
      <RouterProvider  router={router}/>
    </main>
  )
}

export default App
