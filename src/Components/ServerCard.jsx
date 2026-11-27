import {
  Cpu,
  MemoryStick,
  HardDrive,
  Globe,
  Check
} from "lucide-react";

export default function ServerCard({ server }) {
  return (
    <div className="bg-[#111827] border border-slate-800 rounded-2xl p-7 hover:border-blue-500 transition-colors">

      <h3 className="text-xl font-bold">{server.name}</h3>

      <p className="text-slate-400 text-sm mt-2">
        Yüksek performanslı sanal sunucu
      </p>

      <div className="my-6">
        <span className="text-4xl font-bold">
          {server.price} ₺
        </span>
        <span className="text-slate-400"> / ay</span>
      </div>

      <div className="space-y-4 text-slate-300">
        <div className="flex items-center gap-3">
          <Cpu size={20} className="text-blue-400" />
          {server.cpu} vCPU
        </div>

        <div className="flex items-center gap-3">
          <MemoryStick size={20} className="text-blue-400" />
          {server.ram} GB RAM
        </div>

        <div className="flex items-center gap-3">
          <HardDrive size={20} className="text-blue-400" />
          {server.disk} GB NVMe SSD
        </div>

        <div className="flex items-center gap-3">
          <Globe size={20} className="text-blue-400" />
          {server.location}
        </div>

        <div className="flex items-center gap-3">
          <Check size={20} className="text-blue-400" />
          DDoS Koruması
        </div>
      </div>

      <div className="mt-7 text-center bg-blue-600/10 text-blue-400 py-3 rounded-lg">
        Aylık Sunucu Paketi
      </div>

    </div>
  );
}