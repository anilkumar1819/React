import { Router, Routes } from "react-router-dom"
import "./App.css";
import Navbar from "./Components/Navbar"
import Home from "./Components/Home"
import About from "./Components/About"
import Contact from "./Components/Contact"

export default function App(){
  return(
    <div>
      <h1>KodNest Technologies</h1>
      <Navbar />
      <Routes>
        <Router path="/home" element = {<Home />}></Router>
        <Router path="/about" element = {<About />}></Router>
        <Router path="/contact" element = {<Contact />}></Router>
      </Routes>
      
    </div>
  )
}