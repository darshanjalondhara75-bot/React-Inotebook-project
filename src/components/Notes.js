import React, { useState } from 'react'
import noteContext from "../context/notes/noteContext";
import alertContext from "../context/alert/alertContext";
import { useContext } from "react";
import { Addnote } from './Addnote';
import { Editnote } from './Editnote';


export const Notes = () => {
  const { notes, deleteNote } = useContext(noteContext);
  const { showAlert } = useContext(alertContext);
  const [editingNote, setEditingNote] = useState(null);
  const [expandedNotes, setExpandedNotes] = useState({});
  if (editingNote) {
    return (
      <div className="modal-backdrop" onClick={() => setEditingNote(null)}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <Editnote note={editingNote} setEditNote={setEditingNote} />
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <Addnote />
      <div className="mt-5 mb-4 d-flex align-items-center gap-3">
        <h2 className="fw-bold mb-0">Your Notes</h2>
        <div className="badge rounded-pill bg-primary" style={{ backgroundColor: 'var(--primary) !important', fontSize: '1rem' }}>{notes.length}</div>
      </div>
      <div className="text-center my-5">
        {notes.length === 0 && (
          <div className="card border-0 shadow-sm p-5" style={{ borderRadius: '20px' }}>
            <i className="fa-regular fa-note-sticky fa-4x mb-3" style={{ color: 'var(--secondary)' }}></i>
            <h4 className="text-muted">Empty Notebook</h4>
            <p className="text-muted">Start adding some ideas!</p>
          </div>
        )}
      </div>
      <div className="row g-4">
        {notes.map((note) => (
          <div key={note._id || note.id} className="col-md-6 col-lg-4 animate-slide-bounce">
            <div className="card h-100 p-4 border-0 shadow-sm hover-shadow" style={{ borderRadius: '18px', background: 'var(--card-bg)' }}>
              <div className="d-flex justify-content-between align-items-start mb-2">
                <h5 className="card-title fw-bold text-truncate" style={{ color: 'var(--primary)' }}>{note.title}</h5>
                <div className="badge px-3 py-2 rounded-pill" style={{ backgroundColor: 'var(--accent)', color: 'var(--primary)', fontSize: '0.75rem' }}>
                  {note.tag || 'General'}
                </div>
              </div>
              <div className="card-text mb-4" style={{ color: 'var(--text)', opacity: 0.8, fontSize: '0.95rem' }}>
                {expandedNotes[note._id || note.id] || note.description.length <= 120
                  ? note.description
                  : `${note.description.substring(0, 120)}...`}
                {note.description.length > 120 && (
                  <button
                    className="btn btn-link btn-sm p-0 ms-2 fw-bold text-decoration-none"
                    style={{ color: 'var(--primary-light)' }}
                    onClick={() => setExpandedNotes(prev => ({ ...prev, [note._id || note.id]: !prev[note._id || note.id] }))}
                  >
                    {expandedNotes[note._id || note.id] ? 'Read Less' : 'Read More'}
                  </button>
                )}
              </div>
              <div className="mt-auto d-flex justify-content-between align-items-center">
                <small className="text-muted">
                  <i className="fa-regular fa-clock me-1"></i> Just now
                </small>
                <div className="d-flex gap-3">
                  <i className="fa-solid fa-pen-to-square text-primary cursor-pointer"
                    style={{ fontSize: '1.2rem', transition: 'transform var(--transition-speed)' }}
                    onClick={() => setEditingNote(note)}></i>
                  <i className="fa-solid fa-trash-can text-danger cursor-pointer"
                    style={{ fontSize: '1.2rem', transition: 'transform var(--transition-speed)' }}
                    onClick={async () => { await deleteNote(note._id || note.id); showAlert("Note deleted successfully", "success"); }}></i>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
