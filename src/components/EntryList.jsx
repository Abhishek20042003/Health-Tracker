export default function EntryList({ entries = [], onEdit, onDelete }) {
  return (
    <ul className="space-y-3">
      {entries.map((entry) => (
        <li
          key={entry.id}
          className="flex flex-col md:flex-row md:items-center justify-between bg-white rounded shadow p-4"
        >
          <div className="flex-1 text-gray-700">
            <span className="font-semibold">{entry.date}</span>
            <span className="mx-2">|</span>
            <span>{entry.steps} steps</span>
            <span className="mx-2">|</span>
            <span>{entry.sleep} hrs</span>
            <span className="mx-2">|</span>s<span>Mood: {entry.mood}</span>
          </div>
          <div className="mt-2 md:mt-0 flex gap-2">
            <button
              onClick={() => onEdit(entry)}
              className="bg-yellow-500 text-white px-3 py-1 rounded font-semibold hover:bg-yellow-600 transition"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(entry.id)}
              className="bg-red-500 text-white px-3 py-1 rounded font-semibold hover:bg-red-600 transition"
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
