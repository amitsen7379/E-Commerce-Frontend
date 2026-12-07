import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SellerDashboard() {
  const navigate = useNavigate();
  const [seller, setSeller] = useState(null);

  useEffect(() => {
    const merchantId = localStorage.getItem("loggedInSeller");

    if (!merchantId) {
      navigate("/seller", { replace: true });
      return;
    }

    const sellers = JSON.parse(
      localStorage.getItem("sellers") || "[]"
    );

    const currentSeller = sellers.find(
      (item) => item.merchantId === merchantId
    );

    if (!currentSeller) {
      localStorage.removeItem("loggedInSeller");
      navigate("/seller", { replace: true });
      return;
    }

    setSeller(currentSeller);
  }, [navigate]);

  function handleLogout() {
    localStorage.removeItem("loggedInSeller");
    localStorage.removeItem("sellerBusinessName");
    localStorage.removeItem("sellerEmail");
    navigate("/seller", { replace: true });
  }

  if (!seller) {
    return <div className="p-8">Loading seller dashboard...</div>;
  }

  return (
    <div className="min-h-screen bg-slate-100 p-4 sm:p-8">
      <div className="mx-auto max-w-7xl">

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Seller Dashboard
            </h1>
            <p className="mt-2 text-slate-500">
              Welcome, {seller.businessName}
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="rounded-xl bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700"
          >
            Logout
          </button>
        </div>

        <div className="mb-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Business Name</p>
            <h2 className="mt-3 text-xl font-bold text-slate-900">
              {seller.businessName}
            </h2>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Merchant ID</p>
            <h2 className="mt-3 text-xl font-bold text-indigo-600">
              {seller.merchantId}
            </h2>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Seller Email</p>
            <h2 className="mt-3 break-words text-lg font-bold text-slate-900">
              {seller.email}
            </h2>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900">
              Manage Products
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Add and manage your products.
            </p>
            <button
              onClick={() => navigate("/product")}
              className="mt-5 rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700"
            >
              Add Product
            </button>
            <button
              onClick={() => navigate("/fetch")}
              className="ml-3 mt-5 rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50"
            >
              View Products
            </button>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900">
              Manage Orders
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Open your order management page.
            </p>
            <button
              onClick={() => navigate("/orders")}
              className="mt-5 rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700"
            >
              View Orders
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
