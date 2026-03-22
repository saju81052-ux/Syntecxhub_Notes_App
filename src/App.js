import React, { useState } from "react";
import "./App.css";

function App() {
  const [notes, setNotes] = useState([]);
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");
  const [image, setImage] = useState(null);

  const addNote = () => {
    if (input.trim() === "") return;

    const newNote = {
      text: input,
      img: image,
    };

    setNotes([...notes, newNote]);
    setInput("");
    setImage(null);
  };

  const deleteNote = (index) => {
    const newNotes = notes.filter((_, i) => i !== index);
    setNotes(newNotes);
  };

  // 🔍 Search filter
  const filteredNotes = notes.filter((note) =>
    note.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <h1>🚀 Smart Notes</h1>

      {/* 🔍 Search Bar */}
      <input
        className="search"
        type="text"
        placeholder="Search notes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="input-box">
        <input
          type="text"
          placeholder="Write your note..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        {/* 📸 Image Upload */}
        <input
          type="file"
          onChange={(e) => setImage(URL.createObjectURL(e.target.files[0]))}
        />

        <button onClick={addNote}>➕</button>
      </div>

      <div className="notes">
        {filteredNotes.map((note, index) => (
          <div className="card" key={index}>
            <div>
              <p>{note.text}</p>

              {/* Show image if exists */}
              {note.img && (
                <img src={note.img} alt="note" className="note-img" />
              )}
            </div>

            <button onClick={() => deleteNote(index)}>❌</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;