import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";
import { useTheme } from "../../contexts/ThemeContext";

export default function PageShell() {
  const location = useLocation();
  const { theme } = useTheme();

  return (
    <div
      className={
        theme === "dark"
          ? "bg-slate-950 text-slate-50"
          : "bg-slate-50 text-slate-900"
      }
    >
      {/* FIXED SIDEBAR */}
      <Sidebar />

      {/* FIXED TOP BAR */}
      <TopBar />

      {/* SCROLLABLE CONTENT */}
      <main
        className={`
          ml-[260px]
          pt-[88px]
          px-6
          pb-10
          min-h-screen
          ${theme === "dark" ? "bg-slate-900" : "bg-slate-50"}
        `}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{
              duration: 0.25,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}