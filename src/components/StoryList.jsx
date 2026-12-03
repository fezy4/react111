import PropTypes from "prop-types";
import StoryCircle from "./StoryCircle";

function StoryList({ stories, onStoryClick }) {
  return (
    <div className="stories-list">
      {stories.map((story, index) => (
        <StoryCircle
          key={story.id}
          story={story}
          onClick={() => onStoryClick(index)}
        />
      ))}
    </div>
  );
}

StoryList.propTypes = {
  stories: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.number.isRequired,
    username: PropTypes.string.isRequired,
    avatar: PropTypes.string.isRequired,
    color: PropTypes.string.isRequired,
    viewed: PropTypes.bool.isRequired
  })).isRequired,
  onStoryClick: PropTypes.func.isRequired
};

export default StoryList;