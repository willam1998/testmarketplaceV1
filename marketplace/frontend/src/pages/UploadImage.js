import { useState } from "react";

function UploadImage({ adId, onUploaded }) {
  const [file, setFile] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      alert("Выберите файл");
      return;
    }

    const token = localStorage.getItem("access");
    if (!token) {
      alert("Вы не авторизованы");
      return;
    }

    const formData = new FormData();
    formData.append("ad", adId);
    formData.append("image", file);

    try {
      const response = await fetch("http://127.0.0.1:8000/api/ad-images/", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          // ❗ Content-Type НЕ УКАЗЫВАЕМ
        },
        body: formData,
      });

      if (!response.ok) {
        const error = await response.text();
        console.error("Ошибка сервера:", error);
        alert("Ошибка загрузки изображения");
        return;
      }

      setFile(null);
      onUploaded && onUploaded();
    } catch (err) {
      console.error("Ошибка сети:", err);
      alert("Ошибка соединения с сервером");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: 10 }}>
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setFile(e.target.files[0])}
      />
      <button type="submit">Загрузить фото</button>
    </form>
  );
}

export default UploadImage;
