import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

export default function Themebox() {
  const { theme, setTheme, options } = useContext(ThemeContext);

  return (
    <>
      <select
        value={theme}
        onChange={(e) => setTheme(e.target.value)}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>

      <div
        style={{
          width: "250px",
          height: "150px",
          marginTop: "20px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: theme === "dark" ? "black" : "white",
          color: theme === "dark" ? "white" : "black",
          border: "1px solid black",
        }}
      >
        {theme.toUpperCase()} MODE
      </div>
    </>
  );
}