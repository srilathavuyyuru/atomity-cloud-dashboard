"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Home() {

  const [clusters, setClusters] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/clusters")
      .then((res) => res.json())
      .then((data) => {
        setClusters(data);
        setLoading(false);
      });
  }, []);

  // Loading screen
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl font-semibold text-gray-700">
        Loading Cloud Cost Data...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-10 rounded-xl shadow-lg w-[800px]">

        {/* Title */}
        <h1 className="text-3xl font-bold mb-8 text-black">
          Cloud Cost Overview
        </h1>

        {/* Chart */}
        <div className="flex gap-8 items-end h-40 mb-10">
          {clusters.map((cluster: any, index: number) => (
            <div key={index} className="flex flex-col items-center">

              <span className="text-sm font-semibold mb-1 text-black">
                ${cluster.total}
              </span>

              <motion.div
                className="bg-gradient-to-t from-blue-500 to-cyan-400 w-12 rounded hover:scale-110 transition-transform"
                initial={{ height: 0 }}
                animate={{ height: cluster.value }}
                transition={{ duration: 1, delay: index * 0.2 }}
              />

              <p className="mt-2 text-sm text-black">
                {cluster.name}
              </p>

            </div>
          ))}
        </div>

        {/* Table */}
        <table className="w-full text-left border-collapse text-black">
          <thead>
            <tr className="border-b">
              <th className="p-2">Cluster</th>
              <th className="p-2">CPU</th>
              <th className="p-2">RAM</th>
              <th className="p-2">Storage</th>
              <th className="p-2">Total</th>
            </tr>
          </thead>

          <tbody>
            {clusters.map((cluster: any, index: number) => (
              <tr key={index} className="border-b">
                <td className="p-2">{cluster.name}</td>
                <td className="p-2">${cluster.cpu}</td>
                <td className="p-2">${cluster.ram}</td>
                <td className="p-2">${cluster.storage}</td>
                <td className="p-2 font-semibold">${cluster.total}</td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </main>
  );
}