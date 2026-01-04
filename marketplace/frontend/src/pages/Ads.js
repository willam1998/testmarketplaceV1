import { useEffect, useState } from "react";
import AddAd from "./AddAd";
import AdCard from "./AdCard";

function Ads() {
  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadAds = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/api/ads/");
      const data = await response.json();
      setAds(data);
    } catch (error) {
      console.error("Ошибка загрузки объявлений:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAds();
  }, []);

  return (
    <div>
      {/* ➕ добавление объявления */}
      <AddAd onAdAdded={loadAds} />

      <hr />

      <h2>Объявления</h2>

      {loading && <p>Загрузка...</p>}
      {!loading && ads.length === 0 && <p>Пока объявлений нет</p>}

      {/* список объявлений */}
      {!loading &&
        ads.map((ad) => (
          <AdCard
            key={ad.id}
            ad={ad}
            onUpdated={loadAds}
          />
        ))}
    </div>
  );
}

export default Ads;
