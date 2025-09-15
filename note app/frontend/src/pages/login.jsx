import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast, Bounce } from 'react-toastify';
function Login() {
    const navigate = useNavigate();

    const [email, setemail] = useState("");
    const [password, setpassword] = useState("");


    async function loginbtn() {
        try {
            if (!email.trim() || !password.trim()) {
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
            const responce = await fetch("http://localhost:8000/api/user/login", {
                method: 'POST',
                headers: { "content-type": "application/json" },
                body: JSON.stringify({ email, password })
            });
            if (!responce.ok) {
                toast.error('invalid credentials', {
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
                throw new Error('could not login');
            }

            const data = await responce.json();
            console.log(data, 'logged in successfully');
            if (data.token) {
                localStorage.setItem("token", data.token);
            }
            navigate('/home');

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
                    <legend className="fieldset-legend">Login</legend>

                    <label className="label">Email</label>
                    <input type="email" onChange={(e) => setemail(e.target.value)} className="input" placeholder="Email" />

                    <label className="label">Password</label>
                    <input type="password" onChange={(e) => setpassword(e.target.value)} className="input" placeholder="Password" />

                    <button onClick={loginbtn} className="btn btn-neutral mt-4">Login</button>

                    <div className="flex justify-center"><p>you don't have an account ? <Link to="register" className="text-blue-800"><u>sign up</u></Link></p></div>

                </fieldset>
            </div>
        </>
    );
}

export default Login