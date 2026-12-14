// Stacked rules: numbered steps under a double rule (the brand's signature detail).
export default function Steps({ steps }) {
  const cols = Math.min(Math.max(steps.length, 2), 5);
  return (
    <ol className={`rules c${cols}`}>
      {steps.map((s, i) => (
        <li key={s.name}>
          <span className="num">{String(i + 1).padStart(2, '0')}</span>
          <span className="name">{s.name}</span>
          <span className="text">{s.text}</span>
        </li>
      ))}
    </ol>
  );
}
