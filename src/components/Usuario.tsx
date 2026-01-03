import { useState } from 'react';

interface User{
    uid: string;
    name: string;
}


export default function Usuario() {
    const [user, setUser] = useState<User>(); 

    const login = () => {
        setUser({
            uid: 'ABC123',
            name: 'Diego Esparza'
        });
    }
    return (
        <div className='mt-5'>
            <h3>Usuario: useState</h3>
            <button 
                onClick={login}
                className="btn btn-outline-primary">
                    login
            </button>

        {
            (!user)
            ? <pre>No hay usuario</pre>
            : <pre>{JSON.stringify(user)}</pre>

        }

        </div>
    );
}

