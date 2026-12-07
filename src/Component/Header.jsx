import React from "react";
import { NavLink } from "react-router-dom";

export function Header() {
    const navLinkClass = ({ isActive }) =>
        `px-4 py-2 rounded-lg font-medium transition duration-200 ${
            isActive
                ? "bg-blue-600 text-white"
                : "text-gray-700 hover:bg-blue-100 hover:text-blue-600"
        }`;

    return (
        <header className="bg-white shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="flex items-center justify-between h-16">

                    {/* Logo */}
                    <NavLink
                        to="/"
                        className="text-2xl font-bold text-blue-600"
                    >
                        MyApp
                    </NavLink>

                    {/* Navigation */}
                    <nav className="flex items-center gap-2">
                        <NavLink to="/" className={navLinkClass}>
                            Home
                        </NavLink>

                        <NavLink to="/fetch" className={navLinkClass}>
                            Products
                        </NavLink>

                        <NavLink to="/orders" className={navLinkClass}>
                            Orders
                        </NavLink>

                        <NavLink to="/cart" className={navLinkClass}>
                            Cart
                        </NavLink>

                        <NavLink to="/signup" className={navLinkClass}>
                            Sign Up
                        </NavLink>

                        <NavLink to="/login" className={navLinkClass}>
                            Login
                        </NavLink>
                        <NavLink to="/seller" className={navLinkClass}>
                            Become seller
                        </NavLink>
                    </nav>

                </div>
            </div>
        </header>
    );
}