import React, { useState } from "react";

const users = [
  { id: 1, name: "ABC", email: "abc@gmail.com", password: "12" },
  { id: 2, name: "DEF", email: "def@gmail.com", password: "1234" },
  { id: 3, name: "GHI", email: "ghi@gmail.com", password: "123456" },
];

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userError, setUserError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setUserError("");
    setPasswordError("");

    setTimeout(() => {
      const user = users.find((u) => u.email === email);

      if (!user) {
        setUserError("User not found");
        return;
      }

      if (user.password !== password) {
        setPasswordError("Password Incorrect");
        return;
      }

      console.log(user);
    }, 3000);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        id="input-email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <p id="user-error">{userError}</p>

      <input
        id="input-password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <p id="password-error">{passwordError}</p>

      <button id="submit-form-btn" type="submit">
        Login
      </button>
    </form>
  );
}

export default App;
