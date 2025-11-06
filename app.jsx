import React from "react"
import {BrowserRouter ,Routes,Route} from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import About from "./pages/About"
import User from "./pages/User"
import NotFound from "./components/NotFound"


export default function App() {
  return (
    <div><BrowserRouter>
      <Navbar />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/user" element={<User />} />
          
          <Route path="/user/:id" element={<User />} />
         
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </BrowserRouter></div>
  )
}