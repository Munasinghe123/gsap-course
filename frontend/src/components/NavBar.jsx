import React, { useState, useRef, useEffect } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Link } from "react-router-dom";


function NavBar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const sidebarRef = useRef();

  // Animate sidebar on open/close
  useEffect(() => {
    if (isSidebarOpen) {
      gsap.fromTo(
        sidebarRef.current,
        { x: "100%" },
        { x: 0, duration: 0.6, ease: "power3.out" }
      );
    } else {
      gsap.to(sidebarRef.current, {
        x: "100%",
        duration: 0.4,
        ease: "power3.in",
      });
    }
  }, [isSidebarOpen]);

  return (
    <>
      <nav className="absolute w-full top-5 flex items-center justify-between text-mygreen text-lg z-20 font-klight px-6">
       

      <div className="flex items-center space-x-4">

         
          
          <button onClick={() => setIsSidebarOpen(true)}>
            <svg
              className="w-8 h-auto"
              viewBox="0 0 28 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0 0H27.65V5.219H0V0ZM0 9.39H27.65V14.609H0V9.39ZM0 18.781H27.65V24H0V18.781Z"
                fill="#FF7F00"
              />
            </svg>
          </button>
        </div>
      </nav>

      <div
        ref={sidebarRef}
        className="fixed top-0 right-0 h-full w-[400px] lg:w-[500px] z-40 bg-transparent"
        style={{ transform: "translateX(100%)" }} // start hidden
      >
        

        <svg
          width="606"
          height="1200"
          viewBox="0 0 606 1200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M90.2227 878.61C108.342 820.61 140.819 764.45 160.516 706.61C188.594 624.22 190.29 538.42 161.171 456.16C132.943 376.22 64.0934 293.33 29.1145 214.34C-1.9182 144.29 -14.6974 67.81 24.0767 0H186V1200H139.072C73.8261 1097.53 56.9323 986.387 90.2227 878.61Z"
            fill="#FF7F00"
          />

          <rect x="185" y="0" width="421" height="1200" fill="#FF7F00" />
        </svg>

        <div className="absolute top-80 lg:top-72 left-72 lg:left-80 transform -translate-x-1/2 -translate-y-1/2 text-black flex flex-col text-right">
      
          <a
            onClick={() => setIsSidebarOpen(false)}
            className="text-2xl font-rregular mb-5 cursor-pointer hover:text-black/50"
          >
            x
          </a>

          <a
            href="/"
            className="text-lg lg:text-xl font-rregular mb-5 cursor-pointer hover:text-black/50"
          >
            Start
          </a>

          <div className="relative">
            <div
              onClick={() => setShowDropdown(!showDropdown)}
              className="text-lg lg:text-xl font-rregular mb-5 cursor-pointer hover:text-black/50 flex items-center justify-between"
            >
              Teambuilding
              <svg
                className={`w-4 h-4 ml-2 transform transition-transform duration-200 ${
                  showDropdown ? "rotate-180" : "rotate-0"
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>

            {/* Dropdown Content */}
            <div
              className={`ml-4 overflow-hidden transition-all duration-300 ease-in-out ${
                showDropdown ? "max-h-40 mt-1 mb-5" : "max-h-0"
              }`}
            >
              <div className="flex flex-col space-y-3 text-sm lg:text-base text-black/80">
                <a
                  href="/musikalisches-teambuilding"
                  className="cursor-pointer hover:text-black/50"
                >
                  Musikalisches Teambuilding
                </a>
                <a
                  href="/strategie-workshops"
                  className="cursor-pointer hover:text-black/50"
                >
                  Strategie-Workshop
                </a>
                <a
                  href="/team-event-full-service"
                  className="cursor-pointer hover:text-black/50"
                >
                  Team-Event Full-Service
                </a>
              </div>
            </div>
          </div>

          <a
            href="/ueber-teamstars-teambuilding"
            className="text-lg lg:text-xl font-rregular mb-5 cursor-pointer hover:text-black/50"
          >
            Über TEAMSTARS
          </a>
          <a
            href="/blog"
            className="text-lg lg:text-xl font-rregular mb-5 cursor-pointer hover:text-black/50"
          >
            Blog
          </a>
          <a
            href="/kontakt-beratung"
            className="text-lg lg:text-xl font-rregular mb-5 cursor-pointer hover:text-black/50"
          >
            Kontakt & Beratung
          </a>
          <a
            href="/assessment"
            className="text-lg lg:text-xl text-secondary font-rregular mb-5 cursor-pointer hover:text-black/50"
          >
            Sofort Team-Analyse erhalten!
          </a>
        </div>
      </div>

      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-30"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </>
  );
}

export default NavBar;
