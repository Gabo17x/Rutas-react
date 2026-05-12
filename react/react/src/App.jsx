//import React from 'react'
import Header from "./componentes/Header"
import { Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Navbar from "./componentes/Navbar"
const App = () => {
  return (
    <>
      <Header/>
    <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}/>
      </Routes>
    </>
  )
}

export default App

