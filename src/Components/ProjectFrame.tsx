import React from "react";
import classNames from "classnames";
import ProjectPost from "@/Components/ProjectPost";
import styles from "./ProjectFrame.module.css";

const ProjectFrame = (context:any) => {
    return (
        <div className= {classNames("items-center", "w-[90%]", "pl-[11.11vw]", "pr-[2.315vw]", "pt-[2.64vh]", "z-1")}>
        
            
            <div className={classNames("col-start-3", "col-span-8", "row-start-2", "row-span-10")}>
                <ProjectPost context={context.data}/>
            </div>
        </div>
    );
}
export default ProjectFrame;