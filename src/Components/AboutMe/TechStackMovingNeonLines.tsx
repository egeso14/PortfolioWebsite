import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import styles from './TechStackMovingNeonLines.module.css';
import classNames from 'classnames';


function TechStackMovingNeonLines() {
   
    const spriteRef = useRef(null);
    const totalFrames = 8; // Total number of frames in the sprite sheet
    const frameWidth = 128; // Width of each frame
    const animationSpeed = 1.5; // Time per frame in seconds
    const animationSpeed2 = 0.3;


    useGSAP(() => {
        const sprite = spriteRef.current;
        const animate2 = () => {
            
            gsap.to(sprite, {
                duration: animationSpeed,
                left: 345,
                onComplete: cornerRB1
            });
        }
        const animate3 = () => {
            gsap.to(sprite, {
                duration: animationSpeed,
                top: 200,
                onComplete: cornerRT1
        
            });
        }
        const animate4 = () => {
            
            gsap.to(sprite, {
                duration: animationSpeed,
                left: 200,
                onComplete: cornerLT1
            });
        }


        const cornerLB1 = () => {
            gsap.to(sprite, {
                duration: animationSpeed2,
                height: 8,
                top: 285,
                onComplete: cornerLB2
            });
        }
        const cornerLB2 = () => {
            gsap.to(sprite, {
                duration: animationSpeed2,
                width: 40,
                onComplete: animate2
            });
        }
        const cornerRB1 = () => {
            gsap.to(sprite, {
                duration: animationSpeed2,
                width: 8,
                left: 380,
                onComplete: cornerRB2
            });
        }
        const cornerRB2 = () => {
            gsap.to(sprite, {
                duration: animationSpeed2,
                height: 40,
                top:245,
                onComplete: animate3
            });
        }
        const cornerRT1 = ()=> {
            gsap.to(sprite, {
                duration: animationSpeed2,
                height: 8,
                onComplete: cornerRT2
            });
        }
        const cornerRT2 = () => {
            gsap.to(sprite, {
                duration: animationSpeed2,
                width: 40,
                left: 340,
                onComplete: animate4
            });
        }
        const cornerLT1 = () => {
            gsap.to(sprite, {
                duration: animationSpeed2,
                width: 8,
                onComplete: cornerLT2
            });
        }
        const cornerLT2 = () => {
            gsap.to(sprite, {
                duration: animationSpeed2,
                height: 40,
                top: 100,
                onComplete: animate3
            });
        }
        
        
        
        
    animate4()
    }, [])
    return (
        <div 
        ref={spriteRef}
        className={classNames(styles.neonTrail)}
        >
        </div>
    ) }
export default TechStackMovingNeonLines;