import { useState } from "react";
import { useParams } from "react-router-dom";

import HealthOverviewCard from "../components/HealthOverviewCard";
import RiskVectorsCard from "../components/RiskVectorsCard";
import IntelligenceChart from "../components/IntelligenceChart";
import DecisionSimulationCard from "../components/DecisionSimulationCard";
import ImpactAnalysisCard from "../components/ImpactAnalysisCard";
import type { ScenarioKey } from "../components/DecisionSimulationCard";
import { companies } from "../data/companies";

/* ================= COMPONENT ================= */

export default function CompanyView() {
  const { companyId } = useParams<{ companyId: string }>();

  const company = companyId ? companies[companyId as keyof typeof companies] : null;

  if (!company) {
    return (
      <div className="p-8 text-sm text-slate-500">
        Company not found
      </div>
    );
  }

  const [scenarioState, setScenarioState] = useState<
    Record<ScenarioKey, boolean>
  >({
    miss: false,
    delay: false,
    income: false,
    restructure: false,
    reminder: false,
  });

  const toggleScenario = (key: ScenarioKey) => {
    setScenarioState((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const activeCount = Object.values(scenarioState).filter(Boolean).length;

  return (
    <div className="px-6 py-6 space-y-6">
      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">
          {company.name}
        </h1>
        <p className="text-sm text-slate-500">
          {company.loanId} · Corporate Working Capital Facility
        </p>
      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-[360px_1fr] gap-6 items-start">
        {/* LEFT */}
        <div className="space-y-4">
          <HealthOverviewCard
            healthIndex={company.healthIndex}
            exposure={company.exposure}
            monthlyEmi={company.monthlyEmi}
            remainingMonths={company.remainingMonths}
            repaidPercent={company.repaidPercent}
            driftSignature={company.driftSignature}
          />
          <RiskVectorsCard riskVectors={company.riskVectors} />
        </div>

        {/* RIGHT */}
        <div className="space-y-6">
          <IntelligenceChart
            healthIndex={company.healthIndex}
            scenarioState={scenarioState}
          />

          <div className="grid grid-cols-2 gap-8 items-stretch">
            <DecisionSimulationCard
              state={scenarioState}
              onToggle={toggleScenario}
            />
            <ImpactAnalysisCard
              activeCount={activeCount}
              impact={company.impact}
            />
          </div>
        </div>
      </div>
    </div>
  );
}