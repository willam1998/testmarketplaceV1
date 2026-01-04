import { apiFetch } from "../api";

function DeleteAdImage({ imageId, onDeleted }) {
  const handleDelete = async () => {
    if (!window.confirm("Удалить изображение?")) return;

    try {
      const response = await apiFetch(`/api/ad-images/${imageId}/`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const err = await response.text();
        console.error(err);
        alert("Ошибка удаления изображения");
        return;
      }

      onDeleted?.(); // обновляем список
    } catch (err) {
      console.error(err);
      alert("Ошибка соединения");
    }
  };

  return (
    <button
      onClick={handleDelete}
      style={{
        marginLeft: 6,
        background: "red",
        color: "white",
        border: "none",
        borderRadius: 4,
        cursor: "pointer",
      }}
    >
      ✕
    </button>
  );
}

export default DeleteAdImage;
