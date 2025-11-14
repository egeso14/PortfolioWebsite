"use client"
import { use, useRef } from "react";
import classNames from "classnames";
import styles from "./ProjectPostImages.module.css";
import Background from "./Background";
import { useState, useEffect } from "react";


function ProjestPostImages(props:any){
    const [backgroundImage, setBackGroundImage] = useState<string>(props.images[0]);
    const [totalSpan, setTotalSpan] = useState<number>(0);
    const [images, setImages] = useState<HTMLImageElement>();
    const [gridRows, setGridRows] = useState<number>(1);
    const span2 = "col-span-2"
    const span1 = "col-span-1"
    const span3 = "col-span-3"
    
   function DecideSpan(image:string) {
    if (image === "/YMCAScraper/UI.png") {
        return span3;
    }
    if (image === "/SafeSplit/UI.png") {
        return span2;
    }
    else {
        return span1;
    } }


    const DetermineSpan = (e : HTMLImageElement) => {
        

        
            
            let width = e.naturalWidth;
            let height =  e.naturalHeight;
            let ratio = width / height;
           
            
            if (ratio < 2) {
                setTotalSpan(totalSpan + 1);
                e.style.gridColumn = "span 1 / span 1";
            }
            else if (ratio < 3) {
                setTotalSpan(totalSpan + 2);
                e.style.gridColumn = "span 2 / span 2";
            }
            else {
                setTotalSpan(totalSpan + 3);
                e.style.gridColumn = "span 3 / span 3";
            }

        }
    
    

    useEffect(() => {
        if (totalSpan > 3) {
            setGridRows(2);
        }

    }, [totalSpan])
    useEffect(() => {
        
    })

   
    
    return ( 
        <div className={classNames("w-[100%]", "h-[60%]", "grid-flow-row", "grid", `grid-rows-[${gridRows}]`, "grid-cols-3", "gap-x-6", "gap-y-6", "mt-6")}>
            {props.images.map((image:string, i:number) => (<img key={i} src={image} onLoad={(e) => DetermineSpan(e.target as HTMLImageElement)}
            className={classNames("row-span-1", "h-full", "border-cyan-500", "border-2", styles.glowBox)}/>))}
        </div>
    )
    
}
export default ProjestPostImages;