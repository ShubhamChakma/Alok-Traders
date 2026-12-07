export default function StatsCard({
  title,
  value,
  icon: Icon,
}) {
  return (
    <article className="card admin-stat">
      {Icon && <Icon size={26} />}

      <p>{title}</p>

      <h2>{value ?? 0}</h2>
    </article>
  );
}