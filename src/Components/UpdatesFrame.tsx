import React from 'react'
import styles from './UpdatesFrame.module.css'
import classNames from 'classnames'
import { Typewriter } from 'react-simple-typewriter';



function UpdatesFrame (PROPS: any) {
    const typewriterUpdate =  <Typewriter words={[PROPS.text]}
                            loop={1} // Type the word only once
                            
                            typeSpeed={70}
                            delaySpeed={1000}/> 
    const typewriterDate = <Typewriter words={[PROPS.date]}
                            loop={1} // Type the word only once
                            
                            
                            typeSpeed={70}
                            delaySpeed={1000}/> 
    
    
    return (
        <div className='flex justify-between items-center m-2'>
            <div className={styles.updateText}>
                {PROPS.draw ? typewriterUpdate : null}
            </div>
            <div className={styles.date}>
                {PROPS.draw ? typewriterDate : null}
            </div>
        </div>
    )
}

export default UpdatesFrame