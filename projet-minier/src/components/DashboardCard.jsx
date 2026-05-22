export default function DashboardCard({ label, value, meta, variant = "primary", icon }) {
  return (
    <div className={`stat-card ${variant}`}>
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
      {meta && <div className="stat-meta">{meta}</div>}
      {icon && <div className="stat-icon">{icon}</div>}
    </div>
  );
}
