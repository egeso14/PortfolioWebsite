import React from 'react';
import styles from './TechStack.module.css';
import classNames from 'classnames';
import TechBlock from './TechBlock';
import TechStackMovingNeonLines from './TechStackMovingNeonLines';

function TechStack(){
    return(
        <div>
            <div className={classNames(styles.techStack, "p-5", "m-12", "pb-6", "ml-[18%]", "grid", "h-[82%]", "w-[70%]", "grid-rows-2", "grid-cols-1", "gap-20", "absolute")}>
                <div className={classNames("row-span-1", "col-span-1", styles.glassEffectTop, "flex", "justify-end", "items-center")}>
                <div className={classNames("w-[60%]", "h-[100%]", "grid", "grid-rows-1", "grid-cols-6",  "pl-6", "pt-4", "pb-10")}>
                    <TechBlock pic="/TechIcons/cuda.png" skill={5} alt="CUDA" top={true} order={-6}></TechBlock>
                    <TechBlock pic="/TechIcons/sql.png" skill={5} alt="SQL" top={true} order={-5}></TechBlock>
                    <TechBlock pic="/TechIcons/js.png" skill={6} alt="JavaScript" top={true} order={-4}></TechBlock>
                    <TechBlock pic="/TechIcons/cplusplus.png" skill={7} alt="C++" top={true} order={-3}></TechBlock>
                    <TechBlock pic="/TechIcons/csharp.png" skill={8} alt="C#" top={true} order={-2}></TechBlock>
                    <TechBlock pic="/TechIcons/python.png" skill={7} alt="Python" top={true} order={-1}></TechBlock>
                </div>
                </div>

                <div className={classNames(styles.glassEffectBottom, "row-span-1", "col-span-1", "row-start-2", "grid", "grid-rows-1", "grid-cols-10", "pb-14", "pt-4", "pl-5")}>
                    <TechBlock pic="/TechIcons/unity.png" alt="Unity" skill={9} top={false}></TechBlock>
                    <TechBlock pic="/TechIcons/react.png" alt="React" skill={7} top={false}></TechBlock>
                    <TechBlock pic="/TechIcons/unreal.png" alt="UE5" skill={6} top={false}></TechBlock>
                    <TechBlock pic="/TechIcons/git.png" alt="Git" skill={9} top={false}></TechBlock>
                    <TechBlock pic="/TechIcons/gitHub.png" alt="GitHub" skill={9} top={false}></TechBlock>
                    <TechBlock pic="/TechIcons/blender.png" alt="Blender" skill={5} top={false}></TechBlock>

                    
                </div>
       
            </div>
            <h1 className={classNames(styles.techStackText)}>Tech Stack</h1>
            
         </div>
    )
}
export default TechStack;