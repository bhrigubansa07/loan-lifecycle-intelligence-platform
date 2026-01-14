import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import {
  Activity,
  Zap,
  Cpu,
  Target,
  Filter,
} from "lucide-react";

/* ================= TYPES ================= */

interface Loan {
  id: string;
  name: string;
  loanId: string;
  healthIndex: number;
  exposure: number;
  sector: "REAL_ESTATE" | "MANUFACTURING" | "LOGISTICS" | "TECH";
}

interface StressedLoan extends Loan {
  stressedScore: number;
  healthDelta: number;
  sensitivity: "HIGH" | "NORMAL";
}

interface SectorFragility {
  sector: string;
  fragility: number; // Percentage of loans < 60 health
}

interface ChartDataPoint {
  bucket: number; // Health bucket (0-10, 10-20, etc.)
  historical: number; // Count of loans in baseline
  simulated: number; // Count of loans after stress
}

/* ================= MOCK LOAN DATA WITH SECTORS ================= */

const portfolioLoans: Loan[] = [
  {
    id: "acme",
    name: "Acme Corp Logistics",
    loanId: "LN-2024-001",
    healthIndex: 88,
    exposure: 12500000,
    sector: "LOGISTICS",
  },
  {
    id: "horizon",
    name: "Horizon Real Estate",
    loanId: "LN-2024-002",
    healthIndex: 62,
    exposure: 34000000,
    sector: "REAL_ESTATE",
  },
  {
    id: "stellar",
    name: "Stellar Manufacturing",
    loanId: "LN-2024-003",
    healthIndex: 32,
    exposure: 8500000,
    sector: "MANUFACTURING",
  },
  {
    id: "globaltech",
    name: "Global Tech Solns",
    loanId: "LN-2024-004",
    healthIndex: 94,
    exposure: 4500000,
    sector: "TECH",
  },
];

/* ================= SECTOR WEIGHTS ================= */

const SECTOR_WEIGHTS: Record<string, number> = {
  REAL_ESTATE: 1.6,
  MANUFACTURING: 1.3,
  TECH: 1.1,
  LOGISTICS: 1.0,
};

/* ================= PRESETS ================= */

const PRESETS = {
  baseline: {
    rates: 0,
    unemployment: 0,
    inflation: 0,
    collateral: 0,
  },
  macroStress: {
    rates: 350,
    unemployment: 2.5,
    inflation: 3.0,
    collateral: -15,
  },
  marketShift: {
    rates: 150,
    unemployment: 1.2,
    inflation: 2.0,
    collateral: -10,
  },
};

