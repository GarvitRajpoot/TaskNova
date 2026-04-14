import './StatsBar.css';

export default function StatsBar({ tasks = [] }) {
  const total = tasks.length;
  const completed = tasks.filter(t => t.status === "Completed").length;
  const highPriority = tasks.filter(t => t.priority === "High" && t.status !== "Completed").length;
  const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="stats-bar">
      <div className="stat-card">
        <span className="stat-label">Total Tasks</span>
        <span className="stat-value">{total}</span>
      </div>
      <div className="stat-card">
        <span className="stat-label">High Priority</span>
        <span className="stat-value urgent">{highPriority}</span>
      </div>
      <div className="stat-card">
        <span className="stat-label">Progress</span>
        <div className="progress-container">
          <span className="stat-value">{progress}%</span>
          <div className="progress-bar-bg">
            <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}