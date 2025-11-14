import React from 'react'
import SideBarItem from './SideBarItem'

const SideBar = () => {
  return (
    <div className="fixed top-0 left-0 h-screen w-[9.26vw] flex flex-col bg-stone-500 shadow-inner shadow-cyan-950 z-[2]">
        <img src="/Favicon/favicon.png" alt="favicon" className="w-[6.94vw] h-[6.8vw] rounded-full ml-[1.16vw] mt-[3vh] bg-sky-500 shadow-[0_0_8px_#024892,inset_0_0_3px_#024892]" />
        <SideBarItem name="Home" link="."/>
        <SideBarItem name="About" link="/AboutMe"/>
        <SideBarItem name="Dev Logs" link="/Devlog"/>
        <SideBarItem name="Projects" link="/Projects"/>
        

        
    </div>
  )
}

export default SideBar