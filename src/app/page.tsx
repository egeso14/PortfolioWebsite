"use client"

import Image from "next/image";
import SpriteAnimation from "@/Components/SpriteAnimation";
import Background from "@/Components/Background";
import classNames from "classnames";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import React, { ReactElement, ReactHTMLElement, ReactNode, use, useRef } from "react";
import { useEffect } from "react";
import { Container, Root } from "postcss";
import styles from "./mainPage.module.css";
import { useState, memo } from "react";
import next from "next";
import UpdatesCanvas from "@/Components/UpdatesCanvas";
import AnimateShadow from "@/app/Utilities";
import { send } from "process";
import { clear } from "console";



function Home() {
  
  let mounted = useRef<boolean>(false);
  let windowH = useRef<number>(910);
  let windowW = useRef<number>(1728);
  const pulseGroupInterval = 5000;
  const pulseInterval = 500;
  const currentPulse = useRef<number>(0);

  const defaultLineHeight = 0.38;
  const defaultLineWidth =  0.196;
  const timeConstantX = 0.02;
  const timeConstantY = 0.026;
  const timeConstantXPulse = 0.09;
  const timeConstantYPulse = 0.05 ;
  const translateY = (myValue: number) => {return (myValue / 910) * 100}; 
  const translateX = (myValue: number) => {return (myValue / 1728) * 100}; //different behavior depending on the screen size ratios
  const GenTimeFromXLength = (length: number) => {return (length * timeConstantX < 0.3) ? 0.3 : length * timeConstantX};
  const GenTimeFromYLength = (length: number) => {return (Math.abs(length) * timeConstantY < 0.1) ? 0.1 : Math.abs(length) * timeConstantY};
  const GenTimeFromXLengthPulse = (length: number) => {return length * timeConstantXPulse};
  const GenTimeFromYLengthPulse = (length: number) => {return Math.abs(length) * timeConstantYPulse};
  const lines1  = useRef<HTMLDivElement[]>([]); // also keep in mind that shadows should also play y these same rules
  const lines2 = useRef<HTMLDivElement[]>([]);
  const lines3 = useRef<HTMLDivElement[]>([]);
  const pulseIntervalID = useRef<NodeJS.Timeout | null>(null);
  const [checkpoint1, setCheckpoint1] = useState(false);
  const [checkpoint2, setCheckpoint2] = useState(false);
  const [checkpoint3, setCheckpoint3] = useState(false);
  const [updatesCheckpoint, setUpdatesCheckpoint] = useState(false);
  const [drawContact, setDrawContact] = useState(false);
  const [pulse, setPulse] = useState<ReactNode>();


  const gsapAnimation = useRef<GSAPTween[] | null>([]);
  
  const nextRoot = useRef<HTMLDivElement | null>(null);
  
  let target1 = [translateX(989), translateX(1300), translateY(306), translateY(111)]
  let target2 = [translateX(988), translateX(1270), translateY(488), translateY(383)] // these should all be in vh
  let target3 = [translateX(988), translateX(1150), translateY(663), translateY(555)]
  
  // function to rescale lines for window resizing
  
  const lineRef1 = useRef<HTMLDivElement | null>(null);
  const lineRef2 = useRef<HTMLDivElement | null>(null);
  const lineRef3 = useRef<HTMLDivElement | null>(null);
  const parentRef = useRef<HTMLDivElement | null>(null);

  const  nameText = useRef<HTMLHeadingElement| null>(null);
  const gameDevText = useRef<HTMLHeadingElement | null>(null);
  const writerText = useRef<HTMLHeadingElement | null>(null);

  const nameBox = useRef<HTMLDivElement | null>(null);
  const devBox = useRef<HTMLDivElement | null>(null);
  const writerBox = useRef<HTMLDivElement | null>(null);

  const techStackRoot = useRef<HTMLDivElement | null>(null);

  const cableX = useRef(styles.cablex0);
  const cableY = useRef(styles.cabley0);
  const pulseClassName = useRef(styles.pulse);

  const branchRoot1 = useRef<HTMLDivElement | null>(null);
  const branchRoot2 = useRef<HTMLDivElement | null>(null);


  useEffect(() => {
    mounted.current = true;
    windowH.current = window.innerHeight;
    windowW.current = window.innerWidth;

    target1 = [translateX(989), translateX(1300), translateY(307), translateY(111)]
    target2 = [translateX(988), translateX(1270), translateY(488), translateY(383)]
    target2 = [translateX(988), translateX(1270), translateY(488), translateY(383)]
  }, []);

  function FlashText1(){
    gsap.to(nameText.current, {
      duration: 0.5,
      color: "#002e9a",
      textShadow: "0 0 20px #00eeff, 0 0 28px #009df8, 0 0 36px #0046e8, 0 0 44px #0011ff, 0 0 52px #0015ff",
      onComplete: () => {
        gsap.to(nameText.current, {
          duration: 0.5,
          textShadow:  "0 0 10px #00eeff, 0 0 15px #009df8, 0 0 20px #0046e8, 0 0 24px #0011ff, 0 0 30px #0015ff",
        })
        setUpdatesCheckpoint(true);
      }
      
    })
    gsap.set(nameBox.current, {
      boxShadow: "0 0 1px #00eeff, 0 0 1.5px #009df8, 0 0 2px #0046e8, 0 0 2.5px #0011ff, 0 0 3px #0015ff"
    
    
    })
    gsap.to(nameBox.current, {
      duration: 0.5,
      boxShadow: "0 0 20px #00eeff, 0 0 28px #009df8, 0 0 32px #0046e8, 0 0 36px #0011ff, 0 0 40px #0015ff",
    }
    )
    
  }
  function FlashText2(){
    gsap.to(gameDevText.current, {
      duration: 0.5,
      color: "#003bc5",
      textShadow: "0 0 20px #00eeff, 0 0 28px #009df8, 0 0 36px #0046e8, 0 0 44px #0011ff, 0 0 52px #0015ff",
      onComplete: () => {
        gsap.to(gameDevText.current, {
          duration: 0.5,
          textShadow: "0 0 6px #00eeff, 0 0 10px #009df8, 0 0 14px #0046e8, 0 0 16px #0011ff, 0 0 25px #0015ff",
        })
        
      }
    })
    gsap.set(devBox.current, {
      boxShadow: "0 0 1px #00eeff, 0 0 1.5px #009df8, 0 0 2px #0046e8, 0 0 2.5px #0011ff, 0 0 3px #0015ff"
    
    
    })
    gsap.to(devBox.current, {
      duration: 0.5,
      boxShadow: "0 0 10px #00eeff, 0 0 14px #009df8, 0 0 16px #0046e8, 0 0 18px #0011ff, 0 0 22px #0015ff",
      //onComplete: () =>{
        //AnimateShadow(devBox, 1, 1, 1, () => {}) } come back to this later
    }
    )
  }

  function FlashText3(){
    console.log("flashing text 3");
    gsap.to(writerText.current, {
      duration: 0.5,
      color: "#003bc5",
      textShadow: "0 0 20px #00eeff, 0 0 28px #009df8, 0 0 36px #0046e8, 0 0 44px #0011ff, 0 0 52px #0015ff",
      onComplete: () => {
        gsap.to(writerText.current, {
          duration: 0.5,
          textShadow: "0 0 6px #00eeff, 0 0 10px #009df8, 0 0 14px #0046e8, 0 0 16px #0011ff, 0 0 25px #0015ff",
          onComplete: () => {
            console.log("very curious");
            clearInterval(pulseIntervalID.current!);
            
          
          }
        })
      }
    })
    gsap.set(writerBox.current, {
      boxShadow: "0 0 1px #00eeff, 0 0 1.5px #009df8, 0 0 2px #0046e8, 0 0 2.5px #0011ff, 0 0 3px #0015ff"
    
    
    })
    gsap.to(writerBox.current, {
      duration: 0.5,
      boxShadow: "0 0 10px #00eeff, 0 0 14px #009df8, 0 0 16px #0046e8, 0 0 18px #0011ff, 0 0 22px #0015ff",
    }
    )
  }

  function FlashLines(linesIndex: number){
    const linesToFlash = linesIndex === 1 ? lines1.current : linesIndex === 2 ? lines2.current : lines3.current;
    const numberOfLines = linesToFlash.length;
    let counter = 0;
    linesToFlash.forEach((line) => {
      
      gsap.to(line, {
        duration: 0.2,
        opacity: 0.8,
        height: parseInt(line.style.height) > 0.22 ? line.style.height : "0.38vh",
        width: parseInt(line.style.width) > 0.112 ? line.style.width : "0.196vw",
        backgroundColor: "#024892",
        boxShadow: "0 0 4px 4px #009df8, 0 0 6px 6px #0499a3",
        onComplete: () => {
          counter++
          if (counter === numberOfLines){ 
          if (checkpoint3){
            FlashText3();
          }
          else if (checkpoint1 && checkpoint2){
            FlashText2();
          }
          else if (checkpoint1){
            FlashText1();
          }
        }
        
      }});
    })
  }
  

  function SendPulses()
  {
    currentPulse.current++;
    if (currentPulse.current <= 3){
    SendPulse();
    setTimeout(SendPulses, pulseInterval);
    }
    else{
      currentPulse.current = 0;
    }
  }



 function SendPulse()
 {
    let availableTargets = 0;
    
    //decide the target of the pulse
    if (checkpoint3)
    {
      availableTargets = 3;
    }
    else if (checkpoint2)
    {
      availableTargets = 2;
    }
    else if (checkpoint1)
    {
      availableTargets = 1;
    }

    
    let randomNumber = Math.floor(Math.random() * availableTargets);

    // create the pulse line
    let line = document.createElement("div");
    line.className = pulseClassName.current;
    parentRef.current?.appendChild(line);

    
    //parentRef.current?.appendChild(line);
    // set the starting position
    console.log("line.style:", lines1.current[0].style.top);
    
    gsap.set(line, {
      top: lines1.current[0].style.top,
      left: `${parseFloat(lines1.current[0].style.left) - 0.4}vw`,
      width: "0vw",
      height: "0.3vh"
    })

    // recursively iterate over the lines to move along them
    FollowCables(0, randomNumber, line);
 }

 async function FollowCables(currentLines: number, target: number, line: HTMLDivElement){
      const endTarget = target === 0 ? target1 : target === 1 ? target2 : target3;
      const branchingLine = target === currentLines ? null : (currentLines === 0 ? branchRoot1.current : branchRoot2.current);
      const linesList = currentLines === 0 ? lines1 : (currentLines === 1 ? lines2 : lines3);
      console.log("linesList: " + linesList);
      // if this is the first set of lines there will be no resizing in the beginning
      if (currentLines !== 0){
        await ResizePulse(ResizeTypes.ShrinkToRight, line, linesList.current[0]);
      }

      for (let i = 0; i < linesList.current.length; i++){
        let wireLine = linesList.current[i];
        // case where we want to branch down the first branchRoot
        console.log("branchingLine: " + branchingLine);
        console.log("wireLine: " + wireLine);
        if (branchingLine && wireLine === branchingLine){
          console.log("branching down");
          // do the expected resizing for this type of motion
          await ResizePulse(ResizeTypes.GrowToRight, line, wireLine);
          // move the pulse until the right of it reaches the start of the next set of lines' right
          const firstInNextSet = currentLines === 0 ? lines2.current[0] : lines3.current[0];
          await gsapToAsync(line, {
            duration: GenTimeFromXLengthPulse(parseFloat(firstInNextSet.style.left) - parseFloat(wireLine.style.left)) * 0.7,
            left: `${parseFloat(firstInNextSet.style.left) - parseFloat(line.style.width) + 0.2}vw`,
            ease: "none"
          })
          await FollowCables(currentLines + 1, target, line);
          return
        }
        // case where we are not branching and will instead move along the current line
        // figure of the orientation of the branch line (right, upward, downward)
        let pulseMoveDirection = getComputedStyle(wireLine).getPropertyValue("--pulseMoveDirection").trim();
        console.log("pulseMoveDirection: " + pulseMoveDirection);
        switch (pulseMoveDirection) {
          case "right":
            await FollowCableSingular(line, wireLine, MovementTypes.Right);
            break;
          case "up":
            await FollowCableSingular(line, wireLine, MovementTypes.Up);
            break;
          case "down":
            await FollowCableSingular(line, wireLine, MovementTypes.Down);
            break;
          default:
            break;
        }
      }
      line.remove();
      return
    
 }
  
  enum MovementTypes {
    Up, Down, Right
  }

  function gsapToAsync(target: any, vars:any) {
    return new Promise(resolve => {
      gsap.to(target, { ...vars, onComplete: resolve });
    });
  }
  

  async function FollowCableSingular(line: HTMLDivElement, cable: HTMLDivElement, movement: MovementTypes)
  {
    switch (movement) 
    {
      case MovementTypes.Up:
        await ResizePulse(ResizeTypes.GrowUpward, line, cable);
        await gsapToAsync(line, {
          duration: GenTimeFromYLengthPulse(parseFloat(cable.style.height)),
          top: cable.style.top,
          ease: "none"
        })
        console.log("top moved up to: ", parseFloat(cable.style.top));
        await ResizePulse(ResizeTypes.ShrinkUpward, line, cable);
        break;


      case MovementTypes.Down:
        await ResizePulse(ResizeTypes.GrowDownward, line, cable);
        await gsapToAsync(line, {
          duration: GenTimeFromYLengthPulse(parseFloat(cable.style.height)),
          top: `${parseFloat(cable.style.top) + parseFloat(cable.style.height) - parseFloat(line.style.height)}vh`,
          ease: "none"
        })
        console.log("top moved to: ", parseFloat(cable.style.top), "+", parseFloat(cable.style.height),  "-",  parseFloat(getComputedStyle(line).getPropertyValue("height")));
        await ResizePulse(ResizeTypes.ShrinkDownward, line, cable);
        break;


      case MovementTypes.Right:
        await ResizePulse(ResizeTypes.GrowToRight, line, cable);
        console.log("new left is:", `${parseFloat(cable.style.left) + parseFloat(cable.style.width) - parseFloat(line.style.width)}vw`)
        await gsapToAsync(line, {
          duration: GenTimeFromXLengthPulse(parseFloat(cable.style.width)),
          left: `${parseFloat(cable.style.left) + parseFloat(cable.style.width) - parseFloat(line.style.width)}vw`,
          ease: "none"
        })
        
        console.log("left moved to: ", parseFloat(cable.style.left), "+", parseFloat(cable.style.width),  "-",  parseFloat(getComputedStyle(line).getPropertyValue("width")));
        await ResizePulse(ResizeTypes.ShrinkToRight, line, cable);
        break;
      default:
        break;
    }
  }

  enum ResizeTypes {
    GrowUpward,
    GrowDownward,
    ShrinkUpward,
    ShrinkDownward,
    ShrinkToRight,
    GrowToRight
  }

  async function ResizePulse(resize: ResizeTypes, line: HTMLDivElement, cable: HTMLDivElement){

    if (resize === ResizeTypes.GrowUpward){
      await gsapToAsync(line, {
        duration: 0.15,
        height: "2vh",
        top: `${parseFloat(line.style.top) - 2}vh`,
      })
    }
    else if (resize === ResizeTypes.GrowDownward){
      await gsapToAsync(line, {
        duration: 0.15,
        height: "2vh",
        top: `${parseFloat(line.style.top)}vh`,
        ease: "none"
      })
    }
    else if (resize === ResizeTypes.ShrinkUpward){
      await gsapToAsync(line, {
        duration: 0.15,
        height: "0.35vh",
        top: `${parseFloat(line.style.top)}vh`,
        ease: "none"
      })
    }
    else if (resize === ResizeTypes.ShrinkDownward){
      await gsapToAsync(line, {
        duration: 0.15,
        height: "0.35vh",
        top: `${parseFloat(line.style.top) + parseFloat(line.style.height) - 0.2}vh`,
        ease: "none"
      })
    }
    else if (resize === ResizeTypes.ShrinkToRight){
      await gsapToAsync(line, {
        duration: 0.15,
        width: "0.18vw",
        left: `${parseFloat(line.style.left) + parseFloat(line.style.width) - 0.1}vw`,
        ease: "none"
      })
    }
    else if (resize === ResizeTypes.GrowToRight){
      await gsapToAsync(line, {
        duration: 0.15,
        width: `${Math.min(1.2, parseFloat(cable.style.width))}vw`,
        left: `${parseFloat(line.style.left)}vw`,
        ease: "none"
      })
    } 
  }
 


  function AddToLineList(linesListNumber: number, line: HTMLDivElement)
  {
    if (linesListNumber === 1){
      lines1.current.push(line);
    }
    else if (linesListNumber === 2){
      lines2.current.push(line);
    }
    else {
      lines3.current.push(line);
    }
  }

  function GenerateLines(x : number, y: number, length: number, branch: boolean, target: number[], orientation: boolean, linesListNumber: number) {
   
    //if the line has reached the x target, and the function was called again, then we can say y is either greater or smaller than the target y
    //think about adding branching here
    if (target[0] < x) {
      let line = document.createElement("div");
      line.className = cableY.current;
      lineRef1.current = line;
      AddToLineList(linesListNumber, line);
      parentRef.current?.appendChild(line);

      if (target[2] < y){
        // here we have the case where we are directly below the target box

        gsap.set(lineRef1.current, {
          bottom: `${y}vh`,
          top: `${y + 0.11}vh`,
          height: "0.11vh", 
          left:`${x}vw`,
          "--pulseMoveDirection": "up"
        })
        
        gsap.to(lineRef1.current, {
          duration: GenTimeFromYLength(length), // should we use y and x for duration calcs tho?
          top: `${target[2]}vh`,
          
          height: `${y - target[2]}vh`,
          onComplete: () => {
            parentRef.current?.appendChild(lineRef1.current == null ? document.createElement("div") : lineRef1.current);
            if (checkpoint2){
              setCheckpoint3(true);
            }
            if (checkpoint1) {
              setCheckpoint2(true);
            }
            setCheckpoint1(true);
            
          }}
        )
      }
      else {
        // and here we have the case where we are directly above the target box
        line.setAttribute("orientation", "down");
        console.log(y);
        gsap.set(lineRef1.current, {
          top: `${y}vh`,
          left: `${x}vw`,
           "--pulseMoveDirection": "down"
        })
        gsap.to(lineRef1.current, {
          duration: GenTimeFromYLength(length), // should we use y and x for duration calcs tho?
          bottom: `${target[3]}vh`,
          height: `${target[3] - y}vh`,
          onComplete: () => {
            parentRef.current?.appendChild(lineRef1.current == null ? document.createElement("div") : lineRef1.current);
            if (checkpoint2){
              setCheckpoint3(true);
            }
            if (checkpoint1) {
              setCheckpoint2(true);
            }
            setCheckpoint1(true);
            
      }})}
    }
    else {
      
      let line = document.createElement("div");
      line.className = cableY.current;
      lineRef1.current = line;
      AddToLineList(linesListNumber, line);

      parentRef.current?.appendChild(line);
      
      // in this case we are moving to the right
      
      
      if (target[0] - (x + length) < 3.47 && y < target[2] && y > target[3] && orientation){
        gsap.set(lineRef1.current, {
          top: `${y}vh`,
          left: `${x}vw`,
           "--pulseMoveDirection": "right"
        })
        gsap.to(lineRef1.current, {
          duration: GenTimeFromXLength(length), // should we use y and x for duration calcs tho?
          
          width : `${target[0] - x}vw`,
          onComplete: () => {
            parentRef.current?.appendChild(lineRef1.current == null ? document.createElement("div") : lineRef1.current);
            if (checkpoint2){
              setCheckpoint3(true);
            }
            if (checkpoint1) {
              setCheckpoint2(true);
            }
            setCheckpoint1(true);

          }
        })
      }
       else if (orientation){
          gsap.set(lineRef1.current, {
            top: `${y}vh`,
            left: `${x}vw`,
             "--pulseMoveDirection": "right"
          })
          gsap.to(lineRef1.current, {
            duration: GenTimeFromXLength(length), // should we use y and x for duration calcs tho?
            left : `${x}vw`,
            width : `${length}vw`,
            onComplete: () => {
              parentRef.current?.appendChild(lineRef1.current == null ? document.createElement("div") : lineRef1.current);
              const flip = Math.random() > 0.5 ? true : false;
              //this is a good place to set the next root since we hace access to the lowest y(other than the last vertical segment leading to the text)
              //and we also have access to the length of the line
              
              if (nextRoot.current === null || (y > parseInt(nextRoot.current.style.top) &&  target[0] - x > 11.577) ){
                nextRoot.current = lineRef1.current;
                console.log(nextRoot.current);

              }
              console.log("flip: " + flip);
              
              //idea is that if flip is 1, then we go up, if it is 0 we go down
              
              // also after here is 1728

              if ((flip && y > target[3] - 2.19) || y > target[2]){
                const max = 11;
                const min = 5.5;
                
                
                
                let newLength = Math.floor(Math.random() * (max - min)) + min;
                newLength = y - newLength < target[3] - 4.39 ? -1 * (y - (target[3] - 4.39)) : -1 * newLength;

                console.log("new length:" + newLength);
                GenerateLines(x + length, y + 0.15, newLength, true,  target, false, linesListNumber);
              }
              else {
                const max = 11;
                const min = 5.5;
                
                let newLength = Math.floor(Math.random() * (max - min)) + min;
                newLength = y + newLength > target[2] + 5.5 ? (target[2] + 3.3) - y : newLength;
                console.log("new length:" + newLength);
                GenerateLines(x + length, y , newLength, true,  target, false, linesListNumber);
                
                
              }
            }
          })
        }
        else {
          console.log(length);
          
          gsap.set(lineRef1.current, {
            top: `${y}vh`,
            left: `${x}vw`,
             "--pulseMoveDirection": `${length < 0 ?  "up" : "down"}`,
          })
          gsap.to(lineRef1.current, {
            duration: GenTimeFromYLength(length), // should we use y and x for duration calcs tho?
            left : `${x}vw`,
            height : `${length < 0 ? length * -1 + 0.1 : length}vh`,
            top : `${length < 0 ? y + length : y}vh`,
            bottom : `${length < 0 ? y + 0.1 : y + length}vh`,
            
            onComplete: () => {
              
              
            parentRef.current?.appendChild(lineRef1.current == null ? document.createElement("div") : lineRef1.current);
            if (y + length < target[2] && y + length > target[3]){
              console.log("last call")
              let max = target[0] - x;
              max = max > 20.25 ? max - 17.36 : max;
          
              const min = 3.47
              let newLength = Math.floor(Math.random() * (max - min)) + min;
              newLength = newLength > 14.47 ?  newLength - 11.57 : newLength;
              newLength = (newLength + x > target[0] - 3.47 && newLength + x < target[0]) ? target[0] - x - 1.736: newLength;
              GenerateLines(x, y + length, newLength, true,  target, true, linesListNumber);
             
            }
            else {
              let max = target[0] - 34.72;
              max = max > 20.25 ? max - 17.36 : max;
              const min = 2.31;
              let newLength = Math.floor(Math.random() * (max - min)) + min;
              newLength = newLength > 12.47 ?  newLength - 11.57 : newLength;
              GenerateLines(x, y + length, newLength, true,  target, true, linesListNumber);
            }
            
            }})
        }
        
    
    }
    }

  useEffect(() => {
    
      if (checkpoint3){
        clearInterval(pulseIntervalID.current!);
        setInterval(SendPulses, pulseGroupInterval * 0.7);
        FlashLines(3);
        return
      }
      if (checkpoint1 && !checkpoint2) {
        //find a point with the largest y value(further down the screen) and begin a new line from that point with the new target
        pulseIntervalID.current = setInterval(SendPulses, pulseGroupInterval);
        cableX.current = styles.cablex0;
        cableY.current = styles.cabley0;
        FlashLines(1);
        console.log("nextRoot: " + nextRoot.current);
        const starty = nextRoot.current === null ? 0 : parseFloat(nextRoot.current.style.top);
        const segmentWidth = nextRoot.current === null ? 0 : parseInt(nextRoot.current.style.width);
        let startx = nextRoot.current === null ? 0 : parseInt(nextRoot.current.style.left) + (Math.max(1.2, segmentWidth / 8) + Math.random() * segmentWidth / 2);
        while (startx > target1[0] - 1.16) {
          startx = nextRoot.current === null ? 0 : parseInt(nextRoot.current.style.left) + (Math.max(1.2, segmentWidth / 8)+ Math.random() * segmentWidth / 2);
        }
        console.log("startx: " + startx);
        console.log("starty: " + starty);
        console.log("left of line: " + (nextRoot.current === null ? 0 : parseInt(nextRoot.current.style.left)));
        console.log("segmentWidth: " + segmentWidth);
        branchRoot1.current = nextRoot.current;
        nextRoot.current = null;
        GenerateLines(startx, starty + 0.2, 21.98, true, target2, false, 2);
        return
      }
      if (checkpoint2 && !checkpoint3){
        /* FlashLines();
        console.log("nextRoot: " + nextRoot.current);
        const endy = nextRoot.current === null ? 0 : parseInt(nextRoot.current.style.top);
        const segmentWidth = nextRoot.current === null ? 0 : Number(parseInt(lines[1].style.width));
        let startx = nextRoot.current === null ? 0 : Number(parseInt(lines[1].style.left)) + (Math.random() * segmentWidth);
        let starty = nextRoot.current === null ? 0 : Number(parseInt(lines[1].style.top));
        while (startx < Number(parseInt(lines[1].style.left)) + 10){
          startx = nextRoot.current === null ? 0 : Number(parseInt(lines[1].style.left)) + (Math.random() * segmentWidth);
        }
        length = endy - starty;
        console.log("length: " + length);
        console.log("startx: " + startx);
        console.log("starty: " + starty);
        console.log("endy: " + endy);
        console.log("segmentWidth: " + segmentWidth);

        
        
        
        GenerateLines(startx, starty, length, true, target3, false); */
      //this is the code for starting the third line at the beginning of the page
      clearInterval(pulseIntervalID.current!);
      pulseIntervalID.current = setInterval(SendPulses, pulseGroupInterval);
      console.log("checkpoint2 reached");
      cableX.current = styles.cablex0;
      cableY.current = styles.cabley0;
      FlashLines(2);
      console.log("nextRoot: " + nextRoot.current);
      const starty = nextRoot.current === null ? 0 : parseFloat(nextRoot.current.style.top);
      const segmentWidth = nextRoot.current === null ? 0 : parseInt(nextRoot.current.style.width);
      let startx = nextRoot.current === null ? 0 : parseInt(nextRoot.current.style.left) + (Math.max(1.2, segmentWidth / 8) + Math.random() * segmentWidth / 2);
      while (startx > target2[0] - 1.16) {
        startx = nextRoot.current === null ? 0 : parseInt(nextRoot.current.style.left) + (Math.max(1.2, segmentWidth / 8) + Math.random() * segmentWidth / 2);
      }
      console.log("startx: " + startx);
      console.log("starty: " + starty);
      console.log("segmentWidth: " + segmentWidth);
      branchRoot2.current = nextRoot.current;
      GenerateLines(startx, starty + 0.2, 27.47, true, target3, false, 3);
      return
      }
      
      else {
        GenerateLines(9.1 , 11.2, 4.63, false, target1, true, 1); 
      }
    
  
  }, [checkpoint1, checkpoint2, checkpoint3]);
  

  
 
  return (
    
    <main className= {classNames("h-screen","w-full", "bg-sky-950")}>
     
      <div ref={parentRef}>
      
        <div className={classNames("absolute", styles.glassEffect, styles.namePresentation)}  ref={nameBox}/>
        <h1 className={classNames("absolute", styles.namePresentation2)} ref={nameText}> Ege Yilmaz</h1>
        <div className={classNames("absolute", styles.glassEffect, styles.gameDevSection)} ref={devBox}/>
        <h1 className={classNames("absolute", styles.gameDevText)} ref={gameDevText}> Game Developer</h1>
        <div className={classNames("absolute", styles.glassEffect, styles.writerSection)} ref={writerBox}/>
        <h1 className={classNames("absolute", styles.writerText)} ref={writerText}>Storyteller</h1>
        
      </div>
      {updatesCheckpoint ? <UpdatesCanvas drawContact={setDrawContact}/> : null}
      
    </main>
  );
}

export default memo(Home);