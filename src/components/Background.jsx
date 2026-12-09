import { useEffect, useState } from "react";

export const BackgroundAnimations = () => {
  const [stars, setStars] = useState([]);

  useEffect(() => {
    const countStars = Math.min(80, Math.floor((window.innerWidth * window.innerHeight) / 14000));
    const palette = [
      "hsl(var(--primary))",
      "rgba(99, 102, 241, 0.55)",
      "rgba(236, 72, 153, 0.45)"
    ];

    const newStars = Array.from({ length: countStars }, (_, i) => ({
      id: i,
      size: Math.random() * 3 + 1.5,
      x: Math.random() * 100,
      y: Math.random() * 100,
      opacity: Math.random() * 0.35 + 0.15,
      animationDuration: Math.random() * 5 + 3,
      animationDelay: Math.random() * 2,
      color: palette[i % palette.length]
    }));

    setStars(newStars);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {stars.map((item) => (
        <div
          key={item.id}
          className="absolute rounded-full animate-float"
          style={{
            width: `${item.size}px`,
            height: `${item.size}px`,
            left: `${item.x}%`,
            top: `${item.y}%`,
            opacity: item.opacity,
            background: item.color,
            animationDuration: `${item.animationDuration}s`,
            animationDelay: `${item.animationDelay}s`
          }}
        />
      ))}
    </div>
  );
};
