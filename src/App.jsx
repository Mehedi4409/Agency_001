// src/App.jsx
import React, { useEffect } from "react";
import Lenis from "lenis"
import { Skiper40 } from "./components/ui/skiper-ui/skiper40";

const App = () => {
  // ✅ Initialize Lenis directly inside App
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2, // scroll duration in seconds
      smooth: true,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // default easing
    });

    // Lenis scroll animation frame
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy(); // clean up when component unmounts
    };
  }, []);

  // ✅ Generate 100 boxes
  const boxes = Array.from({ length: 100 }, (_, i) => i + 1);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-wrap justify-center items-center gap-4 p-8">
      <Skiper40></Skiper40>
      {boxes.map((num) => (
        <div
          key={num}
          className="w-96 h-96 flex items-center justify-center bg-white shadow rounded-lg text-xl font-semibold hover:bg-blue-100 transition"
        >
          {num}
        </div>
      ))}
    </div>
  );
};

export default App;
