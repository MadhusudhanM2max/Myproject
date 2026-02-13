import { useState } from "react";
import { supabase } from "../../lib/supabase";
import { useNavigate } from "react-router-dom";

export default function CreateCampaign() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [budget, setBudget] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCreateCampaign = async (e: React.FormEvent) => {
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

    const { error } = await supabase.from("campaigns").insert([
      {
        user_id: user.id,
        name,
        budget: Number(budget),
        status: "active",
      },
    ]);

    setLoading(false);

    if (error) {
      alert(error.message);
    } else {
      alert("Campaign created successfully!");
      navigate("/dashboard/advertiser");
    }
  };

  return (
    <div className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-3xl font-bold text-green-600 mb-5">
        Create Campaign
      </h1>

      <form
        onSubmit={handleCreateCampaign}
        className="bg-white p-6 rounded shadow max-w-xl"
      >
        <label className="block mb-2 font-medium">Campaign Name</label>
        <input
          type="text"
          placeholder="Enter campaign name"
          className="w-full p-2 border rounded mb-4"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label className="block mb-2 font-medium">Budget (₹)</label>
        <input
          type="number"
          placeholder="Enter budget"
          className="w-full p-2 border rounded mb-4"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-green-600 text-white px-6 py-2 rounded"
        >
          {loading ? "Creating..." : "Create Campaign"}
        </button>
      </form>
    </div>
  );
}
