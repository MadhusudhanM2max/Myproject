// src/layouts/DashboardLayout.tsx
import { Outlet, Link, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

export default function DashboardLayout() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex bg-gray-100">

      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg p-6 border-r">
        <h1 className="text-2xl font-bold text-green-600 mb-6">AdsTex</h1>

        <nav className="space-y-2">

          {/* Advertiser */}
          <p className="text-gray-500 uppercase text-sm font-semibold">Advertiser</p>
          <ul className="space-y-1 mb-4">
            <li><Link to="/dashboard/advertiser" className="block py-1 hover:text-green-600">Dashboard</Link></li>
            <li><Link to="/dashboard/advertiser/create" className="block py-1 hover:text-green-600">Create Campaign</Link></li>
            <li><Link to="/dashboard/advertiser/ad/create" className="block py-1 hover:text-green-600">Create Ad</Link></li>
            <li><Link to="/dashboard/advertiser/campaigns" className="block py-1 hover:text-green-600">View Campaigns</Link></li>
          </ul>

          {/* Publisher */}
          <p className="text-gray-500 uppercase text-sm font-semibold">Publisher</p>
          <ul className="space-y-1 mb-6">
            <li><Link to="/dashboard/publisher" className="block py-1 hover:text-green-600">Dashboard</Link></li>
            <li><Link to="/dashboard/publisher/apps" className="block py-1 hover:text-green-600">View Apps</Link></li>
            <li><Link to="/dashboard/publisher/apps/add" className="block py-1 hover:text-green-600">Add App</Link></li>
            <li><Link to="/dashboard/publisher/earnings" className="block py-1 hover:text-green-600">Earnings</Link></li>
            <li><Link to="/dashboard/publisher/fetch-ads" className="block py-1 hover:text-green-600">Fetch Ads</Link></li>
          </ul>

          <button
            onClick={handleLogout}
            className="bg-red-500 text-white w-full py-2 rounded mt-4 hover:bg-red-600"
          >
            Logout
          </button>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-8 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
