// import Chart from "./Chart";
// export default function Dashboard({ entries }) {
//   const latest = entries && entries.length > 0 ? entries[0] : null;

//   return (
//     <div className="p-4 grid gap-4">
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//         <div className="bg-white rounded shadow p-4 text-center">
//           <div className="text-gray-600">Steps</div>
//           <div className="text-2xl font-bold">
//             {latest ? latest.steps : "N/A"}
//           </div>
//         </div>
//         <div className="bg-white rounded shadow p-4 text-center">
//           <div className="text-gray-600">Sleep (hrs)</div>
//           <div className="text-2xl font-bold">
//             {latest ? latest.sleep : "N/A"}
//           </div>
//         </div>
//         <div className="bg-white rounded shadow p-4 text-center">
//           <div className="text-gray-600">Mood</div>
//           <div className="text-3xl">
//             {latest ? latest.mood : "N/A"}
//           </div>
//         </div>
//       </div>
//       <Chart entries={entries ? entries.slice(0, 7) : []} />
//     </div>
//   );
// }

// components/Dashboard.jsx
import Chart from "./Chart";
import { ArrowUpIcon, ArrowDownIcon } from "@heroicons/react/24/outline";

export default function Dashboard({ entries }) {
  const latest = entries[0];
  const prev = entries[1] || latest;
  const trend = latest.steps - prev.steps >= 0 ? "up" : "down";
  const stepDiff = Math.abs(latest.steps - prev.steps);

  return (
    <div className="grid gap-6">
      <h2 className="text-xl font-bold mb-2">
        👋 Hello! Here's your health summary for {latest.date}.
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div
          className="bg-gradient-to-br from-blue-400 to-blue-600 rounded shadow-lg p-5 text-center
                        transition-transform transform hover:scale-105 cursor-pointer"
        >
          <div className="text-white">Steps</div>
          <div className="text-3xl font-extrabold text-white">
            {latest.steps}
          </div>
          <div className="flex items-center justify-center mt-2">
            {trend === "up" ? (
              <ArrowUpIcon className="h-5 w-5 text-green-300" />
            ) : (
              <ArrowDownIcon className="h-5 w-5 text-red-300" />
            )}
            <span className="ml-1 text-white text-sm">
              {trend === "up" ? "+" : "-"}
              {stepDiff} from yesterday
            </span>
          </div>
        </div>
        <div
          className="bg-gradient-to-br from-indigo-400 to-indigo-600 rounded shadow-lg p-5 text-center
                        transition-transform transform hover:scale-105 cursor-pointer"
        >
          <div className="text-white">Sleep (hrs)</div>
          <div className="text-3xl font-extrabold text-white">
            {latest.sleep}
          </div>
        </div>
        <div
          className="bg-gradient-to-br from-yellow-400 to-yellow-600 rounded shadow-lg p-5 text-center
                        transition-transform transform hover:scale-105 cursor-pointer"
        >
          <div className="text-white">Mood</div>
          <div className="text-4xl">{latest.mood}</div>
        </div>
      </div>
      <Chart entries={entries.slice(0, 7)} />
    </div>
  );
}
