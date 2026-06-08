import { useState, useRef } from "react";

export default function Notes() {
  const [notes, setNotes] = useState([]);

  const inputRef = useRef();

  const addNote = () => {
    if (inputRef.current.value === "") return;

    setNotes([...notes, inputRef.current.value]);

    inputRef.current.value = "";

    inputRef.current.focus();
  };

  return (
    <div className="page">
      <h1>Study Notes</h1>

      <input ref={inputRef} placeholder="Write note" />

      <button onClick={addNote}>Add Note</button>

      {notes.map((note, index) => (
        <div className="task" key={index}>
          {note}
        </div>
      ))}
    </div>
  );
}