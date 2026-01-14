import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LayoutGrid,
  CreditCard,
  Bell,
  Settings,
  ChevronRight,
  FlaskConical,
} from "lucide-react";
import { useUserProfile } from "../../contexts/UserProfileContext";
import { useTheme } from "../../contexts/ThemeContext";

const navItem =
  "flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition relative";

const navActive = "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20";

export default function Sidebar() {
  const { name, designation, initials } = useUserProfile();
  const { theme } = useTheme();

  const inactiveNav =
    theme === "dark"
      ? "text-slate-300 hover:bg-slate-800"
      : "text-slate-600 hover:bg-slate-100";

  return (
    <motion.aside
      initial={{ x: -260, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={`
        fixed top-0 left-0
        h-screen w-[260px]
        min-w-[260px]
        max-w-[260px]
        flex-shrink-0
        z-50
        overflow-y-auto
        flex flex-col
        ${
          theme === "dark"
            ? "bg-slate-950 border-r border-slate-800"
            : "bg-[#f7f8fb] border-r border-slate-200"
        }
      `}
    >
      {/* LOGO */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="px-6 py-6"
      >
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ scale: 1.05, rotate: 5 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
            className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center cursor-pointer"
          >
            <div className="grid grid-cols-2 gap-0.5">
              <div className="w-1.5 h-1.5 bg-white rounded-sm" />
              <div className="w-1.5 h-1.5 bg-white rounded-sm" />
              <div className="w-1.5 h-1.5 bg-white rounded-sm" />
              <div className="w-1.5 h-1.5 bg-white rounded-sm" />
            </div>
          </motion.div>
          <span
            className={`font-black text-base uppercase tracking-tight ${
              theme === "dark" ? "text-slate-50" : "text-slate-900"
            }`}
          >
            Lifecycle Intelligence
          </span>
        </div>
      </motion.div>

      {/* NAV */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.15 }}
        className="px-6 mb-4"
      >
        <p
          className={`text-[10px] uppercase tracking-widest font-black mb-2 ${
            theme === "dark" ? "text-slate-500" : "text-slate-400"
          }`}
        >
          Main Navigation
        </p>
        <nav className="space-y-1">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `${navItem} ${isActive ? navActive : inactiveNav}`
            }
          >
            {({ isActive }) => (
              <motion.div
                className="flex items-center gap-3 w-full"
                whileHover={{ x: 2 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                <motion.div
                  animate={isActive ? { scale: 1.1 } : { scale: 1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <LayoutGrid size={18} />
                </motion.div>
                <span>Dashboard</span>
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="ml-auto"
                  >
                    <ChevronRight size={16} />
                  </motion.div>
                )}
              </motion.div>
            )}
          </NavLink>

          <NavLink
            to="/loans"
            className={({ isActive }) =>
              `${navItem} ${isActive ? navActive : inactiveNav}`
            }
          >
            {({ isActive }) => (
              <motion.div
                className="flex items-center gap-3 w-full"
                whileHover={{ x: 2 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                <motion.div
                  animate={isActive ? { scale: 1.1 } : { scale: 1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <CreditCard size={18} />
                </motion.div>
                <span>Loans</span>
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="ml-auto"
                  >
                    <ChevronRight size={16} />
                  </motion.div>
                )}
              </motion.div>
            )}
          </NavLink>

          <NavLink
            to="/alerts"
            className={({ isActive }) =>
              `${navItem} ${isActive ? navActive : inactiveNav}`
            }
          >
            {({ isActive }) => (
              <motion.div
                className="flex items-center gap-3 w-full"
                whileHover={{ x: 2 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                <motion.div
                  animate={isActive ? { scale: 1.1 } : { scale: 1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <Bell size={18} />
                </motion.div>
                <span>Alerts</span>
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="ml-auto"
                  >
                    <ChevronRight size={16} />
                  </motion.div>
                )}
              </motion.div>
            )}
          </NavLink>

          <NavLink
            to="/simulate"
            className={({ isActive }) =>
              `${navItem} ${isActive ? navActive : inactiveNav}`
            }
          >
            {({ isActive }) => (
              <motion.div
                className="flex items-center gap-3 w-full"
                whileHover={{ x: 2 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                <motion.div
                  animate={isActive ? { scale: 1.1 } : { scale: 1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <FlaskConical size={18} />
                </motion.div>
                <span>Simulate</span>
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="ml-auto"
                  >
                    <ChevronRight size={16} />
                  </motion.div>
                )}
              </motion.div>
            )}
          </NavLink>

          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `${navItem} ${isActive ? navActive : inactiveNav}`
            }
          >
            {({ isActive }) => (
              <motion.div
                className="flex items-center gap-3 w-full"
                whileHover={{ x: 2 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                <motion.div
                  animate={isActive ? { scale: 1.1 } : { scale: 1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <Settings size={18} />
                </motion.div>
                <span>Settings</span>
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="ml-auto"
                  >
                    <ChevronRight size={16} />
                  </motion.div>
                )}
              </motion.div>
            )}
          </NavLink>
        </nav>
      </motion.div>

      {/* USER PROFILE */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
        className={`mt-auto px-6 py-6 border-t ${
          theme === "dark" ? "border-slate-800" : "border-slate-200"
        }`}
      >
        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
          className="flex items-center gap-3 cursor-pointer"
        >
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
            className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
              theme === "dark" ? "bg-slate-800" : "bg-slate-300"
            }`}
          >
            <span
              className={`font-bold text-sm ${
                theme === "dark" ? "text-slate-100" : "text-slate-600"
              }`}
            >
              {initials}
            </span>
          </motion.div>
          <div className="flex-1 min-w-0">
            <p
              className={`text-sm font-semibold truncate ${
                theme === "dark" ? "text-slate-50" : "text-slate-900"
              }`}
            >
              {name}
            </p>
            <p
              className={`text-[10px] uppercase tracking-wider font-bold ${
                theme === "dark" ? "text-slate-400" : "text-slate-500"
              }`}
            >
              {designation}
            </p>
          </div>
        </motion.div>
      </motion.div>
    </motion.aside>
  );
}