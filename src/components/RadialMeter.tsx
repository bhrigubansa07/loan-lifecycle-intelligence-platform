export function RadialMeter({
    label,
    value,
    color,
    delay = 0,
  }: {
    label: string;
    value: number;
    color: string;
    delay?: number;
  }) {
    const radius = 32;
    const circumference = 2 * Math.PI * radius;
  
    const offset =
      circumference - (value / 100) * circumference;
  
    return (
      <div className="flex flex-col items-center">
        <svg width="88" height="88">
          <circle
            cx="44"
            cy="44"
            r={radius}
            stroke="#e5e7eb"
            strokeWidth="7"
            fill="none"
          />
          <circle
            cx="44"
            cy="44"
            r={radius}
            stroke={color}
            strokeWidth="7"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            transform="rotate(-90 44 44)"
            style={{
              transition: "stroke-dashoffset 0.8s ease-out",
              transitionDelay: `${delay}ms`,
            }}
          />
          <text
            x="44"
            y="49"
            textAnchor="middle"
            fontSize="13"
            fontWeight="700"
            fill={color}
          >
            {value}
          </text>
        </svg>
  
        <span className="mt-2 text-[10px] font-semibold tracking-wide text-slate-500">
          {label}
        </span>
      </div>
    );
  }
  