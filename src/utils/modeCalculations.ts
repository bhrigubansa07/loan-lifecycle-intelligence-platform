/**
 * Utility functions for applying mode-based calculations to metrics.
 * 
 * These functions transform raw metric values based on the active intelligence mode,
 * affecting smoothing, volatility, reactivity, and thresholds without changing raw data.
 */

import type { ModeConfig } from "../config/modeConfig";

/**
 * Apply mode-based smoothing to a metric value
 */
export function applySmoothing(
  rawValue: number,
  previousValue: number | null,
  smoothingFactor: number
): number {
  if (previousValue === null) return rawValue;
  
  // Exponential smoothing: newValue = (1 - factor) * raw + factor * previous
  return (1 - smoothingFactor) * rawValue + smoothingFactor * previousValue;
}

/**
 * Transform drift velocity based on mode configuration
 * 
 * Raw drift velocity is adjusted for volatility and smoothing based on mode.
 */
export function calculateDriftVelocity(
  rawVelocity: number,
  modeConfig: ModeConfig,
  previousVelocity: number | null = null
): number {
  // Apply volatility multiplier (higher in alpha = more volatile)
  let adjusted = rawVelocity * modeConfig.driftVelocity.volatilityMultiplier;
  
  // Apply smoothing if previous value exists
  if (previousVelocity !== null) {
    adjusted = applySmoothing(
      adjusted,
      previousVelocity,
      modeConfig.driftVelocity.smoothingFactor
    );
  }
  
  return adjusted;
}

/**
 * Transform neural match confidence based on mode configuration
 * 
 * Neural match values are filtered and stabilized based on mode thresholds.
 */
export function calculateNeuralMatch(
  rawMatch: number,
  modeConfig: ModeConfig,
  previousMatch: number | null = null
): number {
  // Apply confidence threshold (stricter in alpha)
  if (rawMatch < modeConfig.neuralMatch.confidenceThreshold) {
    // Drop confidence more aggressively in strict modes
    // Alpha has lowest threshold (95), so more aggressive drop
    const threshold = modeConfig.neuralMatch.confidenceThreshold;
    const dropFactor = threshold >= 95 ? 0.8 : threshold >= 90 ? 0.9 : 0.95;
    rawMatch = rawMatch * dropFactor;
  }
  
  // Filter out micro-fluctuations
  if (previousMatch !== null) {
    const change = Math.abs(rawMatch - previousMatch);
    if (change < modeConfig.neuralMatch.microFluctuationThreshold) {
      // Ignore small changes (more stable in gamma)
      return previousMatch;
    }
  }
  
  // Apply stability factor (smoothing)
  if (previousMatch !== null) {
    return applySmoothing(
      rawMatch,
      previousMatch,
      1 - modeConfig.neuralMatch.stabilityFactor
    );
  }
  
  return rawMatch;
}

/**
 * Transform health index based on mode configuration
 * 
 * Health index reactivity and smoothing are adjusted based on mode.
 */
export function calculateHealthIndex(
  rawScore: number,
  modeConfig: ModeConfig,
  previousScore: number | null = null
): number {
  // Check if change is significant enough to update
  if (previousScore !== null) {
    const deviation = Math.abs(rawScore - previousScore);
    if (deviation < modeConfig.healthIndex.deviationThreshold) {
      // Change too small, return previous (more strict in gamma)
      return previousScore;
    }
  }
  
  // Apply reactivity factor (how quickly it responds)
  let adjusted = rawScore;
  if (previousScore !== null) {
    const change = rawScore - previousScore;
    // Scale change by reactivity factor (higher in alpha = more reactive)
    adjusted = previousScore + (change * modeConfig.healthIndex.reactivityFactor);
  }
  
  // Apply smoothing
  if (previousScore !== null) {
    adjusted = applySmoothing(
      adjusted,
      previousScore,
      modeConfig.healthIndex.smoothingFactor
    );
  }
  
  return Math.max(0, Math.min(100, adjusted)); // Clamp to 0-100
}

/**
 * Determine if a risk vector should be visible based on mode
 */
export function shouldShowRiskVector(
  riskLevel: "low" | "medium" | "high" | "critical",
  modeConfig: ModeConfig
): boolean {
  // Always show critical risks
  if (riskLevel === "critical") return true;
  
  // Check earlyStageVisible property from config
  if (modeConfig.riskVectors.earlyStageVisible) {
    return true; // Alpha mode shows all risks
  }
  
  // Beta mode: show medium and high
  if (modeConfig.alertThreshold >= 35 && modeConfig.alertThreshold <= 45) {
    return riskLevel === "medium" || riskLevel === "high";
  }
  
  // Gamma mode: only show high (critical already handled above)
  return riskLevel === "high";
}

/**
 * Check if an alert should fire based on mode thresholds
 */
export function shouldTriggerAlert(
  alertValue: number,
  modeConfig: ModeConfig,
  isCritical: boolean = false
): boolean {
  const threshold = isCritical 
    ? modeConfig.criticalThreshold 
    : modeConfig.alertThreshold;
  
  return alertValue >= threshold;
}