export default function SimulationView() {
  const navigate = useNavigate();

  // Macro-economic state variables
  const [rates, setRates] = useState(0); // bps
  const [unemployment, setUnemployment] = useState(0); // percentage
  const [inflation, setInflation] = useState(0); // percentage
  const [collateral, setCollateral] = useState(0); // percentage
  const [activePreset, setActivePreset] = useState<"baseline" | "macroStress" | "marketShift">("baseline");

  // Apply preset
  const applyPreset = (preset: keyof typeof PRESETS) => {
    const values = PRESETS[preset];
    setRates(values.rates);
    setUnemployment(values.unemployment);
    setInflation(values.inflation);
    setCollateral(values.collateral);
    setActivePreset(preset);
  };

  // ================= STRESS PROJECTION ENGINE =================
  const stressedData = useMemo<StressedLoan[]>(() => {
    return portfolioLoans.map((loan) => {
      const sectorWeight = SECTOR_WEIGHTS[loan.sector] || 1.0;

      // Calculate impact: (RateDelta + UnemploymentDelta + InflationDelta + CollateralDelta) * SectorWeight
      // Convert rates from bps to impact (divide by 100 for percentage effect)
      const rateImpact = (rates / 100) * 1.6;
      const unemploymentImpact = unemployment * 3;
      const inflationImpact = inflation * 2;
      const collateralImpact = Math.abs(collateral) * 2; // Use absolute value

      const impact =
        (rateImpact + unemploymentImpact + inflationImpact + collateralImpact) *
        sectorWeight;

      const stressedScore = Math.max(0, loan.healthIndex - impact);
      const healthDelta = loan.healthIndex - stressedScore;

      return {
        ...loan,
        stressedScore: Math.round(stressedScore * 10) / 10,
        healthDelta: Math.round(healthDelta * 10) / 10,
        sensitivity: stressedScore < 45 ? "HIGH" : "NORMAL",
      };
    });
  }, [rates, unemployment, inflation, collateral]);

  // ================= AGGREGATE KPIs =================
  const kpis = useMemo(() => {
    const baselineAvg =
      portfolioLoans.reduce((sum, loan) => sum + loan.healthIndex, 0) /
      portfolioLoans.length;
    const stressedAvg =
      stressedData.reduce((sum, loan) => sum + loan.stressedScore, 0) /
      stressedData.length;
    const healthDelta = baselineAvg - stressedAvg;

    const criticalThreshold = 45;
    const exposureAtRisk = stressedData
      .filter((loan) => loan.stressedScore < criticalThreshold)
      .reduce((sum, loan) => sum + loan.exposure, 0);

    const highRiskCount = stressedData.filter(
      (loan) => loan.stressedScore < criticalThreshold
    ).length;

    return {
      healthDelta: Math.round(healthDelta * 10) / 10,
      exposureAtRisk,
      highRiskCount,
    };
  }, [stressedData]);

  // ================= DISTRIBUTION DATA FOR CHART =================
  const chartData = useMemo<ChartDataPoint[]>(() => {
    const buckets: ChartDataPoint[] = [];
    for (let i = 0; i <= 100; i += 10) {
      buckets.push({
        bucket: i,
        historical: 0,
        simulated: 0,
      });
    }

    // Count baseline distribution
    portfolioLoans.forEach((loan) => {
      const bucket = Math.floor(loan.healthIndex / 10) * 10;
      const index = buckets.findIndex((b) => b.bucket === bucket);
      if (index >= 0) buckets[index].historical++;
    });

    // Count stressed distribution
    stressedData.forEach((loan) => {
      const bucket = Math.floor(loan.stressedScore / 10) * 10;
      const index = buckets.findIndex((b) => b.bucket === bucket);
      if (index >= 0) buckets[index].simulated++;
    });

    return buckets;
  }, [stressedData]);

  // ================= SECTOR FRAGILITY MATRIX =================
  const sectorFragility = useMemo<SectorFragility[]>(() => {
    const sectors = ["REAL_ESTATE", "MANUFACTURING", "LOGISTICS", "TECH"];

    // Macro stress index (0-1) based on current parameters
    const rateIndex = Math.min(Math.abs(rates) / 350, 1); // 350bps ~ full stress
    const unemploymentIndex = Math.min(unemployment / 10, 1); // 10% unemployment = max
    const inflationIndex = Math.min(inflation / 10, 1); // 10% inflation = max
    const haircutIndex = Math.min(Math.abs(collateral) / 30, 1); // 30% haircut = max

    const macroBase =
      (rateIndex + unemploymentIndex + inflationIndex + haircutIndex) / 4;

    return sectors.map((sector) => {
      const sectorLoans = stressedData.filter((loan) => loan.sector === sector);
      if (sectorLoans.length === 0) {
        return { sector, fragility: 0 };
      }

      // Share of facilities in this sector that fall below investment-grade health
      const fragileCount = sectorLoans.filter(
        (loan) => loan.stressedScore < 60
      ).length;
      const stressedShare = fragileCount / sectorLoans.length; // 0-1

      const sectorWeight = SECTOR_WEIGHTS[sector] ?? 1;
      const weightedMacro = macroBase * sectorWeight;

      // Final fragility combines borrower-level deterioration and macro shock
      const fragilityScore =
        (stressedShare * 0.7 + weightedMacro * 0.3) * 100;

      return {
        sector,
        fragility: Math.round(Math.max(0, Math.min(100, fragilityScore))),
      };
    });
  }, [stressedData, rates, unemployment, inflation, collateral]);

  // ================= SYSTEM APPRAISAL TEXT =================
  const systemAppraisal = useMemo(() => {
    if (kpis.healthDelta > 15) {
      return {
        status: "STRUCTURAL FRAGILITY",
        message:
          "Forecast indicates structural fragility. Recommend immediate capital provision review for manufacturing and real estate nodes.",
        color: "text-rose-600",
      };
    } else if (kpis.healthDelta > 5) {
      return {
        status: "ELEVATED RISK",
        message:
          "Moderate stress detected. Monitor high-risk sectors closely.",
        color: "text-amber-600",
      };
    } else {
      return {
        status: "NOMINAL RESILIENCE",
        message: "Portfolio shows nominal resilience under current stress parameters.",
        color: "text-emerald-600",
      };
    }
  }, [kpis.healthDelta]);

  // ================= SORTED AUDIT STREAM =================
  const auditStream = useMemo(() => {
    return [...stressedData].sort((a, b) => a.stressedScore - b.stressedScore);
  }, [stressedData]);

  return (
    <div className="px-6 py-6 space-y-6">
      {/* ================= HEADER ================= */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center">
              <Activity className="text-white" size={20} />
            </div>
            <div>
              <h1 className="text-2xl font-black text-slate-900 dark:text-slate-50 tracking-tight">
                Projective Studio
              </h1>
              <p className="text-[10px] font-mono uppercase tracking-widest text-slate-500 dark:text-slate-300 mt-0.5">
                SIMULATION ENGINE V4.0.2
              </p>
            </div>
          </div>
        </div>

        {/* Preset Buttons */}
        <div className="flex items-center gap-2 bg-white rounded-xl px-2 py-1 shadow-sm border border-slate-200">
          <button
            onClick={() => applyPreset("baseline")}
            className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase transition ${
              activePreset === "baseline"
                ? "bg-indigo-600 text-white"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            BASELINE
          </button>
          <button
            onClick={() => applyPreset("macroStress")}
            className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase transition flex items-center gap-1.5 ${
              activePreset === "macroStress"
                ? "bg-indigo-600 text-white"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            <Activity size={12} />
            MACRO STRESS
          </button>
          <button
            onClick={() => applyPreset("marketShift")}
            className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase transition ${
              activePreset === "marketShift"
                ? "bg-indigo-600 text-white"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            MARKET SHIFT
          </button>
        </div>
      </div>

      {/* ================= MAIN GRID ================= */}
      <div className="grid grid-cols-[360px_1fr] gap-6 items-start">
        {/* LEFT COLUMN: SCENARIO PARAMETERS + KPI CARDS (Google AI layout) */}
        <div className="space-y-4">
          {/* Scenario Parameters Card */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-[11px] font-black uppercase tracking-widest text-slate-900">
                SCENARIO PARAMETERS
              </h3>
              <Filter size={14} className="text-slate-400" />
            </div>

            <div className="space-y-6">
              {/* Interest Rate Shift */}
              <ParameterSlider
                label="INTEREST RATE SHIFT"
                value={rates}
                onChange={setRates}
                min={-100}
                max={500}
                step={10}
                formatValue={(v) => `${v >= 0 ? "+" : ""}${v}bps`}
                color="indigo"
              />

              {/* Unemployment Rate */}
              <ParameterSlider
                label="UNEMPLOYMENT RATE"
                value={unemployment}
                onChange={setUnemployment}
                min={0}
                max={15}
                step={0.1}
                formatValue={(v) => `${v.toFixed(1)}%`}
                color="rose"
              />

              {/* Core Inflation */}
              <ParameterSlider
                label="CORE INFLATION"
                value={inflation}
                onChange={setInflation}
                min={0}
                max={20}
                step={0.1}
                formatValue={(v) => `${v.toFixed(1)}%`}
                color="amber"
              />

              {/* Collateral Haircut */}
              <ParameterSlider
                label="COLLATERAL HAIRCUT"
                value={collateral}
                onChange={setCollateral}
                min={-50}
                max={0}
                step={0.5}
                formatValue={(v) => `${v.toFixed(1)}%`}
                color="slate"
              />
            </div>
          </div>

          {/* KPI Mini-Cards under scenario card */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-[0_1px_2px_rgba(0,0,0,0.04)] p-4">
              <p className="text-[9px] uppercase tracking-widest text-slate-500 font-black mb-1.5">
                PORTFOLIO DRIFT
              </p>
              <p
                className={`text-2xl font-black leading-tight ${
                  kpis.healthDelta > 0 ? "text-rose-600" : "text-slate-900"
                }`}
              >
                {kpis.healthDelta > 0 ? "-" : "+"}
                {Math.abs(kpis.healthDelta).toFixed(1)}%
              </p>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 shadow-[0_1px_2px_rgba(0,0,0,0.04)] p-4">
              <p className="text-[9px] uppercase tracking-widest text-slate-500 font-black mb-1.5">
                HIGH RISK NODES
              </p>
              <p className="text-2xl font-black text-slate-900 leading-tight">
                {kpis.highRiskCount}
              </p>
            </div>
          </div>

          {/* Exposure Under Pressure full-width card */}
          <div className="bg-slate-900 rounded-2xl p-5 relative overflow-hidden shadow-[0_4px_16px_rgba(0,0,0,0.12)]">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 rounded-full blur-3xl" />
            <div className="relative z-10">
              <p className="text-[9px] uppercase tracking-widest text-slate-400 font-black mb-2.5">
                EXPOSURE UNDER PRESSURE
              </p>
              <p className="text-3xl font-black text-white leading-tight">
                ${(kpis.exposureAtRisk / 1000).toFixed(0)}K
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: CHARTS & ANALYSIS */}
        <div className="space-y-6">
          {/* Health Density Shift Chart */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
            <div className="mb-4">
              <h3 className="text-[11px] font-black uppercase tracking-widest text-slate-900">
                HEALTH DENSITY SHIFT
              </h3>
              <p className="text-[10px] text-slate-500 mt-0.5">
                PROJECTED MIGRATION OF LOAN HEALTH INDICES
              </p>
            </div>

            <div className="flex items-center gap-4 mb-4 text-[10px]">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-slate-300" />
                <span className="text-slate-600 font-semibold">HISTORICAL</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-indigo-600" />
                <span className="text-indigo-600 font-semibold">SIMULATED</span>
              </div>
            </div>

            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={chartData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                <defs>
                  <linearGradient id="stressGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4f46e5" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#4f46e5" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 6" stroke="#cbd5e1" opacity={0.25} />
                <XAxis
                  dataKey="bucket"
                  type="number"
                  domain={[0, 100]}
                  ticks={[0, 20, 40, 60, 80, 100]}
                  stroke="#94a3b8"
                  fontSize={10}
                />
                <YAxis
                  type="number"
                  domain={[0, "dataMax"]}
                  stroke="#94a3b8"
                  fontSize={10}
                />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload as ChartDataPoint;
                      return (
                        <div className="bg-white rounded-lg border border-slate-200 px-3 py-2 shadow-lg text-xs">
                          <p className="font-bold text-slate-900 mb-1">
                            Health Range: {data.bucket}-{data.bucket + 10}
                          </p>
                          <p className="text-slate-600">
                            Historical: <span className="font-semibold">{data.historical}</span>
                          </p>
                          <p className="text-indigo-600">
                            Simulated: <span className="font-semibold">{data.simulated}</span>
                          </p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <ReferenceLine
                  x={40}
                  stroke="#f43f5e"
                  strokeDasharray="4 4"
                  label={{ value: "CRITICAL", position: "top", fill: "#f43f5e", fontSize: 10 }}
                />
                <Area
                  type="monotone"
                  dataKey="historical"
                  stroke="#cbd5e1"
                  strokeWidth={2}
                  strokeDasharray="4 6"
                  fill="none"
                />
                <Area
                  type="monotone"
                  dataKey="simulated"
                  stroke="#4f46e5"
                  strokeWidth={3}
                  fill="url(#stressGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Bottom Row: Sector Sensitivity & System Appraisal */}
          <div className="grid grid-cols-2 gap-6">
            {/* Sector Sensitivity */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
              <div className="flex items-center gap-2 mb-4">
                <Target size={16} className="text-slate-600" />
                <h3 className="text-[11px] font-black uppercase tracking-widest text-slate-900">
                  SECTOR SENSITIVITY
                </h3>
              </div>

              <div className="space-y-4">
                {sectorFragility.map((sector) => (
                  <div key={sector.sector}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[11px] font-bold text-slate-900">
                        {sector.sector.replace("_", " ")}
                      </span>
                      <span className="text-[10px] font-black text-slate-600">
                        {sector.fragility}% Fragility
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className={`h-full ${
                          sector.fragility > 50
                            ? "bg-rose-500"
                            : sector.fragility > 25
                            ? "bg-amber-500"
                            : "bg-slate-300"
                        }`}
                        style={{ width: `${sector.fragility}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* System Appraisal */}
            <div className="bg-indigo-50/40 rounded-3xl border border-indigo-100 shadow-sm p-6">
              <div className="flex items-center gap-2 mb-4">
                <Cpu size={16} className="text-indigo-600" />
                <h3 className="text-[11px] font-black uppercase tracking-widest text-indigo-900">
                  SYSTEM APPRAISAL
                </h3>
              </div>

              <p className={`text-sm font-black mb-2 ${systemAppraisal.color}`}>
                {systemAppraisal.status}
              </p>
              <p className="text-[11px] text-slate-700 leading-relaxed mb-4">
                {systemAppraisal.message}
              </p>

              <button className="text-[10px] font-black uppercase tracking-widest text-indigo-600 flex items-center gap-1 hover:text-indigo-700 transition-colors">
                INTERVENTION GUIDE →
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Projected Audit Stream Table - Full width under main grid */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 mt-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[11px] font-black uppercase tracking-widest text-slate-900">
            PROJECTED AUDIT STREAM
          </h3>
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[9px] font-bold text-emerald-700 uppercase">
              LIVE COMPUTE
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-2 px-3 text-[10px] font-black uppercase tracking-wider text-slate-600">
                  FACILITY NODE
                </th>
                <th className="text-left py-2 px-3 text-[10px] font-black uppercase tracking-wider text-slate-600">
                  INDUSTRY
                </th>
                <th className="text-left py-2 px-3 text-[10px] font-black uppercase tracking-wider text-slate-600">
                  FORECAST HEALTH
                </th>
                <th className="text-left py-2 px-3 text-[10px] font-black uppercase tracking-wider text-slate-600">
                  SENSITIVITY
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {auditStream.map((loan) => (
                <tr
                  key={loan.id}
                  onClick={() => navigate(`/company/${loan.id}`)}
                  className="group cursor-pointer hover:bg-slate-50/60 transition-colors"
                >
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                          loan.sensitivity === "HIGH"
                            ? "bg-indigo-100 text-indigo-700"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {loan.name[0]}
                      </div>
                      <div>
                        <p className="text-[12px] font-bold text-slate-900 leading-tight">
                          {loan.name}
                        </p>
                        <p className="text-[10px] text-slate-500 font-mono mt-0.5">
                          {loan.loanId}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-3">
                    <span className="px-2 py-0.5 rounded-full bg-slate-100 text-[10px] font-bold text-slate-700 uppercase">
                      {loan.sector.replace("_", " ")}
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-base font-black ${
                          loan.stressedScore < 45
                            ? "text-rose-600"
                            : loan.stressedScore < 60
                            ? "text-amber-600"
                            : "text-slate-900"
                        }`}
                      >
                        {Math.round(loan.stressedScore)}
                      </span>
                      <span className="text-[10px] text-slate-500">
                        {loan.healthDelta > 0 ? "-" : "+"}
                        {Math.abs(loan.healthDelta).toFixed(0)}pts
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-3">
                    {loan.sensitivity === "HIGH" ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[10px] font-black uppercase">
                        <Zap size={9} />
                        HIGH
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold uppercase">
                        NORMAL
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ================= PARAMETER SLIDER COMPONENT ================= */

interface ParameterSliderProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step: number;
  formatValue: (value: number) => string;
  color: "indigo" | "rose" | "amber" | "slate";
}

function ParameterSlider({
  label,
  value,
  onChange,
  min,
  max,
  step,
  formatValue,
  color,
}: ParameterSliderProps) {
  const percentage = ((value - min) / (max - min)) * 100;
  const colorMap = {
    indigo: { bg: "#4f46e5", thumb: "#4f46e5" },
    rose: { bg: "#e11d48", thumb: "#e11d48" },
    amber: { bg: "#f59e0b", thumb: "#f59e0b" },
    slate: { bg: "#0f172a", thumb: "#0f172a" },
  };
  const colorValue = colorMap[color];

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="text-[10px] font-black uppercase tracking-wider text-slate-700">
          {label}
        </label>
        <span
          className={`text-sm font-black ${
            color === "rose" && value > 0
              ? "text-rose-600"
              : color === "amber" && value > 0
              ? "text-amber-600"
              : "text-slate-900"
          }`}
        >
          {formatValue(value)}
        </span>
      </div>
      <div className="relative">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="w-full h-2 bg-slate-200 rounded-full appearance-none cursor-pointer slider"
          style={{
            background: `linear-gradient(to right, ${colorValue.bg} 0%, ${colorValue.bg} ${percentage}%, #e2e8f0 ${percentage}%, #e2e8f0 100%)`,
            ['--thumb-color' as any]: colorValue.thumb,
          }}
        />
      </div>
    </div>
  );
}
