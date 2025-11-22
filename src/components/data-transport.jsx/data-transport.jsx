import { useState } from "react";

export function ChildComponent({ onChildComponentClick }){

    function handleClick(){
         const data = 'Hello from child';
         onChildComponentClick(data);
    }

    return(
        <div className="container bg-danger text-white p-4">
            <h5>Child Component</h5>
            <button onClick={handleClick} className="btn btn-warning">Send data to parent</button>
        </div>
    )
}

export function DataTransport(){

    const [childData, setChildData] = useState('');

    function handleChildClick(data){
        setChildData(data);
    }

    return(
        <div className="container-fluid p-4 bg-secondary text-white">
            <h3>Parent Component - {childData} </h3>
            <ChildComponent onChildComponentClick={handleChildClick} />
        </div>
    )
}
