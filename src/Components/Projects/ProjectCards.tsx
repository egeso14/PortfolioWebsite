import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import styles from "./ProjectCards.module.css";
import ProjectCardSingular from "./ProjectCardSingular";
import classNames from "classnames";

export default function ProjectCards()
{
    return (
    <div className={classNames(styles.projectsAreaPositioning, styles.projectsAreaDimensions, styles.glassEffect)}>

         <ProjectCardSingular images={["/RiseOfIndustry2/image4.png", "/RiseOfIndustry2/image3.png", "/RiseOfIndustry2/image2.png", "/RiseOfIndustry2/image1.png", "/RiseOfIndustry2/image5.png"]} title={"Rise of Industry 2"}
        description={"Developed by the industry veterans at SomaSim, Rise of Industry 2 is a strategy simulation game that puts you in the shoes of a late 20th-century industrialist. As an intern at SomaSim, I was involved in many facets of the game's development process, including but not limited to: fixing simulation and UI related bugs, configuring levels, working with localization files, scripting through in-house config languages, attending design meetings, and providing feedback on game feel and balance." }
        steam={"https://store.steampowered.com/app/2532490/Rise_of_Industry_2/"}/>

        <ProjectCardSingular images={["/BeeAIProject/Image4.png", "/BeeAIProject/Image1.png", "/BeeAIProject/Image5.png","/BeeAIProject/Image7.png", "/BeeAIProject/Image2.png", "/BeeAIProject/Image3.png"]} title="Custom AI Engine: Modular Steering Behaviors"
        gitHub={"https://github.com/egeso14/Outscal_HandsOfTHeHive"} video={"https://www.youtube.com/watch?v=8wnrMBifJco"}
        description={"Originally meant to be an implementation of the boids algorithm, this project evolved into an in depth study of modular steering behaviors for AI movement, that could be composed through a mixture of blending and arbitration. This also highlighted the limitations of such an approach, and how awarness between different behaviors is a requirement for a complete AI movement solution."}/>

        <ProjectCardSingular title={"Jisa: Path of Steel"} description={"Path of Steel is an isometric roguelike, where you play as the cyborg Jisa. It was made in Unity and was the first game I developped. As we built the player movement around an event driven asset pack that utilized root-motion, I became very familiar with the 3Cs: Character, Camera and Control. I was also responsible for writing the code for the combat gameplay, the visual effects, the player UI and, via an event bus, all the interactions between the game's subsystems."}
        images={["/PathOfSteel/Images/MainMenu.png", "/PathOfSteel/Images/image1.png", "/PathOfSteel/Images/image2.png",
        "/PathOfSteel/Images/image3.png", "/PathOfSteel/Images/image4.png", "/PathOfSteel/Images/image5.png"]}
        gitHub={"https://github.com/Cannondian/CS377IsoGame/tree/UpdatedFinalVersion"} video={"https://www.youtube.com/watch?v=sfEtHpvw2Iw"}/>
        
        <ProjectCardSingular title={"Jolt Physics Engine: Parallelized Soft Body Calculations via CUDA"} images={["/JoltCUDA/Image1.png", "/JoltCUDA/Image2.png", "/JoltCUDA/Image3.png", "/JoltCUDA/Image4.png"]}
        description={"Jolt is an open source physics engine written with C++. In this project, we modified the build pipeline of the original physics engine to insert the CUDA runtime environment. In our custom script, we converted all soft-body collision calculations into parallel algorithms written for the GPU and then plugged this script into the engine's simulation cycle."}
        gitHub={"https://github.com/KhachDavid/JoltCUDA"} video={"https://youtu.be/udHXR54p5-I"}/> 

        <ProjectCardSingular title={"WebGL Rendering Engine"} gitHub={"https://github.com/egeso14/WebGL-Renderin-Engine"} description={"A simple rendering engine written with WebGL. First developed as a collection of shaders and scene hierarchies to allow for object vertex data to be rendered in local and world coordinate systems. Later, integrated the Phong shading algorithm into the rendering pipeline to allow for interaction between materials and light sources."}
        images={["/WebGLProject/Iteration1.png", "/WebGLProject/Iteration2.png", "/WebGLProject/Iteration3_2.png", "/WebGLProject/Iteration2_2.png"]} />
        

    </div>
    )
}

