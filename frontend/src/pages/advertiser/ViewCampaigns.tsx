import { useEffect, useState, useCallback } from "react";
import { supabase } from "../../lib/supabase";

interface Campaign {
  id: string;
  name: string;
  budget: number;
  status: string;
}

interface Ad {
  id: string;
  title: string;
  is_active: boolean;
  campaign_id: string;
  ctr?: number;
}

export default function ViewCampaigns() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [adsMap, setAdsMap] = useState<Record<string, Ad[]>>({});
  const [loading, setLoading] = useState(true);

  // ---------------------------------------------------
  // FETCH DATA (wrapped in useCallback to avoid ESLint warnings)
  // ---------------------------------------------------
  const fetchData = useCallback(async () => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setLoading(false);
        return;
      }

      const userId = user.id;

      // Fetch campaigns
      const { data: campaignsData } = await supabase
        .from("campaigns")
        .select("id, name, budget, status")
        .eq("user_id", userId);

      if (campaignsData) {
        setCampaigns(campaignsData);
      }

      // Fetch ads (user_id is advertiser)
      const { data: adsData } = await supabase
        .from("ads")
        .select("id, title, is_active, campaign_id, ctr")
        .eq("user_id", userId);

      if (adsData) {
        const grouped: Record<string, Ad[]> = {};

        adsData.forEach((ad) => {
          if (!grouped[ad.campaign_id]) {
            grouped[ad.campaign_id] = [];
          }
          grouped[ad.campaign_id].push(ad);
        });

        setAdsMap(grouped);
      }
    } catch (err) {
      console.error("Unexpected error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // ---------------------------------------------------
  // SAFE useEffect (no eslint warning)
  // ---------------------------------------------------
  useEffect(() => {
    const run = async () => {
      await fetchData();
    };
    run();
  }, [fetchData]);

  // ---------------------------------------------------
  // PAUSE / RESUME AD
  // ---------------------------------------------------
  const toggleAd = async (ad: Ad) => {
    const { error } = await supabase
      .from("ads")
      .update({ is_active: !ad.is_active })
      .eq("id", ad.id);

    if (error) {
      alert(error.message);
      return;
    }

    fetchData();
  };

  if (loading) return <p className="p-6">Loading campaigns...</p>;

  // Metrics
  const totalAds = Object.values(adsMap).flat().length;
  const activeAds = Object.values(adsMap)
    .flat()
    .filter((ad) => ad.is_active).length;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Advertiser Dashboard</h2>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white shadow rounded p-4">
          <p className="text-gray-500">Total Campaigns</p>
          <p className="text-2xl font-bold">{campaigns.length}</p>
        </div>

        <div className="bg-white shadow rounded p-4">
          <p className="text-gray-500">Total Ads</p>
          <p className="text-2xl font-bold">{totalAds}</p>
        </div>

        <div className="bg-white shadow rounded p-4">
          <p className="text-gray-500">Active Ads</p>
          <p className="text-2xl font-bold text-green-600">{activeAds}</p>
        </div>
      </div>

      {campaigns.length === 0 ? (
        <p>No campaigns created yet</p>
      ) : (
        campaigns.map((c) => (
          <div key={c.id} className="border p-4 mb-4 rounded shadow">
            <p>
              <b>Name:</b> {c.name}
            </p>
            <p>
              <b>Budget:</b> ₹{c.budget}
            </p>
            <p>
              <b>Status:</b> {c.status}
            </p>

            {/* ADS */}
            <div className="mt-3 pl-4 border-l">
              <p className="font-semibold mb-2">Ads:</p>

              {adsMap[c.id]?.length ? (
                adsMap[c.id].map((ad) => (
                  <div
                    key={ad.id}
                    className="flex items-center justify-between bg-gray-50 p-3 mb-2 rounded"
                  >
                    <div>
                      <p className="font-semibold">{ad.title}</p>

                      <p className="text-sm text-gray-600">
                        CTR: {(ad.ctr ?? 0).toFixed(2)}%
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span
                        className={`px-2 py-1 text-xs rounded text-white ${
                          ad.is_active ? "bg-green-500" : "bg-red-500"
                        }`}
                      >
                        {ad.is_active ? "Active" : "Paused"}
                      </span>

                      <button
                        onClick={() => toggleAd(ad)}
                        className={`px-3 py-1 rounded text-white ${
                          ad.is_active ? "bg-red-600" : "bg-green-600"
                        }`}
                      >
                        {ad.is_active ? "Pause" : "Resume"}
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500">No ads in this campaign</p>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
