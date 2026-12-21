export default function Logo({ size = 44 }) {
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} aria-hidden="true">
      <path d="M60 5 L109 33 L109 87 L60 115 L11 87 L11 33 Z" fill="none" stroke="#C8A15A" strokeWidth="3" />
      <path d="M60 14 L101 37.5 L101 82.5 L60 106 L19 82.5 L19 37.5 Z" fill="rgba(200,161,90,.06)" stroke="rgba(200,161,90,.28)" strokeWidth="1" />
      <path d="M33 79 L33 42 L60 65 L87 42 L87 79" fill="none" stroke="#C8A15A" strokeWidth="9.5" />
    </svg>
  )
}
