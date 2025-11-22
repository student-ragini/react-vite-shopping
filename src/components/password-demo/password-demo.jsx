import { useState } from "react"


export   function PasswordDemo(){

    const [password, setPassword] = useState('');
    const [msg, setMsg] = useState('');
    const [progressBar, setProgressBar] = useState('');
    const [progressWidth, setProgressWidth] = useState('');
   

    function handlePasswordChange(e){
        setPassword(e.target.value);
    }

    function handleKeyUp(){
        if(password.match(/(?=.*[A-Z])\w{4,15}/)){
            setMsg('Strong Password');
            setProgressBar('progress-bar bg-success progress-bar-animated progress-bar-striped');
            setProgressWidth('100%');
            console.log(progressWidth);
        } else {
             if(password.length<4){
                setMsg('Poor Password - min 4 chars required');
                setProgressBar('progress-bar bg-danger progress-bar-animated progress-bar-striped');
                setProgressWidth('30%');
                console.log(progressWidth);
             } else {
                setMsg('Weak Password - at least 1 uppercase is required');
                setProgressBar('progress-bar bg-warning progress-bar-animated progress-bar-striped');
                setProgressWidth('70%');
                console.log(progressWidth);
             }
        }
    }

    return(
        <div className="container-fluid">
            <h2>Register</h2>
            <dl className="w-25">
                <dt>Your Password</dt>
                <dd>
                    <input type="password" className="form-control" onKeyUp={handleKeyUp} onChange={handlePasswordChange} />
                </dd>
                <dd className="progress">
                    <div className={progressBar} style={{width:progressWidth}}>

                    </div>
                </dd>
                <dd style={{fontSize:'12px'}}>
                    {msg}
                </dd>
            </dl>
        </div>
    )
}