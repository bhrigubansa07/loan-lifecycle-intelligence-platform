import { useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Bell,
  Shield,
  Globe,
  BarChart3,
  LogOut,
  Save,
  Mail,
  MessageSquare,
  Hash,
  Smartphone,
  Monitor,
  Zap,
  Lock,
  Eye,
  RefreshCw,
  CheckCircle2,
} from "lucide-react";
import { useUserProfile } from "../contexts/UserProfileContext";
import { useTheme } from "../contexts/ThemeContext";

type SettingsCategory = "identity" | "alerts" | "security" | "data" | "risk";

export default function SettingsView() {
  const { name, designation, setName, setDesignation } = useUserProfile();
  const { theme, setTheme } = useTheme();
  const [activeCategory, setActiveCategory] = useState<SettingsCategory>("identity");

  // Form state
  const [operatorName, setOperatorName] = useState(name);
  const [title, setTitle] = useState(designation || "Principal Risk Architect");
  const [nodeRegion, setNodeRegion] = useState("us-east");
  const [publicKey, setPublicKey] = useState("0x8842...pUlsE");
  const [newPassword, setNewPassword] = useState("");
  const [apiSecret] = useState("••••••••••••••••");
  const [showApiSecret, setShowApiSecret] = useState(false);
  const [criticalThreshold, setCriticalThreshold] = useState(40);

  // Alert channels state
  const [emailEnabled, setEmailEnabled] = useState(true);
  const [smsEnabled, setSmsEnabled] = useState(false);
  const [slackEnabled, setSlackEnabled] = useState(true);
  const [appPushEnabled, setAppPushEnabled] = useState(true);

  const categories = [
    { id: "identity" as SettingsCategory, label: "IDENTITY & PROFILE", icon: User },
    { id: "alerts" as SettingsCategory, label: "ALERT CHANNELS", icon: Bell },
    { id: "security" as SettingsCategory, label: "SECURITY & ACCESS", icon: Shield },
    { id: "data" as SettingsCategory, label: "DATA NODES", icon: Globe },
    { id: "risk" as SettingsCategory, label: "RISK PARAMETERS", icon: BarChart3 },
  ];

  const handleSave = () => {
    // Persist changes to shared profile context so Sidebar and header update
    setName(operatorName.trim() || "V. Subramanian");
    setDesignation(title.trim() || "SR. Risk Analyst");
  };

  const handleLogout = () => {
    // Logout logic here
    console.log("Logging out...");
  };

  return (
    <div className="space-y-6">
      {/* ================= HEADER ================= */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center">
              <Monitor className="text-white" size={20} />
            </div>
            <div>
              <h1 className="text-2xl font-black text-slate-900 dark:text-slate-50 tracking-tight">
                SYSTEM STUDIO
              </h1>
              <p className="text-[10px] font-mono uppercase tracking-widest text-slate-500 dark:text-slate-300 mt-0.5">
                ADMINISTRATIVE CONTROL NODE
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={handleSave}
          className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-[11px] font-black uppercase flex items-center gap-2 hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-500/20"
        >
          <Save size={14} />
          SAVE GLOBAL CONFIG
        </button>
      </div>

      {/* ================= MAIN GRID ================= */}
      <div className="grid grid-cols-[280px_1fr] gap-6 items-start">
        {/* LEFT COLUMN: SETTINGS CATEGORIES */}
        <div className="space-y-1">
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = activeCategory === category.id;
            return (
              <motion.button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                whileHover={{ x: 2 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className={`
                  w-full flex items-center justify-between px-4 py-3 rounded-xl text-left
                  text-sm font-semibold transition-all
                  ${
                    isActive
                      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20"
                      : "text-slate-600 hover:bg-slate-100"
                  }
                `}
              >
                <div className="flex items-center gap-3">
                  <Icon size={18} />
                  <span>{category.label}</span>
                </div>
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    →
                  </motion.div>
                )}
              </motion.button>
            );
          })}

          {/* Terminate Session */}
          <motion.button
            onClick={handleLogout}
            whileHover={{ x: 2 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-left text-sm font-semibold bg-rose-50 text-rose-700 hover:bg-rose-100 transition-colors mt-4"
          >
            <div className="flex items-center gap-3">
              <LogOut size={18} />
              <div>
                <div>TERMINATE SESSION</div>
                <div className="text-[10px] font-bold uppercase mt-0.5">
                  LOGOUT FROM ENGINE
                </div>
              </div>
            </div>
          </motion.button>
        </div>

        {/* RIGHT COLUMN: SETTINGS CONTENT */}
        <div className="space-y-6">
          {/* IDENTITY & PROFILE */}
          {activeCategory === "identity" && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              {/* Operator Identity Card */}
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
                <h3 className="text-[11px] font-black uppercase tracking-widest text-slate-900 mb-6">
                  OPERATOR IDENTITY
                </h3>

                <div className="flex items-start gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center relative">
                    <span className="text-slate-600 font-bold text-lg">VS</span>
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-indigo-600 flex items-center justify-center border-2 border-white">
                      <Monitor size={10} className="text-white" />
                    </div>
                  </div>
                  <div className="flex-1 space-y-4">
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-slate-500 font-black mb-2 block">
                        OPERATOR NAME
                      </label>
                      <input
                        type="text"
                        value={operatorName}
                        onChange={(e) => setOperatorName(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-slate-500 font-black mb-2 block">
                        DESIGNATION
                      </label>
                      <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-slate-500 font-black mb-2 block">
                        NODE REGION
                      </label>
                      <div className="relative">
                        <select
                          value={nodeRegion}
                          onChange={(e) => setNodeRegion(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 appearance-none cursor-pointer"
                        >
                          <option value="us-east">US-East (Global HQ)</option>
                          <option value="eu-central">EU-Central (Sovereignty)</option>
                          <option value="apac-south">APAC-South (Distributed)</option>
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                          <span className="text-slate-400">▼</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-slate-500 font-black mb-2 block">
                        PUBLIC ENCRYPTION KEY
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={publicKey}
                          onChange={(e) => setPublicKey(e.target.value)}
                          className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                        />
                        <button className="p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors">
                          →
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* ALERT CHANNELS */}
          {activeCategory === "alerts" && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <Bell size={16} className="text-slate-600" />
                    <h3 className="text-[11px] font-black uppercase tracking-widest text-slate-900">
                      SIGNAL CHANNELS
                    </h3>
                  </div>
                  <p className="text-[10px] text-slate-500 font-semibold">
                    LAST MODIFIED: TODAY, 09:42
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Email Dispatch */}
                  <AlertChannelCard
                    icon={Mail}
                    title="EMAIL DISPATCH"
                    description="DETAILED PDF RISK REPORTS"
                    enabled={emailEnabled}
                    onToggle={setEmailEnabled}
                  />

                  {/* SMS Critical */}
                  <AlertChannelCard
                    icon={MessageSquare}
                    title="SMS CRITICAL"
                    description="EMERGENCY THRESHOLD ALERTS"
                    enabled={smsEnabled}
                    onToggle={setSmsEnabled}
                  />

                  {/* Slack Webhook */}
                  <AlertChannelCard
                    icon={Hash}
                    title="SLACK WEBHOOK"
                    description="REAL-TIME DRIFT ACTIVITY"
                    enabled={slackEnabled}
                    onToggle={setSlackEnabled}
                  />

                  {/* App Push */}
                  <AlertChannelCard
                    icon={Smartphone}
                    title="APP PUSH"
                    description="MOBILE COMMAND SIGNALS"
                    enabled={appPushEnabled}
                    onToggle={setAppPushEnabled}
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* SECURITY & ACCESS */}
          {activeCategory === "security" && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              {/* Access Integrity */}
              <div className="bg-slate-900 rounded-3xl border border-slate-800 shadow-sm p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Smartphone size={20} className="text-indigo-400" />
                  <h3 className="text-[11px] font-black uppercase tracking-widest text-white">
                    Multi-Factor Protocol
                  </h3>
                </div>
                <p className="text-sm text-slate-300 mb-4 leading-relaxed">
                  Secondary verification required for all destructive actions or export commands.
                </p>
                <button className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-[10px] font-black uppercase flex items-center gap-2">
                  <CheckCircle2 size={12} />
                  PROTOCOL ACTIVE
                </button>
              </div>

              {/* Update Master Password */}
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
                <h3 className="text-[11px] font-black uppercase tracking-widest text-slate-900 mb-4">
                  UPDATE MASTER PASSWORD
                </h3>
                <div className="relative">
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter new secret"
                    className="w-full px-4 py-2.5 pr-12 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                  <Lock size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />
                </div>
              </div>

              {/* API Access Secret */}
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
                <h3 className="text-[11px] font-black uppercase tracking-widest text-slate-900 mb-4">
                  API ACCESS SECRET
                </h3>
                <div className="flex items-center gap-2">
                  <input
                    type={showApiSecret ? "text" : "password"}
                    value={apiSecret}
                    readOnly
                    className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-900 font-mono"
                  />
                  <button
                    onClick={() => setShowApiSecret(!showApiSecret)}
                    className="p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors"
                  >
                    <Eye size={16} className="text-slate-600" />
                  </button>
                  <button className="p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors">
                    <RefreshCw size={16} className="text-slate-600" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* DATA NODES */}
          {activeCategory === "data" && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <Globe size={16} className="text-slate-600" />
                    <h3 className="text-[11px] font-black uppercase tracking-widest text-slate-900">
                      INFRASTRUCTURE NODES
                    </h3>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200">
                    <Zap size={12} className="text-emerald-600" />
                    <span className="text-[9px] font-bold text-emerald-700 uppercase">
                      CLUSTER HEALTHY
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <DataNodeCard
                    name="US-East Production"
                    location="NORTHERN VIRGINIA"
                    latency="14ms"
                    certainty="99.9%"
                    status="healthy"
                  />
                  <DataNodeCard
                    name="EU-Central Failover"
                    location="FRANKFURT"
                    latency="28ms"
                    certainty="98.2%"
                    status="standby"
                  />
                  <DataNodeCard
                    name="APAC Distributed"
                    location="SINGAPORE"
                    latency="4ms"
                    certainty="99.9%"
                    status="healthy"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* RISK PARAMETERS */}
          {activeCategory === "risk" && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              {/* Risk Arithmetic */}
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
                <div className="flex items-center gap-2 mb-6">
                  <BarChart3 size={16} className="text-slate-600" />
                  <h3 className="text-[11px] font-black uppercase tracking-widest text-slate-900">
                    RISK ARITHMETIC
                  </h3>
                </div>

                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-[10px] uppercase tracking-widest text-slate-500 font-black">
                      CRITICAL HEALTH THRESHOLD
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[9px] font-bold uppercase">
                        VALIDATED MODEL
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                    SYSTEM-WIDE BOUNDARY FOR HIGH-RISK CATEGORIZATION AND KINETIC ACCELERATION TRIGGERS.
                  </p>

                  <div className="relative mb-2">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={criticalThreshold}
                      onChange={(e) => setCriticalThreshold(Number(e.target.value))}
                      className="w-full h-3 bg-slate-200 rounded-full appearance-none cursor-pointer slider"
                      style={{
                        background: `linear-gradient(to right, #4f46e5 0%, #4f46e5 ${criticalThreshold}%, #e2e8f0 ${criticalThreshold}%, #e2e8f0 100%)`,
                      }}
                    />
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] text-slate-500 font-semibold">
                      MAXIMUM RISK TOLERANCE
                    </span>
                    <span className="text-[10px] text-slate-500 font-semibold">
                      CONSERVATIVE FLOOR
                    </span>
                  </div>

                  <div className="text-right">
                    <p className="text-3xl font-black text-indigo-600">
                      {criticalThreshold} pts
                    </p>
                  </div>
                </div>
              </div>

              {/* Risk Cards */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-amber-50 rounded-2xl border border-amber-200 p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <Bell size={16} className="text-amber-600" />
                    <h4 className="text-[11px] font-black uppercase tracking-widest text-amber-900">
                      DRIFT SENSITIVITY
                    </h4>
                  </div>
                  <p className="text-xs text-amber-800 leading-relaxed">
                    "Trigger early warning signals if a facility deviates 20% from its 60-day moving risk average."
                  </p>
                </div>

                <div className="bg-emerald-50 rounded-2xl border border-emerald-200 p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <Shield size={16} className="text-emerald-600" />
                    <h4 className="text-[11px] font-black uppercase tracking-widest text-emerald-900">
                      AUTO-RECAPTURE LOGIC
                    </h4>
                  </div>
                  <p className="text-xs text-emerald-800 leading-relaxed">
                    "Enable automated grace periods for 'Stationary Anchor' signatures with {'>'}95% confidence."
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* ================= HIGH-PERFORMANCE STUDIO ================= */}
      <div className="bg-slate-900 rounded-3xl border border-slate-800 shadow-sm p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/20 rounded-full blur-3xl" />
        <div className="relative z-10">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-xl font-black text-white mb-2">
                HIGH-PERFORMANCE STUDIO
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                OPTIMIZED RENDERING FOR HIGH-LATENCY ENVIRONMENTS AND HIGH-DENSITY RISK MONITORING ROOMS.
              </p>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setTheme("light")}
                  className={`px-5 py-2.5 rounded-xl text-sm font-black uppercase transition ${
                    theme === "light"
                      ? "bg-white text-slate-900 shadow-lg"
                      : "bg-slate-800 text-slate-400 hover:bg-slate-700"
                  }`}
                >
                  LIGHT INTERFACE
                </button>
                <button
                  onClick={() => setTheme("dark")}
                  className={`px-5 py-2.5 rounded-xl text-sm font-black uppercase transition ${
                    theme === "dark"
                      ? "bg-white text-slate-900 shadow-lg"
                      : "bg-slate-800 text-slate-400 hover:bg-slate-700"
                  }`}
                >
                  DARK STUDIO
                </button>
              </div>
            </div>
            <div className="ml-6">
              <div className="w-16 h-16 rounded-xl bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30">
                <Zap size={24} className="text-indigo-400" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ================= ALERT CHANNEL CARD ================= */

interface AlertChannelCardProps {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  title: string;
  description: string;
  enabled: boolean;
  onToggle: (enabled: boolean) => void;
}

function AlertChannelCard({
  icon: Icon,
  title,
  description,
  enabled,
  onToggle,
}: AlertChannelCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center">
          <Icon size={18} className="text-slate-600" />
        </div>
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={enabled}
            onChange={(e) => onToggle(e.target.checked)}
            className="sr-only peer"
          />
          <div
            className={`
              w-11 h-6 rounded-full transition-colors duration-200
              ${enabled ? "bg-indigo-600" : "bg-slate-300"}
            `}
          >
            <div
              className={`
                w-5 h-5 rounded-full bg-white transition-transform duration-200 mt-0.5 ml-0.5
                ${enabled ? "translate-x-5" : "translate-x-0"}
              `}
            />
          </div>
        </label>
      </div>
      <h4 className="text-[11px] font-black uppercase tracking-widest text-slate-900 mb-1">
        {title}
      </h4>
      <p className="text-[10px] text-slate-500 font-semibold">{description}</p>
    </div>
  );
}

/* ================= DATA NODE CARD ================= */

interface DataNodeCardProps {
  name: string;
  location: string;
  latency: string;
  certainty: string;
  status: "healthy" | "standby";
}

function DataNodeCard({
  name,
  location,
  latency,
  certainty,
  status,
}: DataNodeCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5">
      <div className="flex items-center gap-2 mb-3">
        <span
          className={`h-2 w-2 rounded-full ${
            status === "healthy" ? "bg-emerald-500" : "bg-slate-400"
          }`}
        />
        <h4 className="text-[11px] font-black uppercase tracking-widest text-slate-900">
          {name}
        </h4>
      </div>
      <p className="text-[10px] text-slate-500 font-semibold mb-4">{location}</p>
      <div className="space-y-2 mb-4">
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-slate-500 font-semibold">LATENCY</span>
          <span className="text-sm font-black text-slate-900">{latency}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-slate-500 font-semibold">CERTAINTY</span>
          <span className="text-sm font-black text-slate-900">{certainty}</span>
        </div>
      </div>
      <button className="w-full px-3 py-2 rounded-xl bg-slate-100 text-slate-700 text-[10px] font-black uppercase flex items-center justify-center gap-2 hover:bg-slate-200 transition-colors">
        <RefreshCw size={12} />
        TEST SIGNAL
      </button>
    </div>
  );
}
