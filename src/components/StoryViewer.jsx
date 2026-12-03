import React from "react";
import PropTypes from "prop-types";

class StoryViewer extends React.Component {
  render() {
    const { story, onClose, onNext, onPrevious, secondsLeft } = this.props;

    if (!story) return null;

    return (
      <div className="viewer-backdrop" onClick={onClose}>
        <div
          className="viewer"
          style={{ background: `linear-gradient(145deg, ${story.color}, #252b45)` }}
          onClick={(event) => event.stopPropagation()}
        >
          <div className="viewer-top">
            <div className="viewer-user">
              <span className="mini-avatar">{story.avatar}</span>
              <strong>{story.username}</strong>
            </div>
            <span className="timer">{secondsLeft} сек.</span>
            <button className="close-button" onClick={onClose}>×</button>
          </div>

          <button className="viewer-side left" onClick={onPrevious}>‹</button>
          <div className="story-text">{story.text}</div>
          <button className="viewer-side right" onClick={onNext}>›</button>

          <div className="progress-track">
            <div
              className="progress-value"
              style={{ width: `${(secondsLeft / 10) * 100}%` }}
            />
          </div>
        </div>
      </div>
    );
  }
}

StoryViewer.propTypes = {
  story: PropTypes.shape({
    username: PropTypes.string.isRequired,
    avatar: PropTypes.string.isRequired,
    color: PropTypes.string.isRequired,
    text: PropTypes.string.isRequired
  }),
  onClose: PropTypes.func.isRequired,
  onNext: PropTypes.func.isRequired,
  onPrevious: PropTypes.func.isRequired,
  secondsLeft: PropTypes.number.isRequired
};

export default StoryViewer;