import { useState, useCallback } from "react";
import { supabase } from "../../lib/supabase";
import { useNavigate } from "react-router-dom";

export default function AddApp() {
  const navigate = useNavigate();

  const [appName, setAppName] = useState("");
  const [platform, setPlatform] = useState("");
  const [packageName, setPackageName] = useState("");
  const [loading, setLoading] = useState(false);

  // ------------------------------------------------------
  // HANDLE SUBMIT — wrapped in useCallback for ESLint
  // ------------------------------------------------------
  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setLoading(true);

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        alert("You are not logged in.");
        setLoading(false);
        return;
      }

      // INSERT APP
      const { error } = await supabase.from("apps").insert([
        {
          app_name: appName,
          platform,
          package_name: packageName || null,
          publisher_id: user.id, // Correct field from your table
        },
      ]);

      setLoading(false);

      if (error) {
        alert(error.message);
        return;
      }

      alert("App Added Successfully!");
      navigate("/dashboard/publisher/apps");
    },
    [appName, platform, packageName, navigate]
  );

  // ------------------------------------------------------
  // UI
  // ------------------------------------------------------
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-green-600 mb-6">Add New App</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow max-w-md"
      >
        {/* App Name */}
        <div className="mb-4">
          <label className="block mb-1 font-medium" htmlFor="appName">
            App Name
          </label>
          <input
            id="appName"
            type="text"
            className="w-full border p-2 rounded"
            placeholder="My Cool App"
            required
            value={appName}
            onChange={(e) => setAppName(e.target.value)}
          />
        </div>

        {/* Package Name */}
        <div className="mb-4">
          <label className="block mb-1 font-medium" htmlFor="pkg">
            Package Name (optional)
          </label>
          <input
            id="pkg"
            type="text"
            className="w-full border p-2 rounded"
            placeholder="com.example.myapp"
            value={packageName}
            onChange={(e) => setPackageName(e.target.value)}
          />
        </div>

        {/* Platform */}
        <div className="mb-4">
          <label className="block mb-1 font-medium" htmlFor="platform">
            Platform
          </label>
          <select
            id="platform"
            className="w-full border p-2 rounded"
            required
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
          >
            <option value="">Select Platform</option>
            <option value="android">Android</option>
            <option value="web">Web</option>
            <option value="ios">iOS</option>
          </select>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
        >
          {loading ? "Adding..." : "Add App"}
        </button>
      </form>
    </div>
  );
}
