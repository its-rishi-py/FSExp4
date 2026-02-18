import { useSelector, useDispatch } from "react-redux";
import { toggleTheme } from "./themeSlice";

function App() {
  const mode = useSelector((state) => state.theme.mode);
  const dispatch = useDispatch();

  const style = {
    backgroundColor: mode === "light" ? "#ffffff" : "#121212",
    color: mode === "light" ? "#000000" : "#ffffff",
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
    transition: "all 0.3s ease",
  };

  return (
    <div style={style}>
      <h1>{mode.toUpperCase()} MODE</h1>

      <button
        onClick={() => dispatch(toggleTheme())}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer",
          marginTop: "20px",
        }}
      >
        Toggle Theme
      </button>
    </div>
  );
}

export default App;
