import { useState, useEffect } from "react";

export default function TopupForm({ initial, onSubmit, onCancel }) {
  const [title, setTitle] = useState("");
  const [name, setName] = useState("");
  const [provider, setProvider] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (initial) {
      setTitle(initial.title || "");
      setName(initial.name || "");
      setProvider(initial.provider || "");
      setPrice(initial.price || "");
      setDescription(initial.description || "");
    }
  }, [initial]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      title,
      name,
      provider,
      price: Number(price),
      description,
      createdAt: initial?.createdAt || new Date().toISOString(),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <div>
        <label className="block font-medium">Title:</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-1 rounded w-full"
          required
        />
      </div>
      <div>
        <label className="block font-medium">Name:</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-1 rounded w-full"
          placeholder="Opsional"
        />
      </div>
      <div>
        <label className="block font-medium">Provider:</label>
        <input
          type="text"
          value={provider}
          onChange={(e) => setProvider(e.target.value)}
          className="border p-1 rounded w-full"
          required
        />
      </div>
      <div>
        <label className="block font-medium">Price:</label>
        <input
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="border p-1 rounded w-full"
          required
        />
      </div>
      <div>
        <label className="block font-medium">Description:</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border p-1 rounded w-full"
          rows={3}
        />
      </div>
      <div className="flex gap-2 mt-2">
        <button
          type="submit"
          className="px-3 py-1 bg-green-500 text-white rounded"
        >
          {initial ? "Update" : "Add"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-3 py-1 bg-gray-300 rounded"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
