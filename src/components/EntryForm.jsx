import React, { useState, useEffect } from "react";

export default function EntryForm({ onAddEntry, initial, onCancel }) {
  // If editing, use initial values; else, default to empty form
  const [form, setForm] = useState(
    initial || { date: "", steps: "", sleep: "", mood: "" }
  );

  // Update form state if editing a new row (when initial changes)
  useEffect(() => {
    if (initial) setForm(initial);
    else setForm({ date: "", steps: "", sleep: "", mood: "" });
  }, [initial]);

  // Generic form change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Form submission  
  const handleSubmit = (e) => {
    e.preventDefault();
    // Basic validation
    if (!form.date || !form.steps || !form.sleep || !form.mood) return;
    onAddEntry({
      ...form,
      id: initial?.id || Date.now(), // <-- Add unique id here
      steps: Number(form.steps),
      sleep: Number(form.sleep),
      mood: form.mood,
    });
    setForm({ date: "", steps: "", sleep: "", mood: "" });
  };

  // Reset form (useful for Add mode)
  const handleReset = () =>
    setForm({ date: "", steps: "", sleep: "", mood: "" });

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded shadow mb-6 flex flex-col gap-4 animate-fadeIn"
    >
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <label className="block text-sm font-semibold mb-1" htmlFor="date">
            Date
          </label>
          <input
            type="date"
            name="date"
            id="date"
            value={form.date}
            onChange={handleChange}
            required
            className="border rounded p-2 w-full"
          />
        </div>
        <div className="flex-1">
          <label className="block text-sm font-semibold mb-1" htmlFor="steps">
            Steps
          </label>
          <input
            type="number"
            name="steps"
            id="steps"
            placeholder="Steps"
            value={form.steps}
            min={0}
            onChange={handleChange}
            required
            className="border rounded p-2 w-full"
          />
        </div>
        <div className="flex-1">
          <label className="block text-sm font-semibold mb-1" htmlFor="sleep">
            Sleep (hrs)
          </label>
          <input
            type="number"
            step="0.1"
            min={0}
            name="sleep"
            id="sleep"
            placeholder="Sleep (hrs)"
            value={form.sleep}
            onChange={handleChange}
            required
            className="border rounded p-2 w-full"
          />
        </div>
        <div className="flex-1">
          <label className="block text-sm font-semibold mb-1" htmlFor="mood">
            Mood Emoji
          </label>
          <input
            type="text"
            name="mood"
            id="mood"
            placeholder="e.g. 😊"
            value={form.mood}
            onChange={handleChange}
            required
            maxLength={2}
            className="border rounded p-2 w-full"
          />
        </div>
      </div>
      <div className="flex gap-2 mt-2">
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded font-bold shadow hover:bg-blue-700 transition"
        >
          {initial ? "Update" : "Add"}
        </button>
        {!initial && (
          <button
            type="button"
            className="border px-4 py-2 rounded text-gray-700 font-semibold hover:bg-gray-100"
            onClick={handleReset}
          >
            Reset
          </button>
        )}
        {initial && onCancel && (
          <button
            type="button"
            className="border px-4 py-2 rounded text-gray-700 font-semibold hover:bg-gray-100"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
