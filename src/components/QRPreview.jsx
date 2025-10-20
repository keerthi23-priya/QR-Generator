// src/components/QRPreview.jsx
import React from "react";

export default function QRPreview({ dataUrl, text }) {
  function handleDownload() {
    if (!dataUrl) return;
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = `${text.slice(0, 20) || "qr"}.png`;
    link.click();
  }

  return (
    <div className="preview">
      {dataUrl ? (
        <>
          <img src={dataUrl} alt="QR Code" width="200" height="200" />
          <div>
            <button onClick={handleDownload}>Download QR Code</button>
          </div>
        </>
      ) : (
        <p>Generate QR code to preview</p>
      )}
    </div>
  );
}
