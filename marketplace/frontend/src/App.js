import { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Ads from "./pages/Ads";

function App() {
  const [isAuth, setIsAuth] = useState(
    Boolean(localStorage.getItem("access"))
  );

  const [showRegister, setShowRegister] = useState(false);

  const handleAuthSuccess = () => {
    setIsAuth(true);
  };

  const logout = () => {
    localStorage.clear();
    setIsAuth(false);
  };

  return (
    <div>
      <h1>Marketplace</h1>

      {isAuth ? (
        <>
          <button onClick={logout}>Выйти</button>
          <Ads />
        </>
      ) : (
        <>
          {showRegister ? (
            <>
              <Register onRegister={handleAuthSuccess} />
              <p>
                Уже есть аккаунт?{" "}
                <button onClick={() => setShowRegister(false)}>
                  Войти
                </button>
              </p>
            </>
          ) : (
            <>
              <Login onLogin={handleAuthSuccess} />
              <p>
                Нет аккаунта?{" "}
                <button onClick={() => setShowRegister(true)}>
                  Регистрация
                </button>
              </p>
            </>
          )}
        </>
      )}
    </div>
  );
}

export default App;
