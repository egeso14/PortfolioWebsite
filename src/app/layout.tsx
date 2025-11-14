import type { Metadata } from "next";
import { Oswald } from "next/font/google";
import "./globals.css";
import Header from "../Components/Header";
import SideBar from "../Components/SideBar";
import classNames from "classnames";




const oswald = Oswald({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ege Yilmaz Portfolio Website",
  description: "A portfolio website showcasing my projects and skills.",
};

export default function RootLayout({
  children, 
}: Readonly<{
  children: React.ReactNode;
  
}>){
 
  return (
    <html lang="en">
      
      <body className={classNames(oswald.className, "overflow-y-scroll", "overflow-x-hidden")}>
      <link rel="stylesheet" href="/Styles/root.css"/>
        <SideBar />
        
        
        {children}  
        
      
      </body>
    </html>
  );
}
export const dynamic = 'force-dynamic';
export const revalidate = 0; // belt & suspenders