import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
export const TextSplit = ({ title }) => {
    const headingRef = useRef(null);

    useEffect(() => {
        const el = headingRef.current;
        const text = el.textContent;
        el.innerHTML = "";

        text.split("").forEach((char) => {
            const span = document.createElement("span");
            span.textContent = char === " " ? "\u00A0" : char; // keep spaces visible
            el.appendChild(span);
        });

        gsap.fromTo(
            el.querySelectorAll("span"),
            { opacity: 0, x: -20 },
            {
                opacity: 1,
                x: 0,
                ease: "power2.out",
                duration: 0.8,
                stagger: 0.05,
                scrollTrigger: {
                    trigger: el,
                    start: "top 85%",
                    toggleActions: "play none none reverse",
                },
            }
        );
    }, []);
    return (
        <div  className='text_split' ref={headingRef}>{title ? title : 'title'}</div>
    )
}
