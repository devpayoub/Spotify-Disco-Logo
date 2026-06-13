"use client";

import { useEffect } from "react";

export default function MouseSpotlight() {
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      document.body.style.setProperty("--mouse-x", `${x}%`);
      document.body.style.setProperty("--mouse-y", `${y}%`);
    };
    document.addEventListener("mousemove", handleMouseMove);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none z-[1] spotify-gradient transition-opacity duration-300"
      id="mouse-spotlight"
    ></div>
  );
}
