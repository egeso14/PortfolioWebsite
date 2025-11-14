import styles from "./Arrow.module.css";
import classNames from "classnames";
import React from "react";
import { useGSAP } from "@gsap/react";

function Arrow(next:any) {
    
    
    
    return (
    <div id="Main">
    
        
        
        
        <svg xmlns="http://www.w3.org/2000/svg" width="1.389vw" height="2.637vh" viewBox="0 0 24 24" className={classNames(styles.arrow)} onClick={() => next.next()}>
        
            <g >
                
                <polygon points="11.707 3.293 10.293 4.707 17.586 12 10.293 19.293 11.707 20.707 20.414 12 11.707 3.293"  stroke=" rgba(10, 149, 199, 1)" strokeWidth="0.7"/>
                <polygon points="5.707 3.293 4.293 4.707 11.586 12 4.293 19.293 5.707 20.707 14.414 12 5.707 3.293"  stroke="rgba(10, 149, 199, 1)" strokeWidth="0.7" />
                
            </g>

        </svg>
        
    
    </div>
    
    

    )
}

export default Arrow;