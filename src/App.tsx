
import React, { useState, useEffect } from 'react';
import Background from './components/Background.tsx';
import { FaPlus } from 'react-icons/fa';
import NoteForm from './components/NoteForm.tsx';
import NoteCard from './components/NoteCard.tsx';
import SearchBar from './components/SearchBar.tsx';

interface Note {
  id: number;
  title: string;
  description: string;
  date: string;
}

const App: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>(() => {
    const savedNotes = localStorage.getItem('notes');
    if (savedNotes) {
      const parsedNotes = JSON.parse(savedNotes);
      // Migrate old notes to include date field
      return parsedNotes.map((note: any) => ({
        ...note,
        date: note.date || new Date().toLocaleString()
      }));
    }
    return [];
  });
  const [showNoteForm, setShowNoteForm] = useState(false); // State to control NoteForm visibility
  const [editingNote, setEditingNote] = useState<Note | null>(null); // State to track note being edited

  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  const addNote = (note: Note) => {
    setNotes((prevNotes) => [...prevNotes, note]);
  };

  const updateNote = (updatedNote: Note) => {
    setNotes((prevNotes) => 
      prevNotes.map((note) => 
        note.id === updatedNote.id ? updatedNote : note
      )
    );
    setEditingNote(null);
  };

  const deleteNote = (id: number) => {
    setNotes((prevNotes) => prevNotes.filter((note) => note.id !== id));
  };

  const startEditing = (note: Note) => {
    setEditingNote(note);
    setShowNoteForm(true);
  };

  const cancelEditing = () => {
    setEditingNote(null);
    setShowNoteForm(false);
  };

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full min-h-screen bg-zinc-900 relative">
      <Background />
      <div className="flex flex-col items-center w-full pt-16 pb-8 z-[4] relative">
        <div className="w-full max-w-2xl px-4">
          <SearchBar searchTerm={searchTerm} onSearch={setSearchTerm} />
          {showNoteForm && (
            <NoteForm 
              onAddNote={addNote} 
              editingNote={editingNote}
              onUpdateNote={updateNote}
              onCancelEdit={cancelEditing}
            />
          )}
        </div>
        <button
          onClick={() => setShowNoteForm(!showNoteForm)}
          className="fixed top-4 right-4 p-4 bg-purple-600 text-white rounded-full shadow-lg hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50 flex items-center justify-center z-50 transition-transform hover:scale-105"
        >
          <FaPlus size="1.2em" />
        </button>
        <div className="w-full max-w-6xl px-4 mt-6">
          {filteredNotes.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredNotes.map((note) => (
                <NoteCard key={note.id} note={note} onDelete={deleteNote} onEdit={startEditing} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-zinc-400 text-lg">
                {notes.length === 0 
                  ? "No notes yet. Create your first note!" 
                  : "No notes match your search."}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
