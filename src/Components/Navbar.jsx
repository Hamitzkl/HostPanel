import { Server } from "lucide-react";

export default function Navbar({ setPage }) {
  return (
    <nav className="bg-[#0d1321] border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-5 flex flex-wrap items-center justify-between gap-4">

        <button
          onClick={() => setPage("home")}
          className="flex items-center gap-2 text-2xl font-bold"
        >
          <Server className="text-blue-500" />
          Host<span className="text-blue-500">Panel</span>
        </button>

        <div className="flex items-center gap-6 text-sm">
          <button onClick={() => setPage("home")}>
            Ana Sayfa
          </button>

          <button
            onClick={() => setPage("admin")}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg"
          >
            Yönetim Paneli
          </button>
        </div>

      </div>
    </nav>
  );
}