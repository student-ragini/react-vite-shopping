import { useEffect, useState } from "react";

export function TwoWayBinding(){

   
    const [effects, setEffects] = useState({color:'red', backgroundColor:'yellow'});
   
    useEffect(()=>{
        setEffects({color:'white', backgroundColor:'green'});
    },[])
   
    return(
        <div className="container-fluid">
           <h2 style={effects}>React Style Binding</h2>
        </div>
    )
}
