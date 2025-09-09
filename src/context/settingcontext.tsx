// context/SettingsContext.tsx
import React, { createContext, useState, useContext } from "react";

type SettingsType = {
  unit: "metric" | "imperial";
  setUnit: (unit: "metric" | "imperial") => void;
  category: string;
  setCategory: (cat: string) => void;
};

const SettingsContext = createContext<SettingsType | null>(null);

export const SettingsProvider = ({ children }: { children: React.ReactNode }) => {
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");
  const [category, setCategory] = useState<string>("general");

  return (
    <SettingsContext.Provider value={{ unit, setUnit, category, setCategory }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used within SettingsProvider");
  return ctx;
};
