import { Link } from "react-router-dom";

function Navbar() {

    return (

        <>
            <div className="navbar bg-cyan-950 shadow-sm fixed top-0 left-0 right-0">
                <div className="navbar-start">
                    <a className="text-xl text-white">MyNotes</a>
                </div>
                <div className="navbar-center hidden lg:flex">

                </div>
                <div className="navbar-end">
                    <Link className="btn" to="/createnote">
                        <svg className="w-6 h-6" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14m-7 7V5" />
                        </svg>

                        Add notes
                    </Link>

                </div>
            </div>
        </>
    );
}

export default Navbar