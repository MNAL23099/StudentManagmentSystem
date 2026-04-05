import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import AddStudent from "./pages/AddStudent";
import ViewStudents from "./pages/ViewStudents";
import NotFound from "./pages/NotFound";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="container mt-4">
        <nav
          className="navbar navbar-expand-lg navbar-light mb-4"
          style={{
            background: `linear-gradient(90deg, ${getComputedStyle(
              document.documentElement
            )
              .getPropertyValue("--primary-color")
              .trim()}, #e6f3ff)`,
          }}
        >
          <div className="container-fluid">
            <Link className="navbar-brand text-white fw-bold" to="/">
              Student Management
            </Link>
            <div className="navbar-nav">
              <Link className="nav-link text-dark" to="/">
                Home
              </Link>
              <Link className="nav-link text-dark" to="/add">
                Add Student
              </Link>
              <Link className="nav-link text-dark" to="/view">
                View Students
              </Link>
            </div>
          </div>
        </nav>
        <h1 className="text-center mb-4">Student Management System</h1>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddStudent />} />
          <Route path="/view" element={<ViewStudents />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
