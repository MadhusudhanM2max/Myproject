import { useEffect, useState, useCallback } from "react";
import { supabase } from "../../lib/supabase";
import { useNavigate } from "react-router-dom";

interface Campaign {
  id: string;
  name: string;
}

interface AppItem {
  id: string;
  app_name: string;
}

export default function CreateAd() {
  const navigate = useNavigate();

  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [apps, setApps] = useState<AppItem[]>([]);

  const [campaignId, setCampaignId] = useState("");
  const [appId, setAppId] = useState("");
  const [slotType, setSlotType] = useState("");
  const [title, setTitle] = useState("");
  const [mediaUrl, setMediaUrl] = useState("");
  const [targetUrl, setTargetUrl] = useState("");

  const [loading, setLoading] = useState(false);

  // ------------------------------------------
  // Fetch Campaigns
  // ------------------------------------------
  const loadCampaigns = useCallback(async () => {
    const { data } = await supabase.from("campaigns").select("id, name");

    if (data) setCampaigns(data as Campaign[]);
  }, []);

  // ------------------------------------------
  // Fetch Apps for advertiser
  // ------------------------------------------
  const loadApps = useCallback(async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { data } = await supabase
      .from("apps")
      .select("id, app_name")
      .eq("publisher_id", user.id);

    if (data) setApps(data as AppItem[]);
  }, []);

  // ------------------------------------------
  // Load everything inside effect
  // ------------------------------------------
  useEffect(() => {
    const loadAll = async () => {
      await loadCampaigns();
      await loadApps();
    };
    loadAll();
  }, [loadCampaigns, loadApps]);

  // ------------------------------------------
  // Create Ad Handler
  // ------------------------------------------
  const handleCreateAd = async (e: React.FormEvent) => {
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

    const { error } = await supabase.from("ads").insert([
      {
        user_id: user.id,
        campaign_id: campaignId,
        app_id: appId,
        slot_type: slotType,
        title,
        media_url: mediaUrl,
        target_url: targetUrl,
        status: "active",
      },
    ]);

    setLoading(false);

    if (error) {
      alert(error.message);
    } else {
      alert("Ad created successfully!");
      navigate("/dashboard/advertiser/campaigns");
    }
  };

  return (
    <div className="p-6 min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold text-green-600 mb-5">
        Create New Ad
      </h1>

      <form
        onSubmit={handleCreateAd}
        className="bg-white p-6 rounded shadow max-w-xl"
      >
        {/* Campaign Selection */}
        <label className="block mb-2 font-medium">Campaign</label>
        <select
          className="w-full p-2 border rounded mb-4"
          value={campaignId}
          onChange={(e) => setCampaignId(e.target.value)}
          title="Select campaign"
          required
        >
          <option value="">Select Campaign</option>
          {campaigns.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        {/* App Selection */}
        <label className="block mb-2 font-medium">Select App</label>
        <select
          className="w-full p-2 border rounded mb-4"
          value={appId}
          onChange={(e) => setAppId(e.target.value)}
          title="Select app"
          required
        >
          <option value="">Choose App</option>
          {apps.map((a) => (
            <option key={a.id} value={a.id}>
              {a.app_name}
            </option>
          ))}
        </select>

        {/* Slot Type */}
        <label className="block mb-2 font-medium">Slot Type</label>
        <select
          className="w-full p-2 border rounded mb-4"
          value={slotType}
          onChange={(e) => setSlotType(e.target.value)}
          title="Select ad slot type"
          required
        >
          <option value="">Select Slot Type</option>
          <option value="banner">Banner</option>
          <option value="interstitial">Interstitial</option>
          <option value="rewarded">Rewarded</option>
        </select>

        {/* Title */}
        <label className="block mb-2 font-medium">Ad Title</label>
        <input
          type="text"
          placeholder="Enter ad title"
          className="w-full p-2 border rounded mb-4"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        {/* Media URL */}
        <label className="block mb-2 font-medium">Media URL</label>
        <input
          type="text"
          placeholder="https://example.com/banner.png"
          className="w-full p-2 border rounded mb-4"
          value={mediaUrl}
          onChange={(e) => setMediaUrl(e.target.value)}
          required
        />

        {/* Target URL */}
        <label className="block mb-2 font-medium">Target URL</label>
        <input
          type="text"
          placeholder="https://example.com"
          className="w-full p-2 border rounded mb-4"
          value={targetUrl}
          onChange={(e) => setTargetUrl(e.target.value)}
          required
        />

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="bg-green-600 text-white px-6 py-2 rounded"
        >
          {loading ? "Creating..." : "Create Ad"}
        </button>
      </form>
    </div>
  );
}
