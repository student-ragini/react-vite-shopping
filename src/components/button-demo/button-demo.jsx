export function ButtonDemo(){


    function handleDoubleClick(){
        window.open('iphone-black.jpg','Iphone','width=300 height=400');
    }

    function handleContextMenu(){
        document.oncontextmenu = ()=> {
             alert('Right Click Not Allowed');
             return false;
        }
    }

    return(
        <div onContextMenu={handleContextMenu} className="container-fluid">
            <img src="iphone-black.jpg" onDoubleClick={handleDoubleClick} width="100" height="100" />
            <p>Double click to view large</p>
            <h1>Right Click disabled on this page</h1>
        </div>
    )
}