

import React, { useState, useRef } from 'react';
import classNames from 'classnames';
import styles from './Timeline.module.css';

type extents = {
  topLeft: {x: number, y: number};
  bottomRight: {x: number, y: number};
};

type position =
{
  x: number;
  y: number;
}


type timelineProps = 
{
  titleExtents: extents;
  mainframeExtents: extents;
  connections : position[];
  tailExtents: extents;
}

type TimelineProps =
{
  data : timelineProps;
}

const Timeline = ({data} : TimelineProps) => {
    
   
  console.log("Bottom right y: " + data.mainframeExtents.bottomRight.y);
    return (
    <svg className={classNames(styles.container)}>
  <defs>
    {/* Big, layered blue neon glow */}
    <filter
      id="neonBlue"
      x="-60%" y="-60%" width="220%" height="220%"
      filterUnits="objectBoundingBox"
      colorInterpolationFilters="sRGB"
    >
      {/* Wide outer haze */}
      <feDropShadow dx="0" dy="0" stdDeviation="10"
        floodColor="#00C8FF" flood-opacity="0.35" />

      {/* Medium halo */}
      <feDropShadow dx="0" dy="0" stdDeviation="6"
        floodColor="#00AEEF" flood-opacity="0.45" />

      {/* Tight glow near the edge */}
      <feDropShadow dx="0" dy="0" stdDeviation="3"
        floodColor="#25D5FF" flood-opacity="0.8" />

      {/* Bright core edge (gives that neon punch) */}
      <feDropShadow dx="0" dy="0" stdDeviation="1.5"
        floodColor="#9EEBFF" flood-opacity="1" />
    </filter>
  </defs>

  {/* Example usage: any element or group */}
  <g filter="url(#neonBlue)" stroke="#7FE8FF" strokeWidth="0.2vw" fill="none" strokeLinecap="round">
    {/* top connecting line*/}
    <line x1={`${(data.mainframeExtents.topLeft.x)}`} y1="0%" x2={`${(data.mainframeExtents.topLeft.x)}`} y2={`${data.titleExtents.topLeft.y}`} />
    {/* Lines above and below the title */}
    <line x1={`${data.titleExtents.topLeft.x}`} y1={`${data.titleExtents.topLeft.y}`} x2={`${data.titleExtents.bottomRight.x}`} y2={`${data.titleExtents.topLeft.y}`} />
    <line x1={`${data.titleExtents.topLeft.x}`} y1={`${data.titleExtents.bottomRight.y}`} x2={`${data.titleExtents.bottomRight.x}`} y2={`${data.titleExtents.bottomRight.y}`} />
    {/* Vertical line connecting to the main frame */}
    <line x1={`${data.mainframeExtents.bottomRight.x}`} y1={`${data.mainframeExtents.topLeft.y}`} x2={`${data.mainframeExtents.bottomRight.x}`} y2={`${data.mainframeExtents.bottomRight.y}`} />
    {/* Connection 1 */}
    <line x1={`${data.mainframeExtents.bottomRight.x}`} y1={`${data.connections[0].y}`} x2={`${data.connections[0].x}`} y2={`${data.connections[0].y}`} />
    {/* Connection 2 */}
    <line x1={`${data.mainframeExtents.bottomRight.x}`} y1={`${data.connections[1].y}`} x2={`${data.connections[1].x}`} y2={`${data.connections[1].y}`} />
    
    {/* Tail of frame */}
    <line x1={`${data.tailExtents.topLeft.x}`} y1={`${data.tailExtents.topLeft.y}`} x2={`${data.tailExtents.bottomRight.x}`} y2={`${data.tailExtents.bottomRight.y}`} />

  </g>
</svg>

    
  )
}

export default Timeline
export type { extents, position, timelineProps };