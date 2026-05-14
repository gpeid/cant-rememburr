import { useState } from "react";
import "./App.css";
import Slider from "./components/Slider";
import { MatterScene } from "./components/MatterScene";

function App() {
  const [count, setClickCount] = useState(0);

  const grindLevelDetailsArray = [
    {
      label: "Extra Fine",
      clicks: 8,
      min: 6,
      max: 10,
      color: "bg-purple-300",
    },
    {
      label: "Espresso",
      clicks: 10,
      min: 10,
      max: 15,
      color: "bg-green-300",
    },
    {
      label: "Drip",
      clicks: 15,
      min: 15,
      max: 18,
      color: "bg-blue-300",
    },
    {
      label: "Pour Over",
      clicks: 18,
      min: 18,
      max: 25,
      color: "bg-yellow-300",
    },
    {
      label: "French Press",
      clicks: 25,
      min: 25,
      max: 100,
      color: "bg-red-300",
    },
  ];

  const handleSliderChange = (value: number) => {
    setClickCount(value);
  };

  const handleClick = (value: number) => {
    setClickCount(value);
  };

  const getGrindLevel = (count: number) => {
    if (count < 6) return "Don't Grind at this level to protect burr";
    if (count < 10) return "Extra Fine";
    if (count < 15) return "Espresso";
    if (count < 18) return "Drip";
    if (count < 25) return "Pour Over";
    return "French Press";
  };

  return (
    <>
      <section id="center">
        <div className="hero"></div>
        <div className="intro">
          <p>Based on the Timemore Chestnut C2S</p>
        </div>
        <div className="w-full">
          <div className="grind-details grid grid-cols-12 gap-4 w-full">
            <div className="col-span-4">
              <Slider count={count} onSliderChange={handleSliderChange} />
            </div>
            <div className="col-span-4">
              <p>Number of Clicks:</p>
              <p>{count}</p>
              <br />
              <p>Grind Level:</p>
              <p>{getGrindLevel(count)}</p>
            </div>
            <div className="col-span-4">
              {grindLevelDetailsArray.map((grind) => (
                <button
                  key={grind.label}
                  onClick={() => handleClick(grind.clicks)}
                  className={`card rounded border-2 cursor-pointer mb-4 w-full flex justify-center py-3 ${
                    count >= grind.min && count < grind.max
                      ? grind.color
                      : "bg-transparent"
                  }`}
                >
                  {grind.label}
                </button>
              ))}
            </div>
          </div>
          <div className="relative h-1/6">
            {/* <MatterScene particleTrigger={count} /> */}
          </div>
        </div>
      </section>

      <div className="ticks"></div>
      <div className="ticks"></div>

      <section id="spacer">JGKC</section>
    </>
  );
}

export default App;
