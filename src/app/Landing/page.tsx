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
  const frameWidth = 128; // Width of each frame
  const animationSpeed = 0.1; // Time per frame in seconds

  useGSAP(() => {
    const sprite = spriteRef.current;
    let frame = 0;

    const animate = () => {
      frame = (frame + 1) % totalFrames;
      gsap.to(sprite, {
        duration: animationSpeed,
        backgroundPositionX: -frame * frameWidth,
        onComplete: animate,
      });
    };

    animate();
  }, []);

  return (
    <div
      ref={spriteRef}
      className="w-[128px] h-[128px] bg-no-repeat"
      style={{
        backgroundImage: '/Sprites/Run.png', // Update this path to the correct location
        backgroundPosition: '0px 0px',
      }}
    >
       
    </div>
  );
};

export default SpriteAnimation;
