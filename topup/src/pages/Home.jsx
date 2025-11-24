import { useEffect, useState } from "react";
import TopupList from "../components/TopupList1";
import TopupForm from "../components/TopupForm";
import Modal from "../components/Modal";
import * as api from "../api/topupApi";

export default function Home() {
  const [topups, setTopups] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  async function fetchTopups() {
    setLoading(true);
    try {
      const res = await api.getTopups();
      setTopups(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchTopups();
  }, []);

  function openCreate() {
    setEditing(null);
    setModalOpen(true);
  }

  function openEdit(item) {
    setEditing(item);
    setModalOpen(true);
  }

  async function handleSubmit(data) {
    try {
      if (editing && editing.id) {
        await api.updateTopup(editing.id, data);
      } else {
        await api.createTopup(data);
      }
      setModalOpen(false);
      fetchTopups();
    } catch (err) {
      console.error(err);
    }
  }

  async function handleDelete(id) {
    if (!confirm("Hapus paket ini?")) return;
    try {
      await api.deleteTopup(id);
      fetchTopups();
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <main className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Topup Packages</h2>
        <button
          onClick={openCreate}
          className="px-3 py-2 bg-green-500 text-white rounded"
        >
          Add Package
        </button>
      </div>

      <TopupList
        items={topups}
        loading={loading}
        onEdit={openEdit}
        onDelete={handleDelete}
      />

      <Modal open={modalOpen} onClose={() => setModalOpen(false)}>
        <h3 className="text-lg font-semibold mb-2">
          {editing ? "Edit Topup" : "Create Topup"}
        </h3>

        <TopupForm
          initial={editing}
          onCancel={() => setModalOpen(false)}
          onSubmit={handleSubmit}
        />
      </Modal>
    </main>
  );
}
