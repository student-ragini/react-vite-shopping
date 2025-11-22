export function Navbar(props){
    return(
        <nav className={`d-flex ${props.theme} justify-content-between p-3 align-items-center border border-2`}>
            <div>
                <span className="fs-4 fw-bold">{props.brandName}</span>
            </div>
            <div>
                {
                    props.menuItems.map(item=> <span key={item} className="mx-4"> {item} </span>)
                }
            </div>
            {
                (props.signin===true)?
                 <div>
                <button className="btn btn-danger">Signin</button>
                </div>
                :null
            }
        </nav>
    )
}