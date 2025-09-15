
import './App.css'
import CreateNote from './pages/CreateNote.jsx';
import EditNote from './pages/EditNote.jsx';
import Home from './pages/Home.jsx'
import { Routes, Route } from 'react-router-dom';
import Register from './pages/register.jsx';
import Login from './pages/login.jsx';
function App() {

  return (
    <>


      <nav>
        <Routes>
          <Route path="/" element={<Login/>}/>
          <Route path="/register" element={<Register/>}/>
          <Route path="/home" element={<Home />} />
          <Route path="/createnote" element={<CreateNote />} />
          <Route path="/editnote/:id" element={<EditNote />} />
        </Routes>
      </nav>
    </>
  )
}

export default App
