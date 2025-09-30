import React from 'react';


export default class ClassTimer extends React.Component {
  constructor(props) {
    super(props);
    this.state = { secondsLeft: props.startSeconds || 0, running: true };
    this.tick = this.tick.bind(this);
  }

  componentDidMount() {
    
    this.interval = setInterval(this.tick, 1000);
  }

  componentDidUpdate(prevProps, prevState) {
  
    if (prevState.secondsLeft !== this.state.secondsLeft) {
      
      console.log('Timer updated:', this.state.secondsLeft);
    }
  }

  componentWillUnmount() {
    
    clearInterval(this.interval);
  }

  tick() {
    this.setState(prev => {
      if (!prev.running) return prev;
      if (prev.secondsLeft <= 0) return { ...prev, running: false };
      return { secondsLeft: prev.secondsLeft - 1 };
    });
  }

  reset = () => {
    this.setState({ secondsLeft: this.props.startSeconds || 0, running: true });
  };

  render() {
    return (
      <div className="timer-card">
        <h3>Class Timer</h3>
        <p>Seconds left: <strong>{this.state.secondsLeft}</strong></p>
        <div className="timer-controls">
          <button onClick={() => this.setState({ running: true })}>Start</button>
          <button onClick={() => this.setState({ running: false })}>Pause</button>
          <button onClick={this.reset}>Reset</button>
        </div>
      </div>
    );
  }
}