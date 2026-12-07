import React from "react";
import { NavLink } from "react-router-dom";

export function Footer() {
    return (
        <footer className="bg-gray-900 text-white mt-10">

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                    {/* Company */}
                    <div>
                        <h2 className="text-2xl font-bold text-blue-400">
                            MyApp
                        </h2>

                        <p className="text-gray-400 mt-3">
                            Welcome to our application. Build something
                            amazing with us.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">
                            Quick Links
                        </h3>

                        <div className="flex flex-col gap-2">
                            <NavLink
                                to="/"
                                className="text-gray-400 hover:text-white transition"
                            >
                                Home
                            </NavLink>

                            <NavLink
                                to="/about"
                                className="text-gray-400 hover:text-white transition"
                            >
                                About
                            </NavLink>

                            <NavLink
                                to="/contact"
                                className="text-gray-400 hover:text-white transition"
                            >
                                Contact
                            </NavLink>

                            <NavLink
                                to="/signup"
                                className="text-gray-400 hover:text-white transition"
                            >
                                Sign Up
                            </NavLink>
                        </div>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">
                            Contact Us
                        </h3>

                        <p className="text-gray-400">
                            Email: info@example.com
                        </p>

                        <p className="text-gray-400 mt-2">
                            Phone: +91 9876543210
                        </p>

                        <p className="text-gray-400 mt-2">
                            India
                        </p>
                    </div>

                </div>

                {/* Bottom */}
                <div className="border-t border-gray-700 mt-8 pt-6 text-center">
                    <p className="text-gray-400 text-sm">
                        © {new Date().getFullYear()} MyApp. All rights reserved.
                    </p>
                </div>

            </div>

        </footer>
    );
}