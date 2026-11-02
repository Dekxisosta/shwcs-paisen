type Props = { index: number; title: string; level: "GOLD" | "SILVER"; big?: boolean };

export default function Medal({ index: i, title, level, big }: Props) {
  return (
    <svg
      className={`mdl${big ? " big" : ""}`}
      viewBox="0 0 200 200"
      role="img"
      aria-label={`Paw Awards 2026 ${level.toLowerCase()}: ${title}`}
    >
      <defs>
        <path id={`mb${i}`} d="M14 100a86 86 0 0 0 172 0" />
      </defs>
      <circle cx="100" cy="100" r="97" fill="#FFFFFF" stroke="#6B4E7A" strokeWidth="2" />
      <circle cx="100" cy="100" r="91" fill="none" stroke="#B7A5C4" strokeWidth="1.5" />
      <path id={`mtt${i}`} d="M28 100a72 72 0 0 1 144 0" fill="none" />
      <text fontSize="10.5">
        <textPath href={`#mtt${i}`} startOffset="50%" textAnchor="middle">
          PAW AWARDS 2026
        </textPath>
      </text>
      <text fontSize="9.5">
        <textPath href={`#mb${i}`} startOffset="50%" textAnchor="middle">
          {title.toUpperCase()}
        </textPath>
      </text>
      <circle cx="20" cy="100" r="2.6" fill="#6B4E7A" />
      <circle cx="180" cy="100" r="2.6" fill="#6B4E7A" />
      <circle cx="100" cy="100" r="62" fill="#6B4E7A" />
      <circle cx="100" cy="100" r="57" fill="none" stroke="#FFFFFF" strokeWidth="1.5" />
      <path d="M72 110V86l28-20 28 20v24z" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinejoin="round" />
      <use href="#paw" x="87" y="86" width="26" height="26" fill="#FFFFFF" />
      <text x="100" y="131" fontSize="12" textAnchor="middle" style={{ fill: "#FFFFFF", letterSpacing: ".12em" }}>
        {level}
      </text>
    </svg>
  );
}
