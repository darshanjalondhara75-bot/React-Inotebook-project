import React, { useContext, useState, } from 'react'
import noteContext from '../context/notes/noteContext.js'
import alertContext from '../context/alert/alertContext'

export const Addnote = () => {
  const context = useContext(noteContext);
  const { addNote } = context;
  const { showAlert } = useContext(alertContext);
  const [note, setNote] = useState({ title: "", description: "", tag: "" });
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    if (loading) return;

    // Custom Validation
    if (note.title.trim().length < 5 || note.description.trim().length < 5) {
      showAlert("Title and description must be more than 5 characters", "warning");
      return;
    }

    setLoading(true);
    try {
      await addNote(note.title, note.description, note.tag);
      // showAlert("Note added successfully", "success"); // Removed as per user request
      setNote({ title: "", description: "", tag: "" });
    } catch (error) {
      console.log("Failed to add note:", error.message || error);
      showAlert("Failed to add note. Please try again.", "danger");
    } finally {
      setLoading(false);
    }
  }
  const onChange = (e) => {
    setNote({ ...note, [e.target.name]: e.target.value });
  }
  return (
    <div className="card border-0 shadow-lg p-4 mb-5" style={{ borderRadius: '25px', background: 'var(--card-bg)' }}>
      <div className="mb-4">
        <h2 className="fw-bold" style={{ color: 'var(--primary)' }}>Create a New Note</h2>
        <p className="text-muted">Capture your thoughts and stay organized</p>
      </div>
      <div className="row g-4">
        <div className="col-md-8">
          <div className="form-floating mb-3">
            <input type="text" className="form-control border-0" id="title" name="title" placeholder="Title" value={note.title} onChange={onChange} style={{ borderRadius: '12px' }} />
            <label htmlFor="title">Note Title</label>
          </div>
          <div className="form-floating mb-3">
            <textarea className="form-control border-0" id="desc" name="description" placeholder="Description" rows="4" value={note.description} onChange={onChange} style={{ height: '120px', borderRadius: '12px' }}></textarea>
            <label htmlFor="desc">What's on your mind?</label>
          </div>
        </div>
        <div className="col-md-4 d-flex flex-column">
          <div className="form-floating mb-4">
            <input type="text" className="form-control border-0" id="tag" name="tag" placeholder="Tag" value={note.tag} onChange={onChange} style={{ borderRadius: '12px' }} />
            <label htmlFor="tag">Category / Tag (Optional)</label>
          </div>
          <button
            type="button"
            className="btn btn-primary btn-lg mt-auto py-3"
            onClick={handleClick}
            disabled={loading}
            style={{ borderRadius: '15px' }}
          >
            {loading ? (
              <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
            ) : <i className="fa-solid fa-plus me-2"></i>}
            {loading ? 'Saving...' : 'Add Note'}
          </button>
        </div>
      </div>
    </div>
  )
}
