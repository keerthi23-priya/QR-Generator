// src/App.jsx
import React, { useState } from "react";
import QRGenerator from "./components/QRGenerator";
import QRControls from "./components/QRControls";
import QRPreview from "./components/QRPreview";
import "./index.css";

export default function App() {
  // State values
  const [text, setText] = useState("https://example.com");
  const [size, setSize] = useState(256);
  const [fgColor, setFgColor] = useState("#000000");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [level, setLevel] = useState("M");
  const [dataUrl, setDataUrl] = useState("");

  return (
    <div className="app">
      <h1>QR Code Generator</h1>

      {/* Control inputs */}
      <QRControls
        text={text}
        setText={setText}
        size={size}
        setSize={setSize}
        fgColor={fgColor}
        setFgColor={setFgColor}
        bgColor={bgColor}
        setBgColor={setBgColor}
        level={level}
        setLevel={setLevel}
      />

      {/* QR Generator Component */}
      <QRGenerator
        text={text}
        size={size}
        fgColor={fgColor}
        bgColor={bgColor}
        level={level}
        setDataUrl={setDataUrl}
      />

      {/* Preview and Download */}
      <QRPreview dataUrl={dataUrl} text={text} />
    </div>
  );
}
