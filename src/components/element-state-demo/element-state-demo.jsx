import { useState } from "react"


export function ElementStateDemo(){

    const [msg, setMsg] = useState('');
    const [userName, setUserName] = useState('');

    function handleFocus(){
        setMsg('Name in Block Letters');
    }
    function handleBlur(){
        setMsg('');
        setUserName(userName.toUpperCase());
    }
    function handleNameChange(e){
        setUserName(e.target.value);
    }

    return(
        <div className="container-fluid">
            <h3>Register User</h3>
            <dl>
                <dt>User Name</dt>
                <dd><input type="text" value={userName} onChange={handleNameChange} onBlur={handleBlur} onFocus={handleFocus} /></dd>
                <dd className="text-warning">{msg}</dd>
            </dl>
        </div>
    )
}