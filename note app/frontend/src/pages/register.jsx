import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast, Bounce } from 'react-toastify';



function Register() {
    const navigate = useNavigate();

    const [username, setusername] = useState("");
    const [email, setemail] = useState("");
    const [password, setpassword] = useState("");

    async function registerbtn() {

        if (!username.trim() || !email.trim() || !password.trim()) {
            toast.error('Please fill inputs', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
                transition: Bounce,
            });
            return
        }
        try {

            
            const responce = await fetch("http://localhost:8000/api/user/register", {
                method: 'POST',
                headers: { "content-type": "application/json" ,},
                body: JSON.stringify({ username, email, password })
            });

            if (!responce.ok) {
                throw new Error('could not register user')
            }
            const data = await responce.json();
            console.log(data, "user has been registered successfully");
            navigate('/')

        }
        catch (err) {
            console.error(err)
        }
    }

    return (
        <>
         <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
                transition={Bounce}
            />
            <div className="flex justify-center items-center h-screen">
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
                    <legend className="fieldset-legend">Sign up your accout</legend>

                    <label className="label">Username</label>
                    <input type="text" onChange={(e) => setusername(e.target.value)} className="input" placeholder="example127" />

                    <label className="label">Email</label>
                    <input type="email" onChange={(e) => setemail(e.target.value)} className="input" placeholder="example@gmail.com" />

                    <label className="label">Password</label>
                    <input type="password" onChange={(e) => setpassword(e.target.value)} className="input" placeholder="................." />

                    <button onClick={registerbtn} className="btn btn-neutral my-4">sign up</button>
                </fieldset>
            </div>
        </>
    );
}

export default Register

