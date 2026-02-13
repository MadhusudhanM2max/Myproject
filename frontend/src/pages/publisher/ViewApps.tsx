import { useEffect, useState, useCallback } from "react";
import { supabase } from "../../lib/supabase";

interface App {
  id: string;
  app_name: string;
  platform: string;
  package_name: string | null;
  created_at: string;
}

export default function ViewApps() {
  const [apps, setApps] = useState<App[]>([]);
  const [loading, setLoading] = useState(true);

  // -------------------------------------------------
  // FETCH APPS
  // -------------------------------------------------
  const fetchApps = useCallback(async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return;
    }

    const { data, error } = await supabase
      .from("apps")
      .select("id, app_name, platform, package_name, created_at")
      .eq("publisher_id", user.id);

    if (error) {
      console.error(error);
      return;
    }

    setApps(data || []);
  }, []);

  // -------------------------------------------------
  // SAFE EFFECT — async wrapper inside
  // -------------------------------------------------
  useEffect(() => {
    const load = async () => {
      setLoading(true);
      await fetchApps();
      setLoading(false);
    };

    load();
  }, [fetchApps]);

  // -------------------------------------------------
  // UI
  // -------------------------------------------------
  if (loading) return <p className="p-6">Loading apps...</p>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">My Apps</h2>

      {apps.length === 0 ? (
        <p>No apps registered yet.</p>
      ) : (
        apps.map((app) => (
          <div key={app.id} className="border p-4 mb-3 rounded shadow">
            <p><b>Name:</b> {app.app_name}</p>
            <p><b>Platform:</b> {app.platform}</p>
            <p><b>Package:</b> {app.package_name || "—"}</p>
            <p><b>App ID:</b> {app.id}</p>
            <p className="text-gray-600 text-sm">
              <b>Created:</b> {new Date(app.created_at).toLocaleString()}
            </p>
          </div>
        ))
      )}
    </div>
  );
}
