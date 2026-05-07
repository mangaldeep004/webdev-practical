import { useTheme } from "./Component/usetheme.jsx";

export default function App() {
  const { isDark, toggle } = useTheme();

  return (
    <div style={{
      height: "100vh",
      background: isDark ? "black" : "white",
      color: isDark ? "white" : "black",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: "1rem",
    }}>
      <h2>Theme: {isDark ? "Dark" : "Light"}</h2>
      <button onClick={toggle}>Toggle</button>
    </div>
  );
}