import { useState } from 'react';
import './mouse-animation.css';

export function MouseAnimation(){

   
    const [styleObj, setStyleObj] = useState({position:'', top:'', left:''});

    function handleMouseMove(e){
        setStyleObj({
             position: 'absolute',
             left: e.clientX + 'px',
             top: e.clientY + 'px'
        })
    }

    return(
        <div className='container-fluid' onMouseMove={handleMouseMove}>
            <div style={{height:'1000px'}}>
                Move mouse pointer to test  
            </div>
            <img style={styleObj} src='flag.gif' width="50" height="50" />
        </div>
    )
}
