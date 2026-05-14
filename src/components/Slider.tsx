interface SliderProps {
  count: number;
  onSliderChange: (value: number) => void;
}

const Slider = ({ count, onSliderChange }: SliderProps) => {
  return (
    <div className="w-full h-2/3">
      <input
        style={{
          writingMode: "vertical-lr", // Standard property
          direction: "rtl", // Adjusts slider direction
          height: "361px"
        }}
        type="range"
        min="0"
        max="27"
        value={count}
        onChange={(e) => onSliderChange(Number(e.target.value))}
      />
    </div>
  );
};
export default Slider;
