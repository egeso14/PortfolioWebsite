import { MutableRefObject, useRef } from 'react';
import { gsap } from "gsap";


export default function AnimateShadow(elementRef: MutableRefObject<HTMLElement | null>, animationStyle: number, animationSpeed: number, animationIntensity: number, onCompleteFunction: () => void) {
    const baseAnimationDuration = 2;
    
    // animationStyle: 1 = expand and retract shadow
    // animationStyle: 2 = flash shadow on/off
    const computedStyle = window.getComputedStyle(elementRef.current as HTMLElement);
    const boxShadow = computedStyle.getPropertyValue('box-shadow');
    const shadowLayers = boxShadow.split(/,(?![^\(]*\))/);
    
    console.log("this is the shadow:" + boxShadow);
    
    
    
    FlashShadow(shadowLayers, animationSpeed, elementRef);
    
    
    

}
export function FlashShadow(layers :any, animationSpeed: number, elementRef: MutableRefObject<HTMLElement | null>) {
    console.log("here are the old shadows:" + layers.join(', '));
    const newShadow = layers.map((layer: any) => {
        const originalShadowColor = layer.match(/rgba?\(\d+,\s*\d+,\s*\d+(?:,\s*\d*\.?\d+)?\)/);
        console.log("this is the original shadow color:" + originalShadowColor);
        const sizeMatch = layer.match(/(-?\d+px)\s+(-?\d+px)\s+(\d+px)?\s*(\d+px)?/);

        const offsetX = sizeMatch ? sizeMatch[1] : '0px';
        const offsetY = sizeMatch ? sizeMatch[2] : '0px';
        const blurRadius = sizeMatch && sizeMatch[3] ? sizeMatch[3] : '0px';
        const spreadRadius = sizeMatch && sizeMatch[4] ? sizeMatch[4] : '0px';

        const newBlurRadius = '0px';
        const newSpreadRadius = '0px';
        
        return `${originalShadowColor} ${offsetX} ${offsetY} ${newBlurRadius} ${newSpreadRadius}`;
    });
    console.log("this is the new shadow:" + newShadow.join());
        gsap.timeline({repeat: -1, repeatDelay: 1}).set(elementRef.current, {
            
            boxShadow: newShadow.join(),
            }).to({}, { duration: 2 })
            .set(elementRef.current, {
                
                boxShadow: layers.join(', '),
            });
    
}

