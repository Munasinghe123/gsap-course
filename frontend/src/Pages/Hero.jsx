import { useGSAP } from '@gsap/react'
import { SplitText } from 'gsap/all'
import gsap from 'gsap'

function Hero() {

    useGSAP(() => {
        const titleSplit = SplitText.create(".hero-title", { //spilt the text from char to char 
            type: "chars",
        })

        //animation 1
        const tl = gsap.timeline({  //animation for everything stars after a dely of 1 sec
            delay: 1,
        })
        
        //tween 1
        tl.to(".hero-content", {  //animation for the total hero content  
            opacity: 1,
            y: 0,
            ease: "power1.inOut"
        
        //tween 2    
        }).to(".hero-text-scroll", {    //animation for the Protien + Caffine
            duration: 1,                // to - from css state to gsap values 
            clipPath: "polygon(0% 0%,100% 0%,100% 100%,0% 100%)",
            ease: "circ.out"

        }, "-=0.5" ) //start it 0.5 secs before the previous animation stops
        
        //tween 3
        .from(titleSplit.chars, {  // //animation for the heading Freaking delicious
            yPercent: 200,     //from  - the gsap values to the css state
            stagger: 0.02,     
            ease: "power2.out"
        },"-=0.5" )

        //animation 2  scroll trigger
        const heroTl = gsap.timeline({  //create the time line
            scrollTrigger: {
                trigger: ".hero-container",
                start: "1% top",
                end: "bottom top ",
                scrub: true,
                markers: true
            }
        })
        heroTl.to(".hero-container", {  //add the animations
            rotate: 7,
            scale: 0.9,
            yPercent: 30,
            ease: "power1.inOut"
        })
    })

    return (
        <section className=" bg-amber-600">
            <div className="hero-container">
                <img src="/images/hero-img.png"
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 object-auto scale-100 md:scale-150" />
                <div className="hero-content opacity-0">
                    <div className="overflow-hidden">
                        <h1 className="hero-title">Freaking delicious</h1>
                    </div>
                    <div
                        className='hero-text-scroll'>
                        <div className="hero-subtitle">
                            <h1>Protien + Caffine</h1>
                        </div>
                    </div>

                    <h2>
                        Trust me bro.This stuff is good!!!
                    </h2>
                    <div className="hero-button">Chug this broo</div>
                </div>

            </div>
        </section>

    )
}

export default Hero;