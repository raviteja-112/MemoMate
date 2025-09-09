import React, { useState } from 'react';
import { FaPlus } from 'react-icons/fa';

interface Note {
  id: number;
  title: string;
  description: string;
  date: string;
}

interface NoteFormProps {
  onAddNote: (note: Note) => void;
  editingNote?: Note | null;
  onUpdateNote?: (note: Note) => void;
  onCancelEdit?: () => void;
}

const NoteForm: React.FC<NoteFormProps> = ({ onAddNote, editingNote, onUpdateNote, onCancelEdit }) => {
  const [title, setTitle] = useState(editingNote?.title || '');
  const [description, setDescription] = useState(editingNote?.description || '');

  React.useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title);
      setDescription(editingNote.description);
    } else {
      setTitle('');
      setDescription('');
    }
  }, [editingNote]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim() && description.trim()) {
      if (editingNote && onUpdateNote) {
        onUpdateNote({ 
          ...editingNote, 
          title, 
          description,
          date: new Date().toLocaleString() // Update the date when editing
        });
      } else {
        onAddNote({ 
          id: Date.now(), 
          title, 
          description, 
          date: new Date().toLocaleString() 
        });
      }
      setTitle('');
      setDescription('');
    }
  };

  const handleCancel = () => {
    setTitle('');
    setDescription('');
    if (onCancelEdit) {
      onCancelEdit();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 mb-6 p-4 bg-zinc-700 rounded-xl shadow-lg">
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        className="p-3 border border-zinc-60 rounded-lg bg-zinc-800 text-zinc-100 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
      />
      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
        className="p-3 border border-zinc-600 rounded-lg bg-zinc-800 text-zinc-100 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
        rows={4}
      />
      <div className="flex gap-2 pt-2">
        <button
          type="submit"
          className="p-3 border-none rounded-lg bg-purple-600 text-zinc-100 cursor-pointer flex items-center justify-center hover:bg-purple-700 transition-colors flex-1 font-medium"
        >
          {editingNote ? 'Update Note' : 'Add Note'}
        </button>
        {editingNote && (
          <button
            type="button"
            onClick={handleCancel}
            className="p-3 border-none rounded-lg bg-zinc-600 text-zinc-100 cursor-pointer flex items-center justify-center hover:bg-zinc-700 transition-colors flex-1 font-medium"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default NoteForm;
