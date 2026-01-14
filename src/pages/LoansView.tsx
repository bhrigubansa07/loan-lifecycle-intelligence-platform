import { useEffect, useMemo, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ChevronDown,
  AlertTriangle,
  Fingerprint,
  Download,
  Grid3x3,
  Menu,
  Cpu,
  Radio,
  Zap,
  Globe,
  ShieldCheck,
  Lock,
  TrendingUp,
  TrendingDown,
  HelpCircle,
  RefreshCw,
  Network,
} from "lucide-react";
import SkeletonTable from "../components/SkeletonTable";
import { useIntelligenceMode } from "../contexts/IntelligenceModeContext";
import ModeButton from "../components/ui/ModeButton";
import {
  calculateDriftVelocity,
  calculateNeuralMatch,
  calculateHealthIndex,
} from "../utils/modeCalculations";

/* ================= TYPES ================= */

type NodeType = "alpha" | "beta" | "gamma";

interface NodeProfile {
  name: string;
  latency: number;
  confidence: number;
  clusterLoad: number;
  fidelity: "STANDARD" | "HIGH-GRAIN";
  status: "SYNC'D" | "HIGH LOAD" | "OPTIMAL";
  statusColor: string;
}

interface Loan {
  slug: string;
  borrower: string;
  id: string;
  cluster: string;
  score: number;
  drift: string;
  driftVelocity: number;
  neuralMatch: number;
  exposure: string;
  status: string;
}

/* ================= MOCK DATA ================= */

const loans: Loan[] = [
  {
    slug: "acme",
    borrower: "Acme Corp Logistics",
    id: "LN-2024-001",
    cluster: "NODE PV-ALPHA CLUSTER",
    score: 88,
    drift: "Stationary Anchor",
    driftVelocity: 0.8,
    neuralMatch: 99.2,
    exposure: "$12,50,000",
    status: "HEALTHY",
  },
  {
    slug: "horizon",
    borrower: "Horizon Real Estate",
    id: "LN-2024-002",
    cluster: "NODE PV-ALPHA CLUSTER",
    score: 62,
    drift: "Structural Drift",
    driftVelocity: -0.2,
    neuralMatch: 99.2,
    exposure: "$34,00,000",
    status: "WATCH",
  },
  {
    slug: "stellar",
    borrower: "Stellar Manufacturing",
    id: "LN-2024-003",
    cluster: "NODE PV-ALPHA CLUSTER",
    score: 32,
    drift: "Kinetic Acceleration",
    driftVelocity: -2.4,
    neuralMatch: 99.2,
    exposure: "$8,50,000",
    status: "HIGH RISK",
  },
  {
    slug: "globaltech",
    borrower: "Global Tech Solns",
    id: "LN-2024-004",
    cluster: "NODE PV-ALPHA CLUSTER",
    score: 94,
    drift: "Corrective Recapture",
    driftVelocity: 0.8,
    neuralMatch: 99.2,
    exposure: "$4,50,000",
    status: "HEALTHY",
  },
];

/* ================= CONCEPT TOOLTIP ================= */

interface ConceptTooltipProps {
  title: string;
  description: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  children: React.ReactNode;
}

