import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';



function About() {
  const sectionRef = useRef(null);

  useEffect(() => {

    gsap.fromTo(
      sectionRef.current,
      { x: "-100vw", opacity: 0 },
      {
        x: 0,
        opacity: 1,
        ease: "power4.out",

        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "bottom 80%",
          scrub: true,     
          markers: true,
        },
      }
    );

  }, []);

  return (
    <div
      ref={sectionRef}
      className="h-screen flex items-center justify-center flex-col space-y-5 bg-green-500"
    >
      <p className="text-3xl font-bold">About us</p>
      <button className="bg-red-400 p-2 rounded-2xl transform transition-transform duration-200 ease-in-out hover:scale-105">
        Click me
      </button>
    </div>
  );
}

export default About;
