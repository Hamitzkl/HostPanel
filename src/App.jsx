import { useState, useEffect } from "react";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import Admin from "./Pages/Admin";

const initialServers = [
  {
    id: 1,
    name: "VDS Starter",
    cpu: 2,
    ram: 4,
    disk: 50,
    location: "Almanya",
    price: 199
  },
  {
    id: 2,
    name: "VDS Professional",
    cpu: 4,
    ram: 8,
    disk: 100,
    location: "Almanya",
    price: 399
  },
  {
    id: 3,
    name: "VDS Enterprise",
    cpu: 8,
    ram: 16,
    disk: 200,
    location: "Türkiye",
    price: 799
  }
];

export default function App() {
  const [page, setPage] = useState("home");

  const [servers, setServers] = useState(() => {
    try {
      const saved = localStorage.getItem("hostpanel-servers");
      const parsed = saved ? JSON.parse(saved) : null;

      return Array.isArray(parsed) ? parsed : initialServers;
    } catch {
      return initialServers;
    }
  });

  useEffect(() => {
    localStorage.setItem(
      "hostpanel-servers",
      JSON.stringify(servers)
    );
  }, [servers]);

  return (
    <>
      <Navbar setPage={setPage} />

      {page === "home" ? (
        <Home servers={servers} />
      ) : (
        <Admin
          servers={servers}
          setServers={setServers}
        />
      )}
    </>
  );
}