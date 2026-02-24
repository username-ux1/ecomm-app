import { Routes, Route, HashRouter } from "react-router-dom";
import Home from "./components/Home";

import "./components/styles.css"
import Login from "./components/Login";
import Cart from "./components/Cart";
import Products1 from "./components/Products1";
import Signup from "./components/Signup";
import Header from "./components/Header";
import Footer from "./components/Footer";



function App() {
  return (
    
    <HashRouter>
    <Header/>
      <Routes>
        
        <Route path="/" element={<Home />}/>  
      
        <Route path="login" element={<Login/>}/>
        <Route path="cart" element={<Cart/>}/>
       <Route path="Products1" element={<Products1/>}/>
       <Route path="signup" element={<Signup/>}/>
      </Routes>
      <Footer/>
   </HashRouter>
   
  );
}

export default App;
// import Products from "./components/Products";
/* <Route path="products" element={<Products />} />  */
