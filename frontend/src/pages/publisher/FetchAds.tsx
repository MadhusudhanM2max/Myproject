import { useEffect, useState } from "react";
import axios from "axios";
import "./FetchAds.css"; // <-- added external CSS file

// -----------------
// TypeScript Model
// -----------------
interface Ad {
  id: number;
  title: string;
  description: string;
  image: string;
}

export default function FetchAds() {
  const [ads, setAds] = useState<Ad[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchAds = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/ads/fetch");
      setAds(response.data.ads);
    } catch (error) {
      console.error("Failed to fetch ads:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAds();
  }, []);

  if (loading) return <p>Loading ads...</p>;

  return (
    <div>
      <h2>Your Ads</h2>

      {ads.length === 0 ? (
        <p>No ads found.</p>
      ) : (
        ads.map((ad) => (
          <div key={ad.id} className="ad-card">
            <h3>{ad.title}</h3>

            <img src={ad.image} width="200" alt={ad.title} />

            <p>{ad.description}</p>
          </div>
        ))
      )}
    </div>
  );
}
