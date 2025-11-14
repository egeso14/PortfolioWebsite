import React, { useState, useRef } from "react";
import styles from "./ProjectCardSingular.module.css";
import classNames from "classnames";
import "bootstrap-icons/font/bootstrap-icons.css"
import { relative } from "path";




export default function ProjectCardSingular(props: any)
{
    const [currentIndex, setCurrentIndex] = useState(0);
    const images = useRef<string[]>([]);
    if (props.images) {
        images.current = props.images;
    }

    function handleNext()
    {
        if (currentIndex < images.current.length - 1) {
            setCurrentIndex(currentIndex + 1);
        } else {
            setCurrentIndex(0);
        }
    }

    function handlePrevious()
    {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
        } else {
            setCurrentIndex(images.current.length - 1);
        }
    }

    function directToLink(link: string)
    {
        if (link) {
            window.open(link, "_blank");
        }
    }

    return (
    <div className={classNames(styles.glassEffect, styles.cardDimensions, styles.cardView, "flex", "flex-wrap", "justify-center")}>
        {
            images.current.length > 0 ?
            <div className={classNames(styles.cardImageDimensions, styles.cardImageView, "relative")}>
                <img src={images.current[currentIndex]} className={classNames(styles.cardImageFit)}>
                </img>
                <button className={classNames("w-[8%]", "left-[85%]", "top-[68%]", "absolute")} onClick={handleNext}>
                    <i className={classNames("bi", "bi-arrow-right","fs-1", styles.nextArrowColor)}/>
                </button>
                <button className={classNames("w-[8%]", "left-[2%]", "top-[68%]", "absolute")} onClick={handlePrevious}>
                    <i className={classNames("bi", "bi-arrow-left","fs-1", styles.nextArrowColor)}/>
                </button>
            </div>      
            : null
        }
 
       {props.title ? <h3 className={classNames(styles.titleText)}> {props.title} </h3> : null}
       {props.description ? <p className={classNames(styles.descriptionText)}> {props.description} </p> : null}

        {props.steam ? 
        <button className={classNames(styles.cardButtonDimensions, styles.cardButtonView, "flex-1", "self-center")} onClick={() => directToLink(props.steam)}>
            <i className={classNames("bi", "bi-steam", styles.steamIcon, "fs-5")}/>
            <span className={classNames(styles.steamText)}>Steam</span>
        </button> 
        : null}
        {props.gitHub ? 
        <button className={classNames(styles.cardButtonDimensions, styles.cardButtonView, "flex-1")} onClick={() => directToLink(props.gitHub)}>
            <i className={classNames("bi", "bi-github", styles.steamIcon, "fs-5")}/>
            <span className={classNames(styles.steamText)}>GitHub</span>
        </button> 
        : null}
        {props.demo ? 
        <button className={classNames(styles.cardButtonDimensions, styles.cardButtonView, "flex-1")} onClick={() => directToLink(props.demo)}>
            <i className={classNames("bi", "bi-play-circle", styles.steamIcon, "fs-5")}/>
            <span className={classNames(styles.steamText)}>Demo</span>
        </button> : null}
        {props.video ? 
        <button className={classNames(styles.cardButtonDimensions, styles.cardButtonView, "flex-1")} onClick= {() => directToLink(props.video)}>
            <i className={classNames("bi", "bi-youtube", styles.steamIcon, "fs-5")}/>
            <span className={classNames(styles.steamText)}>Video</span>
        </button> : null}

        
    </div>
    )
}