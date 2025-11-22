import { useState } from "react";
import { useCookies } from "react-cookie"

export function CookieDemo(){

    const [cookies, setCookie, removeCookie] = useCookies(['username']);
    const [uname, setUname] = useState('');

    function handleNameChange(e){
        setUname(e.target.value);
    }

    function handleLoginClick(){
        setCookie("username", uname);
    }

    function handleSignout(){
        removeCookie('username');
        console.log(cookies['username']);
    }

    return(
        <div>
            {
                (cookies['username']) ? <h3>Home - { cookies['username'] } - <button onClick={handleSignout}>Signout</button> </h3> : <span><input type="text" placeholder="User Name" onChange={handleNameChange} /> <button onClick={handleLoginClick}>Login</button></span>
            }
           
           
        </div>
    )
}
