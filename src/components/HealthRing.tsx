import { useEffect, useState } from "react";

export default function HealthRing({ value }: { value: number }) {
  const radius = 64;
  const stroke = 8;
  const circumference = 2 * Math.PI * radius;

  const [progress, setProgress] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    let p = 0;
    const ring = setInterval(() => {
      p += 1;
      setProgress(p);
      if (p >= value) clearInterval(ring);
    }, 14);

    let c = 0;
    const counter = setInterval(() => {
      c += 1;
      setCount(c);
      if (c >= value) clearInterval(counter);
    }, 22);

    return () => {
      clearInterval(ring);
      clearInterval(counter);
    };
  }, [value]);

  const offset =
    circumference - (progress / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <svg width="180" height="180">
        <circle
          cx="90"
          cy="90"
          r={radius}
          stroke="#e5e7eb"
          strokeWidth={stroke}
          fill="none"
        />
        <circle
          cx="90"
          cy="90"
          r={radius}
          stroke="#10b981"
          strokeWidth={stroke}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform="rotate(-90 90 90)"
          style={{
            transition: "stroke-dashoffset 0.6s cubic-bezier(0.4,0,0.2,1)",
          }}
        />
        <text
          x="90"
          y="96"
          textAnchor="middle"
          fontSize="30"
          fontWeight="800"
          fill="#10b981"
        >
          {count}
        </text>
      </svg>

      <div className="mt-3 text-[11px] font-bold tracking-[0.18em] text-slate-500">
        HEALTH INDEX
      </div>
    </div>
  );
}
