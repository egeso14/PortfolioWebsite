import { useEffect, useRef } from "react";
import styles from "./UpdatesNeonLine.module.css";
import classNames from "classnames";
import gsap from "gsap";

function UpdatesNeonLine(PROPS:any) {
    
    let neonLineRef = useRef<HTMLHRElement | null>(null);

    useEffect(() => {
        if (PROPS.draw){
            gsap.to(neonLineRef.current, {
                duration: 2,
                width: "14.46vw",
            });
        }},
        [PROPS.draw]);
  
    return (
    <div>
      <hr className={classNames(styles.neonLine)} ref={neonLineRef}></hr>
    </div>
  );
}

export default UpdatesNeonLine;