/**
 * Centralized configuration for operational intelligence modes.
 * 
 * Modes affect how metrics are calculated, smoothed, filtered, and alerted,
 * but DO NOT change raw data. Think of modes as different "lenses" on the same data.
 */

export type IntelligenceMode = "alpha" | "beta" | "gamma";

export interface ModeConfig {
  // Mode metadata
  label: string;
  description: string;
  tooltip: {
    title: string;
    bullets: string[];
  };
  
  // Sampling & refresh behavior
  refreshRate: number; // milliseconds between updates
  timeWindow: number; // days for rolling calculations
  
  // Smoothing & aggregation
  smoothingFactor: number; // 0-1, higher = more smoothing
  aggregationWindow: number; // days for aggregating metrics
  
  // Alert sensitivity
  alertThreshold: number; // 0-100, lower = more sensitive
  criticalThreshold: number; // 0-100, for critical alerts only
  
  // Metric-specific multipliers
  driftVelocity: {
    volatilityMultiplier: number; // Higher = more volatile
    smoothingFactor: number; // 0-1, higher = smoother
    windowDays: number; // Rolling window size
  };
  
  neuralMatch: {
    confidenceThreshold: number; // 0-100, minimum confidence
    stabilityFactor: number; // 0-1, higher = more stable
    microFluctuationThreshold: number; // Ignore changes below this
  };
  
  healthIndex: {
    reactivityFactor: number; // 0-1, higher = more reactive
    smoothingFactor: number; // 0-1, higher = smoother
    deviationThreshold: number; // Minimum change to trigger update
  };
  
  riskVectors: {
    earlyStageVisible: boolean; // Show yellow/orange states
    sensitivityMultiplier: number; // Higher = more sensitive
  };
  
  // UI indicators
  uiLabel: string;
  uiColor: string;
  uiGlow?: boolean; // Pulse/glow effects
}

export const modeConfig: Record<IntelligenceMode, ModeConfig> = {
  alpha: {
    label: "Alpha Mode",
    description: "Real-Time Intelligence",
    tooltip: {
      title: "Alpha Mode — Real-Time Intelligence",
      bullets: [
        "Live monitoring with maximum sensitivity",
        "Early anomaly detection enabled",
        "Early alerts for proactive intervention",
        "Higher compute usage for real-time processing"
      ]
    },
    refreshRate: 500, // Fastest refresh
    timeWindow: 1, // 1 day rolling window
    smoothingFactor: 0.1, // Minimal smoothing
    aggregationWindow: 1, // 1 day aggregation
    alertThreshold: 20, // Low threshold = high sensitivity
    criticalThreshold: 50,
    driftVelocity: {
      volatilityMultiplier: 1.5, // More volatile
      smoothingFactor: 0.2, // Minimal smoothing
      windowDays: 1, // Short window
    },
    neuralMatch: {
      confidenceThreshold: 95, // Strict threshold
      stabilityFactor: 0.3, // Less stable (more reactive)
      microFluctuationThreshold: 0.1, // Sensitive to small changes
    },
    healthIndex: {
      reactivityFactor: 0.9, // Highly reactive
      smoothingFactor: 0.2, // Minimal smoothing
      deviationThreshold: 0.5, // Reacts to small changes
    },
    riskVectors: {
      earlyStageVisible: true, // Show early warnings
      sensitivityMultiplier: 1.5, // High sensitivity
    },
    uiLabel: "Live",
    uiColor: "indigo",
    uiGlow: true,
  },
  
  beta: {
    label: "Beta Mode",
    description: "Balanced Monitoring",
    tooltip: {
      title: "Beta Mode — Balanced Monitoring",
      bullets: [
        "Optimized performance with noise reduction",
        "Stable daily monitoring",
        "Actionable alerts only",
        "Recommended default for production use"
      ]
    },
    refreshRate: 2000, // Moderate refresh
    timeWindow: 7, // 7 day rolling window
    smoothingFactor: 0.5, // Moderate smoothing
    aggregationWindow: 3, // 3 day aggregation
    alertThreshold: 40, // Balanced threshold
    criticalThreshold: 60,
    driftVelocity: {
      volatilityMultiplier: 1.0, // Normal volatility
      smoothingFactor: 0.5, // Moderate smoothing
      windowDays: 7, // Medium window
    },
    neuralMatch: {
      confidenceThreshold: 90, // Balanced threshold
      stabilityFactor: 0.6, // Moderate stability
      microFluctuationThreshold: 0.5, // Ignore small fluctuations
    },
    healthIndex: {
      reactivityFactor: 0.6, // Moderate reactivity
      smoothingFactor: 0.5, // Moderate smoothing
      deviationThreshold: 1.0, // Reacts to meaningful changes
    },
    riskVectors: {
      earlyStageVisible: false, // Only meaningful risks
      sensitivityMultiplier: 1.0, // Normal sensitivity
    },
    uiLabel: "Balanced",
    uiColor: "amber",
    uiGlow: false,
  },
  
  gamma: {
    label: "Gamma Mode",
    description: "Conservative View",
    tooltip: {
      title: "Gamma Mode — Conservative View",
      bullets: [
        "Critical alerts only",
        "Aggregated insights over long windows",
        "Heavy smoothing for executive view",
        "Lowest compute cost"
      ]
    },
    refreshRate: 5000, // Slowest refresh
    timeWindow: 30, // 30 day rolling window
    smoothingFactor: 0.9, // Heavy smoothing
    aggregationWindow: 14, // 14 day aggregation
    alertThreshold: 70, // High threshold = low sensitivity
    criticalThreshold: 85,
    driftVelocity: {
      volatilityMultiplier: 0.5, // Less volatile
      smoothingFactor: 0.9, // Heavy smoothing
      windowDays: 30, // Long window
    },
    neuralMatch: {
      confidenceThreshold: 85, // More lenient
      stabilityFactor: 0.9, // Very stable
      microFluctuationThreshold: 2.0, // Ignore most fluctuations
    },
    healthIndex: {
      reactivityFactor: 0.3, // Less reactive
      smoothingFactor: 0.9, // Heavy smoothing
      deviationThreshold: 3.0, // Only major changes
    },
    riskVectors: {
      earlyStageVisible: false, // Critical only
      sensitivityMultiplier: 0.5, // Low sensitivity
    },
    uiLabel: "Conservative",
    uiColor: "violet",
    uiGlow: false,
  },
};

/**
 * Get the active mode configuration
 */
export function getModeConfig(mode: IntelligenceMode): ModeConfig {
  return modeConfig[mode];
}

