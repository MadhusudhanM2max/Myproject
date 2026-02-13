import { useCallback, useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import { useNavigate } from "react-router-dom";
import { RealtimeChannel } from "@supabase/supabase-js";

export default function PublisherDashboard() {
  const navigate = useNavigate();

  const [earnings, setEarnings] = useState<number>(0);
  const [appsCount, setAppsCount] = useState<number>(0);
  const [activeAds, setActiveAds] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  // -----------------------------------------------------------
  // LOGOUT
  // -----------------------------------------------------------
  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/login");
  };

  // -----------------------------------------------------------
  // FETCH DASHBOARD — wrapped in useCallback (fixes ESLint)
  // -----------------------------------------------------------
  const loadDashboard = useCallback(async () => {
    setLoading(true);

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setLoading(false);
        return;
      }

      // ⭐ TOTAL EARNINGS
      const { data: publisher } = await supabase
        .from("publishers")
        .select("total_earnings")
        .eq("user_id", user.id)
        .single();

      setEarnings(publisher?.total_earnings ?? 0);

      // ⭐ APPS COUNT
      const { count: apps } = await supabase
        .from("apps")
        .select("*", { head: true, count: "exact" })
        .eq("publisher_id", user.id);

      setAppsCount(apps ?? 0);

      // ⭐ ACTIVE ADS COUNT
      const { count: ads } = await supabase
        .from("ads")
        .select("*", { head: true, count: "exact" })
        .eq("is_active", true);

      setActiveAds(ads ?? 0);
    } catch (err) {
      console.error("Dashboard error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // -----------------------------------------------------------
  // useEffect → load data + subscribe to realtime earnings
  // -----------------------------------------------------------
  useEffect(() => {
    let channel: RealtimeChannel;

    const init = async () => {
      await loadDashboard();

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) return;

      // ⭐ Realtime earnings listener
      channel = supabase
        .channel("publisher-earnings")
        .on(
          "postgres_changes",
          {
            event: "UPDATE",
            schema: "public",
            table: "publishers",
            filter: `user_id=eq.${user.id}`,
          },
          (payload) => {
            const updated = payload.new as { total_earnings: number };
            setEarnings(updated.total_earnings ?? 0);
          }
        )
        .subscribe();
    };

    init();

    return () => {
      if (channel) supabase.removeChannel(channel);
    };
  }, [loadDashboard]);

  // -----------------------------------------------------------
  // UI
  // -----------------------------------------------------------
  if (loading) return <p className="p-6">Loading dashboard...</p>;

  return (
    <div className="min-h-screen bg-gray-100 p-6 relative">
      <button
        onClick={handleLogout}
        className="absolute top-4 right-4 bg-red-500 text-white px-4 py-2 rounded"
      >
        Logout
      </button>

      <h1 className="text-3xl font-bold text-green-600">
        Publisher Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">Apps Registered</p>
          <h2 className="text-2xl font-bold">{appsCount}</h2>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">Active Ads</p>
          <h2 className="text-2xl font-bold">{activeAds}</h2>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">Total Earnings</p>
          <h2 className="text-2xl font-bold">₹{earnings}</h2>
        </div>
      </div>

      <div className="mt-8 flex gap-4">
        <button
          onClick={() => navigate("/dashboard/publisher/apps/add")}
          className="bg-green-600 text-white px-6 py-3 rounded-lg"
        >
          Add App
        </button>

        <button
          onClick={() => navigate("/dashboard/publisher/apps")}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg"
        >
          View Apps
        </button>

        <button
          onClick={() => navigate("/dashboard/publisher/earnings")}
          className="bg-gray-800 text-white px-6 py-3 rounded-lg"
        >
          View Earnings
        </button>
      </div>
    </div>
  );
}
