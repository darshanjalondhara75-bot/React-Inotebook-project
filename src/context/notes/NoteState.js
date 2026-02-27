import { useState, useCallback, useContext } from "react";
import noteContext from "./noteContext";
import alertContext from "../alert/alertContext";


const NoteState = (props) => {
  const { showAlert } = useContext(alertContext);

  const [notes, setNotes] = useState([])

  // Get all notes from localStorage
  const getNotes = useCallback(async () => {
    try {
      const savedNotes = localStorage.getItem('notes');
      if (savedNotes) {
        setNotes(JSON.parse(savedNotes));
      } else {
        setNotes([]);
      }
    } catch (error) {
      console.log('❌ Failed to load notes:', error);
      showAlert(`Error loading notes from local storage.`, "danger");
    }
  }, [showAlert]);

  // Add a note to localStorage
  const addNote = useCallback(async (title, description, tag = "General") => {
    if (!title.trim() || title.trim().length <= 5 || !description.trim() || description.trim().length <= 5) {
      alert("Title and description must be more than 5 characters");
      return;
    }

    const newNote = {
      _id: Date.now().toString(),
      user: "localuser123",
      title,
      description,
      tag,
      date: new Date().toISOString()
    };

    setNotes((prevNotes) => {
      const newNotesArray = [...prevNotes, newNote];
      localStorage.setItem('notes', JSON.stringify(newNotesArray));
      return newNotesArray;
    });
  }, []);

  // Delete a note from localStorage
  const deleteNote = useCallback(async (id) => {
    setNotes((prevNotes) => {
      const newNotesArray = prevNotes.filter((note) => note._id !== id);
      localStorage.setItem('notes', JSON.stringify(newNotesArray));
      return newNotesArray;
    });
  }, []);

  // Edit a note in localStorage
  const editNote = useCallback(async (id, title, description, tag) => {
    setNotes((prevNotes) => {
      let newNotes = JSON.parse(JSON.stringify(prevNotes));
      for (let i = 0; i < newNotes.length; i++) {
        const element = newNotes[i];
        if (element._id === id) {
          element.title = title;
          element.description = description;
          element.tag = tag;
          break;
        }
      }
      localStorage.setItem('notes', JSON.stringify(newNotes));
      return newNotes;
    });
  }, []);

  return (
    <noteContext.Provider value={{ notes, addNote, deleteNote, editNote, getNotes }}>
      {props.children}
    </noteContext.Provider>
  );
};

export default NoteState;
