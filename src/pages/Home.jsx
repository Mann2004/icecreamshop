import BestSeller from "../component/BestSeller"
import Flavors from "../component/Flavors"
import Falower from "../component/Flavors"
import Footer from "../component/Footer"
import Header from "../component/Header"
import Menu from "../component/Menu"
import Navbar from "../component/Navbar"
import Slider from "../component/Slider"

import Subscribe from "../component/Subscribe"

function Home(){
    return(
        <>
    
 
      <Header/>
      <Navbar/>
      <Slider/>
      <Menu/>
     <Flavors/>
     <BestSeller/>
      <Subscribe/>
       <Footer/>
 


        </>
    )
}
export default Home