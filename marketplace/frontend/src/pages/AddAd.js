import { useState } from "react";

function AddAd({ onAdAdded }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("access");
    if (!token) {
      alert("Вы не авторизованы");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:8000/api/ads/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim(),
          price: Number(price),
          category: category.trim(),
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        console.error("Ошибка сервера:", error);
        alert("Ошибка при добавлении объявления");
        return;
      }

      // ✅ успех
      setTitle("");
      setDescription("");
      setPrice("");
      setCategory("");

      onAdAdded?.(); // аккуратный вызов

    } catch (err) {
      console.error("Ошибка сети:", err);
      alert("Ошибка соединения с сервером");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
      <h2>Добавить объявление</h2>

      <input
        placeholder="Заголовок"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <textarea
        placeholder="Описание"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder="Цена"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        required
        min="0"
        step="0.01"
      />

      <input
        placeholder="Категория"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />

      <button type="submit" disabled={loading}>
        {loading ? "Публикация..." : "Опубликовать"}
      </button>
    </form>
  );
}

export default AddAd;
