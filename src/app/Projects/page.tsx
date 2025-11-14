"use client"

import React, {useState, useRef} from 'react'
import classNames from 'classnames'
import ProjectPost from '@/Components/ProjectPost'
import ProjectFrame from '@/Components/ProjectFrame'
import ProjectsTitle from '@/Components/ProjectsTitle'
import MovingLaserBeams from '@/Components/MovingLaserBeams'
import ProjectCards from '@/Components/Projects/ProjectCards'
import Arrow from '@/Components/Arrow'
const Projects = () => {
  
  
  const [projectData, setProjectData] = useState([
    {Images: ["/PathOfSteel/Images/MainMenu.png", "/PathOfSteel/Images/image1.png", "/PathOfSteel/Images/image2.png",
    "/PathOfSteel/Images/image3.png", "/PathOfSteel/Images/image4.png", "/PathOfSteel/Images/image5.png"],
    Paragraph1: "Path of Steel is a 3d isometric roguelike developed as a class project within a total of 10 weeks. Inspired by game likes Hades and Diablo, it boasts a dynamic combat system, purposeful level design, and an endlessly replayable campaign. The game was developed in Unity and programmed in C#.",
    Paragraph2: "This is the first game I made, and it is very dear to me. During its development, I learned so much about how a game design team functions, and the importance of being able to iterate and make decisions on the fly. It was a treacherous experience, but I wouldn't trade it for anything. You can find out more and watch the full gameplay demo ",
    Title: "Path of Steel",
    Link: "https://github.com/Cannondian/CS377IsoGame/tree/UpdatedFinalVersion"},
    {Images: [],
    Video: ["JoltCUDA/cuda_collision.mp4"],
      Paragraph1: "Throughout the Winter Quarter, my partner David Khachatryan and I took on the challenge of integrating the CUDA runtime into the Jolt Physics Engine's simulation cycle as our Project for the graduate section of CompSci 368 - Programming Massively Parallel Processors with CUDA. ",
      Paragraph2: "Given the time constraints of the quarter, we had to limit the scope of the project to one of the many subsystems within the Jolt Engine. After a brief discussion with the developer of the Engine, we decided to focus on the Soft Body Simulation step and submerged ourselves within the codebase. It was a joy discovering the inner workings of this software, building on top of it, and eventually seeing it come to life as we ran our first simulation which utilized the GPU. Though we weren't able to achieve the optimization we would have hoped for, we recognized the points of failure which caused our implementation to underperform. That being said, under certain - very specific - conditions our GPU parallelized version was able to achieve roughly the same steps/second as the pure CPU version of the software, which filled us with a lot of pride. You can view the project on GitHub by clicking  ",
      Title: "Optimized Soft Body Calculations on the Jolt Physics Engine via NVIDIA's CUDA Platform",
      Link: "https://github.com/KhachDavid/JoltCUDA"},
    {Images: ["/RiseOfIndustry2/image1.png", "/RiseOfIndustry2/image2.png", "/RiseOfIndustry2/image3.png", "/RiseOfIndustry2/image5.png", "/RiseOfIndustry2/image4.png"],
      Paragraph1: "Developed by the industry veterans at SomaSim, Rise of Industry 2 is a strategy simulation game that puts you in the shoes of a late 20th-century industrialist. Through careful planning and management of resources, as well as your supply chain, you must build a successful company that can stand the test of time. ",
      Paragraph2: "As an intern at SomaSim, I was involved in many facets of the game's development process, including but not limited to: fixing simulation and UI related bugs, configuring levels, working with localization files, scripting through in-house config languages, attending design meetings, and providing feedback on game feel and balance. Rise of Industry 2 will be released within 2025 on Steam. You can find out more about the game", 
      Title: "Rise of Industry 2",
      Link: "https://store.steampowered.com/app/2532490/Rise_of_Industry_2/"},
    {Images: ["/SafeSplit/UI.png", "/SafeSplit/Storyboard.png"],
    Paragraph1: "Safesplit is a web application designed to help students find other students that want to split UBER/Lyft rides either to or from the airport. The application was developed under an agile methodology during first half of a class that lasted 10 weeks. It is built with React and utilizes Firebase for its backend.",
    Paragraph2: "This project was my first experience into web development. Prior to it, I thought I had no interest in programming beyond game development, but during those ten weeks I saw the power and potential in being able to create software which targets a specific problem. I solely relied on the internet to teach myself both React and JavaScript, and began to feel like a real software engineer for the first time.",
    Title: "SafeSplit",
    Link: ""},
    {Images: ["/YMCAScraper/UI.png", "/YMCAScraper/Storyboard.png"],
      Paragraph1: "YMCA Scraper is the client project that was developed during the second half of the class that gave life to SafeSplit. Our team was tasked with creating a web application that, given a search URL, would scrape the YMCA website for programs and return a CSV file which the clients could use on their own website. The application was developed under an agile methodology and was built with React.",
      Paragraph2: "Working with our clients, I got a taste of what life after graduation might look like. I realized how important communication was, and that it was not enough to just be able to code. I had to be able to understand the client's needs and be able to deliver on them.",
      Title: "YMCA Scraper",
      Link: ""}
   
    

]);
  const [currentData, setCurrentData] = useState(projectData[0]);
  const currentIndex = useRef(0);
  const Next = () => {
    
    currentIndex.current = currentIndex.current + 1;
    if(currentIndex.current < projectData.length ){
      
      setCurrentData(projectData[currentIndex.current]);
    }
    else {
      currentIndex.current = 0;
      setCurrentData(projectData[currentIndex.current]);
      
    }
  }
  
  /*return (
    <main className= {classNames("min-h-[100vh]", "w-80%", "bg-sky-950", "ml-[8.333vw]", "pt-[2.637vh]", "pb-[4.4vh]", "overflow-y-scroll")}>

        <ProjectFrame data={currentData}/>
        <Arrow next={Next}/>
    </main>
  )*/
  return (
    <main className= {classNames("bg-sky-950", "ml-[8.333vw]", "pt-[2.637vh]", "pb-[4.4vh]", "flex", "flex-wrap")}>
      <MovingLaserBeams/>
      <ProjectsTitle/>
      <ProjectCards>

      </ProjectCards>
    </main>
  )
}

export default Projects
