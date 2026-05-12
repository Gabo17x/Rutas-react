// import React from 'react'
import { Link, Outlet } from "react-router-dom"; 

const Product = () => {
  return (
    <>
      <div>
        <h2>Sección de Productos</h2>
        
        <nav>
          <Link to="male">Male</Link>
          <Link to="female">Female</Link>
        </nav>
        
        <Outlet /> 
        
      </div>
    </>
  );
};

export default Product;