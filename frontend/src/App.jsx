import gsap from "gsap";
import {ScrollTrigger} from 'gsap/all'


import NavBar from "./components/NavBar";
import HeroSection from "./Sections/HeroSections";

gsap.registerPlugin(ScrollTrigger);

function App() {

  return (
    <>
      <NavBar />
      <HeroSection/>
      <div className="h-dvh border border-red-500"></div>
    </>
  )
}

export default App;