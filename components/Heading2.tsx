/** <h2> followed by the wavy squiggle underline */
export default function Heading2({ children }: { children: React.ReactNode }) {
  return (
    <>
      <h2>{children}</h2>
      <svg className="sq" viewBox="0 0 110 12" aria-hidden="true">
        <path d="M3 6q8-8 16 0t16 0t16 0t16 0t16 0t16 0" />
      </svg>
    </>
  );
}
