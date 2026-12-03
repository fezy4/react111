const unusedVariable = 123;
import { useEffect, useState } from "react";
import Header from "./components/Header";
import StoryList from "./components/StoryList";
import StoryViewer from "./components/StoryViewer";
import AuthForm from "./components/AuthForm";
import AddStoryForm from "./components/AddStoryForm";
import { initialStories } from "./data";

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function App() {
  const [stories, setStories] = useState(() => readStorage("stories", initialStories));
  const [users, setUsers] = useState(() => readStorage("stories-users", []));
  const [user, setUser] = useState(() => readStorage("stories-current-user", null));
  const [activeIndex, setActiveIndex] = useState(null);
  const [secondsLeft, setSecondsLeft] = useState(10);

  useEffect(() => {
    localStorage.setItem("stories", JSON.stringify(stories));
  }, [stories]);

  useEffect(() => {
    localStorage.setItem("stories-users", JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (user) {
      localStorage.setItem("stories-current-user", JSON.stringify(user));
    } else {
      localStorage.removeItem("stories-current-user");
    }
  }, [user]);

  useEffect(() => {
    if (activeIndex === null) return;

    setSecondsLeft(10);
    const timer = setInterval(() => {
      setSecondsLeft((seconds) => {
        if (seconds <= 1) {
          setActiveIndex((index) => {
            if (index === null) return null;
            if (index < stories.length - 1) return index + 1;
            return null;
          });
          return 10;
        }
        return seconds - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [activeIndex, stories.length]);

  useEffect(() => {
    if (activeIndex !== null && stories[activeIndex]) {
      const viewedStory = stories[activeIndex];
      if (!viewedStory.viewed) {
        setStories((oldStories) =>
          oldStories.map((story, index) =>
            index === activeIndex ? { ...story, viewed: true } : story
          )
        );
      }
    }
  }, [activeIndex]); // отмечаем историю просмотренной при открытии

  function register(username, password) {
    if (username.length < 2) return "Имя должно содержать минимум 2 символа.";
    if (password.length < 4) return "Пароль должен содержать минимум 4 символа.";
    if (users.some((item) => item.username.toLowerCase() === username.toLowerCase())) {
      return "Такой пользователь уже существует.";
    }
    setUsers((oldUsers) => [...oldUsers, { username, password }]);
    return "Регистрация прошла успешно. Теперь войдите в аккаунт.";
  }

  function login(username, password) {
    const found = users.find(
      (item) => item.username === username && item.password === password
    );
    if (!found) return "Неверное имя пользователя или пароль.";
    setUser({ username: found.username });
    return "Вход выполнен.";
  }

  function addStory(text) {
    const colors = ["#d99ab2", "#8bb8d9", "#b5a0df", "#91bda2", "#e2b66f"];
    const newStory = {
      id: Date.now(),
      username: user.username,
      avatar: user.username.charAt(0).toUpperCase(),
      color: colors[Math.floor(Math.random() * colors.length)],
      text,
      viewed: false
    };
    setStories((oldStories) => [...oldStories, newStory]);
  }

  function openStory(index) {
    setActiveIndex(index);
  }

  function closeViewer() {
    setActiveIndex(null);
  }

  function nextStory() {
    setActiveIndex((index) =>
      index !== null && index < stories.length - 1 ? index + 1 : null
    );
  }

  function previousStory() {
    setActiveIndex((index) => (index !== null && index > 0 ? index - 1 : index));
  }

  function logout() {
    setUser(null);
  }

  return (
    <div className="app">
      <Header user={user} onLogout={logout} />

      <main className="content">
        <section className="panel">
          <h2>Доступные истории</h2>
          <p className="muted">Нажмите на кружок, чтобы посмотреть историю. Просмотр длится 10 секунд.</p>
          <StoryList stories={stories} onStoryClick={openStory} />
          <p className="legend">
            <span className="legend-new" /> Новая история
            <span className="legend-viewed" /> Просмотренная история
          </p>
        </section>

        {user ? (
          <AddStoryForm username={user.username} onAddStory={addStory} />
        ) : (
          <AuthForm onRegister={register} onLogin={login} />
        )}
      </main>

      {activeIndex !== null && stories[activeIndex] && (
        <StoryViewer
          story={stories[activeIndex]}
          secondsLeft={secondsLeft}
          onClose={closeViewer}
          onNext={nextStory}
          onPrevious={previousStory}
        />
      )}

      <footer>Учебное приложение React — Stories</footer>
    </div>
  );
}

export default App;