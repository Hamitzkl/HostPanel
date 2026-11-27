import { useState } from "react";
import { Plus, Pencil, Trash2, Server } from "lucide-react";

const emptyForm = {
  name: "",
  cpu: "",
  ram: "",
  disk: "",
  location: "",
  price: ""
};

const fields = [
  { name: "name", label: "Paket Adı", type: "text" },
  { name: "cpu", label: "vCPU", type: "number" },
  { name: "ram", label: "RAM (GB)", type: "number" },
  { name: "disk", label: "Disk (GB)", type: "number" },
  { name: "location", label: "Lokasyon", type: "text" },
  { name: "price", label: "Aylık Fiyat (₺)", type: "number" }
];

export default function Admin({ servers, setServers }) {
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
  }

  function handleSubmit(e) {
    e.preventDefault();

    const server = {
      ...form,
      name: form.name.trim(),
      location: form.location.trim(),
      cpu: Number(form.cpu),
      ram: Number(form.ram),
      disk: Number(form.disk),
      price: Number(form.price)
    };

    if (!server.name || !server.location) return;

    if (editingId !== null) {
      setServers((previous) =>
        previous.map((item) =>
          item.id === editingId
            ? { ...server, id: editingId }
            : item
        )
      );
    } else {
      setServers((previous) => [
        ...previous,
        { ...server, id: crypto.randomUUID() }
      ]);
    }

    resetForm();
  }

  function handleEdit(server) {
    setForm({
      name: server.name,
      cpu: server.cpu,
      ram: server.ram,
      disk: server.disk,
      location: server.location,
      price: server.price
    });

    setEditingId(server.id);
  }

  function handleDelete(id) {
    if (window.confirm("Bu paketi silmek istediğinize emin misiniz?")) {
      setServers((previous) =>
        previous.filter((server) => server.id !== id)
      );

      if (editingId === id) resetForm();
    }
  }

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">

      <h1 className="text-3xl font-bold">
        Yönetim Paneli
      </h1>

      <p className="text-slate-400 mt-2 mb-8">
        Sunucu paketlerinizi oluşturun ve yönetin.
      </p>

      <div className="bg-[#111827] border border-slate-800 rounded-xl p-6 mb-8">
        <Server className="text-blue-500 mb-3" />
        <p className="text-slate-400">Toplam Sunucu Paketi</p>
        <p className="text-3xl font-bold mt-2">
          {servers.length}
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-[#111827] border border-slate-800 rounded-xl p-6 mb-8"
      >
        <h2 className="text-xl font-bold mb-6">
          {editingId !== null
            ? "Paketi Düzenle"
            : "Yeni Paket Ekle"}
        </h2>

        <div className="grid md:grid-cols-3 gap-5">
          {fields.map((field) => (
            <div key={field.name}>
              <label
                htmlFor={field.name}
                className="block text-sm text-slate-400 mb-2"
              >
                {field.label}
              </label>

              <input
                id={field.name}
                name={field.name}
                type={field.type}
                value={form[field.name]}
                onChange={handleChange}
                min={field.type === "number" ? 1 : undefined}
                step={field.name === "price" ? "0.01" : undefined}
                required
                className="w-full bg-[#090e1a] border border-slate-700 rounded-lg px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>
          ))}
        </div>

        <div className="flex gap-3 mt-6">
          <button
            type="submit"
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-lg"
          >
            {editingId !== null
              ? <Pencil size={18} />
              : <Plus size={18} />}

            {editingId !== null
              ? "Güncelle"
              : "Paket Ekle"}
          </button>

          {editingId !== null && (
            <button
              type="button"
              onClick={resetForm}
              className="bg-slate-700 px-5 py-3 rounded-lg"
            >
              İptal
            </button>
          )}
        </div>
      </form>

      <div className="bg-[#111827] border border-slate-800 rounded-xl p-6">

        <h2 className="text-xl font-bold mb-6">
          Sunucu Paketleri
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">

            <thead className="text-slate-400 border-b border-slate-700">
              <tr>
                {["Paket", "CPU", "RAM", "Disk", "Lokasyon", "Fiyat", "İşlemler"].map(
                  (heading) => (
                    <th key={heading} className="p-4">
                      {heading}
                    </th>
                  )
                )}
              </tr>
            </thead>

            <tbody>
              {servers.map((server) => (
                <tr
                  key={server.id}
                  className="border-b border-slate-800 hover:bg-slate-800/40"
                >
                  <td className="p-4 font-semibold">{server.name}</td>
                  <td className="p-4">{server.cpu} vCPU</td>
                  <td className="p-4">{server.ram} GB</td>
                  <td className="p-4">{server.disk} GB</td>
                  <td className="p-4">{server.location}</td>
                  <td className="p-4">{server.price} ₺</td>

                  <td className="p-4">
                    <div className="flex gap-3">

                      <button
                        onClick={() => handleEdit(server)}
                        aria-label={`${server.name} düzenle`}
                        className="text-blue-400 hover:text-blue-300"
                      >
                        <Pencil size={18} />
                      </button>

                      <button
                        onClick={() => handleDelete(server.id)}
                        aria-label={`${server.name} sil`}
                        className="text-red-400 hover:text-red-300"
                      >
                        <Trash2 size={18} />
                      </button>

                    </div>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

        {servers.length === 0 && (
          <p className="text-center text-slate-400 py-8">
            Henüz sunucu paketi bulunmuyor.
          </p>
        )}

      </div>

    </main>
  );
}