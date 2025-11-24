// src/components/TopupList.jsx
export default function TopupList({ items, loading, onEdit, onDelete }) {
  if (loading) return <p className="text-gray-600">Loading...</p>;
  if (!items.length) return <p className="text-gray-600">Belum ada data topup.</p>;

  // Array URL gambar bebas hak cipta (Unsplash/Pexels)
  const bgImages = [
    "https://images.pexels.com/photos/5077045/pexels-photo-5077045.jpeg?auto=compress&cs=tinysrgb&h=400",
    "https://images.pexels.com/photos/5077046/pexels-photo-5077046.jpeg?auto=compress&cs=tinysrgb&h=400",
    "https://images.pexels.com/photos/5077047/pexels-photo-5077047.jpeg?auto=compress&cs=tinysrgb&h=400",
    "https://images.pexels.com/photos/5077048/pexels-photo-5077048.jpeg?auto=compress&cs=tinysrgb&h=400",
  ];

  return (
    <div className="space-y-6">
      {items.map((item, index) => (
        <div
          key={item.id}
          className="p-4 rounded-lg flex flex-col sm:flex-row justify-between items-start sm:items-center
                     shadow-lg text-white relative overflow-hidden min-h-[220px]"
          style={{
            backgroundImage: `url(${bgImages[index % bgImages.length]})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          {/* Overlay tipis supaya teks terbaca */}
          <div className="bg-gradient-to-t from-black/25 to-transparent p-4 rounded-md w-full">
            <p className="font-bold text-xl">{item.title || "(No Title)"}</p>
            <p className="font-medium">{item.name || "(No Name)"}</p>
            <p className="text-sm">Provider: {item.provider || "(No Provider)"}</p>
            <p className="text-sm">Rp {item.price || 0}</p>
            <p className="text-sm">{item.description || "(No Description)"}</p>
            <p className="text-xs">
              Added: {new Date(item.createdAt).toLocaleString()}
            </p>
          </div>

          <div className="flex gap-2 mt-2 sm:mt-0">
            <button
              onClick={() => onEdit(item)}
              className="px-3 py-1 bg-blue-500 rounded hover:bg-blue-600 transition"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(item.id)}
              className="px-3 py-1 bg-red-500 rounded hover:bg-red-600 transition"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
