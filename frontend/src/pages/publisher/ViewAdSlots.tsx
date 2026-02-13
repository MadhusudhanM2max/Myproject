import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { supabase } from "../../lib/supabase";

interface Slot {
  id: string;
  slot_type: string;
  is_active: boolean;
  created_at: string;
}

export default function ViewAdSlots() {
  const { appId } = useParams();
  const navigate = useNavigate();

  const [slots, setSlots] = useState<Slot[]>([]);
  const [appName, setAppName] = useState("");

  useEffect(() => {
    const fetchEverything = async () => {
      // Load app name
      const { data: appData } = await supabase
        .from("apps")
        .select("app_name")
        .eq("id", appId)
        .single();

      if (appData) setAppName(appData.app_name);

      // Load slots
      const { data: slotData } = await supabase
        .from("ad_slots")
        .select("id, slot_type, is_active, created_at")
        .eq("app_id", appId);

      setSlots((slotData as Slot[]) || []);
    };

    fetchEverything();
  }, [appId]);

  return (
    <div className="p-6 min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold text-green-600 mb-4">
        Ad Slots for {appName}
      </h1>

      <button
        onClick={() =>
          navigate(`/dashboard/publisher/apps/${appId}/slots/add`)
        }
        className="bg-green-600 text-white px-4 py-2 rounded mb-4"
      >
        + Add Slot
      </button>

      {slots.length === 0 ? (
        <p>No ad slots created yet.</p>
      ) : (
        slots.map((slot) => (
          <div key={slot.id} className="bg-white border p-4 mb-3 rounded shadow">
            <p><b>Slot Type:</b> {slot.slot_type}</p>
            <p><b>Slot ID:</b> {slot.id}</p>
            <p><b>Active:</b> {slot.is_active ? "Yes" : "No"}</p>
            <p className="text-sm text-gray-500">
              Created: {new Date(slot.created_at).toLocaleString()}
            </p>
          </div>
        ))
      )}
    </div>
  );
}
