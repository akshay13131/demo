import { createContext, useState } from "react";

export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  const options = ["light", "dark"];

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        options,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}