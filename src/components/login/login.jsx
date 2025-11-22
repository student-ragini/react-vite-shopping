import './login.css';
import { useCaptcha } from '../../hooks/captcha';

export function Login(){

    let code = useCaptcha();


    return(
        <form className='form-background'>
            <h3 data-testid='title'>Customer Login</h3>
            <dl>
                <dt>User Name</dt>
                <dd><input type="text" /></dd>
                <dt>Password</dt>
                <dd><input type="password" /></dd>
                <dt>Verify Code</dt>
                <dd>{code}</dd>
            </dl>
            <button>Login</button>
            <div>
            <a href='/forgot-password'>Forgot Password</a>
            </div>
        </form>
    )
}