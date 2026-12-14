// The site mark: an orange path from a filled dot to an open circle, over a slate line.
export default function Mark({ light = false }) {
  return (
    <svg className="mark" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 18.5 V9 H15" fill="none" stroke="#E8703A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="5" cy="18.5" r="2.6" fill="#E8703A" />
      <circle cx="18" cy="9" r="3" fill="none" stroke="#E8703A" strokeWidth="2.2" />
      <path d="M3 22.5 H21" stroke={light ? '#7C97B4' : '#3A5D80'} strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
