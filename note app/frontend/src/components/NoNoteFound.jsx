import { Link } from "react-router-dom";

function NoNoteFound() {

    return (
        <>
            <div  className="flex flex-col h-screen items-center justify-center">
                <svg className="w-12 h-12" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 19V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v13H7a2 2 0 0 0-2 2Zm0 0a2 2 0 0 0 2 2h12M9 3v14m7 0v4" />
                </svg>

                <h1 className="text-2xl">No note yet</h1>
                <p className="mt-2">Et amet ad tempor magna et velit eu elit anim excepteur sunt.</p>
                  <Link className="btn mt-2" to="/createnote">
                        <svg className="w-6 h-6" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14m-7 7V5" />
                        </svg>

                        Add notes
                    </Link>
            </div>
        </>
    );

}
export default NoNoteFound