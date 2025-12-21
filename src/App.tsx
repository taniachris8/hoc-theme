import "./App.css";
import { useState, useEffect } from "react";
import { ThemedButton } from "./components/ThemedButton";
import type { ThemeType } from "./types";

function App() {
  const [theme, setTheme] = useState<ThemeType>("light");

  const handleClick = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  return (
    <>
      <button
        className={`switch-btn ${theme}`}
        onClick={handleClick}>{`Переключить тему (сейчас: ${theme})`}</button>
      <ThemedButton theme={theme} />
    </>
  );
}

export default App;
