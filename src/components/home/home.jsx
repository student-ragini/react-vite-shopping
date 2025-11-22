import './home.css';
import { Login } from '../login/login';

export function Home()
{
    return(
        <>
            <header>
                <h2 className='text-style'>Home Component</h2>
            </header>
            <section>
                <Login />
            </section>
        </>
    )
}