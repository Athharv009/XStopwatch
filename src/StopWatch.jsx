import { useState, useEffect } from "react";

export default function StopWatch() {
  const [time, setTime] = useState(0); 
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval = null;

    if (isActive) {
      interval = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [isActive]);

  const handleStart = () => setIsActive(true);
  const handleStop = () => setIsActive(false);

  const handleReset = () => {
    setIsActive(false);
    setTime(0);
  };

  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  return (
    <div>
      <h1>Stopwatch</h1>
      <p>
        Time: {minutes}:{seconds < 10 ? `0${seconds}` : seconds}
      </p>

      {isActive ? (
        <button onClick={handleStop}>Stop</button>
      ) : (
        <button onClick={handleStart}>Start</button>
      )}

      <button onClick={handleReset}>Reset</button>
    </div>
  );
}
