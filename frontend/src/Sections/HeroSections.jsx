import { useGSAP } from '@gsap/react'
import { SplitText } from 'gsap/all'
import gsap from 'gsap'

function HeroSection() {

    useGSAP(() => {
        const titleSplit = SplitText.create(".hero-title", { //spilt the text from char to char 
            type: "chars",
        })
        const tl = gsap.timeline({  //animation foe everything stars after a dely of 1 sec
            delay: 1,
        })

        tl.to(".hero-content", {  //animation for the total hero content  
            opacity: 1,
            y: 0,
            ease: "power1.inOut"

        }).to(".hero-text-scroll", {    //animation for the Protien + Caffine
            duration: 1,
            clipPath: "polygon(0% 0%,100% 0%,100% 100%,0% 100%)",
            ease: "circ.out"

        }, "-=0.5") //start id 0.5 secs before the last animation stops
        .from(titleSplit.chars, {  // //animation for the heading Freaking delicious
                    yPercent: 200,
                    stagger: 0.02,
                    ease: "power2.out"
                }, "-=0.5")

        const heroTl = gsap.timeline({  //create the time line
            scrollTrigger: {
                trigger: ".hero-container",
                start: "1% top",
                end: "bottom top",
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
        <section className="bg-main-bg">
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

export default HeroSection;