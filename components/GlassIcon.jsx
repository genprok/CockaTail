export default function GlassIcon({ glass }) {
  // Three simple silhouettes cover almost every glass in the book; anything
  // else falls back to the rocks-glass shape.
  const shape = /coupe|martini/i.test(glass)
    ? "coupe"
    : /highball|collins|copper/i.test(glass)
      ? "tall"
      : "rocks";

  return (
    <svg viewBox="0 0 64 64" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="2">
      {shape === "coupe" && (
        <>
          <path d="M16 12h32l-14 20v18h-4V32L16 12z" strokeLinejoin="round" />
          <path d="M24 50h16" strokeLinecap="round" />
        </>
      )}
      {shape === "tall" && (
        <>
          <path d="M22 10h20l-2 44H24l-2-44z" strokeLinejoin="round" />
          <path d="M22 22h20" />
        </>
      )}
      {shape === "rocks" && (
        <>
          <path d="M16 20h32l-3 30a3 3 0 0 1-3 3H22a3 3 0 0 1-3-3l-3-30z" strokeLinejoin="round" />
          <path d="M16 20h32" />
        </>
      )}
    </svg>
  );
}
