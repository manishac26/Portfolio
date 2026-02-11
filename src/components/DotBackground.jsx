export default function DotBackground() {
  return (
    <div
      className="absolute inset-0 z-0"
      style={{
        backgroundImage:
          "radial-gradient(rgba(0,0,0,0.15) 1px, transparent 1px)",
        backgroundSize: "6px 6px",
      }}
    />
  );
}
