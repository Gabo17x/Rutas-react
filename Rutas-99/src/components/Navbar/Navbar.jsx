// import React from 'react' // Opcional en versiones modernas
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className='navbar'>
        <Link to='/'>Inicio</Link> 
        <Link to='/products'>Productos</Link>
        <Link to='/contacts'>Contacto</Link>
    </nav>
  );
}

export default Navbar;