import React, { createContext, useContext, useEffect, useState } from "react";

export type TempUnit = "C" | "F";
export type WindUnit = "kmh" | "mph";
export type PressureUnit = "mb" | "in";
export type DistanceUnit = "km" | "mi";

interface UnitSettings {
  temp: TempUnit;
  wind: WindUnit;
  pressure: PressureUnit;
  distance: DistanceUnit;
}

interface UnitContextType {
  units: UnitSettings;
  setUnits: (units: Partial<UnitSettings>) => void;
}

const DEFAULT_UNITS: UnitSettings = {
  temp: "C",
  wind: "kmh",
  pressure: "mb",
  distance: "km",
};

const UnitContext = createContext<UnitContextType | undefined>(undefined);

export const UnitProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [units, setUnitsState] = useState<UnitSettings>(() => {
    const saved = localStorage.getItem("weather-units");
    return saved ? JSON.parse(saved) : DEFAULT_UNITS;
  });

  const setUnits = (newUnits: Partial<UnitSettings>) => {
    setUnitsState((prev) => {
      const updated = { ...prev, ...newUnits };
      localStorage.setItem("weather-units", JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <UnitContext.Provider value={{ units, setUnits }}>
      {children}
    </UnitContext.Provider>
  );
};

export const useUnits = () => {
  const context = useContext(UnitContext);
  if (context === undefined) {
    throw new Error("useUnits must be used within a UnitProvider");
  }
  return context;
};
