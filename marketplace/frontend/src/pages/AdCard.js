import AddAdImage from "./AddAdImage";
import DeleteAdImage from "./DeleteAdImage";

function AdCard({ ad, onUpdated }) {
  return (
    <div style={{ border: "1px solid #ccc", marginBottom: 16, padding: 12 }}>
      <h3>{ad.title}</h3>
      <p>{ad.description}</p>
      <p><strong>Цена:</strong> {ad.price}</p>
      <p><strong>Автор:</strong> {ad.author}</p>

      {/* 🖼️ изображения */}
      {ad.images?.length > 0 && (
        <div style={{ marginTop: 10 }}>
          {ad.images.map((img) => (
            <div key={img.id} style={{ display: "inline-block", position: "relative" }}>
              <img
                src={img.image}
                alt=""
                style={{ width: 150, marginRight: 10, borderRadius: 4 }}
              />

              {/* ❌ удалить */}
              <DeleteAdImage
                imageId={img.id}
                onDeleted={onUpdated}
              />
            </div>
          ))}
        </div>
      )}

      {/* ⬆️ добавить фото */}
      <AddAdImage adId={ad.id} onUploaded={onUpdated} />
    </div>
  );
}

export default AdCard;
