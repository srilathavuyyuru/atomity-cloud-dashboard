export async function GET() {
  const clusters = [
    { name: "Cluster A", value: 130, cpu: 240, ram: 120, storage: 80, total: 440 },
    { name: "Cluster B", value: 90, cpu: 180, ram: 100, storage: 60, total: 340 },
    { name: "Cluster C", value: 60, cpu: 120, ram: 90, storage: 50, total: 260 },
    { name: "Cluster D", value: 40, cpu: 80, ram: 60, storage: 30, total: 170 }
  ];

  return Response.json(clusters);
}