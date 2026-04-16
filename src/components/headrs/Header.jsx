import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FaHeart, FaShoppingBag, FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";
import logo from "../../assets/images/freshcart-logo.svg";
import { useAuth } from "../../hooks/useAuth";
import { useCart } from "../../context/useCart";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const { isAuthenticated, logoutUser, loading } = useAuth();
  const { cartCount, getCartCount } = useCart();

  const navLinkClass = ({ isActive }) =>
    `relative text-sm font-medium transition duration-300 ${
      isActive ? "text-green-600" : "text-gray-700 hover:text-green-600"
    }`;

  function handleLogout() {
    logoutUser();
    navigate("/login");
    getCartCount();
  }

  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-white/60 border-b border-white/30 shadow-sm">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="Logo" className="w-32" />
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            <NavLink to="/home" className={navLinkClass}>Home</NavLink>
            <NavLink to="/products" className={navLinkClass}>Products</NavLink>
            <NavLink to="/brand" className={navLinkClass}>Brand</NavLink>
            <NavLink to="/contact" className={navLinkClass}>Contact</NavLink>
          </div>

          <div className="hidden md:flex items-center gap-6">
            {loading ? (
              <div className="w-20 h-4 bg-gray-200 animate-pulse rounded" />
            ) : isAuthenticated ? (
              <>
                <NavLink to="/favorite" className="text-xl text-gray-700 hover:text-green-600 transition transform hover:scale-110">
                  <FaHeart />
                </NavLink>
                <NavLink to="/allorders" className="text-xl text-gray-700 hover:text-green-600 transition transform hover:scale-110">
                  <FaShoppingBag />
                </NavLink>
                <NavLink to="/cart" className="relative text-xl text-gray-700 hover:text-green-600 transition transform hover:scale-110">
                  <FaShoppingCart />
                  <span className="absolute -top-2 -right-2 bg-green-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full shadow">
                    {cartCount}
                  </span>
                </NavLink>
                <button
                  onClick={handleLogout}
                  className="px-5 py-2 text-sm font-medium text-white bg-gradient-to-r from-red-500 to-red-600 rounded-2xl hover:from-red-600 hover:to-red-700 transition shadow-md"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" className="text-sm font-medium text-gray-700 hover:text-green-600 transition">Login</NavLink>
                <NavLink to="/register" className="px-5 py-2 text-sm font-medium text-white bg-gradient-to-r from-green-500 to-green-600 rounded-2xl hover:from-green-600 hover:to-green-700 transition shadow-md">
                  Register
                </NavLink>
              </>
            )}
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-2xl text-gray-700">
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>


      <div
        className={`md:hidden bg-white/90 backdrop-blur-xl border-t shadow-lg overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-4 p-6">
          <NavLink to="/home" onClick={() => setIsOpen(false)} className="text-gray-700 hover:text-green-600">Home</NavLink>
          <NavLink to="/products" onClick={() => setIsOpen(false)} className="text-gray-700 hover:text-green-600">Products</NavLink>
          <NavLink to="/brand" onClick={() => setIsOpen(false)} className="text-gray-700 hover:text-green-600">Brand</NavLink>
          <NavLink to="/contact" onClick={() => setIsOpen(false)} className="text-gray-700 hover:text-green-600">Contact</NavLink>

          <div className="border-t pt-4" />

          {isAuthenticated ? (
            <>
              <div className="flex gap-6 text-xl">
                <NavLink to="/favorite"><FaHeart /></NavLink>
                <NavLink to="/allorders"><FaShoppingBag /></NavLink>
                <NavLink to="/cart"><FaShoppingCart /></NavLink>
              </div>
              <button onClick={handleLogout} className="mt-4 px-4 py-2 bg-green-600 text-white rounded-xl">Logout</button>
            </>
          ) : (
            <>
              <NavLink to="/login">Login</NavLink>
              <NavLink to="/register" className="px-4 py-2 bg-green-600 text-white rounded-xl text-center">Register</NavLink>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}