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

interface SelectedGrindSettingProps {
  count: number;
  selectedGrindLevel: GrindLevel | null;
}

const SelectedGrindSetting = ({
  count,
  selectedGrindLevel,
}: SelectedGrindSettingProps) => {
  if (!selectedGrindLevel) {
    return (
      <section className="setting-panel setting-panel-empty">
        <div>
          <p className="setting-eyebrow">Current clicks</p>
          <p className="setting-clicks">{count}</p>
        </div>
        <div className="setting-alert">
          <p className="setting-title">Below recommended range</p>
          <p className="setting-copy">
            Start at 6 clicks or higher to help protect the burr.
          </p>
        </div>
      </section>
    );
  }

  const { label, accent, grindSetting, serving } = selectedGrindLevel;
  const range = grindSetting.max - grindSetting.min;
  const progress =
    range === 0 ? 100 : ((count - grindSetting.min) / range) * 100;
  const ratio = Math.round(serving.waterMl / serving.coffeeGrams);

  return (
    <section
      className="setting-panel"
      style={{ "--setting-accent": accent } as React.CSSProperties}
    >
      <div className="setting-header">
        <div>
          <p className="setting-eyebrow">Selected setting</p>
          <h2>{label}</h2>
        </div>
        <div className="setting-click-badge">
          <span>{count}</span>
          <small>clicks</small>
        </div>
      </div>

      <div className="setting-meter" aria-label={`${label} grind range`}>
        <div className="setting-meter-track">
          <span style={{ width: `${progress}%` }} />
        </div>
        <div className="setting-range">
          <span>{grindSetting.min}</span>
          <span>{grindSetting.max}</span>
        </div>
      </div>

      <div className="setting-stats">
        <div>
          <p className="setting-stat-value">{serving.coffeeGrams}g</p>
          <p className="setting-stat-label">Coffee</p>
        </div>
        <div>
          <p className="setting-stat-value">{serving.waterMl}ml</p>
          <p className="setting-stat-label">Water</p>
        </div>
        <div>
          <p className="setting-stat-value">1:{ratio}</p>
          <p className="setting-stat-label">Ratio</p>
        </div>
      </div>
    </section>
  );
};

export default SelectedGrindSetting;
