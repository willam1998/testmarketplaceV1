import { useState } from "react";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("http://127.0.0.1:8000/api/token/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    if (!response.ok) {
      alert("Ошибка входа");
      return;
    }

    const data = await response.json();

    // ✅ сохраняем токены
    localStorage.setItem("access", data.access);
    localStorage.setItem("refresh", data.refresh);

    onLogin(); // сообщаем App.js
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Вход</h2>

      <input
        placeholder="Логин"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Пароль"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <button type="submit">Войти</button>
    </form>
  );
}

export default Login;

