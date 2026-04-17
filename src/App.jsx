import { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [text, setText] = useState("");
  const [notes, setNotes] = useState([]);

  
  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem("myarr"));
    if (savedNotes) {
      setNotes(savedNotes);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("myarr", JSON.stringify(notes));
  }, [notes]);

  function addNote() {
    if (text.trim() === "") return;
    setNotes([...notes, text]);
    setText("");
  }

  function deleteNote(index) {
    const updatedNotes = notes.filter((_, i) => i !== index);
    setNotes(updatedNotes);
  }

  return (
    <div className="container mt-4">
      <div className="bg-primary text-white p-3 fs-3 fw-bold">
        To Do List
      </div>

      <div className="bg-warning p-3">
        <input
          type="text"
          className="form-control mb-2"
          placeholder="Enter Your Message Here"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button className="btn btn-primary" onClick={addNote}>
          Add Note
        </button>

        {notes.map((note, index) => (
          <div
            key={index}
            className="d-flex justify-content-between align-items-center bg-success text-white p-2 mt-3 rounded"
          >
            <span>{note}</span>
            <button
              className="btn btn-danger btn-sm"
              onClick={() => deleteNote(index)}
            >
              X
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
