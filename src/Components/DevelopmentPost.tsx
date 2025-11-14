import React, { useState, useRef, useEffect, useImperativeHandle, forwardRef } from "react";
import classNames from "classnames";
import { useGSAP } from "@gsap/react";
import styles from "./DevelopmentPost.module.css";
import { List } from "postcss/lib/list";
import { time } from "console";

export type ChildHandle = {
  informParentOfConnection: () => void;
};

type DevelopmentPostProps = {

    connectionOffsetY: number 
    informConnectionPoint: (y: number, postIndex: number) => void; // Function to inform the connection point Y position
    postIndex: number; // Index of the post in the timeline
    sizeX: number; // Width in vw, default to 10vw
    sizeY: number; // Height in vh, default to 10vh
    title: string;
    date1?: string
    date2?: string
    sections: ContentData[]; // Array of sections with type and content
    unextendedHeight: number; // Height when not extended, used for resetting height
};

type DevelopmentPostPropsWrapper =
{
    data: DevelopmentPostProps;
}

enum ContentType  {
    Text,
    LargeText,
    Code,
    Image,
    Video,
    ImageAndText,
    DoubleImage,
    WideImage
}

type ContentData = {
    type: ContentType;
    content: any
}


const DevelopmentPost = forwardRef<ChildHandle, DevelopmentPostProps>((data , ref) => {

    const width = `${data.sizeX}vw`;
    let [height, setHeight] = useState<string>(`${data.sizeY}vh`);
    
    const buttonHeight = `${3}vh`;
    let [extendButtonLeftVar, setExtendButtonLeftVar] = useState<string>("0vw");
    //const [extendButtonTop, setExtendButtonTop] = useState<string>(`${data.connectionY - data.sizeY/2 + data.sizeY - 3}vh`);
    let [buttonTopVar, setButtonTopVar]  = useState(`${data.sizeY - 3}vh`);
    const [isExtended, setIsExtended] = useState(false);
    const [unextendedHeight, setUnextendedHeight] = useState<string>("");
    const innerContainerRef = useRef<HTMLDivElement>(null);
    
    

    const contentSection = data.sections.map((section, index) => {
        switch (section.type) {
            case ContentType.Text:
                return <p key={index} className={classNames(styles.textContent)}>{section.content}</p>;
            case ContentType.LargeText:
                return <p key={index} className={classNames(styles.largeTextContent)}>{section.content}</p>;
            case ContentType.Code:
                return <pre key={index} className={classNames(styles.codeContent)}>{section.content}</pre>;
            case ContentType.Image:
                console.log(section.content);
                return <img key={index} src={section.content} alt={`Section ${index}`} className={classNames(styles.imageContent)} />;
            case ContentType.WideImage:
                return <img key={index} src={section.content} alt={`Section ${index}`} className={classNames(styles.wideImageContent)} />;
            case ContentType.Video:
                return <video key={index} src={section.content} controls className={classNames(styles.videoContent)} />;
            case ContentType.ImageAndText:
                return (
                    <div key={index} className={classNames(styles.imageAndTextContent)}>
                        <img src={section.content.image} alt={`Section ${index}`} className={classNames(styles.imageContent)} />
                        <p className={classNames(styles.textContent)}>{section.content.text}</p>
                    </div>
                );
            case ContentType.DoubleImage:
                return (
                    <div key={index} className={classNames(styles.doubleImageContent)}>
                        <img src={section.content.image1} alt={`Section ${index} Image 1`} className={classNames(styles.halfWidthImage)} />
                        <img src={section.content.image2} alt={`Section ${index} Image 2`} className={classNames(styles.halfWidthImage)} />
                    </div>
                );
            default:
                return null;
        }
    });

    useImperativeHandle(ref, () => ({ informParentOfConnection}), [open]);
    
    const dateSection = data.date1 && data.date2 ? (
        <h3 className={classNames(styles.date)}>{data.date1} - {data.date2}</h3>
    ) : (data.date1 ? (
        <h3 className={classNames(styles.date)}>{data.date1}</h3>
    ) : null);
    
    const titleSection = data.title ? (
        <h1 className={classNames(styles.titleText)}><b>{data.title}</b></h1>
    ) : null;

    function updateButton(extendedState: boolean) {
    
     requestAnimationFrame(() => {                     
        if (innerContainerRef.current) {
            const bounds = innerContainerRef.current.getBoundingClientRect();
            if (bounds)
            {
                setButtonTopVar(`${bounds.height * 100 / window.innerHeight - 3}vh`);
            }


    }})};

    function informParentOfConnection()
    {
        requestAnimationFrame(() => {                     
        if (innerContainerRef.current) {
            const bounds = innerContainerRef.current.getBoundingClientRect();
            if (bounds)
            {   
                console.log(data.postIndex)
                console.log("Informing parent of connection point: " + (bounds.top) * 100 / window.innerHeight + data.connectionOffsetY);
                data.informConnectionPoint((bounds.top) * 100 / window.innerHeight + data.connectionOffsetY, data.postIndex);
            }


    }})
    }

    useEffect(() => {
        informParentOfConnection();
    }, [buttonTopVar]);
        

    useEffect(() => {
        window.addEventListener('resize', () => updateButton(isExtended))
        window.addEventListener('resize', () => informParentOfConnection());

    }, []);


    // input is screen coordinates and width/height in vw and vh respectively
    return (
        <div style={{width: width, height: height}} className={classNames(styles.postContainer)}>
            <div className={classNames(styles.innerContainer, !isExtended && styles.innerContainerFadeBottom)} ref={innerContainerRef}>
            
            {titleSection}
            {dateSection}
            {contentSection}
            </div>
            {performance.now() > 2500 ? <button className={classNames(styles.extendButton, "flex items-center justify-center group")} 
                    style={{left: extendButtonLeftVar, top: buttonTopVar, width: width, height: buttonHeight}}
                    onClick={() => {
                        
                        if (!isExtended) {
                            setUnextendedHeight(height);
                        }
                        setHeight(!isExtended ? "auto" : unextendedHeight);
                        const nextExtendedState = !isExtended;
                        setIsExtended(nextExtendedState);
                        updateButton(nextExtendedState);
                        
                    }}>
                <svg viewBox="0 0 24 24"
                    className={classNames(`group-hover:translate-y-0.5`, styles.extendButtonIcon)}
                    width="10%" height="100%" fill="none" stroke="rgba(255, 255, 255, 0.5)"
                    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" 
                    >
                    <path d="M6 9l6 6 6-6"  transform={isExtended
      ? "translate(12 12) rotate(180) scale(1.8,1.1) translate(-12 -12)"
      : "translate(12 12) scale(1.8,1.1) translate(-12 -12)"} />

                </svg>
            </button> : <div style={{width: width, height: buttonHeight}}></div>}
        </div>
    )
})

DevelopmentPost.displayName = "DevelopmentPost"; // Set display name for better debugging
export default DevelopmentPost;
export type {DevelopmentPostProps};
export {ContentType};
export type {ContentData};
