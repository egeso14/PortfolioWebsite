"use client"
import React, { ReactHTMLElement } from 'react'
import { useRef } from 'react'
import styles from "./AboutMeIntro.module.css"
import classNames from 'classnames'
import { gsap } from 'gsap';
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(useGSAP);
import TechStack from './TechStack';
import { get } from 'http'


const AboutMe = () => {
  
    
    const spriteRef = useRef(null);
    const parentRef = useRef(null);
    const totalFrames = 8; // Total number of frames in the sprite sheet
    const frameWidth = 128; // Width of each frame
    const animationSpeed = 1.5; // Time per frame in seconds
    const animationSpeed2 = 0.3;
    
    


    useGSAP(() => {
        const sprite = spriteRef.current;
        const animate1 = () => {
            
            gsap.to(sprite, {
                duration: animationSpeed,
                top: "86%",
                onComplete: cornerLB1
            });   
        };
        const animate2 = () => {
            
            gsap.to(sprite, {
                duration: animationSpeed,
                left: "86%",
                onComplete: cornerRB1
            });
        }
        const animate3 = () => {
            gsap.to(sprite, {
                duration: animationSpeed,
                top: 0,
                onComplete: cornerRT1
        
            });
        }
        const animate4 = () => {
            
            gsap.to(sprite, {
                duration: animationSpeed,
                left: 0,
                onComplete: cornerLT1
            });
        }


        const cornerLB1 = () => {
            gsap.to(sprite, {
                duration: animationSpeed2,
                height: "2%",
                top: "98%",
                onComplete: cornerLB2
            });
        }
        const cornerLB2 = () => {
            gsap.to(sprite, {
                duration: animationSpeed2,
                width: "14%",
                onComplete: animate2
            });
        }
        const cornerRB1 = () => {
           
            gsap.to(sprite, {
                duration: animationSpeed2,
                width: "1.5%",
                left: "98.5%",
                onComplete: cornerRB2
            });
        }
        const cornerRB2 = () => {
            gsap.to(sprite, {
                duration: animationSpeed2,
                height: "14%",
                top: "86%",
                onComplete: animate3
            });
        }
        const cornerRT1 = ()=> {
            gsap.to(sprite, {
                duration: animationSpeed2,
                height: "2%",
                onComplete: cornerRT2
            });
        }
        const cornerRT2 = () => {
            gsap.to(sprite, {
                duration: animationSpeed2,
                width: "14%",
                left: "86%",
                onComplete: animate4
            });
        }
        const cornerLT1 = () => {
            
            gsap.to(sprite, {
                duration: animationSpeed2,
                width: "1.5%",
                left: 0,
                onComplete: cornerLT2
            });
        }
        const cornerLT2 = () => {
            gsap.to(sprite, {
                duration: animationSpeed2,
                height: "14%",
                top: 0,
                onComplete: animate1
            });
        }
        
        
        
        
    animate1()
    }, [])
  
    return (
    <main className={classNames("h-screen","w-full", "overflow-y-scroll")}>
        <div className={classNames(styles.glassEffect, styles.profilePicPos, styles.profilePicDimensions, "relative")} ref={parentRef}>
            <div ref={spriteRef} className={styles.neonTrail} ></div>
            <img src="/AboutMePics/profilePic.jpeg" alt="picture of me!" className=" rounded-md" />
        </div>
        <div className={classNames(styles.glassEffect, "w-[38%]", "font-light", "tracking-wide", styles.introParagraphPos, "pl-[1%]", "pr-[1.5%]", "pt-[2.5vh]", "pb-[2vh]", "absolute")}>
                
            
            <p className="text-zinc-50">Thank you for taking the time to know me.</p>
            
            <hr className={styles.neonLine}></hr>
            
            <p className="text-zinc-200">I'm Ege, a game developer originally from Istanbul, Turkey. I'll be graduating from Northwestern University soon. 
                During my time here, I rediscovered I was capable of wading through tides life, and found passion for a future I could shape.
                I'll be taking these lessons with me wherever my career in the game industry takes me next. Games are what I love. I still remember my first steps into Orgrimmar, 
                the magic and marvel I felt at the scope of this word. I remember the voicelines of Teemo, obviosuly in Turkish, and the fights I had with my friends when they tried to play him.
                I remember the power I knew I had within my grasp when I installed my first minecraft mod, and the awe I felt when my first game came to life. I want to make games that give people such precious experiences.
                I also love the process to boot, writing bad code, having it break, and writing a better version the next time. It's an endless world, and I am privilaged to be part of it.
            </p>
            <br></br>
            <p className="text-zinc-200">
                
    
            </p>
        </div> 
        
        
    </main>
  )
}

export default AboutMe


//bg-sky-950
//flex h-screen justify-center items-center