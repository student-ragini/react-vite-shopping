import { useReducer } from "react"

let initialState = {
    ViewersCount: 0
}

function reducer(state, action){
    switch(action.type){

        case "join":
        return { ViewersCount: state.ViewersCount + 1 }
        case "exit":
        return { ViewersCount: state.ViewersCount - 1 }
    }
}

export function ReducerDemo(){

   
    const [state, dispatch] = useReducer(reducer, initialState);

    function handleJoinClick(){
        dispatch({type: "join"});
    }

    function handleExitClick(){
        dispatch({type: "exit"});
    }

    return(
        <div className="container-fluid">
             <h3>Youtube Live</h3>
             <iframe src="https://www.youtube.com/embed/4ZtfBdFZ-pg" width="400" height="300"></iframe>
             <div className="my-4 bi bi-eye"> {state.ViewersCount} [Viewing] </div>
             <div className="mt-4">
                <button onClick={handleJoinClick} className="bi bi-door-open btn btn-success"> Join</button>
                <button onClick={handleExitClick} className="bi bi-door-closed mx-2 btn btn-danger"> Exit</button>
             </div>
        </div>
    )
}