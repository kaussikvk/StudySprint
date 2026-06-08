export default function Home() {
  return (
    <div className="page">
      <h1 className="title">
        Today's Productivity
      </h1>

      <p className="subtitle">
        Stay focused. Stay consistent.
      </p>

      <div className="dashboard">

        <div className="card">
          <h3>📚 Study Hours</h3>
          <h1>4.5 hrs</h1>
        </div>

        <div className="card">
          <h3>🔥 Current Streak</h3>
          <h1>5 Days</h1>
        </div>

        <div className="card">
          <h3>✅ Tasks Completed</h3>
          <h1>8</h1>
        </div>

      </div>

      <div className="card progress-card">
        <h2>Subject Progress</h2>

        <p>React</p>
        <div className="progress">
          <div className="fill react"></div>
        </div>

        <p>Java</p>
        <div className="progress">
          <div className="fill java"></div>
        </div>

        <p>DSA</p>
        <div className="progress">
          <div className="fill dsa"></div>
        </div>
      </div>
    </div>
  );
}