import { useState } from "react";
import { mockEntries } from "../mock/mockEntries";
import EntryForm from "../components/EntryForm";
import EntryList from "../components/EntryList";

export default function EntriesPage() {
  const [entries, setEntries] = useState(mockEntries);
  const [editingEntry, setEditingEntry] = useState(null);

  // Handler to add a new entry
  const handleAddEntry = (newEntry) => {
    setEntries([...entries, newEntry]);
  };

  // Handler to start editing
  const handleEdit = (entry) => {
    setEditingEntry(entry);
  };

  // Handler to update an entry
  const handleUpdateEntry = (updatedEntry) => {
    setEntries(
      entries.map((entry) =>
        entry.id === updatedEntry.id ? updatedEntry : entry
      )
    );
    setEditingEntry(null);
  };

  // Handler to delete an entry
  const handleDeleteEntry = (id) => {
    setEntries(entries.filter((entry) => entry.id !== id));
    if (editingEntry && editingEntry.id === id) setEditingEntry(null);
  };

  // Cancel editing
  const handleCancelEdit = () => setEditingEntry(null);

  return (
    <div className="p-4">
      {!editingEntry ? (
        <EntryForm onAddEntry={handleAddEntry} />
      ) : (
        <EntryForm
          initial={editingEntry}
          onAddEntry={handleUpdateEntry}
          onCancel={handleCancelEdit}
        />
      )}
      <EntryList
        entries={entries}
        onEdit={handleEdit}
        onDelete={handleDeleteEntry}
      />
    </div>
  );
}
