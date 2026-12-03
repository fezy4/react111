import PropTypes from "prop-types";

function Header({ user, onLogout }) {
  return (
    <header className="header">
      <div>
        <h1>Stories</h1>
        <p>Истории пользователей</p>
      </div>
      {user && (
        <div className="header-user">
          <span>{user.username}</span>
          <button onClick={onLogout}>Выйти</button>
        </div>
      )}
    </header>
  );
}

Header.propTypes = {
  user: PropTypes.shape({
    username: PropTypes.string.isRequired
  }),
  onLogout: PropTypes.func.isRequired
};

export default Header;