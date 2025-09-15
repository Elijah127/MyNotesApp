import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ToastContainer, toast, Bounce } from 'react-toastify';
import NoNoteFound from "../components/NoNoteFound";



function Notecard() {


    const [GetUserNotes, setGetUserNotes] = useState([]);
    useEffect(() => {
        async function getNotes() {
            try {
                const responce = await fetch("/api/notes",{
                    headers : {
                        "Authorization" : `Bearer ${localStorage.getItem("token")}`
                    }
                });
                if (!responce.ok) {
                    throw new Error(`http error ${responce.status}`)
                }
                const data = await responce.json();
                setGetUserNotes(data)
                console.log(data);
                document.getElementById("pageLoader").style.display = "none";
                // document.getElementById("NoNoteFound").style.display = "block";
            }
            catch (err) {
                console.error(err)
            }

        }
        getNotes()
    }, []);

    async function deleteNote(Noteid) {
        if (!window.confirm("Are you sure you want to delete this note ?")) {
            return;
        };

        try {
            document.getElementById("pageLoader").style.display = "block";
            const responce = await fetch(`/api/notes/${Noteid}`, {
                method: 'DELETE',
                headers : {  "Authorization": `Bearer ${localStorage.getItem("token")}`}
            });

            if (!responce.ok) {
                throw new Error('could not delete note');
            }
            const data = await responce.json();
            console.log(data, 'from delete')
            setGetUserNotes(data);

            toast.success('Note deleted successfully', {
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
            document.getElementById("pageLoader").style.display = "none"
        }
        catch (err) {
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
            <div id="pageLoader">
                <div className="fixed inset-0 flex items-center justify-center bg-black opacity-90 z-50">
                    <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin"></div>

                </div>
            </div>

            <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4 mx-3 mt-[80px]">
                {
                    GetUserNotes.map((getusernote) => <div key={getusernote._id} className="m-2 rounded flex flex-col p-4" style={{ borderTop: "1px solid", borderBottom: "1px solid" }}>

                        <h1 className="mt -2 px-2 text-2xl">{getusernote.title}</h1>
                        <div className=" mt-2 px-2">
                            <p className="text-base">{getusernote.content}</p>
                        </div>

                        <div className="flex items-center mt-auto pt-5">
                            <p className="px-2 text-sm ">{new Date(getusernote.createdAt).toDateString()}</p>

                            <div className="flex items-center ml-auto">
                                <Link to={`/editnote/${getusernote._id}`}>
                                    <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m14.304 4.844 2.852 2.852M7 7H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-4.5m2.409-9.91a2.017 2.017 0 0 1 0 2.853l-6.844 6.844L8 14l.713-3.565 6.844-6.844a2.015 2.015 0 0 1 2.852 0Z" />
                                    </svg>
                                </Link>


                                <svg onClick={() => deleteNote(getusernote._id)} className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 7h14m-9 3v8m4-8v8M10 3h4a1 1 0 0 1 1 1v3H9V4a1 1 0 0 1 1-1ZM6 7h12v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V7Z" />
                                </svg>

                            </div>
                        </div>


                    </div>)
                }




            </div>


            {GetUserNotes.length === 0 && <div id="noNoteFound"><NoNoteFound /></div>}
        </>
    );
}
export default Notecard