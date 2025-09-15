import { useState } from "react";
import { Link } from "react-router-dom";
import { ToastContainer, toast, Bounce } from 'react-toastify';
import { useNavigate } from "react-router-dom";
function CreateNote() {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const navigate = useNavigate();

    async function createnotebtn(e) {
        document.getElementById("btnLoader").style.display = "block";

        try {
            e.preventDefault();
            console.log(title);
            console.log(content);
            if (!title.trim() || !content.trim()) {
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
                return;
            };

            const responce = await fetch("http://localhost:8000/api/notes", {
                method: "POST",
                headers: {
                    "content-type": "application/json",
                    "Authorization": `Bearer ${localStorage.getItem("token")}`

                },
                body: JSON.stringify({ title, content }),

            })

            if (!responce.ok) {
                throw new Error('could not create note');
            }
            toast.success('Note created successfully', {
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

            const data = await responce.json();
            console.log(data, 'note created');
            navigate("/home"); // redirect home

        }
        catch (err) {
            toast.error('could not create note', {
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

            console.error(err);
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
            <div className="h-screen flex">


                <div className="flex flex-col m-auto">
                    <div className="my-5">
                        <Link to="/home">
                            <button className="btn">

                                <svg className="w-6 h-6 " aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14M5 12l4-4m-4 4 4 4" />
                                </svg>
                                Back to home

                            </button>
                        </Link>

                    </div>
                    <div className="p-5 shadow-md w-full">
                        <div className="min-w-[500px]">
                            <p className="fieldset-legend">Title</p>
                            <input onChange={(e) => setTitle(e.target.value)} type="text" className="input w-full" placeholder="Note title" />

                            <p className="fieldset-legend">Content</p>
                            <textarea onChange={(e) => setContent(e.target.value)} className="textarea h-24 w-full" placeholder="Write your note here"></textarea>
                        </div>



                        <button onClick={createnotebtn} className="btn btn-primary ml-auto mt-2 flex">
                            <div id="btnLoader" style={{ display: "none" }} className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>

                            Create note</button>

                    </div>
                </div>


            </div>
        </>
    );
}

export default CreateNote