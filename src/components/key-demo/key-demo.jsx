import axios from "axios";
import { useEffect, useState } from "react";
import './key-demo.css';

export function KeyDemo(){

    const [users, setUsers] = useState([{user_id:''}]);
    const [userMsg, setUserMsg] = useState('');
    const [validationClass, setValidationClass] = useState('');
    const [toggleMsg, setToggleMsg] = useState('d-none');
    const [textStyle, setTextStyle] = useState('');

    useEffect(()=>{
        axios.get(`users.json`)
        .then(response=>{
             setUsers(response.data);
        })
    },[])

    function handleKeyUp(e){
        for(var user of users){
            if(user.user_id===e.target.value){
                setUserMsg('User Id Taken - Try another');
                setValidationClass('text-danger');
                setTextStyle('invalid-style');
                break;
            } else {
                setUserMsg('User Id Available');
                setValidationClass('text-success');
                setTextStyle('valid-style');
            }
        }
    }
    function handleKeyPress(e){
        if(e.which>=65 && e.which<=90){
            setToggleMsg('d-block');
        } else {
            setToggleMsg('d-none');
        }
    }

    return(
        <div className="container-fluid">
            <h3>Register User</h3>
            <dl>
                <dt>User Id</dt>
                <dd><input type="text" className={textStyle} onKeyUp={handleKeyUp} /></dd>
                <dd className={validationClass}>{userMsg}</dd>
                <dt>Password</dt>
                <dd><input type="password" onKeyUp={handleKeyPress} /></dd>
                <dd className={toggleMsg}>
                    <span className="bi text-warning bi-exclamation-triangle"> Warning : Caps ON </span>
                </dd>
            </dl>
        </div>
    )
}
