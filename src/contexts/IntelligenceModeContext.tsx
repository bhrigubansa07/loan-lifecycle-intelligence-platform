import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import type { IntelligenceMode } from "../config/modeConfig";
import { getModeConfig } from "../config/modeConfig";

interface IntelligenceModeContextType {
  mode: IntelligenceMode;
  setMode: (mode: IntelligenceMode) => void;
  config: ReturnType<typeof getModeConfig>;
}

const IntelligenceModeContext = createContext<IntelligenceModeContextType | undefined>(undefined);

export function IntelligenceModeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<IntelligenceMode>("alpha");
  const config = getModeConfig(mode);

  return (
    <IntelligenceModeContext.Provider value={{ mode, setMode, config }}>
      {children}
    </IntelligenceModeContext.Provider>
  );
}

export function useIntelligenceMode() {
  const context = useContext(IntelligenceModeContext);
  if (context === undefined) {
    throw new Error("useIntelligenceMode must be used within IntelligenceModeProvider");
  }
  return context;
}

