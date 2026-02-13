import { useEffect, useState, useCallback } from "react";
import { supabase } from "../../lib/supabase";

interface EarningLog {
  id: string;
  ad_id: string;
  amount: number;
  created_at: string;
}

export default function ViewEarnings() {
  const [totalEarnings, setTotalEarnings] = useState(0);
  const [logs, setLogs] = useState<EarningLog[]>([]);
  const [loading, setLoading] = useState(true);

  // ------------------------------
  // FETCH FUNCTION
  // ------------------------------
  const loadEarnings = useCallback(async () => {
    setLoading(true);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setLoading(false);
      return;
    }

    // Fetch total earnings from publishers table
    const { data: publisher } = await supabase
      .from("publishers")
      .select("total_earnings")
      .eq("user_id", user.id)
      .single();

    setTotalEarnings(publisher?.total_earnings ?? 0);

    // Fetch earning logs
    const { data: logsData } = await supabase
      .from("earnings_log")
      .select("id, ad_id, amount, created_at")
      .eq("publisher_id", user.id)
      .order("created_at", { ascending: false });

    setLogs(logsData || []);

    setLoading(false);
  }, []);

  // ------------------------------
  // EFFECT
  // ------------------------------
  useEffect(() => {
    const run = async () => await loadEarnings();
    run();
  }, [loadEarnings]);

  if (loading) {
    return <p className="p-6">Loading earnings...</p>;
  }

  // ------------------------------
  // UI
  // ------------------------------
  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold text-green-600 mb-6">
        Earnings
      </h1>

      {/* TOTAL EARNINGS CARD */}
      <div className="bg-white p-6 rounded-xl shadow max-w-md mb-6">
        <p className="text-gray-500">Total Earnings</p>
        <h2 className="text-2xl font-bold mt-2">₹{totalEarnings}</h2>
      </div>

      <h2 className="text-xl font-bold mb-3">Earning Logs</h2>

      {logs.length === 0 ? (
        <p>No earnings recorded yet.</p>
      ) : (
        logs.map((log) => (
          <div
            key={log.id}
            className="bg-white p-4 rounded shadow border mb-3"
          >
            <p>
              <b>Ad ID:</b> {log.ad_id}
            </p>
            <p>
              <b>Amount:</b> ₹{log.amount}
            </p>
            <p className="text-gray-600 text-sm">
              {new Date(log.created_at).toLocaleString()}
            </p>
          </div>
        ))
      )}
    </div>
  );
}
