import { useState } from "react";

export function StateCondition(){


    const [uname, setUname] = useState('');

    function handleNameChange(e){
        setUname(e.target.value);
    }

    function handleSigninClick(){
        localStorage.setItem('username', uname);
        alert('Signed In Successfully');
        window.location.reload();
    }
    function handleSignoutClick(){
        localStorage.removeItem('username');
        alert('Signout Successfully');
        window.location.reload();
    }

    return(
        <div className="container-fluid">
            <header className="d-flex p-4 justify-content-between align-items-center">
                <div className="fs-3 fw-bold">Shopping</div>
                {
                    (localStorage.getItem('username')===null)?
                    <div>
                      <input type="text" onChange={handleNameChange} placeholder="User Name" /> <button onClick={handleSigninClick} className="btn btn-danger">Sign in</button>
                    </div>:
                    <div>
                        <span>{localStorage.getItem('username')}</span>
                        <button onClick={handleSignoutClick} className="btn btn-warning ms-3">Signout</button>
                    </div>
                }
            </header>
        </div>
    )
}
