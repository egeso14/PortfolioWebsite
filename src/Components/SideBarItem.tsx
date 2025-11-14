import React from 'react'
import styles from './SideBarItem.module.css'
import classNames from 'classnames'
import Link from 'next/link'

function SideBarItem(PROPS: any){
  return (
    <div className={styles.sideBarItem}>
        <Link href={PROPS.link} passHref> 
        <button className={classNames("w-full", "h-[4.4vh]", "text-left", "border-amber-900", "bg-baby-blue",styles.sideBarButton, "ml-[0.7vw]", "mt-[1vh]", "mb-[1.4vh]", "pl-[0.7vw]","pr-[0.7vw]","pb-[1.8vh]", "pt-[1.1vh]")}> {PROPS.name}</button>
        </Link>
    </div>
  )
}

export default SideBarItem