import { Link, Outlet } from "react-router-dom";

export default function Tools() {

  return (
    <div className="page">

      <h1 className="title">
        Productivity Tools
      </h1>

      <p className="subtitle">
        Tools to improve your focus and workflow
      </p>

      <div className="tools-grid">

        <Link to="pomodoro" className="tool-card">
          <h2>🍅 Pomodoro</h2>
          <p>25 minute focus session</p>
        </Link>

        <Link to="timer/30" className="tool-card">
          <h2>⏳ Timer</h2>
          <p>Custom countdown timer</p>
        </Link>

        <Link
          to="calculator"
          className="tool-card"
        >
          <h2>🧮 Calculator</h2>
          <p>Quick calculations</p>
        </Link>

      </div>

      <Outlet />

    </div>
  );
}
