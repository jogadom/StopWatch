import React, { useState, useEffect } from "react";
import "./Stopwatch.css";

function Stopwatch() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    let timer;

    if (isRunning && !isPaused) {
      timer = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    }

    // Cleanup function to clear the interval when stopped/paused/unmounted
    return () => clearInterval(timer);
  }, [isRunning, isPaused]);

  // Start: resets and starts from 0
  const handleStart = () => {
    setTime(0);
    setIsRunning(true);
    setIsPaused(false);
  };

  // Stop: stops and resets to 0
  const handleStop = () => {
    setIsRunning(false);
    setTime(0);
  };

  // Pause: pauses the timer
  const handlePause = () => {
    setIsPaused(true);
  };

  // Resume: continues counting from where paused
  const handleResume = () => {
    setIsPaused(false);
  };

  return (
    <div className="stopwatch-container">
      <h2>Elapsed Time: {time}s</h2>
      <div className="buttons">
        <button onClick={handleStart}>Start</button>
        <button onClick={handlePause} disabled={!isRunning || isPaused}>
          Pause
        </button>
        <button onClick={handleResume} disabled={!isPaused}>
          Resume
        </button>
        <button onClick={handleStop}>Stop</button>
      </div>
    </div>
  );
}

export default Stopwatch;
