import React from "react";
import classNames from "classnames";
import styles from "./ProjectPost.module.css";
import ProjectPostImages from "./ProjectPostImages";
import ProjectPostVideo from "./ProjectPostVideo"
import { Console } from "console";

const ProjectPost = (context:any) => {
    
    const hasImages = context.context.Images && context.context.Images.length > 0;
    console.log(context.context.Images);
    const MediaComponent = hasImages 
        ? <ProjectPostImages images={context.context.Images} /> 
        : <ProjectPostVideo videoUrl={context.context.Video} />;

    let linkElement = <a href={context.context.Link} className={classNames("text-blue-500")}> here </a>

    return (
    <div className={classNames(styles.glassEffect, "p-6", "shadow-lg", "rounded-lg", "flow-root", "pt-4")}>
        <h1 className={styles.postTitle}>{context.context.Title}</h1>
        
            
            <p className={classNames(styles.postText)}>{context.context.Paragraph1} 
            </p>
        
        <div className={classNames(styles.postText, "flex", "flex-row")}>
        <p>
            {context.context.Paragraph2} 
            {context.context.Link ? linkElement : null}
        </p>
        
        
        </div>
        {MediaComponent}
</div>
    );
}
export default ProjectPost;





{/* <div className={classNames(styles.glassEffect, post-container p-6 bg-white shadow-lg rounded-lg)}>
            <h1 className={styles.postTitle}>Path of Steel</h1>
            <p className={styles.postText, "flex-1"}>Path of Steel is a 3d isometric roguelike developed as a class project within a total of 10 weeks. Inspired by game likes Hades and Diablo,
                it boasts a dynamic combat system, purposeful level design, and an endlessly replayable campaign. The game was developed in Unity and programmed in C#. 
                Watch the full gameplay trailer below!
            </p>
            <img className={classNames(styles.postPic)} src="/PathOfSteel/Images/MainMenu.png" alt="Path of Steel"/>
        </div> */}