import PropTypes from "prop-types";

function StoryCircle({ story, onClick }) {
  return (
    <button className="story-item" onClick={onClick}>
      <span className={`avatar-ring ${story.viewed ? "viewed" : ""}`}>
        <span className="avatar" style={{ backgroundColor: story.color }}>
          {story.avatar}
        </span>
      </span>
      <span className="story-name">{story.username}</span>
    </button>
  );
}

StoryCircle.propTypes = {
  story: PropTypes.shape({
    username: PropTypes.string.isRequired,
    avatar: PropTypes.string.isRequired,
    color: PropTypes.string.isRequired,
    viewed: PropTypes.bool.isRequired
  }).isRequired,
  onClick: PropTypes.func.isRequired
};

export default StoryCircle;