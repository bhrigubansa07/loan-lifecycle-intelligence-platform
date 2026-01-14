import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

interface UserProfileState {
  name: string;
  designation: string;
  initials: string;
  setName: (name: string) => void;
  setDesignation: (designation: string) => void;
}

const UserProfileContext = createContext<UserProfileState | undefined>(
  undefined
);

export function UserProfileProvider({ children }: { children: ReactNode }) {
  const [name, setName] = useState("V. Subramanian");
  const [designation, setDesignation] = useState("SR. Risk Analyst");

  const initials =
    name
      .split(" ")
      .filter(Boolean)
      .map((part) => part[0])
      .join("")
      .slice(0, 2) || "VS";

  return (
    <UserProfileContext.Provider
      value={{ name, designation, initials, setName, setDesignation }}
    >
      {children}
    </UserProfileContext.Provider>
  );
}

export function useUserProfile() {
  const ctx = useContext(UserProfileContext);
  if (!ctx) {
    throw new Error("useUserProfile must be used within a UserProfileProvider");
  }
  return ctx;
}

