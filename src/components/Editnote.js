import React, { useContext, useState } from 'react'
import noteContext from '../context/notes/noteContext.js'
import alertContext from '../context/alert/alertContext'

export const Editnote = ({ note, setEditNote }) => {
  const context = useContext(noteContext);
  const { editNote } = context;
  const { showAlert } = useContext(alertContext);
  const [editedNote, setEditedNote] = useState({ title: note.title, description: note.description, tag: note.tag });

  const handleClick = async (e) => {
    e.preventDefault();

    // Custom Validation
    if (editedNote.title.trim().length < 5 || editedNote.description.trim().length < 5) {
      showAlert("Title and description must be more than 5 characters", "warning");
      return;
    }

    await editNote(note._id, editedNote.title, editedNote.description, editedNote.tag);
    // showAlert("Note updated successfully", "success"); // Removed as per user request
    setEditNote(null);
  }

  const onChange = (e) => {
    setEditedNote({ ...editedNote, [e.target.name]: e.target.value });
  }

  return (
    <div className="p-2">
      <div className="mb-4">
        <h2 className="fw-bold" style={{ color: 'var(--primary)' }}>Edit Note</h2>
        <p className="text-muted">Refine your ideas</p>
      </div>
      <form>
        <div className="form-floating mb-3">
          <input type="text" className="form-control border-0" id="title" name="title" placeholder="Title" value={editedNote.title} onChange={onChange} style={{ borderRadius: '12px' }} />
          <label htmlFor="title">Title</label>
        </div>
        <div className="form-floating mb-3">
          <textarea className="form-control border-0" id="description" name="description" placeholder="Description" rows="4" value={editedNote.description} onChange={onChange} style={{ height: '150px', borderRadius: '12px' }}></textarea>
          <label htmlFor="description">Description</label>
        </div>
        <div className="form-floating mb-4">
          <input type="text" className="form-control border-0" id="tag" name="tag" placeholder="Tag" value={editedNote.tag} onChange={onChange} style={{ borderRadius: '12px' }} />
          <label htmlFor="tag">Tag</label>
        </div>
        <div className="d-flex gap-2">
          <button type="submit" className="btn btn-primary flex-grow-1 py-3" onClick={handleClick} style={{ borderRadius: '12px' }}>Save Changes</button>
          <button type="button" className="btn btn-light px-4" onClick={() => setEditNote(null)} style={{ borderRadius: '12px' }}>Cancel</button>
        </div>
      </form>
    </div>
  )
}