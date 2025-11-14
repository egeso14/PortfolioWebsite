"use client"

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from "@gsap/react";
import { Container } from 'postcss';
import runAnim from '../../../public/Sprites/Run.png';
gsap.registerPlugin(useGSAP);



const SpriteAnimation = () => {
  const spriteRef = useRef(null);
  const totalFrames = 8; // Total number of frames in the sprite sheet
  const frameWidth = 140; // Width of each frame
  const animationSpeed1 = 0.1; // Time per frame in seconds
  let animationSpeed2 = 1.5;
  const animationSpeed3 = 14;
  

  useGSAP(() => {
    const sprite = spriteRef.current;
    let frame = 0;
    let x = 120;

    const animate = () => {
      frame = (frame + 1) % totalFrames;
      gsap.set(sprite, {
        backgroundPositionX: -frame * frameWidth - frame * 20,
        
      });
      setTimeout(animate, animationSpeed1 * 1000);
    };
    const moveX = () => {
      gsap.to(sprite, {
        x: x,
        duration: animationSpeed2,
        onComplete: () => {
          x =  x * -1 * 0.8;
          
          gsap.set(sprite, {
            scaleX: x < 0 ? -1 : 1,
          })
          moveX();
        },
      });
    }
    const moveY = () => {
      let y = -500;
      gsap.to(sprite, {
        y: y,
        duration: animationSpeed3,
      })
    }
    moveY();
    moveX();
    animate();
  }, []);

  return (
    <div 
      ref={spriteRef}
      className="w-[128px] h-[128px] bg-no-repeat bg-center absolute top-3/4 left-1/4"
      style={{
        backgroundImage: 'url(/Sprites/Run.png)'
        , // Update this path to the correct location
        backgroundPosition: '0px 0px',
      
      }}
    >
       
    </div>
  );
};

export default SpriteAnimation;

