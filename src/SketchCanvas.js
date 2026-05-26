import { useRef, useState, useEffect } from "react";

export default function SketchCanvas() {
  const canvasRef = useRef(null);
  const drawing = useRef(false);
  const [prompt, setPrompt] = useState("sci-fi helmet, white background");
  const [dataURL, setDataURL] = useState("");

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "#111";
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
  }, []);

  const getPos = (e) => {
    const r = canvasRef.current.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const startDraw = (e) => {
    drawing.current = true;
    const ctx = canvasRef.current.getContext("2d");
    const p = getPos(e);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
  };

  const draw = (e) => {
    if (!drawing.current) return;
    const ctx = canvasRef.current.getContext("2d");
    const p = getPos(e);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  };

  const stopDraw = () => { drawing.current = false; };

  const exportSketch = () => {
    const data = canvasRef.current.toDataURL("image/png");
    setDataURL(data);
    // Later: POST { sketch: data, prompt } to your FastAPI backend
    console.log("Sketch ready:", data.substring(0, 60));
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    setDataURL("");
  };

  return (
    <div style={{ padding: "2rem", maxWidth: 520, margin: "0 auto" }}>
      <h2>Sketch to Splat</h2>

      <canvas
        ref={canvasRef}
        width={480} height={320}
        style={{ border: "1px solid #333", borderRadius: 8,
                 cursor: "crosshair", background: "#fff", display: "block" }}
        onMouseDown={startDraw}
        onMouseMove={draw}
        onMouseUp={stopDraw}
        onMouseLeave={stopDraw}
      />

      <div style={{ marginTop: "1rem", display: "flex", gap: 8 }}>
        <label style={{ color: "#aaa" }}>Prompt:</label>
        <input value={prompt} onChange={e => setPrompt(e.target.value)}
               style={{ flex: 1, background: "#1a1a1a", color: "#fff",
                        border: "1px solid #333", borderRadius: 6, padding: "4px 8px" }} />
      </div>

      <div style={{ marginTop: "0.75rem", display: "flex", gap: 8 }}>
        <button onClick={clearCanvas}>Clear</button>
        <button onClick={exportSketch}>Export PNG →</button>
      </div>

      {dataURL && (
        <code style={{ display: "block", marginTop: "1rem", fontSize: 11,
                       color: "#888", wordBreak: "break-all" }}>
          {dataURL.substring(0, 80)}…
        </code>
      )}
    </div>
  );
}