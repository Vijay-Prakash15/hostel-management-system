import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Navbar() {
  const navigate = useNavigate();
  const [authToken, setAuthToken] = useState(localStorage.getItem("jwtToken"));

  const logout = () => {
    setAuthToken(null);
    localStorage.removeItem("jwtToken");
    navigate("/login");
  };

  return (
    <header className="fixed top-0 w-full z-20 backdrop-blur-xl bg-gray-900/70 border-b border-white/10 shadow-lg">
      <div className="max-w-screen-xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <motion.a
          href="/"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
        >
          Aryabhatta Hostel
        </motion.a>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-10 text-gray-300 text-sm font-medium">
          <motion.li whileHover={{ scale: 1.05 }}>
            <Link
              to="/account"
              className="hover:text-cyan-400 transition-colors"
            >
              Account
            </Link>
          </motion.li>

          <motion.li whileHover={{ scale: 1.05 }}>
            <button
              onClick={logout}
              className="px-5 py-1.5 rounded-lg border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-white transition shadow-sm"
            >
              Logout
            </button>
          </motion.li>
        </ul>

        {/* Mobile Menu Toggle */}
        <label htmlFor="navbar-open" className="md:hidden cursor-pointer text-gray-300">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </label>
        <input type="checkbox" id="navbar-open" className="hidden peer" />
      </div>

      {/* Mobile Dropdown */}
      <nav className="md:hidden peer-checked:max-h-48 max-h-0 overflow-hidden transition-all bg-gray-900/90 backdrop-blur-xl border-t border-white/10">
        <ul className="flex flex-col px-6 py-4 gap-4 text-gray-300 text-sm">
          <li>
            <Link to="/account" className="block w-full hover:text-cyan-400">
              Account
            </Link>
          </li>
          <li>
            <button
              onClick={logout}
              className="w-full px-4 py-2 rounded-lg border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-white transition"
            >
              Logout
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;