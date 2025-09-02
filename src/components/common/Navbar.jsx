import React from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../../contexts/AuthProvider";
import { FaUserCircle } from "react-icons/fa";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <Link to="/" className="font-bold text-xl">Freelance Tasks</Link>
      <div className="space-x-4 flex items-center">
        <NavLink to="/" className="hover:underline">Home</NavLink>
        <NavLink to="/browse-tasks" className="hover:underline">Browse Tasks</NavLink>
        {user ? (
          <>
            <NavLink to="/my-tasks" className="hover:underline">My Tasks</NavLink>
            <button onClick={logout} className="bg-red-500 px-3 py-1 rounded hover:bg-red-600">Logout</button>
            <FaUserCircle className="text-2xl ml-2" />
          </>
        ) : (
          <>
            <NavLink to="/login" className="hover:underline">Login</NavLink>
            <NavLink to="/register" className="hover:underline">Register</NavLink>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
