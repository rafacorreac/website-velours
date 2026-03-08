"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { ColorKey, DEFAULT_COLOR } from "@/lib/themes";

interface ColorContextValue {
  color: ColorKey;
  setColor: (color: ColorKey) => void;
}

const ColorContext = createContext<ColorContextValue>({
  color: DEFAULT_COLOR,
  setColor: () => {},
});

export function ColorProvider({ children }: { children: React.ReactNode }) {
  const [color, setColorState] = useState<ColorKey>(DEFAULT_COLOR);

  useEffect(() => {
    const saved = localStorage.getItem("velours-color") as ColorKey | null;
    if (saved) setColorState(saved);
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    if (color === "amber") {
      html.removeAttribute("data-color");
    } else {
      html.setAttribute("data-color", color);
    }
    localStorage.setItem("velours-color", color);
  }, [color]);

  const setColor = (c: ColorKey) => setColorState(c);

  return (
    <ColorContext.Provider value={{ color, setColor }}>
      {children}
    </ColorContext.Provider>
  );
}

export const useColor = () => useContext(ColorContext);
