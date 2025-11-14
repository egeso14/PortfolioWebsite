import { useState, useEffect, use} from "react"
import classNames from "classnames"
import styles from "./TechSkillGrid.module.css"




function TechSkillGrid(PROPS: any){
    
    const [bars, setBars] = useState<any>([]);

    useEffect(() => {
       
        var elements = [];
        if (PROPS.top){
            for (let i = 0; i < PROPS.skill; i++){
                let orderValue = i + 1;
                elements.push(<div className={classNames(styles.neonBar, "col-span-1", "row-span-1")} key={i}></div>)
            }
        }
        else{
            for (let i = 0; i < PROPS.skill; i++){
                let orderValue = 10 - i;
                elements.push(<div className={classNames(styles.neonBar, "col-span-1", "row-span-1")} key={i}></div>)
            }
        }
        
        setBars(elements);
    } ,[])

    const barsFrame = <div className={classNames("w-[30%]", "h-[85%]", "grid", "grid-cols-1", "grid-rows-10", "gap-3", styles.skillScaleFrame, "ml-[0.8rem]", "mb-4")}>
                            {bars}
                      </div>   

    const rotatedBarsFrame = <div className={classNames("w-[30%]", "h-[90%]", "grid", "grid-cols-1", "grid-rows-10", "gap-3", styles.skillScaleFrame, "rotate-180", "ml-[0.8rem]", "mt-2")}>
                                {bars}
                             </div>   


    return (
        <div className="h-[85%] w-[100%] m-0 p-0">
            {PROPS.top ? barsFrame : rotatedBarsFrame}
        </div>
       
    )
}

export default TechSkillGrid;