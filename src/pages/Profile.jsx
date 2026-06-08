import { useState } from "react";

export default function Profile() {
  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    if (name === "" || email === "") {
      setMessage("Please fill all fields");
    } else {
      setMessage("Profile Saved");
    }
  };

  return (
    <div className="page">
      <h1>Profile</h1>

      <input
        type="text"
        placeholder="Enter name"
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="email"
        placeholder="Enter email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <button onClick={handleSubmit}>Save</button>

      <p>{message}</p>
    </div>
  );
}