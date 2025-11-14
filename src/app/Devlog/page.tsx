"use client";


import React, { useState, useRef, useLayoutEffect, useEffect, use} from 'react';
import { usePathname } from 'next/navigation';

import classNames from 'classnames';
import Timeline from '../../Components/Timeline';
import styles from './devlogPage.module.css';
import DevelopmentPost, {ChildHandle} from '../../Components/DevelopmentPost';
import type { DevelopmentPostProps, ContentData } from '../../Components/DevelopmentPost';
import { ContentType } from '../../Components/DevelopmentPost';
import type { extents, position, timelineProps } from '../../Components/Timeline';
import { get } from 'http';


const DevlogPage= () => {
    const pathname = usePathname();
    const postsContainerMargin = 20
    const tailWidth = 0.8; // in vw
    const tailOffset = 8; // in vh
    const mainFrameScreenPosX = 27.2;
    const frameStartOffset = 20; // in vh
    const frameSegmentLengthPerPost = 22; // in vh
    const frameConnectionSegmentLength = 11; // in vw
    const devlogPageTitleRef = useRef<HTMLHeadingElement>(null);
    const fastCheckRef = useRef<boolean>(false);
    const lowestPostY = useRef<number>(0);
    const previousWindowHeigthRef = useRef<number>(window.innerHeight);
    const unextendedPostHeight = 25; // in vh
    const [pageHeightForPosts, setPageHeightForPosts] = useState<number>(100);
    
    let developmentPostsContainerRef = useRef<HTMLDivElement>(null);
    let [timelinePropsData, setTimelinePropsData] = useState<timelineProps>();
    let [devlogPostProps, setDevlogPostProps] = useState<DevelopmentPostProps[]>([]);

    let [testState, setTestState] = useState<number>(0);

    let accumulateHeight = 0;

   const childrenRef1 = useRef<ChildHandle | null>(null);
    const childrenRef2 = useRef<ChildHandle | null>(null);

    const child2Message = () => childrenRef1?.current?.informParentOfConnection();
    const child1Message = () => childrenRef2?.current?.informParentOfConnection();
    const childYRef = useRef<number[]>([0, 0]);

    const sectionsList1: ContentData[] = [
        {
            type: ContentType.Text,
            content: "At the start of the summer of 2025, I wanted to dive deeper into graphics programming to explore whether engine programming as a field appealed to me. I had worked with OpenGL before, and had a rundementary understanding of rendering pipelines, but wanted more practical experience. Vulkan was a natural choice as it is a modern graphics API that provides low-level access to the GPU, allowing for more control over rendering operations."
        },
        {
            type: ContentType.Image,
            content: "/DevlogPics/vases.png"
        }
        ,
        {
            type: ContentType.Text,
            content: "Vulkan is an intimidating API to learn, so I followed a tutorial series by Brendan Galea to build a solid foundation for the engine upon which I could build more advanced features as I grew more comfortable with the API. In this blog post I intend to discuss the architecture of the engine in its current state, what I've learned throughout the process, and how I plan o expand upon it on my own in the upcoming months."
        },
        {
            type: ContentType.Text,
            content: "The engine is made up of a number of useful abstractions that make working with Vulkan easier. On the lowest level, we have the VTASwapChain - VTA standing for Vulkan tutorial application - which is responsible for managing the frames that are passed between the device -to be read- from and the engine - where they are written to. Interestingly, our monitors refresh as a different rate than the engine renders frames, so the swap chain is responsible for synchronizing these two processes. The swap chain is made up of a number of images that are presented to the screen in a circular fashion, and it is the job of the swap chain to ensure that the images are presented in the correct order and at the correct time."
        },
        {
            type: ContentType.Text,
            content: "Next we have the VTADevice, which creates the logical device that is used to communicate with the GPU. The device is responsible for managing the resources that are used by the engine, such as memory and buffers, and it is also responsible for submitting commands to the GPU. The VTADevice is a wrapper around the Vulkan API that makes it easier to work with, and it provides a number of useful functions that make working with Vulkan more manageable."
        },
        {
            type: ContentType.Text,
            content: "One level higher we have the VTAPipeline, VTARenderer and VTASimpleRenderSystem. These three classes make up the core of the rendering engine as they handle the lifetime of a frame, configure the rendering pipeline and bind the pipeline and model information to the command buffers. Additionally, the process of creating the command buffers as well as starting the frame are kept seperate from the rendering system, which allows for more flexibility. The engine actually supports multiple render systems, which can be used to render different types of objects in the scene such as lights, UI and solid objects. They also make use of an abstraction for handling descriptor sets called VTADescriptors, which is our primary way of sending uniform buffers to the GPU. These classes are controlled by the AppControl class, which works with the higher level abstractions I'll discuss next."
        },
        {
            type: ContentType.Text,
            content: "As we get into higher levels of abstraction within the engine, the focus shifts from the low-level details of Vulkan to the higher-level concepts of rendering and scene management. At this highest level exists the VTACamera, VTAGameObject, and VTAModel classes, which are familiar concepts for anyone that has worked with modern game engines. The GameObject class holds information about the transform of the object within the scene, as well as a reference to the model that is used to render the object. In the future, I hope to expand upon this class to implement a full enity-component architecture. The VTAModel class is where the logic for loading and working with models is implemented. It defines the vertex and index buffers, and in the future will support a full material abstraction. Lastly, the VTACamera is responsible for creating the ortographic and perspective projectin matrices given the camera's position and orientation, as well as the properties required to construct these transformations."
        },
        {
            type: ContentType.Text,
            content: "In the upcoming months, I hope to work closesly with the foundation that I have built to implement textures, materials, and more specialized rendering systems. After that, my goal would be to emulate the common features of modern game engines."
        },
        {
            type: ContentType.Image,
            content: "/DevlogPics/detailed_model.png"
        }

        
    ];

    const sectionsList2: ContentData[] = [
        {
            type: ContentType.LargeText,
            content: "Textures, Mipmaps, MSAA and GPU Profiling"
        },
        {
            type: ContentType.Text,
            content: "In this post I will focus on some of the recent features that I added to the engine, namely textures, mipmaps, Multi-sample anti-aliasing (MSAA) and a simple Profiler."
        },
        {
            type: ContentType.Text,
            content: "Honestly, I could have posted this update 3 weeks ago, since that was when I had all the features I will talk about today, save the profiler, completed. However, I wanted to demonstrate the effect the features had through a few different scenes, which would have been quite difficult to compose through code. So, I began working on a simple UI rendering system and didn't want to use a library like ImGui since I assumed it would effect the my profiling later on. I think I was wrong."
        },
        {
            type: ContentType.Text,
            content: "Regardless, I began working on the UI rendering system, and before long realized that it would not be a small addition to the project. I didn't want this update to be postponed, so I bit the bullet and composed the damn scenes."
        },
        {
            type: ContentType.DoubleImage,
            content: {image1 : "/DevlogPics/preMSAA.png", image2: "/DevlogPics/postMSAA.png"}
        },
        {
            type: ContentType.Text,
            content: "As you can see in both of the images above, textures are now rendering correctly. On the left image, MSAA is disabled, and on the right it is enabled, though there are also some changes with how the frame buffer was being cleared which is what causes the darker background. The difference made by MSAA can be hard to see, so let's zoom in"
            
        },
        {
            type: ContentType.DoubleImage,
            content: {image1 : "/DevlogPics/zoom_preMSAA.png", image2: "/DevlogPics/zoom_postMSAA.png"}
        },
        {
            type: ContentType.Text,
            content: "I think that is night and day. The jagged edges on the left are completely gone on the right. MSAA works by sampling multiple locations withn each pixel, and averagig the results to produce a smoother final color. The next feature I want to discuss, mipmaps, were a bit harder to showcase through screenshots, though the performance impact they caused was quite significant."
        },
        {
            type: ContentType.Video,
            content: "/DevlogPics/mipmaps_before.mp4"
        },
        {
            type: ContentType.Video,
            content: "/DevlogPics/mipmaps_after.mp4"
        },
        {
            type: ContentType.Text,
            content: "The first video is before mipmaps were added, and the second one is after. You might notice the performance difference just throught the frame rate, but I was not content with that. I added the Tracy Profiler to the engine and captured execution data from the Vulkan graphics queue while recording commands. The results were quite interesting as in a scene like this, mipmapping made an approximate 28% difference in the average frame time! I assume this is caused by the faster fragment shader stage due to the reduced texture sampling cost, as well as the reduced memory bandwidth usage. Overall, I am quite happy with how the engine is shaping up, and I look forward to adding more features in the future."
        },
        {
            type: ContentType.WideImage,
            content: "/DevlogPics/tracy.png"
        }








    ];

    const timelinePropsDefault ={
        titleExtents: {
            topLeft: {x: 0, y: 0},
            bottomRight: {x: 0, y: 0}
        },
        mainframeExtents: {
            topLeft: {x: 0, y: 0},
            bottomRight: {x: 0, y: 0}
        },
        connections : [
            { x: 0, y: 0 },
            { x: 0, y: 0 },
            { x: 0, y: 0 }
        ] ,
        tailExtents :
        {
            topLeft: {x: 0, y: 0},
            bottomRight: {x: 0, y: 0}
        }
    }






    React.useLayoutEffect(() => {
        
        
        const setup = () => {
        let HTMLbounds = devlogPageTitleRef.current ? devlogPageTitleRef.current.getBoundingClientRect(): null;
        if (HTMLbounds) {

        setTimelinePropsData({
            titleExtents: {
                topLeft: {x: HTMLbounds.left, y: HTMLbounds.top},
                bottomRight: {x: HTMLbounds.right, y: HTMLbounds.top + HTMLbounds.height }
            },
            mainframeExtents: {
                topLeft: {x: mainFrameScreenPosX / 100 * window.innerWidth, y: HTMLbounds ? (HTMLbounds.top + HTMLbounds.height) : 10},
                bottomRight: {x:  mainFrameScreenPosX / 100 * window.innerWidth, y: HTMLbounds.top + HTMLbounds.height + frameSegmentLengthPerPost / 100 * window.innerHeight}
            },
            connections: [
                { x: (mainFrameScreenPosX + frameConnectionSegmentLength) / 100 * window.innerWidth , y: HTMLbounds.top +  HTMLbounds.height + frameStartOffset / 100 * window.innerHeight},
                { x: (mainFrameScreenPosX + frameConnectionSegmentLength) / 100 * window.innerWidth, y:  HTMLbounds.top +  HTMLbounds.height + frameStartOffset + frameSegmentLengthPerPost / 100 * window.innerHeight * 2},
                { x: 75, y: 60 }
            ],
            tailExtents: {
                topLeft: {x: (mainFrameScreenPosX - tailWidth) / 100 * window.innerWidth, y: HTMLbounds.top + HTMLbounds.height + (frameStartOffset + frameSegmentLengthPerPost + tailOffset) / 100 * window.innerHeight + window.scrollY},
                bottomRight: {x: (mainFrameScreenPosX + tailWidth) / 100 * window.innerWidth, y: HTMLbounds.top + HTMLbounds.height + (frameStartOffset+ frameSegmentLengthPerPost + tailOffset) / 100 * window.innerHeight+ window.scrollY}
            }
            
            })
        

         setDevlogPostProps([
            {
                postIndex: 0,
                connectionOffsetY: 18,
                informConnectionPoint: updateConnectionPoints,
                sizeX: 45,
                sizeY: 25,  
                title: "Vulkan Engine - Update 2",
                date1: "September 5th 2025",
                date2: "",
                sections: sectionsList2,
                unextendedHeight: unextendedPostHeight
            },
            {
                postIndex: 1,
                connectionOffsetY: 12,
                informConnectionPoint: updateConnectionPoints,
                sizeX: 45,
                sizeY: 25,  
                title: "Vulkan Rendering Engine",
                date1: "June",
                date2: "August 2025",
                sections: sectionsList1,
                unextendedHeight: unextendedPostHeight},
            ]);
        }

    }


    
        

        const id = setTimeout(() => setup(), 10);
    
        return () => {
            clearTimeout(id);
        }

            
    
        
    }, [pathname, fastCheckRef]);



 // 1) Keep the latest value in a ref
const latestTimelinePropsRef = React.useRef<timelineProps | undefined>(undefined);

React.useEffect(() => {
    console.log("updating latest ref")
    setTimelinePropsData(latestTimelinePropsRef.current);
}, [testState]);

// 2) Waiter that reads from the ref (not from a stale closure)


// 3) Use the waiter in your helpers
const getConnections =  (
  newY: number,
  postIndex: number
): any => {
  const props = latestTimelinePropsRef.current ? latestTimelinePropsRef.current : timelinePropsDefault;
  
  return props.connections.map((connection, index) =>
    index == postIndex ? {x: (mainFrameScreenPosX + frameConnectionSegmentLength) / 100 * window.innerWidth, 
                         y: newY / 100 * window.innerHeight + window.scrollY} : 
                            connection
                         
  );
};

const getMainFrameExtents =  (
  newY: number,
  bounds: any
): extents => {
  const props = latestTimelinePropsRef.current ? latestTimelinePropsRef.current : timelinePropsDefault;
  
    console.log("bottomRight:" + (bounds.top + bounds.height + (frameStartOffset+ frameSegmentLengthPerPost + tailOffset) / 100 * window.innerHeight + window.scrollY))
    console.log("new y: " + newY  / 100 * window.innerHeight + window.scrollY);

  
  return {
    topLeft: 
      {x: mainFrameScreenPosX / 100 * window.innerWidth, y: bounds ? (bounds.top + bounds.height) + scrollY : 10},
    bottomRight: {
      x: mainFrameScreenPosX / 100 * window.innerWidth,

      y: childYRef.current.reduce((a, b) => Math.max(a, b), 0)
    }
  };
};

        const updateConnectionPoints = async (y: number, postIndex: number) => {
        
            console.log("updating connection points", y, postIndex);
        
        
        childYRef.current[postIndex] = (y + tailOffset) / 100 * window.innerHeight + window.scrollY;
        console.log("lowest post y: " + lowestPostY.current);
        let HTMLbounds = devlogPageTitleRef.current ? devlogPageTitleRef.current.getBoundingClientRect(): null;
        if (HTMLbounds) {
        const newFrameExtents = getMainFrameExtents(y, HTMLbounds);
        const newConnections = getConnections(y, postIndex);
        
        console.log("new connections:", newConnections);
        latestTimelinePropsRef.current = {
            titleExtents: {
                topLeft: {x: HTMLbounds.left, y: HTMLbounds.top + window.scrollY},
                bottomRight: {x: HTMLbounds.right, y: HTMLbounds.top + HTMLbounds.height + window.scrollY}
            },
            mainframeExtents: newFrameExtents,
            connections: newConnections,
            tailExtents: {
                topLeft: {x: (mainFrameScreenPosX - tailWidth) / 100 * window.innerWidth, y:  childYRef.current.reduce((a, b) => Math.max(a, b), 0) },
                bottomRight: {x: (mainFrameScreenPosX + tailWidth) / 100 * window.innerWidth, y: childYRef.current.reduce((a, b) => Math.max(a, b), 0)}
            }

            
            };
        setTimelinePropsData(latestTimelinePropsRef.current);
        if (postIndex === 0 && y !== 0)
            child2Message();
        else if (postIndex === 1 && y !== 0)
            child1Message();
        }};
 
    

   
       
    return (
       

    <main>
        <div className={classNames("bg-sky-950", "absolute", "w-[100vw]", "min-h-[100vh]")}>
        
        <h1 ref={devlogPageTitleRef} id="devlogPageTitle" className={classNames(
            "text-[4vh]",
            styles.titleShadow, 
            styles.titleLetterSpacing, 
            styles.position,
            styles.textColor,
            styles.textFont,
            styles.titlePadding)}>
            Development Logs
        </h1>
        
        
        {timelinePropsData ? <Timeline data={timelinePropsData}/> : null}
        <div className={classNames(styles.postsContainer)} style={{marginTop: `${postsContainerMargin}vh`}}ref={developmentPostsContainerRef}>
        {devlogPostProps[0] ? devlogPostProps.map((postProps, index) => (
            
            <DevelopmentPost key={index} {...postProps} ref={index === 0 ? childrenRef1 : childrenRef2} />
        )) : null}
        </div>
        </div>

        
    </main>
  )
}

export default DevlogPage
export const dynamic = 'force-dynamic';
