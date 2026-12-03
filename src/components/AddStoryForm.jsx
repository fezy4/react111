import { useState } from "react";
import PropTypes from "prop-types";

function AddStoryForm({ username, onAddStory }) {
  const [text, setText] = useState("");

  function submit(event) {
    event.preventDefault();
    if (!text.trim()) return;
    onAddStory(text.trim());
    setText("");
  }

  return (
    <section className="panel">
      <h2>Добавить историю</h2>
      <p className="muted">Вы вошли как <strong>{username}</strong>.</p>
      <form onSubmit={submit}>
        <textarea
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Напишите текст своей истории..."
          maxLength={140}
          required
        />
        <button className="primary-button" type="submit">Опубликовать</button>
      </form>
    </section>
  );
}

AddStoryForm.propTypes = {
  username: PropTypes.string.isRequired,
  onAddStory: PropTypes.func.isRequired
};

export default AddStoryForm;