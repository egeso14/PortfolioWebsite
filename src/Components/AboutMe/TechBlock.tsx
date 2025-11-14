import TechSkillGrid from "./TechSkillGrid"
import Image from 'next/image';
import { useState } from "react";
import styles from "./TechBlock.module.css"
import classNames from 'classnames'

function TechBlock(PROPS: any){

    const [showTooltip, setShowTooltip] = useState(false);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    const handleMouseMove = (event: React.MouseEvent) => {
        setPosition({ x: event.clientX, y: event.clientY });
    };

    const topImg = <img src={PROPS.pic} className="h-[25%] aspect-square mb-3" alt={PROPS.alt}/>
    const bottomImg = <img src={PROPS.pic} className="h-[25%] aspect-square" alt={PROPS.alt}/>
    
    return(
        <div className="inline-block row-span-1,col-span-1, items-center" onMouseEnter={()=>setShowTooltip(true)} onMouseLeave={()=>setShowTooltip(false)} onMouseMove={handleMouseMove}>
            {showTooltip && (
                <div
                    className={classNames("fixed","bg-white", "text-gray-700" ,"text-sm" , "p-1", "pr-4" ,"z-50", styles.tooltip)}
                    style={{ left: position.x + 20, top: position.y + 20}}
                   
                >

                    {PROPS.alt}
                </div>
            )}
            {PROPS.top ? topImg : null}
            <TechSkillGrid skill={PROPS.skill} top={PROPS.top}/>
            {PROPS.top ? null : bottomImg}
        </div>
    )
}

export default TechBlock;