import { useEffect, useRef, useState } from 'react';
import styles from './UpdatesCanvas.module.css';
import classNames from 'classnames';
import { useGSAP } from "@gsap/react";
import gsap from 'gsap';
import { root } from 'postcss';
import UpddatesFrame from './UpdatesFrame';
import UpdatesNeonLine from './UpdatesNeonLine';


function UpdatesCanvas(PROPS: any) {
    
    let lineIndex = useRef<number>(0);
    let container = useRef<HTMLDivElement>(null);
    let line1 = useRef<HTMLDivElement | null>(null);
    let line2 = useRef<HTMLDivElement | null>(null);
    let line3 = useRef<HTMLDivElement | null>(null);
    let screenRef = useRef<HTMLDivElement | null>(null);
    let linesList = useRef<HTMLDivElement[]>([]);
    let reactiveBottomLine = useRef<HTMLDivElement>();
    let reactiveTopLine = useRef<HTMLDivElement>();
    let reactiveSideLine = useRef<HTMLDivElement>();
    
    const [drawn, setDrawn] = useState(false);
    const [lineWidth, setLineWidth] = useState(window.innerWidth <= window.innerHeight ? "57.3vw" : "15.69vw");
    const [linePosition, setLinePosition] = useState(window.innerWidth <= window.innerHeight ? "80.3vw" : "38.6vw");
    const [screenWidth, setScreenWidth] = useState(window.innerWidth <= window.innerHeight ? "65.08vw" : "23.47vw");


    const [drawUpdates, setDrawUpdates] = useState(false);

    const updateTexts = ["Began reading a textbook on Vulkan. Thinking of creating a more advanced rendering engine soon.","Just got back from vacation, and joined 4 different project groups for the summer.", "Looking for project partners to work with over the summer.","Just graduated with my CS degree from Northwestern.","Finished the AI project and made a post for it on LinkedIn.", "Refactored the code for the AI project to use modular steering behaviors instead.","Realized that the Boids algorithm on its own doesn't work well with controlled movement","Decided that my next project for Outscal will be based on AI movement. Thinking of using the Boids algorithm.","Began reading a very detailed textbook on Game AI.", "The Jolt Engine project is completed!","We were able to integrate the CUDA runtime into the Jolt Engine by modifying its CMake configuration.","For Outscal, I made a simple pokemon copy using C++ and without any game engine", "Decided to use the Jolt Engine as our target for parallelization","Convinced my teammate for the GPU compute class to work on a physics engine","Taking some really cool classes for the Winter quarter; Networking and GPU programming for compute.",
        "The Fall quarter of 2024 is over!!", "The rendering engine is now able to work with light sources to calculate lighting in its materials. It uses Phong Shading","Learning about syncronization primitives is my OS class, it,s pretty cool.", "The rendering engine is able to draw any obj file by using simple vertex and pixel shaders.","Started building a rendering engine using WebGL","The fall quarter for my last year in college is now in session.", "Back to working on my website. Goals: make the current design reactive and then start working on a better design.","Steadily making my way through both courses","Enrolled in a blender animation course alongside UE5","Taking on 3D animation as a hobby","Completed 25% of the Udemy course!","Found a course for UE5 on Udemy", "Decided to learn UE5!","Taking a break from working on the website","Starting work on website backend", "First prototype of the website is up and running!", "Resuming work on narrative game", "Finally getting the hang of CSS",
            "Feeling more comfortable with react hooks", "Found this cool library called GSAP", "Began learning Unreal Engine", "Started building website"];
        
    const updateDates = ["06/29/2025", "06/22/2025", "06/17/2025","06/15/2025","06/03/2025","04/20/2025","04/06/2025","04/01/2025","03/24/2025","03/14/2025","02/10/2025","02/02/2025","01/20/2025","01/15/2025", "01/07/2025","12/20/2024","11/03/2024","10/12/2024", "10/11/2024","10/02/2024", "09/18/2024", "09/16/2024", "09/02/2024", "08/20/2024","08/17/2024", "08/10/2024","07/14/2024","07/14/2024","07/13/2024", "07/08/2024", "07/08/2024", "07/01/2024", "06/29/2024", "06/19/2024", "06/18/2024", "06/15/2024", "06/10/2024"];


    useEffect(() => {
        if(!drawn){
            setDrawn(true);
            drawRootLine();
        }
    },[]);
    useEffect(() => {
       
        if (drawUpdates) {
            console.log("effect triggered");
            let mm = gsap.matchMedia();
            mm.add("(max-aspect-ratio: 1/1)", () => {
                
                reactiveBottomLine.current?.style.setProperty('width', '57.3vw');
                reactiveTopLine.current?.style.setProperty('width', '57.3vw');
                reactiveSideLine.current?.style.setProperty('left', '80.3vw');
                screenRef.current?.style.setProperty('width', '65.08vw');
            });
            mm.add("(min-aspect-ratio: 1/1)", () => {
                
                reactiveBottomLine.current?.style.setProperty('width', '15.69vw');
                reactiveTopLine.current?.style.setProperty('width', '15.69vw');
                reactiveSideLine.current?.style.setProperty('left', "38.6vw");
                screenRef.current?.style.setProperty('width', '23.47vw');
            });
        }
    }, [drawUpdates]);
    
    function drawRootLine(){
        let rootLine = document.createElement("div");
        rootLine.className = styles.drawLine;
        line1.current = rootLine;

        container.current?.appendChild(rootLine);
        linesList.current.push(rootLine);
        
        

        gsap.set(line1.current, {
            top: "87.91vh",
            left: "8.68vw",
        });
        gsap.to(line1.current, {
            duration: 1,
            width: "14.467vw",
            onComplete: () => {
                drawBranchLine();
            }
        
        });
        console.log(line1.current);
    }
    function drawBranchLine(){
        let rootLine = document.createElement("div");
        rootLine.className = styles.drawLine;
        line1.current = rootLine;

        /* let branchLeft = document.createElement("div");
        branchLeft.className = styles.drawLine;
        line2.current = branchLeft;

        let branchRight = document.createElement("div");
        branchRight.className = styles.drawLine;
        line3.current = branchRight; */

        container.current?.appendChild(rootLine);
        //container.current?.appendChild(branchLeft);
        //container.current?.appendChild(branchRight);
        linesList.current.push(rootLine);
        //linesList.current.push(branchLeft);
        //linesList.current.push(branchRight);
        const rootStyles = getComputedStyle(document.documentElement);
        gsap.timeline().set(line1.current, {
            top: "87.69vh",
            left:"23.09vw"
        }).to(line1.current, {
            duration: 0.5,
            height: "8.57vh",
            top: "79.34vh",
            onComplete: () => {
                //DrawContact1()
                let branchLeft = document.createElement("div");
                branchLeft.className = styles.drawLine;
                line2.current = branchLeft;

                let branchRight = document.createElement("div");
                branchRight.className = styles.drawLine;
                line3.current = branchRight; 
                
                container.current?.appendChild(branchLeft);
                container.current?.appendChild(branchRight)
                
                linesList.current.push(branchLeft);
                linesList.current.push(branchRight);

                gsap.timeline().set(line2.current, {
                    top: "79.34vh",
                    left: "23.12vw",
                    zIndex: 3,
                    onComplete: () => {
                        gsap.timeline().set(line3.current, {
                            top: "79.34vh",
                            left: "23.09vw",
                            zIndex: 3
                        }).to(line3.current, {
                            
                            duration: 0.5,
                            width: "9.26vw",
                            left: "13.889vw",
                            
                            
                            
                        
                    })}})
                .to(line2.current, {
                    duration: 0.5,
                    width: lineWidth,
                    left: "23.15vw",
                    onComplete: () => {
                        if (line2.current) {
                            reactiveBottomLine.current = line2.current;
                        }
                        DrawSides()
                        PROPS.drawContact(true);
                    }
                
                })
            }})}
                    
               
                    
            
            
            
        
        

    

    function DrawSides(){
        let sideLeft = document.createElement("div");
        sideLeft.className = styles.drawLine;
        line1.current = sideLeft;

        let sideRight = document.createElement("div");
        sideRight.className = styles.drawLine;
        line2.current = sideRight;

        container.current?.appendChild(sideLeft);
        container.current?.appendChild(sideRight);

        linesList.current.push(sideLeft);
        linesList.current.push(sideRight);

        gsap.timeline().set(line1.current, {
            top: "79.12vh",
            left: linePosition,
        }).to(line1.current, {
            duration: 1.5,
            height: "34.94vh",
            top: "44.176vh",
            onComplete: () => {
                if (line1.current) {
                    reactiveSideLine.current = sideLeft
                }
            }
            
        })

        gsap.timeline().set(line2.current, {
            top: "77.8vh",
            left: "13.889vw",
        }).to(line2.current, {
            duration: 1.5,
            height: "35.85vh",
            top: "43.8vh",
            onComplete: () => {
                CompleteTop()
                
            }
        })




    }

    function CompleteTop(){
        let sideLeft = document.createElement("div");
        sideLeft.className = styles.drawLine;
        line1.current = sideLeft;

        let sideRight = document.createElement("div");
        sideRight.className = styles.drawLine;
        line2.current = sideRight;

        container.current?.appendChild(sideLeft);
        container.current?.appendChild(sideRight);

        linesList.current.push(sideLeft);
        linesList.current.push(sideRight);

        gsap.timeline().set(line1.current, {
            top: "43.95vh",
            left: "38.66vw",
        }).to(line1.current, {
            duration: 0.5,
            width: lineWidth,
            left: "23.264vw",
            onComplete: () => {
                if (line1.current) {
                    reactiveTopLine.current = sideLeft;
                }
            }
            
        })
        
        
        gsap.timeline().set(line2.current, {
            top: "43.95vh",
            left: "14vw",
        }).to(line2.current, {
            duration: 0.5,
            width: "9.26vw",
            left: "14vw",
            onComplete: () => {
                FlashLines()
            }
        })
    }
    function FlashLines(){
    
        const linesToFlash = linesList.current;
        const numberOfLines = linesToFlash.length;
        
        linesToFlash.forEach((line) => {
          
          gsap.to(line, {
            duration: 0.7,
            opacity: 0.8,
            height: parseInt(line.style.height) > 2 ? line.style.height : 3.5,
            width: parseInt(line.style.width) > 2 ? line.style.width : 3.5,
            backgroundColor: "#9be6f5",
            boxShadow:"0 0 3px 3px #009df8, 0 0 6px 3px rgb(98, 235, 247)",
            onComplete: () => {
                TurnOnScreen();
            }
            
            
            
          
        })
      })}
      function TurnOnScreen(){

        gsap.timeline()
        .set(screenRef.current, {
            width: screenWidth,
        }
        )
        .to(screenRef.current, {
            background: 'linear-gradient(135deg, rgba(173, 216, 230, 0.25), rgba(173, 216, 230, 0.1))',
            duration: 2,
            boxShadow: "0 0 6px 2px #009df8, 0 0 6px 3px #0499a3, inset 0 0 4px 4px #96f6f9",
            display: "block",
            delay: 0.5,
            onComplete: () => {
                setDrawUpdates(true);
            }

            


        })
      }
      function DrawContact1(){
        let contactRoot = document.createElement("div");
        contactRoot.className = styles.drawLine;
        line3.current = contactRoot;

        container.current?.appendChild(contactRoot);
        linesList.current.push(contactRoot);

        gsap.timeline().set(line3.current, {
            top: "79.12vh",
            left: "30.77vw",
            zIndex: 1,
            delay: 0.8
        }).to(line3.current, {
            duration: 0.4,
            top: "79.2vh",
            height: "12.57vh",
            onComplete: () => {
                DrawContact2()
            }
        });
        

      }
      function DrawContact2(){
        let contactRoot = document.createElement("div");
        contactRoot.className = styles.drawLine;
        line3.current = contactRoot;

        container.current?.appendChild(contactRoot);
        linesList.current.push(contactRoot);

        gsap.timeline().set(line3.current, {
            top: "91.27vh",
            left: "30.77vw",
            zIndex: 0,
        }).to(line3.current, {
            duration: 0.5,
            width: "15vw",
            left: "30.77vw",
            onComplete: () => {
                
            }
        });
        

      }
    

    
    
    return (
        <div className={classNames(styles.canvasPosition)} ref={container}>
            <div className={classNames(styles.screenArea, "overflow-scroll")} ref={screenRef}>
                <UpddatesFrame draw={drawUpdates} text={updateTexts[0]} date={updateDates[0]}/>
                <UpdatesNeonLine draw={drawUpdates}/>
                <UpddatesFrame draw={drawUpdates} text={updateTexts[1]} date={updateDates[1]}/>
                <UpdatesNeonLine draw={drawUpdates}/>
                <UpddatesFrame draw={drawUpdates} text={updateTexts[2]} date={updateDates[2]}/>
                <UpdatesNeonLine draw={drawUpdates}/>
                <UpddatesFrame draw={drawUpdates} text={updateTexts[3]} date={updateDates[3]}/>
                <UpdatesNeonLine draw={drawUpdates}/>
                <UpddatesFrame draw={drawUpdates} text={updateTexts[4]} date={updateDates[4]}/>
                <UpdatesNeonLine draw={drawUpdates}/>
                <UpddatesFrame draw={drawUpdates} text={updateTexts[5]} date={updateDates[5]}/>
                <UpdatesNeonLine draw={drawUpdates}/>
                <UpddatesFrame draw={drawUpdates} text={updateTexts[6]} date={updateDates[6]}/>
                <UpdatesNeonLine draw={drawUpdates}/>
                <UpddatesFrame draw={drawUpdates} text={updateTexts[7]} date={updateDates[7]}/>
                <UpdatesNeonLine draw={drawUpdates}/>
                <UpddatesFrame draw={drawUpdates} text={updateTexts[8]} date={updateDates[8]}/>
                <UpdatesNeonLine draw={drawUpdates}/>
                <UpddatesFrame draw={drawUpdates} text={updateTexts[9]} date={updateDates[9]}/>
                <UpdatesNeonLine draw={drawUpdates}/>
                <UpddatesFrame draw={drawUpdates} text={updateTexts[10]} date={updateDates[10]}/>
                <UpdatesNeonLine draw={drawUpdates}/>
                <UpddatesFrame draw={drawUpdates} text={updateTexts[11]} date={updateDates[11]}/>
                <UpdatesNeonLine draw={drawUpdates}/>
                <UpddatesFrame draw={drawUpdates} text={updateTexts[12]} date={updateDates[12]}/>
                <UpdatesNeonLine draw={drawUpdates}/>
                <UpddatesFrame draw={drawUpdates} text={updateTexts[13]} date={updateDates[13]}/>
                <UpdatesNeonLine draw={drawUpdates}/>
                <UpddatesFrame draw={drawUpdates} text={updateTexts[14]} date={updateDates[14]}/>
                <UpdatesNeonLine draw={drawUpdates}/>
                <UpddatesFrame draw={drawUpdates} text={updateTexts[15]} date={updateDates[15]}/>
                <UpdatesNeonLine draw={drawUpdates}/>
                


                
            </div>
                      
        </div>
    )
}
export default UpdatesCanvas;

/* 
function GenerateTechStack(){
    RootTechStack();
  }
    
  function RootTechStack(){
    let line1 = document.createElement("div");
    line1.className = styles.cablex;
    let line2 = document.createElement("div");
    line2.className = styles.cabley;

 */


   /*  if(parentRef.current){
      parentRef.current.appendChild(line1);
      parentRef.current.appendChild(line2);
    }
    lineRef2.current = line1;
    lineRef3.current = line2;
    setLines2(c => [...c, line1]);
    setLines2(c => [...c, line2]);
    gsap.set(lineRef2.current, {
      top: 800,
      left: 140,
    })
    gsap.timeline().to(lineRef2.current, {
      duration: 0.5,
      width: 230,
    })
    .set(lineRef3.current, {
      bottom: 110,
      left: 370,
    })
    .to(lineRef3.current, {
      duration: 0.5,
      height: 50,
      onComplete: () => {
        WidenTechStack();
      }
    })
  } */
    
  