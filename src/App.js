import logo from "./logo.svg";
import "./App.css";
// import Dark from "./Dark.js";
import Navbar from "./Navbar.js";
import react, { useState } from "react";
function App() {
  const [mode, setMode] = useState("dark");
  const [message, setMessage] = useState(" Enable Light Mode ");
  //whether the dark Mode enabled or not

  const toggleMode = () => {
    if (mode === "light") {
      setMessage("Enable Light Mode");
      setMode("#112259");
      document.body.style.background = "#112259";
    } else {
      setMessage("Enable  Blue Dark Mode");
      setMode("light");
      document.body.style.background = "white";
    }
  };

  // const textChange = () => {
  //   if (text === "Light Mode Enabled") {
  //     setText = "Dark Mode Enabled";
  //   } else {
  //     setText = "Light Mode Enabled";
  //   }
  // };
  return (
    <>
      <div className="container mx-3"></div>
      <Navbar
        className="container mx-1"
        mode={mode}
        toggleMode={toggleMode}
        message={message}
      />
    </>
  );
}
export default App;
