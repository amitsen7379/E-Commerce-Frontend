import React, { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
export function Login() {
   
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
   const navigate = useNavigate()
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();

        setMessage("");
        setLoading(true);

        try {
            const response = await fetch("https://e-commerce-backend-u0pc.onrender.com/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                   
                    email,
                    password,
                   
                }),
            });

            const data = await response.json();

            // console.log(data)

            localStorage.setItem("token", data.token);
            localStorage.setItem("username",data.user.name)
            localStorage.setItem("userEmail",data.user.email)
            localStorage.setItem("userMobile",data.user.mobile_number)
          

            if (!response.ok) {
                throw new Error(data.message || "Registration failed");
            }

            setMessage(data.message || "Login successful!");

            // Clear form after successful registration
              navigate("/dashboard")
            setEmail("");
            setPassword("");
            

        } catch (err) {
            setMessage(err.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

                {/* Heading */}
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-800">
                        Login Into Account
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Register your account below
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">

                    {/* Name */}
                    
                    {/* Email */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Email
                        </label>

                        <input
                            type="email"
                            placeholder="Enter Your Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg 
                            outline-none focus:ring-2 focus:ring-blue-500 
                            focus:border-blue-500 transition"
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Password
                        </label>

                        <input
                            type="password"
                            placeholder="Enter Your Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg 
                            outline-none focus:ring-2 focus:ring-blue-500 
                            focus:border-blue-500 transition"
                        />
                    </div>

                    {/* Mobile Number */}
                   
                    {/* Message */}
                    {message && (
                        <div className="p-3 rounded-lg bg-gray-100 text-center text-sm text-gray-700">
                            {message}
                        </div>
                    )}

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 hover:bg-blue-700 
                        disabled:bg-blue-400 text-white font-semibold 
                        py-3 rounded-lg transition duration-200 
                        shadow-md hover:shadow-lg"
                    >
                        {loading ? "Logging..." : "Login"}
                    </button>

                </form>
            </div>
        </div>
    );
}
