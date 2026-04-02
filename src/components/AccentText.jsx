function AccentText({ children, color = "yellow" }) {
  const strokeColors = {
    yellow: "#facc15",
    green: "#86efac",
    pink: "#f9a8d4",
  }

  return (
    <span className="relative inline-block">
      {/* text */}
      <span className="relative z-10">{children}</span>

      {/* underline scribble */}
      <svg
        className="pointer-events-none absolute left-0 w-full"
        style={{
          bottom: "-6px",
          height: "12px",
        }}
        viewBox="0 0 100 12"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M2 4C18 5 34 3 50 4C66 5 82 3 98 4"
          stroke={strokeColors[color]}
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          d="M2 8C18 9 34 7 50 8C66 9 82 7 98 8"
          stroke={strokeColors[color]}
          strokeWidth="1.1"
          strokeLinecap="round"
          opacity="0.9"
        />
      </svg>
    </span>
  )
}

export default AccentText