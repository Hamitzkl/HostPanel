import ServerCard from "../Components/ServerCard";
import { Shield, Zap, Headphones } from "lucide-react";

export default function Home({ servers }) {
  return (
    <main>

      <section className="text-center px-6 py-24 bg-gradient-to-b from-blue-950/40 to-transparent">

        <span className="text-blue-400 text-sm font-semibold tracking-widest">
          YENİ NESİL SUNUCU ALTYAPISI
        </span>

        <h1 className="text-4xl md:text-6xl font-bold mt-5">
          Güçlü, Hızlı ve
          <span className="text-blue-500"> Güvenilir</span>
          <br />
          Sanal Sunucular
        </h1>

        <p className="text-slate-400 max-w-2xl mx-auto mt-6 text-lg">
          İhtiyaçlarınıza uygun VPS ve VDS paketleriyle
          projelerinizi bir üst seviyeye taşıyın.
        </p>

        <a
          href="#packages"
          className="inline-block mt-8 bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-lg font-semibold"
        >
          Paketleri İncele
        </a>

      </section>

      <section id="packages" className="max-w-7xl mx-auto px-6 py-12">

        <h2 className="text-3xl font-bold text-center">
          Sunucu Paketlerimiz
        </h2>

        <p className="text-slate-400 text-center mt-3 mb-10">
          İhtiyacınıza uygun sunucuyu seçin.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servers.map((server) => (
            <ServerCard key={server.id} server={server} />
          ))}
        </div>

        {servers.length === 0 && (
          <p className="text-center text-slate-400">
            Henüz sunucu paketi bulunmuyor.
          </p>
        )}

      </section>

      <section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-8 text-center">

        <div>
          <Zap className="mx-auto text-blue-500 mb-4" size={36} />
          <h3 className="font-bold text-xl">Yüksek Performans</h3>
          <p className="text-slate-400 mt-2">
            NVMe SSD sunucu altyapısı.
          </p>
        </div>

        <div>
          <Shield className="mx-auto text-blue-500 mb-4" size={36} />
          <h3 className="font-bold text-xl">Güvenli Altyapı</h3>
          <p className="text-slate-400 mt-2">
            DDoS korumalı sunucular.
          </p>
        </div>

        <div>
          <Headphones className="mx-auto text-blue-500 mb-4" size={36} />
          <h3 className="font-bold text-xl">Teknik Destek</h3>
          <p className="text-slate-400 mt-2">
            İhtiyaçlarınıza yönelik destek.
          </p>
        </div>

      </section>

      <footer className="border-t border-slate-800 py-6 text-center text-slate-500 text-sm">
        © 2026 HostPanel | Frontend Demo Projesi
      </footer>

    </main>
  );
}