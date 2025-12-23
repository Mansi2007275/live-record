// import { Link } from "react-router-dom";

// const Navbar = () => {
//   return (
//     <nav className="bg-blue-600 text-white px-6 py-3 flex justify-between items-center">
//       <h1 className="font-bold text-xl">Ghaziabad Problem Tracker</h1>
//       <div className="space-x-4">
//         <Link to="/" className="hover:underline">
//           Home
//         </Link>
//         <Link to="/report" className="hover:underline">
//           Report Problem
//         </Link>
//         <Link to="/about" className="hover:underline">
//           About
//         </Link>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Moon, Sun, Menu, X } from "lucide-react";
import "./Navbar.css";

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [darkMode]);

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="logo-section">
        <h1 className="logo">Ghaziabad Tracker</h1>
        <span className="live-dot">● LIVE</span>
      </div>

      {/* Desktop Links */}
      <div className={`nav-links ${menuOpen ? "open" : ""}`}>
        <Link to="/" onClick={() => setMenuOpen(false)}>
          Home
        </Link>
        <Link to="/report" onClick={() => setMenuOpen(false)}>
          Report Problem
        </Link>
        <Link to="/charts" onClick={() => setMenuOpen(false)}>
          Charts
        </Link>
        <Link to="/about" onClick={() => setMenuOpen(false)}>
          About
        </Link>
      </div>

      {/* Right Section */}
      <div className="right-section">
        <input
          type="text"
          placeholder="Search area, issue..."
          className="search-bar"
        />

        {/* Dark Mode Toggle */}
        <button
          className="icon-button"
          onClick={() => setDarkMode(!darkMode)}
          title="Toggle Theme"
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Mobile Menu Button */}
        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          title="Menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
