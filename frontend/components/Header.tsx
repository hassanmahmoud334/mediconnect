import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isAuthenticated, currentUser, logout } = useAuth();

  const navLinkClasses = 'text-gray-600 hover:text-primary transition duration-300 px-3 py-2 rounded-md text-sm font-medium';
  const activeNavLinkClasses = 'text-primary bg-primary-light';

  const MobileNavLink: React.FC<{ to: string; children: React.ReactNode }> = ({ to, children }) => (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `block px-3 py-2 rounded-md text-base font-medium ${isActive ? 'bg-primary-light text-primary' : 'text-gray-700 hover:bg-gray-100'}`
      }
      onClick={() => setIsMenuOpen(false)}
    >
      {children}
    </NavLink>
  );

  const isDoctor = currentUser?.role === 'doctor';

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <NavLink to="/" className="flex-shrink-0 flex items-center gap-2">
              <svg
                className="h-8 w-8 text-primary"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
                />
              </svg>
              <span className="text-xl font-bold text-primary">MediConnect</span>
            </NavLink>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-4">
            <NavLink to="/" className={({ isActive }) => (isActive ? `${navLinkClasses} ${activeNavLinkClasses}` : navLinkClasses)}>Home</NavLink>
            <NavLink to="/doctors" className={({ isActive }) => (isActive ? `${navLinkClasses} ${activeNavLinkClasses}` : navLinkClasses)}>Find a Doctor</NavLink>
            {isAuthenticated && !isDoctor && (
              <NavLink to="/my-appointments" className={({ isActive }) => (isActive ? `${navLinkClasses} ${activeNavLinkClasses}` : navLinkClasses)}>My Appointments</NavLink>
            )}
            {isDoctor && (
              <NavLink to="/doctor/appointments" className={({ isActive }) => (isActive ? `${navLinkClasses} ${activeNavLinkClasses}` : navLinkClasses)}>Doctor Portal</NavLink>
            )}
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-2">
            {isAuthenticated && currentUser ? (
              <>
                <span className="text-gray-700 text-sm">Welcome, {currentUser.first_name}!</span>
                <button onClick={logout} className="text-gray-600 hover:text-primary-dark font-medium px-4 py-2 rounded-md text-sm">Log Out</button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-600 hover:text-primary-dark font-medium px-4 py-2 rounded-md text-sm">Log In</Link>
                <Link to="/register" className="bg-primary text-white hover:bg-primary-dark px-4 py-2 rounded-md text-sm font-semibold shadow-sm transition-colors">Sign Up</Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              type="button"
              className="bg-white inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
              aria-controls="mobile-menu"
              aria-expanded={isMenuOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isMenuOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <MobileNavLink to="/">Home</MobileNavLink>
            <MobileNavLink to="/doctors">Find a Doctor</MobileNavLink>
            {isAuthenticated && !isDoctor && <MobileNavLink to="/my-appointments">My Appointments</MobileNavLink>}
            {isDoctor && <MobileNavLink to="/doctor/appointments">Doctor Portal</MobileNavLink>}
          </div>
          <div className="pt-4 pb-3 border-t border-gray-200">
            <div className="px-2 space-y-2">
              {isAuthenticated && currentUser ? (
                <>
                  <div className="px-3 py-2">
                    <p className="text-base font-medium text-gray-800">{currentUser.first_name} {currentUser.last_name}</p>
                    <p className="text-sm font-medium text-gray-500">{currentUser.email}</p>
                  </div>
                  <button onClick={() => { logout(); setIsMenuOpen(false); }} className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100">Log Out</button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setIsMenuOpen(false)} className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100">Log In</Link>
                  <Link to="/register" onClick={() => setIsMenuOpen(false)} className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-white bg-primary hover:bg-primary-dark">Sign Up</Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
