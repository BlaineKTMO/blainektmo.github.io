// Large-number stat cards with a one-line caption.
export default function Figures({ figures }) {
  return (
    <ul className={`figs n${Math.min(figures.length, 4)}`}>
      {figures.map((f, i) => (
        <li key={i}>
          <span className="fig-v">
            {f.value}
            {f.unit ? <small> {f.unit}</small> : null}
          </span>
          <span className="fig-c">{f.caption}</span>
        </li>
      ))}
    </ul>
  );
}
