import { useState } from "react";
import "./App.css";

function App() {
  const [avatars, setAvatars] = useState([]);
  const [showInput, setShowInput] = useState(false);
  const [name, setName] = useState("");

  const handleSave = () => {
    if (name.trim() === "") return;
    const firstLetter = name.trim()[0].toUpperCase();
    setAvatars([...avatars, firstLetter]);
    setName("");
    setShowInput(false);
  };

  return (
    <div className="main-container">
      <h1 className="main-heading">Use Avatar Generator</h1>
      
      <div className="avatar-div">
        <div className="avatars">
          {avatars.map((letter, index) => (
            <div key={index} className="avatar">
              {letter}
            </div>
          ))}
        </div>

        {showInput ? (
          <div className="input-box">
            <input
              type="text"
              placeholder="Enter name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <button onClick={handleSave}>Save</button>
          </div>
        ) : (
          <button onClick={() => setShowInput(true)}>Add Avatar</button>
        )}
      </div>
    </div>
  );
}

export default App;
