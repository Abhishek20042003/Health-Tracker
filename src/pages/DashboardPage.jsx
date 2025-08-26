import Dashboard from "../components/DashBoard";

export default function DashboardPage({ entries }) {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <Dashboard entries={entries} />
    </div>
  );
}
  