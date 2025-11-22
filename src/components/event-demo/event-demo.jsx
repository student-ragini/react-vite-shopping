import { useState } from "react"

export function EventDemo(){
   

    const [msg, setMsg] = useState();

    function GetDetails(msg){
        setMsg(msg);
    }

    return (
        <div className="container-fluid">
            <img src="oracle.png" onTouchStart={()=> GetDetails('New Java Batch Starts 26-May-2025') } width="200" height="200" className="mx-4 mt-4" />
            <img src="python.png" onTouchStart={()=> GetDetails('Demo on Sales Force - Live @ 10:00 AM 24 May 2025') }  width="200" height="200" className="mt-4" />
            <h2>{msg}</h2>
        </div>
    )
}
