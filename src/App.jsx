import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Navbar from "./components/Navbar";
import Status from "./pages/Status";
import EditForm from "./components/EditForm";
import "./App.css"

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/:code" element={<Status />} />
        <Route path="edit/:code" element={<EditForm />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
