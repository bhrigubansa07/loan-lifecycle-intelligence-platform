import { useMemo, useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { ScenarioKey } from "./DecisionSimulationCard";

interface Props {
  healthIndex: number;
  scenarioState?: Record<ScenarioKey, boolean>;
}

interface ChartDataPoint {
  day: number;
  baseline: number;
  simulated: number;
}

export default function IntelligenceChart({
  healthIndex,
  scenarioState,
}: Props) {
  // Track previous scenarioState for smooth transitions
  const prevScenarioStateRef = useRef(scenarioState);
  const [lineOpacity, setLineOpacity] = useState(1);
  const isMountedRef = useRef(false);

  // Handle fade transition when scenarioState changes
  useEffect(() => {
    const hasChanged =
      JSON.stringify(prevScenarioStateRef.current) !==
      JSON.stringify(scenarioState);

    if (hasChanged && prevScenarioStateRef.current && isMountedRef.current) {
      // Fade out old line to 0.35
      setLineOpacity(0.35);
      
      // After brief fade, reset and fade in new line (100-150ms response)
      const timer = setTimeout(() => {
        setLineOpacity(1);
        prevScenarioStateRef.current = scenarioState;
      }, 120);

      return () => clearTimeout(timer);
    } else {
      prevScenarioStateRef.current = scenarioState;
      isMountedRef.current = true;
    }
  }, [scenarioState]);

  // Generate trajectory data with cumulative scenario impacts
  const chartData = useMemo<ChartDataPoint[]>(() => {
    const data: ChartDataPoint[] = [];
    const baseDecay = -0.05; // Base decay per day

    for (let day = 0; day <= 90; day++) {
      // Baseline: starts at healthIndex, decays by -0.05 per day
      const baseline = Math.max(0, Math.min(100, healthIndex + baseDecay * day));

      // Calculate cumulative scenario impact for this day
      let cumulativeImpact = 0;

      if (scenarioState) {
        // income: -15 (applies immediately from day 0)
        if (scenarioState.income) {
          cumulativeImpact -= 15;
        }

        // restructure: +12 (applies immediately from day 0)
        if (scenarioState.restructure) {
          cumulativeImpact += 12;
        }

        // miss: -25 (applies after day 10)
        if (scenarioState.miss && day > 10) {
          cumulativeImpact -= 25;
        }

        // reminder: +5 (applies after day 10)
        if (scenarioState.reminder && day > 10) {
          cumulativeImpact += 5;
        }

        // delay: -10 (applies after day 20)
        if (scenarioState.delay && day > 20) {
          cumulativeImpact -= 10;
        }
      }

      // Simulated score: baseline + cumulative impact
      const simulated = Math.max(
        0,
        Math.min(100, baseline + cumulativeImpact)
      );

      data.push({
        day,
        baseline: Math.round(baseline * 10) / 10,
        simulated: Math.round(simulated * 10) / 10,
      });
    }

    return data;
  }, [healthIndex, scenarioState]);

  // Get color based on final projected score (emerald-500, amber-500, rose-500)
  const getLineColor = () => {
    const finalScore = chartData[chartData.length - 1]?.simulated ?? healthIndex;
    if (finalScore >= 70) return "#10b981"; // emerald-500
    if (finalScore >= 40) return "#f59e0b"; // amber-500
    return "#f43f5e"; // rose-500
  };

  const lineColor = useMemo(() => getLineColor(), [chartData, healthIndex]);
  
  // Smooth color transition state
  const [displayColor, setDisplayColor] = useState(lineColor);
  
  useEffect(() => {
    // Smooth color transition
    const timer = setTimeout(() => {
      setDisplayColor(lineColor);
    }, 50);
    return () => clearTimeout(timer);
  }, [lineColor]);

  // Get risk label based on final score
  const getRiskLabel = (score: number): string => {
    if (score >= 70) return "Stable";
    if (score >= 40) return "Drifting";
    return "Accelerating Risk";
  };

  const finalScore = chartData[chartData.length - 1]?.simulated ?? healthIndex;
  const riskLabel = getRiskLabel(finalScore);

  // Custom tooltip with subtle motion
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload as ChartDataPoint;
      const simulatedScore = data.simulated;
      const riskLabel = getRiskLabel(simulatedScore);
      const riskColor =
        simulatedScore >= 70
          ? "#10b981"
          : simulatedScore >= 40
          ? "#f59e0b"
          : "#f43f5e";

      return (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 shadow-lg text-xs"
        >
          <div className="font-bold text-slate-900 mb-1">Day {data.day}</div>
          <div className="text-slate-500 mb-1">
            Health Score:{" "}
            <span className="font-semibold text-slate-900">
              {simulatedScore.toFixed(1)}
            </span>
          </div>
          <div className="font-semibold" style={{ color: riskColor }}>
            {riskLabel}
          </div>
        </motion.div>
      );
    }
    return null;
  };

  return (
    <div className="ai-card">
      {/* HEADER */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-bold text-slate-900">
            Intelligence Simulator
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            90-day risk horizon projection based on selected scenario parameters.
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs font-semibold">
          <span className="text-slate-400">BASELINE</span>
          <span className="flex items-center gap-1 text-indigo-600">
            <span className="h-2 w-2 rounded-full bg-indigo-600" />
            SIMULATED
          </span>
        </div>
      </div>

      {/* CHART */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.7,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        <ResponsiveContainer width="100%" height={260}>
          <LineChart
            data={chartData}
            margin={{ top: 5, right: 5, left: 5, bottom: 5 }}
          >
            <CartesianGrid
              strokeDasharray="3 6"
              stroke="#cbd5e1"
              vertical={false}
              opacity={0.25}
            />
            <XAxis
              dataKey="day"
              type="number"
              domain={[0, 90]}
              ticks={[0, 30, 60, 90]}
              stroke="#94a3b8"
              fontSize={10}
              tick={{ fill: "#94a3b8" }}
            />
            <YAxis
              type="number"
              domain={[0, 100]}
              ticks={[0, 25, 50, 75, 100]}
              stroke="#94a3b8"
              fontSize={10}
              tick={{ fill: "#94a3b8" }}
            />
            <Tooltip content={<CustomTooltip />} />
            
            {/* BASELINE GHOST LINE */}
            <Line
              type="monotone"
              dataKey="baseline"
              stroke="#cbd5e1"
              strokeWidth={2}
              strokeDasharray="4 6"
              dot={false}
              activeDot={false}
              isAnimationActive={false}
              opacity={0.25}
            />

            {/* SIMULATED LINE (PRIMARY PATH) */}
            <Line
              type="monotone"
              dataKey="simulated"
              stroke={displayColor}
              strokeWidth={3.5}
              dot={false}
              activeDot={{ r: 4, fill: displayColor }}
              isAnimationActive={true}
              animationDuration={1800}
              animationEasing="ease-out"
              style={{
                opacity: lineOpacity,
                transition: "opacity 0.3s cubic-bezier(0.16, 1, 0.3, 1), stroke 0.4s ease-in-out",
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>

      {/* ENDPOINT INTELLIGENCE LABEL */}
      <motion.div
        className="flex justify-end items-center gap-2 mt-3 text-xs text-slate-600"
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{
          duration: 0.5,
          ease: "easeOut",
          delay: 0.9,
        }}
        key={riskLabel}
      >
        <span
          className="h-2 w-2 rounded-full"
          style={{ 
            backgroundColor: displayColor,
            transition: "background-color 0.4s ease-in-out",
          }}
        />
        {riskLabel}
      </motion.div>
    </div>
  );
}