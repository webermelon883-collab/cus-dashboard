type MetricCardProps = {
  title: string;
  value: string;
  delta: string;
  description: string;
};

export default function MetricCard({ title, value, delta, description }: MetricCardProps) {
  return (
    <div className="panel metric-card">
      <p className="metric-label">{title}</p>
      <div className="metric-value-row">
        <h3>{value}</h3>
        <span className="metric-delta">{delta}</span>
      </div>
      <p className="metric-description">{description}</p>
    </div>
  );
}
