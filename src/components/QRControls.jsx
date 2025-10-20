import React from "react";

export default function QRControls({
  text,
  setText,
  size,
  setSize,
  fgColor,
  setFgColor,
  bgColor,
  setBgColor,
  level,
  setLevel,
}) {
  return (
    <div className="controls">
      <label>
        Text / URL:
        <textarea
          rows="3"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter text or URL"
        />
      </label>

      <div className="row">
        <label>
          Size: {size}px
          <input
            type="range"
            min="128"
            max="512"
            step="32"
            value={size}
            onChange={(e) => setSize(Number(e.target.value))}
          />
        </label>

        <label>
          Foreground Color:
          <input
            type="color"
            value={fgColor}
            onChange={(e) => setFgColor(e.target.value)}
          />
        </label>

        <label>
          Background Color:
          <input
            type="color"
            value={bgColor}
            onChange={(e) => setBgColor(e.target.value)}
          />
        </label>

        <label>
          Error Correction:
          <select value={level} onChange={(e) => setLevel(e.target.value)}>
            <option value="L">L (Low)</option>
            <option value="M">M (Medium)</option>
            <option value="Q">Q (Quartile)</option>
            <option value="H">H (High)</option>
          </select>
        </label>
      </div>
    </div>
  );
}
