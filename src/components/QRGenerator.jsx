// src/components/QRGenerator.jsx
import React, { useEffect, useRef } from "react";
import QRCode from "qrcode";

export default function QRGenerator({
  text,
  size,
  fgColor,
  bgColor,
  level,
  setDataUrl,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    generateQR();
  }, [text, size, fgColor, bgColor, level]);

  async function generateQR() {
    try {
      const opts = {
        errorCorrectionLevel: level,
        width: size,
        color: {
          dark: fgColor,
          light: bgColor,
        },
      };

      const canvas = canvasRef.current;
      await QRCode.toCanvas(canvas, text || " ", opts);
      const url = canvas.toDataURL("image/png");
      setDataUrl(url);
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div className="generator">
      <h2>QR Code Preview</h2>
      <canvas ref={canvasRef} width={size} height={size} />
    </div>
  );
}
