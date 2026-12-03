import { useState } from "react";
import PropTypes from "prop-types";

function AuthForm({ onRegister, onLogin }) {
  const [mode, setMode] = useState("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  function submit(event) {
    event.preventDefault();
    setMessage("");

    if (mode === "register") {
      const result = onRegister(username.trim(), password);
      setMessage(result);
      if (result === "Регистрация прошла успешно. Теперь войдите в аккаунт.") {
        setMode("login");
        setPassword("");
      }
    } else {
      setMessage(onLogin(username.trim(), password));
    }
  }

  return (
    <section className="panel auth-panel">
      <h2>{mode === "login" ? "Вход" : "Регистрация"}</h2>
      <p className="muted">Чтобы добавить свою историю, зарегистрируйтесь и войдите в аккаунт.</p>
      <form onSubmit={submit}>
        <input
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          placeholder="Имя пользователя"
          required
        />
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Пароль (не менее 4 символов)"
          required
          minLength={4}
        />
        <button className="primary-button" type="submit">
          {mode === "login" ? "Войти" : "Зарегистрироваться"}
        </button>
      </form>
      {message && <p className="form-message">{message}</p>}
      <button
        className="text-button"
        onClick={() => {
          setMode(mode === "login" ? "register" : "login");
          setMessage("");
        }}
      >
        {mode === "login" ? "Нет аккаунта? Регистрация" : "Уже есть аккаунт? Войти"}
      </button>
    </section>
  );
}

AuthForm.propTypes = {
  onRegister: PropTypes.func.isRequired,
  onLogin: PropTypes.func.isRequired
};

export default AuthForm;