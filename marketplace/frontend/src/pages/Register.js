import { useState } from "react";

function Register({ onRegister }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const response = await fetch("http://127.0.0.1:8000/api/register/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username,
        email,
        password,
        password2,
      }),
    });

    if (!response.ok) {
      const err = await response.json();
      setError(JSON.stringify(err));
      return;
    }

    // ✅ сразу логинимся
    const loginResponse = await fetch("http://127.0.0.1:8000/api/token/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username,
        password,
      }),
    });

    const tokens = await loginResponse.json();
    localStorage.setItem("access", tokens.access);
    localStorage.setItem("refresh", tokens.refresh);

    onRegister();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Регистрация</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <input
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
      />

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Пароль"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Повторите пароль"
        value={password2}
        onChange={(e) => setPassword2(e.target.value)}
        required
      />

      <button type="submit">Зарегистрироваться</button>
    </form>
  );
}

export default Register;
