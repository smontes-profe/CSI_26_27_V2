import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex min-h-screen items-center justify-center bgslate-900">
      <h1 className="rounded-xl bg-emerald-500 px-6 py-4 text-3xl fontbold text-white shadow-lg">
        ¡Tailwind funciona!
      </h1>
    </div>
  );
}

export default App;
