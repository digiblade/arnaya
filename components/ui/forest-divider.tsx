type ForestDividerProps = {
  from: string;
  to: string;
  flip?: boolean;
  className?: string;
};

export function ForestDivider({ from, to, flip = false, className = "" }: ForestDividerProps) {
  const bgColor = flip ? to : from;
  const fillColor = flip ? from : to;

  return (
    <div
      className={`relative h-20 w-full overflow-hidden ${className}`.trim()}
      style={{ background: bgColor, zIndex: 1 }}
    >
      <svg
        className={`h-full w-full ${flip ? "rotate-180" : ""}`}
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,38 C210,130 420,2 720,36 C990,66 1190,116 1440,56 L1440,120 L0,120 Z"
          fill={fillColor}
        />
      </svg>
    </div>
  );
}
