import React, { useState } from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const DoctorLayout: React.FC = () => {
    const { currentUser, logout } = useAuth();
    const [isSidebarOpen, setSidebarOpen] = useState(false);

    const navLinkClasses = 'flex items-center px-4 py-2.5 text-gray-700 rounded-lg hover:bg-primary-light hover:text-primary transition-colors';
    const activeNavLinkClasses = 'bg-primary-light text-primary font-semibold';

    const sidebarContent = (
        <>
            <div className="px-4 py-6">
                <h2 className="text-xl font-bold text-primary">Doctor Portal</h2>
            </div>
            <nav className="flex-grow px-4 space-y-2">
                <NavLink to="/doctor/appointments" className={({ isActive }) => isActive ? `${navLinkClasses} ${activeNavLinkClasses}` : navLinkClasses}>
                    Appointments
                </NavLink>
                <NavLink to="/doctor/schedule" className={({ isActive }) => isActive ? `${navLinkClasses} ${activeNavLinkClasses}` : navLinkClasses}>
                    My Schedule
                </NavLink>
                <NavLink to="/doctor/profile" className={({ isActive }) => isActive ? `${navLinkClasses} ${activeNavLinkClasses}` : navLinkClasses}>
                    My Profile
                </NavLink>
            </nav>
        </>
    );

    return (
        <div className="flex h-screen bg-gray-100 font-sans">
            {/* Sidebar */}
            <aside className={`bg-white w-64 flex-shrink-0 flex-col border-r fixed h-full z-20 md:relative md:translate-x-0 transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                {sidebarContent}
            </aside>

            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Header */}
                <header className="bg-white shadow-sm flex items-center justify-between p-4">
                     <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="md:hidden text-gray-500 focus:outline-none">
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                    <div className="flex-1"></div>
                    <div className="flex items-center space-x-4">
                        <span className="text-gray-700">Welcome, {currentUser?.first_name}</span>
                        <button onClick={logout} className="text-sm text-gray-600 hover:text-primary font-medium">Log Out</button>
                    </div>
                </header>

                {/* Main Content */}
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100">
                    <div className="p-4 sm:p-6 lg:p-8">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default DoctorLayout;