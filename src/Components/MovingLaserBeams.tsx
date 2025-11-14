"use client"
import React, { use, useRef } from "react";
import classNames from "classnames";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import styles from "./MovingLaserBeams.module.css";

function MovingLaserBeams() {
    let trail1 = useRef(null);
    let trail2 = useRef(null);
    let destination1 = useRef(2250);
    let destination2 = useRef(-2250);


    useGSAP(() => {
        
        const move1 = () => {
            gsap.to(trail1.current, {
                duration: 4,
                x: destination1.current,
                repeat: -1,
                ease: "linear"
                
                
            });
        }

        const move2 = () => {
            gsap.to(trail2.current, {
                duration: 4,
                x: destination2.current,
                repeat: -1,
                ease: "linear"
                
                
            });
        }
        move1();
        move2();
            
    }, []);

    return (
        <div>
            <div className={classNames(styles.neonTrail1)} ref={trail1} />
            
            <div className={classNames(styles.neonTrail2)} ref={trail2}></div>
        </div>
    )
}
export default MovingLaserBeams;