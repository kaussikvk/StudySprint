import { useState, useEffect } from "react";

export default function Pomodoro() {
  const [time, setTime] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let timer;

    if (running && time > 0) {
      timer = setInterval(() => {
        setTime((prev) => prev - 1);
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [running, time]);

  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  return (
    <div className="card">
      <h2>Pomodoro Timer</h2>

      <h1>
        {minutes}:{seconds < 10 ? `0${seconds}` : seconds}
      </h1>

      <button onClick={() => setRunning(true)}>
        Start
      </button>

      <button onClick={() => setRunning(false)}>
        Pause
      </button>

      <button onClick={() => setTime(25 * 60)}>
        Reset
      </button>
    </div>
  );
}