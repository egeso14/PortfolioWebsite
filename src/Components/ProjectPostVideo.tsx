"use client"
import { use, useRef } from "react";
import classNames from "classnames";
import styles from "./ProjectPostVideo.module.css";
import Background from "./Background";
import { useState, useEffect } from "react";


function ProjectPostVideo(props:any){
    const [totalSpan, setTotalSpan] = useState<number>(0);
    const [video, setVideo] = useState<HTMLVideoElement>();
    const [gridRows, setGridRows] = useState<number>(1);
    const span2 = "col-span-2"
    const span1 = "col-span-1"
    const span3 = "col-span-3"
    
    return ( 
        <div className={classNames("w-[100%]", "h-[60%]", "mt-6")}>
            <video controls className={classNames("row-span-1", "h-full", "border-cyan-500", "border-2", styles.glowBox)}>
            <source src={props.videoUrl} type="video/mp4"/>
            </video>
        </div>
    )
    
}
export default ProjectPostVideo;