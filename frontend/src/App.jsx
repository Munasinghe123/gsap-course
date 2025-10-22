import gsap from "gsap";
import { ScrollTrigger } from 'gsap/all'
import { BrowserRouter, Routes, Route } from "react-router-dom";


import NavBar from "./components/NavBar";
import HeroSection from "./Sections/HeroSections"
import About from "./Pages/About";
 

gsap.registerPlugin(ScrollTrigger);

function App() {

  return (
    <>


      <BrowserRouter>
        <NavBar />
        <HeroSection />
        <Routes>
          <Route path="/about" element={<About />} />
        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App;