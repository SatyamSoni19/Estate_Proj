import { Route, Routes } from "react-router-dom"
import Header from "./components/Header"
import About from "./pages/About"
import Projects from "./pages/Projects"
import Testimonials from "./pages/Testimonials"
import Contact from "./pages/Contact"


function App() {
  return (
    <div className="w-screen h-auto overflow-hidden">

    <Routes>
        <Route path="/" element={<Header/>}/>
        <Route path="/About" element={<About/>}/>
        <Route path="/Projects" element={<Projects/>}/>
        <Route path="/Testimonials" element={<Testimonials/>}/>
        <Route path="/Contact" element={<Contact/>}/>
        <Route path='*' element="Not Found" />
    </Routes>

    </div>
  )
}

export default App
