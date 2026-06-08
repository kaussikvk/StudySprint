import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

export default function Timer() {
  const { id } = useParams();

  const [time, setTime] = useState(Number(id));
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

  return (
    <div className="card">
      <h2>{id} Second Timer</h2>

      <h1>{time}</h1>

      <button onClick={() => setRunning(true)}>
        Start
      </button>

      <button onClick={() => setRunning(false)}>
        Pause
      </button>

      <button onClick={() => setTime(Number(id))}>
        Reset
      </button>
    </div>
  );
}