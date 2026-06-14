import { useState } from "react";
import "./App.css";
import SelectedGrindSetting from "./components/SelectedGrindSetting";
import Slider from "./components/Slider";
import { grindLevelDetailsArray } from "./data/grindLevels";

interface GrindLevel {
  label: string;
  color: string;
  accent: string;
  grindSetting: {
    min: number;
    max: number;
  };
  serving: {
    waterMl: number;
    coffeeGrams: number;
  };
}

function App() {
  const [count, setClickCount] = useState(0);
  const [selectedGrindLevelObject, setSelectedGrindLevelObject] =
    useState<GrindLevel | null>(null);

  const handleSliderChange = (value: number) => {
    setClickCount(value);
    const matchedGrindLevel = grindLevelDetailsArray.find(
      (grind) =>
        value >= grind?.grindSetting?.min && value <= grind?.grindSetting?.max,
    );
    setSelectedGrindLevelObject(matchedGrindLevel || null);
  };

  const handleClick = (value: GrindLevel) => {
    setSelectedGrindLevelObject(value);
    setClickCount(value.grindSetting?.min || 0);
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
              <SelectedGrindSetting
                count={count}
                selectedGrindLevel={selectedGrindLevelObject}
              />
            </div>
            <div className="col-span-4">
              {grindLevelDetailsArray.map((grind) => (
                <button
                  key={grind.label}
                  onClick={() => handleClick(grind)}
                  className={`card rounded border-2 cursor-pointer mb-4 w-full flex justify-center py-3 ${
                    count >= grind.grindSetting?.min &&
                    count <= grind.grindSetting?.max
                      ? grind.color
                      : "bg-transparent"
                  }`}
                >
                  {grind.label} {grind.grindSetting?.min}-
                  {grind.grindSetting?.max} clicks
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