function ConceptTooltip({ title, description, icon: Icon, children }: ConceptTooltipProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative inline-flex items-center">
      <div
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
        className="cursor-help"
      >
        {children}
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 mt-2 z-50 w-[320px] bg-slate-900 text-white rounded-2xl p-5 shadow-2xl border border-slate-700"
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
          >
            <div className="flex items-start gap-3 mb-3">
              <div className="p-2 rounded-xl bg-slate-800">
                <Icon size={18} className="text-indigo-400" />
              </div>
              <div>
                <h4 className="text-[11px] font-black uppercase tracking-wider text-indigo-400 mb-1">
                  {title}
                </h4>
                <p className="text-[12px] text-slate-300 leading-relaxed">
                  {description}
                </p>
              </div>
            </div>
            <div className="absolute -top-2 left-6 w-4 h-4 bg-slate-900 border-l border-t border-slate-700 rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function LoansView() {
  const navigate = useNavigate();
  const { mode, setMode, config: modeConfig } = useIntelligenceMode();

  const [query, setQuery] = useState("");
  const [risk, setRisk] = useState("ALL");
  const [drift, setDrift] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  
  // Store previous metric values for smoothing calculations
  const previousMetricsRef = useRef<Map<string, number>>(new Map());

  /* -------- Node Profiles (unchanged for display) -------- */
  const nodeProfiles: Record<NodeType, NodeProfile> = useMemo(() => ({
    alpha: {
      name: "PV-ALPHA",
      latency: 14.0,
      confidence: 99.0,
      clusterLoad: 42,
      fidelity: "STANDARD",
      status: "SYNC'D",
      statusColor: "text-emerald-400",
    },
    beta: {
      name: "PV-BETA",
      latency: 22.0,
      confidence: 97.5,
      clusterLoad: 88,
      fidelity: "STANDARD",
      status: "HIGH LOAD",
      statusColor: "text-amber-400",
    },
    gamma: {
      name: "PV-GAMMA",
      latency: 4.0,
      confidence: 99.9,
      clusterLoad: 28,
      fidelity: "HIGH-GRAIN",
      status: "OPTIMAL",
      statusColor: "text-emerald-400",
    },
  }), []);

  const currentNode = nodeProfiles[mode];
  const [latency, setLatency] = useState(currentNode.latency);
  const [confidence, setConfidence] = useState(currentNode.confidence);

  /* -------- Simulated loading -------- */
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 650);
    return () => clearTimeout(t);
  }, []);

  /* -------- Live telemetry jitter (mode-based refresh rate) -------- */
  useEffect(() => {
    const interval = setInterval(() => {
      setLatency(() => {
        const base = nodeProfiles[mode].latency;
        // Variance based on mode (alpha = more volatile)
        const variance = mode === "alpha" ? 0.6 : mode === "beta" ? 0.8 : 0.2;
        return parseFloat((base + (Math.random() * variance * 2 - variance)).toFixed(2));
      });
      setConfidence(() => {
        const base = nodeProfiles[mode].confidence;
        // Variance based on mode
        const variance = mode === "alpha" ? 0.15 : mode === "beta" ? 0.2 : 0.05;
        return parseFloat((base + (Math.random() * variance - variance / 2)).toFixed(2));
      });
    }, modeConfig.refreshRate);

    return () => clearInterval(interval);
  }, [mode, modeConfig.refreshRate, nodeProfiles]);

  /* -------- Update base values on mode change -------- */
  useEffect(() => {
    setLatency(currentNode.latency);
    setConfidence(currentNode.confidence);
    // Reset previous metrics when mode changes
    previousMetricsRef.current.clear();
  }, [mode, currentNode.latency, currentNode.confidence]);

  /* -------- Baseline Sync -------- */
  const handleBaselineSync = () => {
    setIsSyncing(true);
    setTimeout(() => setIsSyncing(false), 1500);
  };

  /* -------- Filtering -------- */
  const filtered = useMemo(() => {
    return loans.filter((l) => {
      const matchQuery =
        l.borrower.toLowerCase().includes(query.toLowerCase()) ||
        l.id.toLowerCase().includes(query.toLowerCase());

      const matchRisk = risk === "ALL" || l.status === risk;
      const matchDrift = drift === "ALL" || l.drift === drift;

      return matchQuery && matchRisk && matchDrift;
    });
  }, [query, risk, drift]);

  /* -------- Get drift velocity color and icon -------- */
  const getDriftVelocityDisplay = (velocity: number) => {
    const isPositive = velocity > 0;
    const color = isPositive ? "text-emerald-600" : "text-rose-600";
    const Icon = isPositive ? TrendingUp : TrendingDown;
    return { color, Icon, value: `${isPositive ? "+" : ""}${velocity.toFixed(2)} pts/wk` };
  };

  // Get health index color based on score
  const getHealthColor = (score: number) => {
    if (score >= 70) return { dot: "bg-emerald-500", text: "text-emerald-700", bg: "bg-emerald-50" };
    if (score >= 40) return { dot: "bg-amber-500", text: "text-amber-700", bg: "bg-amber-50" };
    return { dot: "bg-rose-500", text: "text-rose-700", bg: "bg-rose-50" };
  };


  return (
    <div className="space-y-6">
      {/* ================= HARDWARE BAR (Edge Control Telemetry) ================= */}
      <motion.div
        className="bg-slate-900 rounded-2xl p-5 text-white relative overflow-hidden"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        {/* Shimmer effect during sync */}
        {isSyncing && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent"
            animate={{ x: ["-100%", "200%"] }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />
        )}

        <div className="relative z-10">
          <div className="flex items-center justify-between flex-wrap gap-4">
            {/* Left: Node Selection & Status */}
            <div className="flex items-center gap-3">
              {/* Mode Selection with Tooltips */}
              <div className="flex items-center gap-1.5">
                {(["alpha", "beta", "gamma"] as NodeType[]).map((nodeMode) => (
                  <ModeButton
                    key={nodeMode}
                    mode={nodeMode}
                    isActive={mode === nodeMode}
                    onClick={() => setMode(nodeMode)}
                  />
                ))}
              </div>

              {/* Mode Status & Node Info */}
              <div>
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span className={`h-1.5 w-1.5 rounded-full ${currentNode.statusColor.replace("text-", "bg-")} ${modeConfig.uiGlow ? "animate-pulse" : ""}`} />
                  <span className="text-[10px] font-black uppercase tracking-wider text-white">
                    {modeConfig.uiLabel.toUpperCase()} • NODE {currentNode.name}
                  </span>
                </div>
                <p className="text-[9px] text-slate-400">
                  {modeConfig.description.toUpperCase()} • {currentNode.fidelity}
                </p>
              </div>
            </div>

            {/* Right: Metrics & Controls */}
            <div className="flex items-center gap-5">
              <div>
                <p className="text-[8px] uppercase tracking-wider text-slate-400 mb-0.5">
                  LOCAL LATENCY
                </p>
                <p className="text-lg font-black text-emerald-400 font-mono tabular-nums">
                  {latency.toFixed(2)} ms
                </p>
              </div>

              <div>
                <p className="text-[8px] uppercase tracking-wider text-slate-400 mb-0.5">
                  AI CONFIDENCE
                </p>
                <p className="text-lg font-black text-emerald-400 font-mono tabular-nums">
                  {confidence.toFixed(2)}%
                </p>
              </div>

              <div className="flex items-center gap-1.5">
                <Globe size={12} className="text-slate-400" />
                <span className="text-[8px] uppercase tracking-wider text-slate-400 whitespace-nowrap">
                  MESH ACTIVE
                </span>
              </div>

              <button
                onClick={handleBaselineSync}
                disabled={isSyncing}
                className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[9px] font-black uppercase flex items-center gap-1.5 transition disabled:opacity-50"
              >
                <RefreshCw size={12} className={isSyncing ? "animate-spin" : ""} />
                BASELINE SYNC
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ================= HEADER ================= */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-black text-slate-900 dark:text-slate-50 tracking-tight">
              Intelligence Workspace
            </h1>
            <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 border border-indigo-200 text-[9px] font-black uppercase text-indigo-700 tracking-wider">
              Regional Edge Monitoring
            </span>
          </div>
          <p className="text-[12px] text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
            Operational dashboard in <strong>{modeConfig.uiLabel}</strong> mode powered by Node {currentNode.name}.
            <span className="ml-1 font-semibold text-amber-600">
              Hover over (?) markers for deep technical insight.
            </span>
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 transition">
            <Menu size={16} className="text-slate-600" />
          </button>
          <button className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 transition">
            <Grid3x3 size={16} className="text-slate-600" />
          </button>
          <button className="px-4 py-2 rounded-lg bg-slate-900 text-white text-[10px] font-black uppercase flex items-center gap-1.5 hover:bg-slate-800 transition">
            <Download size={12} />
            Export Intelligence Log
          </button>
        </div>
      </div>

      {/* ================= FILTERS ================= */}
      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="relative w-[380px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search everything..."
            className="ai-input pl-9 pr-12 w-full text-[12px] py-2"
          />
          <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[9px] font-semibold text-slate-500">
            ⌘ K
          </kbd>
        </div>

        {/* Risk */}
        <div className="relative w-[170px]">
          <AlertTriangle className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
          <select
            value={risk}
            onChange={(e) => setRisk(e.target.value)}
            className="ai-input pl-9 pr-8 w-full appearance-none font-semibold uppercase text-[10px] py-2"
          >
            <option value="ALL">Risk Status</option>
            <option>HEALTHY</option>
            <option>WATCH</option>
            <option>HIGH RISK</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400 pointer-events-none" />
        </div>

        {/* Drift */}
        <div className="relative w-[180px]">
          <Fingerprint className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
          <select
            value={drift}
            onChange={(e) => setDrift(e.target.value)}
            className="ai-input pl-9 pr-8 w-full appearance-none font-semibold uppercase text-[10px] py-2"
          >
            <option value="ALL">Drift Type</option>
            <option>Stationary Anchor</option>
            <option>Structural Drift</option>
            <option>Kinetic Acceleration</option>
            <option>Corrective Recapture</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400 pointer-events-none" />
        </div>
      </div>

      {/* ================= TABLE ================= */}
      {loading ? (
        <SkeletonTable />
      ) : (
        <AnimatePresence>
          {isSyncing && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 flex items-center justify-center"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-slate-900 text-white rounded-2xl p-8 border border-slate-700"
              >
                <div className="flex items-center gap-4">
                  <RefreshCw size={24} className="animate-spin text-indigo-400" />
                  <div>
                    <p className="text-sm font-black uppercase tracking-wider mb-1">
                      Baseline Sync Active
                    </p>
                    <p className="text-xs text-slate-400">
                      Synchronizing risk weights with global central baseline...
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}

          <motion.div
            className="ai-card overflow-visible p-0"
            animate={isSyncing ? { opacity: 0.6 } : { opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <table className="w-full">
              <thead className="bg-slate-50/80">
                <tr>
                  <th className="px-6 py-3 text-left text-[10px] font-black uppercase tracking-wider text-slate-600">
                    Borrower / Cluster
                  </th>
                  <th className="px-6 py-3 text-left text-[10px] font-black uppercase tracking-wider text-slate-600">
                    <ConceptTooltip
                      title="Real-Time Health Index"
                      description="A weighted average of payment persistence, sectoral volatility, and cash reserves. Recalculated every second at the regional edge node."
                      icon={Cpu}
                    >
                      <div className="flex items-center gap-1.5">
                        Health Index
                        <HelpCircle size={12} className="text-slate-400" />
                      </div>
                    </ConceptTooltip>
                  </th>
                  <th className="px-6 py-3 text-left text-[10px] font-black uppercase tracking-wider text-slate-600">
                    <ConceptTooltip
                      title="Drift Velocity™"
                      description="The speed of risk deterioration—the first derivative of health. Positive values indicate recovery, negative values signal acceleration toward default."
                      icon={TrendingDown}
                    >
                      <div className="flex items-center gap-1.5">
                        Drift Velocity™
                        <HelpCircle size={12} className="text-slate-400" />
                      </div>
                    </ConceptTooltip>
                  </th>
                  <th className="px-6 py-3 text-left text-[10px] font-black uppercase tracking-wider text-slate-600">
                    <ConceptTooltip
                      title="Neural Match"
                      description="Identifies 'risk twins' in the portfolio. If a logistics company in Ohio shows a specific behavioral decay, our mesh instantly flags all similar facilities."
                      icon={Zap}
                    >
                      <div className="flex items-center gap-1.5">
                        Neural Match
                        <HelpCircle size={12} className="text-slate-400" />
                      </div>
                    </ConceptTooltip>
                  </th>
                  <th className="px-6 py-3 text-left text-[10px] font-black uppercase tracking-wider text-slate-600">
                    Exposure
                  </th>
                  <th className="px-6 py-3 text-left text-[10px] font-black uppercase tracking-wider text-slate-600">
                    <ConceptTooltip
                      title="Edge Fidelity"
                      description="Standard: Real-time monitoring at 14ms latency. High-Grain: Sub-millisecond precision for critical facilities, ensuring regional data privacy through edge processing."
                      icon={ShieldCheck}
                    >
                      <div className="flex items-center gap-1.5">
                        Fidelity
                        <HelpCircle size={12} className="text-slate-400" />
                      </div>
                    </ConceptTooltip>
                  </th>
                </tr>
              </thead>

            <tbody className="divide-y divide-slate-100/50">
              {filtered.map((l) => {
                // Apply mode-based calculations to metrics
                const previousHealthKey = `health-${l.id}`;
                const previousDriftKey = `drift-${l.id}`;
                const previousNeuralKey = `neural-${l.id}`;
                
                const previousHealth = previousMetricsRef.current.get(previousHealthKey) ?? null;
                const previousDrift = previousMetricsRef.current.get(previousDriftKey) ?? null;
                const previousNeural = previousMetricsRef.current.get(previousNeuralKey) ?? null;
                
                // Calculate mode-adjusted metrics
                const adjustedHealth = calculateHealthIndex(l.score, modeConfig, previousHealth);
                const adjustedDrift = calculateDriftVelocity(l.driftVelocity, modeConfig, previousDrift);
                const adjustedNeural = calculateNeuralMatch(l.neuralMatch, modeConfig, previousNeural);
                
                // Store for next calculation
                previousMetricsRef.current.set(previousHealthKey, adjustedHealth);
                previousMetricsRef.current.set(previousDriftKey, adjustedDrift);
                previousMetricsRef.current.set(previousNeuralKey, adjustedNeural);
                
                const healthColor = getHealthColor(Math.round(adjustedHealth));
                const driftVelocity = getDriftVelocityDisplay(adjustedDrift);

                return (
                  <tr
                    key={l.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => navigate(`/company/${l.slug}`)}
                    onKeyDown={(e) =>
                      e.key === "Enter" && navigate(`/company/${l.slug}`)
                    }
                    className="group cursor-pointer hover:bg-slate-50/60 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0">
                          <Fingerprint size={12} className="text-slate-500" />
                        </div>
                        <div>
                          <div className="text-[12px] font-semibold text-slate-900 leading-tight">
                            {l.borrower}
                          </div>
                          <div className="text-[10px] text-slate-500 font-mono mt-0.5">
                            {l.cluster}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <span className={`ai-pill ${healthColor.bg} ${healthColor.text} font-semibold text-[12px]`}>
                        <span className={`h-2 w-2 rounded-full ${healthColor.dot} flex-shrink-0`} />
                        {Math.round(adjustedHealth)}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5">
                        <driftVelocity.Icon 
                          size={12} 
                          className={`${driftVelocity.color} flex-shrink-0`} 
                        />
                        <span className={`text-[12px] font-medium ${driftVelocity.color}`}>
                          {driftVelocity.value}
                        </span>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <div className="inline-flex items-center gap-1.5">
                        <Zap size={12} className="text-indigo-500 flex-shrink-0" />
                        <span className="text-[12px] font-semibold text-slate-900 dark:text-slate-100">
                          {adjustedNeural.toFixed(1)}%
                        </span>
                        <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          Match
                        </span>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <span className="text-[12px] font-bold text-slate-900">
                        {l.exposure}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5">
                        <Lock size={12} className="text-slate-500 flex-shrink-0" />
                        <span className="text-[12px] font-semibold text-slate-700 uppercase">
                          {currentNode.fidelity}
                        </span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          </motion.div>
        </AnimatePresence>
      )}

      {/* ================= EDGE TOPOLOGY FOOTER ================= */}
      <div className="flex items-center justify-between pt-6 border-t border-slate-200">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Radio size={16} className="text-slate-500" />
            <div>
              <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">
                Regional Node Load
              </p>
              <p className="text-sm font-black text-slate-900">
                {currentNode.clusterLoad}% Utilization
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Network size={16} className="text-slate-500" />
            <div>
              <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">
                Secure Topology
              </p>
              <p className="text-sm font-black text-slate-900">
                P2P Mesh Protocol Active
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}