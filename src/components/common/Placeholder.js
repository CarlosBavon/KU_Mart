export default function Placeholder({ title, part }) {
  return (
    <div className="card center">
      <h1>{title}</h1>
      <p className="muted">Coming in {part}.</p>
    </div>
  );
}
