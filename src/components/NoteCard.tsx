import React from 'react';
import { CgNotes } from 'react-icons/cg';
import { IoMdClose } from 'react-icons/io';

interface Note {
  id: number;
  title: string;
  description: string;
  date: string;
}

interface NoteCardProps {
  note: Note;
  onDelete: (id: number) => void;
  onEdit: (note: Note) => void;
}

const NoteCard: React.FC<NoteCardProps> = ({ note, onDelete, onEdit }) => {
  return (
    <div className="w-60 h-auto rounded-xl bg-zinc-700 overflow-hidden py-6 px-5 relative shadow-lg hover:shadow-xl transition-shadow duration-300"> 
      <button
        onClick={() => onDelete(note.id)}
        className="absolute top-3 right-3 text-red-400 hover:text-red-300 transition-colors"
      >
        <IoMdClose size="1.2em" />
      </button>
      <div className="flex items-center mb-4">
        <CgNotes className="text-zinc-300 text-xl mr-2" />
        <h3 className="text-lg text-zinc-100 font-semibold leading-tight truncate">
          {note.title}
        </h3>
      </div>
      <p className="text-zinc-300 text-sm mb-6 overflow-hidden line-clamp-4">
        {note.description}
      </p>
      <div className="footer absolute bottom-0 w-full py-3 left-0 px-5 border-t border-zinc-600">
        <div className="flex items-center justify-between">
          <span className="text-xs text-zinc-400">{note.date}</span>
          <button 
            onClick={() => onEdit(note)}
            className="text-xs text-purple-400 hover:text-purple-30 font-medium"
          >
            Edit
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoteCard;
