import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SellerAuth() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(false);
  const [merchantId, setMerchantId] = useState(generateMerchantId);

  const [signupData, setSignupData] = useState({
    merchantId: "",
    businessName: "",
    gstin: "",
    email: "",
    password: "",
  });

  const [loginData, setLoginData] = useState({
    merchantId: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");
  const [showPassword, setShowPassword] = useState(false);

  function generateMerchantId() {
    return "MID" + Math.floor(100000 + Math.random() * 900000);
  }

  const handleSignupChange = (e) => {
    const { name, value } = e.target;

    setSignupData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLoginChange = (e) => {
    const { name, value } = e.target;

    setLoginData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSignup = (e) => {
    e.preventDefault();

    if (!signupData.businessName.trim()) {
      showMessage("Please enter your business name.", "error");
      return;
    }

    if (!/^[0-9A-Z]{15}$/.test(signupData.gstin.toUpperCase())) {
      showMessage("Please enter a valid 15-character GSTIN.", "error");
      return;
    }

    const seller = {
      ...signupData,
      merchantId,
      gstin: signupData.gstin.toUpperCase(),
    };

    // Demo only: save seller data locally.
    // Use a backend API for real registration.
    const existingSellers = JSON.parse(
      localStorage.getItem("sellers") || "[]"
    );

    const emailExists = existingSellers.some(
      (item) => item.email.toLowerCase() === seller.email.toLowerCase()
    );

    if (emailExists) {
      showMessage("This email is already registered.", "error");
      return;
    }

    existingSellers.push(seller);
    localStorage.setItem("sellers", JSON.stringify(existingSellers));

    // Save the generated Merchant ID for display and login convenience.
    localStorage.setItem("sellerMerchantId", merchantId);

    showMessage(
      `Registration successful! Your Merchant ID is ${merchantId}. Please save it for login.`,
      "success"
    );

    setLoginData({
      merchantId,
      email: signupData.email,
      password: "",
    });
  };

  const handleLogin = (e) => {
  e.preventDefault();

  const sellers = JSON.parse(
    localStorage.getItem("sellers") || "[]"
  );

  const seller = sellers.find(
    (item) =>
      item.merchantId === loginData.merchantId.trim() &&
      item.email.toLowerCase() ===
        loginData.email.trim().toLowerCase() &&
      item.password === loginData.password
  );

  if (!seller) {
    showMessage(
      "Invalid Merchant ID, email, or password.",
      "error"
    );
    return;
  }

  localStorage.setItem("loggedInSeller", seller.merchantId);
  localStorage.setItem("sellerBusinessName", seller.businessName);
  localStorage.setItem("sellerEmail", seller.email);

  navigate("/seller-dashboard");
};

    // Navigate to the seller dashboard here when it is ready.
    // Example: navigate("/seller/dashboard");
 

  const showMessage = (text, type) => {
    setMessage(text);
    setMessageType(type);
  };

  const switchForm = (loginMode) => {
    setIsLogin(loginMode);
    setMessage("");
    setShowPassword(false);

    if (loginMode) {
      setLoginData((prev) => ({
        ...prev,
        merchantId:
          prev.merchantId ||
          localStorage.getItem("sellerMerchantId") ||
          "",
      }));
    } else {
      const newId = generateMerchantId();
      setMerchantId(newId);
      setSignupData((prev) => ({
        ...prev,
        merchantId: newId,
      }));
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl shadow-slate-300/50 md:grid-cols-2">

        {/* Left branding section */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-indigo-700 via-indigo-600 to-violet-700 p-10 text-white md:flex">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-[40px] border-white/10" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-violet-400/20 blur-2xl" />

          <div className="relative">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-xl font-black text-indigo-700">
              M
            </div>

            <h1 className="mt-8 text-3xl font-bold tracking-tight">
              Seller Portal
            </h1>

            <p className="mt-4 max-w-sm text-sm leading-7 text-indigo-100">
              Register your business, manage your merchant account, and get
              started with your seller journey.
            </p>
          </div>

          <div className="relative mt-12 space-y-6">
            {[
              ["01", "Easy registration", "Register your business in minutes."],
              ["02", "Unique Merchant ID", "Get your own merchant identifier."],
              ["03", "Secure access", "Use your credentials to access your account."],
            ].map(([number, title, description]) => (
              <div key={number} className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-sm font-bold">
                  {number}
                </div>
                <div>
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-1 text-sm text-indigo-100">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="relative mt-12 text-xs text-indigo-200">
            Your business journey starts here.
          </p>
        </div>

        {/* Right form section */}
        <div className="p-6 sm:p-10 lg:p-12">
          <div className="mb-8 flex items-center gap-2 md:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 font-bold text-white">
              M
            </div>
            <span className="text-lg font-bold text-slate-900">
              Seller Portal
            </span>
          </div>

          <div className="mb-8">
            <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700">
              {isLogin ? "SELLER LOGIN" : "SELLER REGISTRATION"}
            </span>

            <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900">
              {isLogin ? "Welcome back!" : "Create your account"}
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              {isLogin
                ? "Enter your merchant credentials to access your seller account."
                : "Fill in your business details to register as a seller."}
            </p>
          </div>

          {message && (
            <div
              role="alert"
              className={`mb-6 rounded-xl border p-4 text-sm leading-6 ${
                messageType === "error"
                  ? "border-red-200 bg-red-50 text-red-700"
                  : "border-emerald-200 bg-emerald-50 text-emerald-700"
              }`}
            >
              {message}
            </div>
          )}

          {!isLogin ? (
            <form onSubmit={handleSignup} className="space-y-5">
              {/* Merchant ID */}
              <div>
                <label
                  htmlFor="merchantId"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Merchant ID
                </label>

                <div className="flex gap-2">
                  <input
                    id="merchantId"
                    name="merchantId"
                    type="text"
                    value={merchantId}
                    readOnly
                    className="w-full rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-3 font-bold tracking-wider text-indigo-700 outline-none"
                  />

                  <button
                    type="button"
                    onClick={() => {
                      const newId = generateMerchantId();
                      setMerchantId(newId);
                      setSignupData((prev) => ({
                        ...prev,
                        merchantId: newId,
                      }));
                    }}
                    title="Generate a new Merchant ID"
                    className="shrink-0 rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
                  >
                    ↻
                  </button>
                </div>

                <div className="mt-3 flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3">
                  <span className="text-lg">⚠️</span>
                  <p className="text-xs leading-5 text-amber-800">
                    <strong>Important:</strong> Store this Merchant ID
                    somewhere safe. You will need it along with your email
                    and password to log in as a seller.
                  </p>
                </div>
              </div>

              {/* Business name */}
              <div>
                <label
                  htmlFor="businessName"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Business Name
                </label>
                <input
                  id="businessName"
                  name="businessName"
                  type="text"
                  placeholder="Enter your business name"
                  value={signupData.businessName}
                  onChange={handleSignupChange}
                  required
                  autoComplete="organization"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                />
              </div>

              {/* GSTIN */}
              <div>
                <label
                  htmlFor="gstin"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  GSTIN Number
                </label>
                <input
                  id="gstin"
                  name="gstin"
                  type="text"
                  placeholder="Enter 15-character GSTIN"
                  value={signupData.gstin}
                  onChange={(e) =>
                    setSignupData((prev) => ({
                      ...prev,
                      gstin: e.target.value.toUpperCase().slice(0, 15),
                    }))
                  }
                  maxLength={15}
                  minLength={15}
                  pattern="[0-9A-Z]{15}"
                  title="Enter a 15-character alphanumeric GSTIN."
                  required
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm uppercase outline-none transition placeholder:normal-case placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="signupEmail"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Email Address
                </label>
                <input
                  id="signupEmail"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={signupData.email}
                  onChange={handleSignupChange}
                  autoComplete="email"
                  required
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                />
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="signupPassword"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="signupPassword"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a strong password"
                    value={signupData.password}
                    onChange={handleSignupChange}
                    autoComplete="new-password"
                    minLength={8}
                    required
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 pr-20 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-indigo-600"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
                <p className="mt-2 text-xs text-slate-400">
                  Use at least 8 characters.
                </p>
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700 active:translate-y-0"
              >
                Create Seller Account <span>→</span>
              </button>

              <p className="pt-2 text-center text-sm text-slate-500">
                If you are already registered,{" "}
                <button
                  type="button"
                  onClick={() => switchForm(true)}
                  className="font-bold text-indigo-600 hover:text-indigo-800 hover:underline"
                >
                  Login as Seller
                </button>
              </p>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="space-y-5">
              {/* Merchant ID */}
              <div>
                <label
                  htmlFor="loginMerchantId"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Merchant ID
                </label>
                <input
                  id="loginMerchantId"
                  name="merchantId"
                  type="text"
                  placeholder="e.g. MID123456"
                  value={loginData.merchantId}
                  onChange={handleLoginChange}
                  required
                  autoComplete="username"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="loginEmail"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Email Address
                </label>
                <input
                  id="loginEmail"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={loginData.email}
                  onChange={handleLoginChange}
                  required
                  autoComplete="email"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                />
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="loginPassword"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="loginPassword"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={loginData.password}
                    onChange={handleLoginChange}
                    required
                    autoComplete="current-password"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 pr-20 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-indigo-600"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700 active:translate-y-0"
              >
                Login as Seller <span>→</span>
              </button>

              <p className="pt-2 text-center text-sm text-slate-500">
                Don't have a seller account?{" "}
                <button
                  type="button"
                  onClick={() => switchForm(false)}
                  className="font-bold text-indigo-600 hover:text-indigo-800 hover:underline"
                >
                  Register as Seller
                </button>
              </p>
            </form>
          )}

          <div className="mt-8 border-t border-slate-100 pt-5 text-center">
            <p className="text-xs leading-5 text-slate-400">
              By continuing, you agree to the terms and conditions of the
              Seller Portal.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}