import { useState, useCallback, useEffect } from "react";
import { supabase } from "../../lib/supabase";
import { useParams, useNavigate } from "react-router-dom";

export default function AddAdSlot() {
  const { appId } = useParams();
  const navigate = useNavigate();

  const [appName, setAppName] = useState("");
  const [slotType, setSlotType] = useState("");
  const [loading, setLoading] = useState(false);

  // -------------------------------------------------
  // LOAD APP NAME (using useCallback to remove ESLint warnings)
  // -------------------------------------------------
  const loadAppName = useCallback(async () => {
    if (!appId) return;

    const { data, error } = await supabase
      .from("apps")
      .select("app_name")
      .eq("id", appId)
      .single();

    if (!error && data) {
      setAppName(data.app_name);
    }
  }, [appId]);

  
  useEffect(() => {
    const run = async () => {
      await loadAppName();
    };
    run();
  }, [loadAppName]);

  
  const handleCreateSlot = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      alert("Not logged in");
      setLoading(false);
      return;
    }

    const { error } = await supabase.from("ad_slots").insert([
      {
        app_id: appId,
        slot_type: slotType,
        is_active: true,
      },
    ]);

    setLoading(false);

    if (error) {
      alert(error.message);
    } else {
      alert("Slot created successfully!");
      navigate(`/dashboard/publisher/apps`);
    }
  };

  return (
    <div className="p-6 min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold text-green-600 mb-4">Add Ad Slot</h1>

      {appName && (
        <p className="mb-4 text-lg font-medium">
          App: <span className="text-blue-600">{appName}</span>
        </p>
      )}

      <form
        onSubmit={handleCreateSlot}
        className="bg-white p-6 rounded shadow max-w-md"
      >
        {/* Slot Type */}
        <label htmlFor="slotType" className="block mb-2 font-medium">
          Select Slot Type
        </label>

        <select
          id="slotType"
          className="w-full border p-2 rounded mb-4"
          value={slotType}
          onChange={(e) => setSlotType(e.target.value)}
          required
          title="Select slot type" // 🔥 FIXES AXE WARNING
        >
          <option value="">Choose Slot</option>
          <option value="banner">Banner</option>
          <option value="interstitial">Interstitial</option>
          <option value="rewarded">Rewarded</option>
        </select>

        <button
          type="submit"
          disabled={loading}
          className="bg-green-600 text-white px-6 py-2 rounded"
        >
          {loading ? "Creating..." : "Create Slot"}
        </button>
      </form>
    </div>
  );
}
