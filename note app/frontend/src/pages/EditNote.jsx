import { useEffect, useState } from "react";
import { ToastContainer, toast, Bounce } from 'react-toastify';
import { useNavigate, useParams } from "react-router-dom";
import { Link } from "react-router-dom";
function EditNote() {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [getnote, setnote] = useState({ title: "", content: "" });
    const navigate = useNavigate();
    const Noteid = useParams();

    useEffect(() => {
        async function getNotes() {
            try {
                const responce = await fetch(`http://localhost:8000/api/notes/${Noteid.id}`,
                    {
                        headers : {  "Authorization": `Bearer ${localStorage.getItem("token")}`}
                    }
                );
                if (!responce.ok) {
                    throw new Error(`http error ${responce.status}`)
                }
                const data = await responce.json();
                console.log(data);
                setTitle(data.title || "");
                setContent(data.content || "");
                setnote(data);
                document.getElementById("pageLoader").style.display = "none"
            }
            catch (err) {
                console.error(err)
            }

        }
        getNotes()
    }, [Noteid]);



    async function updateNote() {
        try {

            // if (!title.trim() || !content.trim()) {
            //     toast.error('Please fill inputs', {
            //         position: "top-right",
            //         autoClose: 5000,
            //         hideProgressBar: false,
            //         closeOnClick: false,
            //         pauseOnHover: true,
            //         draggable: true,
            //         progress: undefined,
            //         theme: "light",
            //         transition: Bounce,
            //     });
            //     return;
            // };
            const responce = await fetch(`http://localhost:8000/api/notes/${Noteid.id}`, {
                method: 'PUT',
                headers: {
                    "Content-Type": "application/json",
                      "Authorization": `Bearer ${localStorage.getItem("token")}`
                },
                body: JSON.stringify({ title, content }),
            });

            if (!responce.ok) {
                throw new Error('could not update post');
            }

            toast.success('Note edited successfully', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
                transition: Bounce,
            })
            const data = await responce.json();
            console.log(data);
            navigate("/home");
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

            <div id="pageLoader">
                <div className="fixed inset-0 flex items-center justify-center bg-black opacity-90 z-50">
                    <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin"></div>

                </div>
            </div>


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
                            <input value={title} onChange={(e) => setTitle(e.target.value)} type="text" className="input w-full" placeholder="Note title" />

                            <p className="fieldset-legend">Content</p>
                            <textarea value={content} onChange={(e) => setContent(e.target.value)} className="textarea h-24 w-full" placeholder="Write your note here"></textarea>
                        </div>



                        <button onClick={updateNote} className="btn btn-primary ml-auto mt-2 flex">Save changes</button>

                    </div>
                </div>


            </div>
        </>
    );
}
export default EditNote