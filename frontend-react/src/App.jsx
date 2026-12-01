import './App.css';
import './index.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Link } from 'react-router-dom';
import {useState} from 'react';
import CreatePage from './pages/CreatePage';
import RetrievePage from './pages/RetrievePage';
import UpdatePage from './pages/UpdatePage';


function App() {

  const [exercise, setExercise] = useState([]);
  const [exerciseToUpdate, setExerciseToEdit] = useState([]);

  return (
    <div className="app">
      <header>
        <h1>Exercise Log</h1>
        <p>View, create, and edit exercises</p>
      </header>
        <Router>
          <nav>
            <Link to="/">Show exercises</Link>
            <Link to="/create">Create exercise</Link>
          </nav>
          <main>
            <Routes>
              <Route path="/" element={<RetrievePage setExerciseToEdit={setExerciseToEdit}/>}></Route>
              <Route path="/create" element={<CreatePage/>}></Route>
              <Route path="/update" element={<UpdatePage exerciseToUpdate={exerciseToUpdate}/>}></Route>
            </Routes>
          </main>
        </Router>
      <footer>
        <p>© 2026 Emily Edwards</p>
      </footer>
    </div>
  );
}

export default App;