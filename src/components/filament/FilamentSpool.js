const FilamentSpool = ({
  color = "#9100FF",
  width = 56,
  height = 50,
}) => {
  return (
    <div
      className="filament-spool"
      style={{
        "--filament-color": color,
        "--spool-width": `${width}px`,
        "--spool-height": `${height}px`,
      }}
    >
      <div className="spool-flange"></div>

      <div className="spool-filament">
        <div className="spool-texture"></div>
      </div>

      <div className="spool-flange"></div>
    </div>
  );
};

export default FilamentSpool;