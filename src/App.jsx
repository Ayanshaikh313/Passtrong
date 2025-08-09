import { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Main from './components/Main'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar/>
    <div className=" [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]">
          <Main/>
          </div>      
    <Footer/>  
    </>
  )
}

export default App
