// import React from 'react' // Opcional en versiones modernas
import { Routes, Route } from 'react-router-dom';
import Header from "./components/Header/Header";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Home from "./Pages/Home";
import Product from "./Pages/Product";
import Contact from "./Pages/Contact";
import Male from "./Pages/Male";
import Female from './Pages/Female';

const App = () => {
  return (
    <>
        <Header/>
        <Navbar/>
        
        <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/products' element={<Product/>}>
              <Route path='male' element={<Male/>}/>
              <Route path='female' element={<Female/>}/>
            </Route>
            <Route path='/contacts' element={<Contact/>}/>
            
        </Routes>

        <Footer/>
    </>
  )
}

export default App;