import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export function Dashboard() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Overview");

  const navigate = useNavigate();

  const username = localStorage.getItem("username") || "User";
  const userEmail = localStorage.getItem("userEmail") || "Not provided";
  const userMobile = localStorage.getItem("userMobile") || "Not provided";

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    fetch("https://e-commerce-backend-u0pc.onrender.com/profile", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(async (res) => {
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Failed to load profile");
        }

        setMessage(data.message || "Your account is active.");
      })
      .catch((err) => {
        console.error("Profile error:", err);
        setMessage("Welcome to your dashboard!");
      })
      .finally(() => setLoading(false));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userMobile");
    navigate("/login");
  };

  const navigationItems = [
    { name: "Overview", icon: "⌂" },
    { name: "My Profile", icon: "♙" },
    { name: "Activity", icon: "◷" },
    { name: "Settings", icon: "⚙" },
  ];

  const handleNavigation = (name) => {
    setActiveTab(name);
    setSidebarOpen(false);

    if (name === "My Profile") {
      document.getElementById("profile")?.scrollIntoView({
        behavior: "smooth",
      });
    } else if (name === "Overview") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (name === "Activity" || name === "Settings") {
      setMessage(
        `${name} section selected. Connect your ${name.toLowerCase()} page to enable this feature.`
      );
    }
  };

  const initials = username
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col
        border-r border-slate-200 bg-white transition-transform duration-300
        ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="flex h-20 items-center gap-3 border-b border-slate-100 px-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-600 text-xl font-bold text-white shadow-lg shadow-indigo-200">
            D
          </div>

          <div>
            <h1 className="text-lg font-bold tracking-tight text-slate-900">
              DashFlow
            </h1>
            <p className="text-xs text-slate-500">User workspace</p>
          </div>

          <button
            onClick={() => setSidebarOpen(false)}
            className="ml-auto rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>

        <div className="px-4 py-7">
          <p className="mb-4 px-3 text-xs font-bold uppercase tracking-widest text-slate-400">
            Main menu
          </p>

          <nav className="space-y-2">
            {navigationItems.map((item) => (
              <button
                key={item.name}
                onClick={() => handleNavigation(item.name)}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
                  activeTab === item.name
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                    : "text-slate-600 hover:bg-slate-100 hover:text-indigo-600"
                }`}
              >
                <span className="w-6 text-center text-xl">
                  {item.icon}
                </span>
                {item.name}
                {activeTab === item.name && (
                  <span className="ml-auto h-2 w-2 rounded-full bg-white" />
                )}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-4">
          <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 p-5 text-white">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 text-xl">
              ✦
            </div>
            <h3 className="font-semibold">Your workspace</h3>
            <p className="mt-2 text-xs leading-5 text-indigo-100">
              Manage your account and keep your information up to date.
            </p>
            <button
              onClick={() => handleNavigation("My Profile")}
              className="mt-4 w-full rounded-lg bg-white px-3 py-2 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50"
            >
              View profile →
            </button>
          </div>

          <button
            onClick={handleLogout}
            className="mt-4 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-rose-600 transition hover:bg-rose-50"
          >
            <span className="text-lg">↪</span>
            Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="min-h-screen lg:ml-64">
        {/* Top navigation */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur-md sm:px-8 lg:px-10">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-slate-200 p-2 text-xl hover:bg-slate-100 lg:hidden"
              aria-label="Open menu"
            >
              ☰
            </button>

            <div>
              <p className="text-xs font-medium text-slate-500">
                Workspace / {activeTab}
              </p>
              <h2 className="mt-1 text-lg font-bold text-slate-900 sm:text-xl">
                {activeTab}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-slate-800">
                {username}
              </p>
              <p className="text-xs text-slate-500">Account holder</p>
            </div>

            <button
              onClick={() => handleNavigation("My Profile")}
              title="View your profile"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700 ring-2 ring-white transition hover:bg-indigo-200"
            >
              {initials || "U"}
            </button>
          </div>
        </header>

        <div className="mx-auto max-w-7xl space-y-8 p-4 sm:p-8 lg:p-10">
          {/* Welcome banner */}
          <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-700 via-indigo-600 to-violet-600 p-6 text-white shadow-xl shadow-indigo-100 sm:p-10">
            <div className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full border-[35px] border-white/10" />
            <div className="pointer-events-none absolute -bottom-28 right-36 h-64 w-64 rounded-full bg-violet-400/20 blur-2xl" />

            <div className="relative z-10 max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium text-indigo-50 ring-1 ring-white/20">
                <span className="h-2 w-2 rounded-full bg-emerald-300" />
                {loading ? "Checking your account..." : "Account dashboard"}
              </span>

              <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
                Welcome back, {username.split(" ")[0]}!
              </h2>

              <p className="mt-3 max-w-lg text-sm leading-7 text-indigo-100 sm:text-base">
                {message ||
                  "Everything you need to manage your account is right here."}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  onClick={() => handleNavigation("My Profile")}
                  className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-indigo-700 shadow transition hover:-translate-y-0.5 hover:bg-indigo-50"
                >
                  View my profile →
                </button>

                <button
                  onClick={handleLogout}
                  className="rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  Sign out
                </button>
              </div>
            </div>
          </section>

          {/* Statistics cards */}
          <section>
            <div className="mb-5">
              <h3 className="text-lg font-bold text-slate-900">
                Account overview
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                A quick look at your account information.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              <StatCard
                icon="♙"
                label="Account holder"
                value={username}
                detail="Your registered name"
                color="indigo"
              />

              <StatCard
                icon="✉"
                label="Email address"
                value={userEmail}
                detail="Your registered email"
                color="emerald"
              />

              <StatCard
                icon="☎"
                label="Mobile number"
                value={userMobile}
                detail="Your contact information"
                color="violet"
              />
            </div>
          </section>

          {/* Profile and account status */}
          <section
            id="profile"
            className="grid grid-cols-1 gap-6 xl:grid-cols-3"
          >
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 xl:col-span-2">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Personal information
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Your account details at a glance.
                  </p>
                </div>

                <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700">
                  My profile
                </span>
              </div>

              <div className="mt-8 flex flex-col items-center gap-5 border-b border-slate-100 pb-7 sm:flex-row">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-2xl font-bold text-white shadow-lg shadow-indigo-100">
                  {initials || "U"}
                </div>

                <div className="min-w-0 text-center sm:text-left">
                  <h4 className="break-words text-xl font-bold text-slate-900">
                    {username}
                  </h4>
                  <p className="mt-1 break-all text-sm text-slate-500">
                    {userEmail}
                  </p>
                  <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    Logged in
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <InfoField
                  label="Full name"
                  value={username}
                  icon="♙"
                />
                <InfoField
                  label="Email address"
                  value={userEmail}
                  icon="✉"
                />
                <InfoField
                  label="Mobile number"
                  value={userMobile}
                  icon="☎"
                />
                <InfoField
                  label="Account status"
                  value="Active session"
                  icon="✓"
                />
              </div>
            </div>

            {/* Account status card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h3 className="text-lg font-bold text-slate-900">
                Account status
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Your current session
              </p>

              <div className="mt-7 flex items-center gap-4 rounded-xl bg-emerald-50 p-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-xl text-emerald-700">
                  ✓
                </div>
                <div>
                  <p className="font-bold text-emerald-800">
                    {loading ? "Verifying..." : "Session active"}
                  </p>
                  <p className="mt-1 text-xs text-emerald-700">
                    Authentication status
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-slate-500">Profile</span>
                  <span className="font-semibold text-slate-800">
                    Available
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-slate-500">Authentication</span>
                  <span className="font-semibold text-emerald-600">
                    JWT token
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-slate-500">API connection</span>
                  <span
                    className={`font-semibold ${
                      message && !message.startsWith("Welcome")
                        ? "text-emerald-600"
                        : "text-slate-500"
                    }`}
                  >
                    {loading ? "Checking..." : "Checked"}
                  </span>
                </div>
              </div>

              <div className="mt-7 border-t border-slate-100 pt-6">
                <p className="text-sm leading-6 text-slate-500">
                  Keep your login credentials private and sign out when using a
                  shared device.
                </p>

                <button
                  onClick={handleLogout}
                  className="mt-5 w-full rounded-xl border border-rose-200 px-4 py-3 text-sm font-bold text-rose-600 transition hover:bg-rose-50"
                >
                  Logout from account
                </button>
              </div>
            </div>
          </section>

          {/* Quick actions */}
          <section>
            <div className="mb-5">
              <h3 className="text-lg font-bold text-slate-900">
                Quick actions
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Access your account features quickly.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <ActionCard
                icon="♙"
                title="View profile"
                description="Review your personal information."
                onClick={() => handleNavigation("My Profile")}
              />

              <ActionCard
                icon="◷"
                title="Recent activity"
                description="Open your activity section."
                onClick={() => handleNavigation("Activity")}
              />

              <ActionCard
                icon="⚙"
                title="Account settings"
                description="Open your settings section."
                onClick={() => handleNavigation("Settings")}
              />
            </div>
          </section>

          <footer className="border-t border-slate-200 py-6 text-center text-xs text-slate-500">
            © {new Date().getFullYear()} DashFlow. Your personal workspace.
          </footer>
        </div>
      </main>
    </div>
  );
}

function StatCard({ icon, label, value, detail, color }) {
  const colors = {
    indigo: "bg-indigo-50 text-indigo-600",
    emerald: "bg-emerald-50 text-emerald-600",
    violet: "bg-violet-50 text-violet-600",
  };

  return (
    <div className="group min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl ${colors[color]}`}>
          {icon}
        </div>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-500">
          Account
        </span>
      </div>

      <p className="mt-5 text-sm font-medium text-slate-500">{label}</p>
      <h4 className="mt-2 break-words text-lg font-bold text-slate-900 sm:text-xl">
        {value}
      </h4>
      <p className="mt-2 text-xs text-slate-400">{detail}</p>
    </div>
  );
}

function InfoField({ label, value, icon }) {
  return (
    <div className="flex min-w-0 items-start gap-3 rounded-xl border border-slate-100 p-4 transition hover:border-indigo-100 hover:bg-slate-50">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-lg text-indigo-600">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs font-medium text-slate-500">{label}</p>
        <p className="mt-1 break-all text-sm font-semibold text-slate-800">
          {value}
        </p>
      </div>
    </div>
  );
}

function ActionCard({ icon, title, description, onClick }) {
  return (
    <button
      onClick={onClick}
      className="group flex w-full items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg sm:p-6"
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-xl text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white">
        {icon}
      </div>

      <div className="min-w-0 flex-1">
        <h4 className="font-bold text-slate-900">{title}</h4>
        <p className="mt-1 text-sm leading-5 text-slate-500">
          {description}
        </p>
      </div>

      <span className="text-xl text-slate-400 transition group-hover:translate-x-1 group-hover:text-indigo-600">
        →
      </span>
    </button>
  );
}
