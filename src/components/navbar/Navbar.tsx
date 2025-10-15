import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-primary text-white p-4 shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">Blog Application</h1>
        <Link to="/" className="hover:underline">
          Home
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
