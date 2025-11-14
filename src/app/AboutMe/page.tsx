"use client"
import React, { ReactElement, ReactNode, use, useCallback } from 'react'
import { useRef, useEffect, useState } from 'react'
import styles from "./aboutMePage.module.css"
import classNames from 'classnames'
import { gsap } from 'gsap';
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(useGSAP);
import TechStack from '../../Components/AboutMe/TechStack';
import AboutMe from '@/Components/AboutMe/AboutMeIntro'




const Components = [<AboutMe key={0}/>, <TechStack key={1}/>]

const AboutMePage= () => {
    

    
    
    
    
   
    const [isLoading, setIsLoading] = useState(false);
    const [componentIndex, setComponentIndex] = useState(0);
    

    const contentRef = useRef(null);
   
   


    
      
      const handleClick = async () => {
        console.log("scrolling");
       
        if (isLoading) return;
        
        
        console.log("scrolling");
        
        
          setIsLoading(true);
           
         
    
          // Slide up old content
          gsap.to(contentRef.current, {
            y: '-100%',
            duration: 1,
            onComplete: () => {
            const nextIndex = (componentIndex + 1) % Components.length;
            setComponentIndex(nextIndex);
              gsap.set(contentRef.current, { y: '100%' });
              // Slide in new content
              gsap.to(contentRef.current, {
                y: '0%',
                duration: 1,
                onComplete: () => {
                  setIsLoading(false);
                }
              });
            }
          });
        
      };
    
    
   
  
    return (
    
    <main className={classNames(styles.container, "bg-sky-950")} >
    
        <div ref={contentRef} className={styles.content}>
       {Components[componentIndex]}  
        </div>
        
        <svg className={classNames(styles.arrows)}>
              <path className={classNames(styles.a1)} d="M0 0 L30 32 L60 0"></path>
              <path className={classNames(styles.a2)} d="M0 20 L30 52 L60 20"></path>
              <path className={classNames(styles.a3)} d="M0 40 L30 72 L60 40"></path>
        </svg>
        <button onClick={handleClick} className={styles.buttonPos}></button>
    </main>
  )
}

export default AboutMePage


//bg-sky-950
//flex h-screen justify-center items-center