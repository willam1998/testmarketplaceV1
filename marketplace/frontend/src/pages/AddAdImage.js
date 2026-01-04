import { useRef, useState } from "react";
import { apiFetch } from "../api";

function AddAdImage({ adId, onUploaded }) {
  const fileRef = useRef(null);

  const [preview, setPreview] = useState(null);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // 📸 превью
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const file = fileRef.current.files[0];
    if (!file) {
      alert("Выберите файл");
      return;
    }

    const formData = new FormData();
    formData.append("ad", adId);
    formData.append("image", file);

    setLoading(true);
    setProgress(0);

    const xhr = new XMLHttpRequest();
    xhr.open("POST", "http://127.0.0.1:8000/api/ad-images/");

    // 🔐 токен
    const token = localStorage.getItem("access");
    xhr.setRequestHeader("Authorization", `Bearer ${token}`);

    // 📊 прогресс
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) {
        const percent = Math.round((e.loaded / e.total) * 100);
        setProgress(percent);
      }
    };

    xhr.onload = () => {
      setLoading(false);

      if (xhr.status === 201) {
        // ✅ успех
        setPreview(null);
        setProgress(0);
        fileRef.current.value = "";
        onUploaded?.();
      } else {
        console.error(xhr.responseText);
        alert("Ошибка загрузки изображения");
      }
    };

    xhr.onerror = () => {
      setLoading(false);
      alert("Ошибка сети");
    };

    xhr.send(formData);
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: 10 }}>
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        disabled={loading}
      />

      {/* 📸 превью */}
      {preview && (
        <div style={{ marginTop: 10 }}>
          <img
            src={preview}
            alt="preview"
            style={{ width: 150, borderRadius: 4 }}
          />
        </div>
      )}

      {/* ⏳ progress bar */}
      {loading && (
        <div style={{ marginTop: 10 }}>
          <div
            style={{
              height: 8,
              width: "100%",
              background: "#eee",
              borderRadius: 4,
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${progress}%`,
                background: "#4caf50",
                borderRadius: 4,
                transition: "width 0.2s",
              }}
            />
          </div>
          <small>{progress}%</small>
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        style={{ marginTop: 10 }}
      >
        {loading ? "Загрузка..." : "Загрузить фото"}
      </button>
    </form>
  );
}

export default AddAdImage;
