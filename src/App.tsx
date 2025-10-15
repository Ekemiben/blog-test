import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar/Navbar";
import Home from "./pages/Home";
import PostDetails from "./pages/PostDetails";

const App = () => {
  return (
    <Router>
      <div className="min-h-screen">
        <Navbar />
        <div className="p-6 max-w-6xl mx-auto">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/post/:id" element={<PostDetails />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
};

export default App;
