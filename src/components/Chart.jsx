// components/Chart.jsx
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
export default function Chart({ entries }) {
  return (
    <div className="bg-white rounded shadow p-4">
      <h2 className="font-bold mb-2">Steps (Last 7 days)</h2>
      <LineChart width={350} height={200} data={entries.reverse()}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="steps" stroke="#3b82f6" />
      </LineChart>
    </div>
  );
}
