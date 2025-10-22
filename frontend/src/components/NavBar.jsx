import React, { useState, useRef, useEffect } from "react";
import { gsap } from "gsap";
import { Link } from "react-router-dom";
import { Menu, X } from 'lucide-react';
import heroimg from '../../public/images/hero-img.png';

function NavBar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const sidebarRef = useRef();
  const overlayRef = useRef();


  useEffect(() => {
    if (isSidebarOpen) {

      gsap.to(overlayRef.current, {
        opacity: 1,
        duration: 0.3,
        ease: "power1.out"
      });

      gsap.fromTo(
        sidebarRef.current,
        { x: "100%" },
        { x: 0, duration: 0.6, ease: "power3.out" }
      );
    }
  }, [isSidebarOpen]);

  const openSideBar = () => {
    setIsSidebarOpen(true);
  };

  const closeSidebar = () => {

    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.3,
      ease: "power3.in"
    });
    gsap.to(sidebarRef.current, {
      x: "100%",
      duration: 0.5,
      ease: "power3.in",
      onComplete: () => {
        setIsSidebarOpen(false);
      },
    });
  };

  return (
    <div className="relative">
      {/* desktop view */}
      <nav className="hidden lg:flex justify-between ">
        <div className="">
          <img src={heroimg} height="100" width="100" className="p-5" />
        </div>

        <div className="p-5 space-x-14 flex items-center text-2xl">
          <Link to="/about">About us</Link>
          <Link to="/services">Services</Link>
          <Link to="/portfolio">Portfolio</Link>
          <Link to="/team">Team</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="bg-amber-600"></div>
      </nav>

      {/* mobile view */}
      <nav className="lg:hidden flex justify-end w-full">
        <div className="p-5 flex">
          <button onClick={openSideBar} className="">
            <Menu className="h-10 w-10 text-orange-500" />
          </button>


          <div
            ref={overlayRef}
            className={`fixed inset-0 bg-black/80 z-40 ${isSidebarOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
            style={{ opacity: 0 }}
            onClick={closeSidebar}
          />

          <div
            ref={sidebarRef}
            className="fixed right-0 top-0 h-screen bg-orange-500 z-50 flex w-2/3 justify-end"
            style={{ transform: 'translateX(100%)' }}
          >
            <div className="m-10 flex flex-col text-2xl space-y-5 items-end">
              <button onClick={closeSidebar}>
                <X className="h-8 w-8" />
              </button>

              <Link to="/about" onClick={closeSidebar}>
                About us
              </Link>

              <Link to="/services" onClick={closeSidebar}>
                Services
              </Link>

              <Link to="/portfolio" onClick={closeSidebar}>
                Portfolio
              </Link>

              <Link to="/team" onClick={closeSidebar}>
                Team
              </Link>

              <Link to="/contact" onClick={closeSidebar}>
                Contact
              </Link>
            </div>
          </div>
        </div>
      </nav >
    </div >
  );
}

export default NavBar;