import { Component } from "react";

// The one class component. Tap it to flip between "enrolled" year and "standing" year.
class StatusBadge extends Component {
  state = { showStanding: false };

  toggle = () => this.setState((prev) => ({ showStanding: !prev.showStanding }));

  render() {
    const { showStanding } = this.state;
    const { school } = this.props;

    return (
      <button
        type="button"
        className="status-badge"
        onClick={this.toggle}
        aria-pressed={showStanding}
        title="Tap to flip"
      >
        <span className="status-badge__dot" aria-hidden="true" />
        {showStanding ? "3rd year · by standing" : "4th year · enrolled"} · {school}
      </button>
    );
  }
}

export default StatusBadge;
