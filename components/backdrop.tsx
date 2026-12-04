/** Fixed ambient background: vivid drifting colour orbs (so the glass has something to blur) + grain. Pure CSS. */
export default function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="blob h-[50vw] w-[50vw] -left-[12vw] -top-[14vw]"
        style={{ background: "var(--blob-1)", animation: "drift-a 22s ease-in-out infinite" }}
      />
      <div
        className="blob h-[42vw] w-[42vw] -right-[10vw] top-[18vh]"
        style={{ background: "var(--blob-2)", animation: "drift-b 26s ease-in-out infinite" }}
      />
      <div
        className="blob h-[36vw] w-[36vw] left-[26vw] top-[62vh]"
        style={{ background: "var(--blob-3)", animation: "drift-c 30s ease-in-out infinite" }}
      />
      <div
        className="blob h-[30vw] w-[30vw] -left-[8vw] bottom-[-10vw]"
        style={{ background: "var(--blob-2)", animation: "drift-a 34s ease-in-out infinite reverse" }}
      />
      <svg className="absolute inset-0 h-full w-full opacity-[0.05] mix-blend-overlay">
        <filter id="noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise)" />
      </svg>
    </div>
  );
}
