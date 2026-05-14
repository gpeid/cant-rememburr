import { useRef, useState, useCallback } from "react";
const Dial = ({ dialCount, onDialChange }) => {
  const [angle, setAngle] = useState(0);
  const knobRef = useRef<HTMLDivElement>(null);

  const throttle = (func, delay) => {
    let timeout = null;
    return (...args) => {
      if (!timeout) {
        func(...args);
        timeout = setTimeout(() => {
          timeout = null;
        }, delay);
      }
    };
  };

  const throttledLog = useCallback(
    throttle((angle: number) => {
      console.log("Throttled Angle:", angle, angle / 30);
    }, 500),
    [],
  );

  const handleMouseMove = (e: MouseEvent) => {
    // 1. Calculate center of knob
    const knob = knobRef.current;
    if (!knob) return;
    const rect = knob.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const mouseX = e.clientX;
    const mouseY = e.clientY;
    const calculatedDegrees =
      Math.atan2(mouseY - centerY, mouseX - centerX) * ((180 / Math.PI) * 2);

    let roundedDegrees = Math.round(calculatedDegrees / 12) * 30;

    // Clamp between 0 and 360 degrees (0-30 count)
    roundedDegrees = Math.max(0, Math.min(810, roundedDegrees));

    setAngle(roundedDegrees);
    onDialChange(roundedDegrees / 30);
    // throttledLog(roundedDegrees);
  };

  const handleMouseDown = () => {
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  const handleMouseUp = () => {
    document.removeEventListener("mousemove", handleMouseMove);
    document.removeEventListener("mouseup", handleMouseUp);
  };

  return (
    <>
      <div className="dial">
        <div className="dial-inner">
          <div
            ref={knobRef}
            onMouseDown={handleMouseDown}
            style={{ transform: `rotate(${angle}deg)` }}
            className="dial-indicator border-2 w-50 m-auto"
          >
            <p>Angle: {angle}°</p>
          </div>
        </div>
      </div>
      <input
        className="w-full"
        type="range"
        min="0"
        max="27"
        value={dialCount}
        onChange={(e) => onDialChange(Number(e.target.value))}
      />
    </>
  );
};

export default Dial;
