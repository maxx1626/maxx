"use client";

import React, { useState, useEffect, useRef } from "react";
import { GlassCard } from "./ui/GlassCard";
import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";
import { 
  Sparkles, 
  Play, 
  RotateCcw, 
  Activity, 
  Layers, 
  Cpu, 
  Sliders, 
  CheckCircle2, 
  TrendingUp 
} from "lucide-react";

export const AIShowcase: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Neural Lab Interactive State
  const [learningRate, setLearningRate] = useState<number>(0.05);
  const [epochs, setEpochs] = useState<number>(100);
  const [datasetType, setDatasetType] = useState<"linear" | "circle" | "xor">("linear");
  const [isSimulating, setIsSimulating] = useState<boolean>(true);
  const [trainingLoss, setTrainingLoss] = useState<number>(0.082);
  const [accuracy, setAccuracy] = useState<number>(96.4);
  const [currentStep, setCurrentStep] = useState<number>(85);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 400);
    let height = (canvas.height = 340);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = 340;
    };

    window.addEventListener("resize", handleResize);

    // Generate Points based on Dataset
    interface Point {
      x: number;
      y: number;
      label: 0 | 1;
    }

    const points: Point[] = [];
    const numPoints = 80;

    for (let i = 0; i < numPoints; i++) {
      const px = Math.random() * (width - 40) + 20;
      const py = Math.random() * (height - 40) + 20;
      let label: 0 | 1 = 0;

      const normX = px / width;
      const normY = py / height;

      if (datasetType === "linear") {
        label = normY > normX * 0.9 + 0.05 ? 1 : 0;
      } else if (datasetType === "circle") {
        const dx = normX - 0.5;
        const dy = normY - 0.5;
        label = Math.sqrt(dx * dx + dy * dy) < 0.28 ? 1 : 0;
      } else {
        // XOR
        label = (normX > 0.5 && normY > 0.5) || (normX <= 0.5 && normY <= 0.5) ? 1 : 0;
      }

      points.push({ x: px, y: py, label });
    }

    let time = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.02;

      // Draw background decision boundary mesh
      const gridSize = 20;
      for (let x = 0; x < width; x += gridSize) {
        for (let y = 0; y < height; y += gridSize) {
          const nx = x / width;
          const ny = y / height;
          let val = 0;

          if (datasetType === "linear") {
            val = ny - (nx * 0.9 + 0.05);
          } else if (datasetType === "circle") {
            const dx = nx - 0.5;
            const dy = ny - 0.5;
            val = Math.sqrt(dx * dx + dy * dy) - 0.28;
          } else {
            val = ((nx > 0.5 && ny > 0.5) || (nx <= 0.5 && ny <= 0.5)) ? 1 : -1;
          }

          // Subtle wave modulation
          val += Math.sin(time + nx * 3) * 0.04;

          ctx.fillStyle = val > 0 ? "rgba(79, 70, 229, 0.08)" : "rgba(6, 182, 212, 0.08)";
          ctx.fillRect(x, y, gridSize, gridSize);
        }
      }

      // Draw grid line borders
      ctx.strokeStyle = "rgba(255, 255, 255, 0.04)";
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw Dataset Points
      points.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 4.5, 0, Math.PI * 2);
        if (p.label === 1) {
          ctx.fillStyle = "#818CF8";
          ctx.shadowColor = "#818CF8";
        } else {
          ctx.fillStyle = "#22D3EE";
          ctx.shadowColor = "#22D3EE";
        }
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.strokeStyle = "rgba(255, 255, 255, 0.6)";
        ctx.lineWidth = 1.2;
        ctx.stroke();
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animId);
    };
  }, [datasetType]);

  const handleRetrain = () => {
    setIsSimulating(true);
    setCurrentStep(0);
    setTrainingLoss(0.68);
    setAccuracy(54.0);

    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= epochs) {
          clearInterval(interval);
          setIsSimulating(false);
          return epochs;
        }
        const progress = prev / epochs;
        setTrainingLoss(Number((0.68 - 0.6 * progress + (Math.random() * 0.02 - 0.01)).toFixed(4)));
        setAccuracy(Number((54 + 43 * progress + (Math.random() * 1.5 - 0.75)).toFixed(1)));
        return prev + 5;
      });
    }, 40);
  };

  return (
    <section id="ai-lab" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12">
          <Badge variant="cyan" dot className="mb-3">
            Interactive AI Laboratory
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
            Neural Decision &{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Classification Sandbox
            </span>
          </h2>
          <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
            A live interactive playground demonstrating classification boundaries, epoch iterations, and decision surfaces in real time.
          </p>
        </div>

        {/* Big Lab Showcase Card */}
        <GlassCard glow="cyan" className="p-6 sm:p-8 lg:p-10 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column: Lab Controls & Telemetry */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-cyan-400" />
                  <h3 className="text-xl font-bold text-white">Neural Net Sandbox</h3>
                </div>
                <Badge variant="emerald" dot>Live Model</Badge>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Experiment with synthetic data distributions. Adjust learning parameters to watch the boundary converge in real time.
              </p>

              {/* Dataset Selection */}
              <div>
                <label className="text-xs font-mono text-cyan-400 uppercase tracking-wider block mb-2">
                  1. Select Dataset Distribution
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(["linear", "circle", "xor"] as const).map((type) => (
                    <button
                      key={type}
                      onClick={() => {
                        setDatasetType(type);
                        handleRetrain();
                      }}
                      className={`px-3 py-2 rounded-xl text-xs font-mono font-medium capitalize border transition-all ${
                        datasetType === type
                          ? "bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-[0_0_12px_rgba(6,182,212,0.3)]"
                          : "bg-white/[0.04] border-white/10 text-slate-400 hover:text-white"
                      }`}
                    >
                      {type === "linear" ? "Linear" : type === "circle" ? "Cluster" : "XOR Mesh"}
                    </button>
                  ))}
                </div>
              </div>

              {/* Hyperparameter Controls */}
              <div className="space-y-4 pt-2">
                <div>
                  <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                    <span>Learning Rate (α)</span>
                    <span className="text-cyan-400">{learningRate}</span>
                  </div>
                  <input
                    type="range"
                    min="0.01"
                    max="0.2"
                    step="0.01"
                    value={learningRate}
                    onChange={(e) => setLearningRate(parseFloat(e.target.value))}
                    className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                    <span>Target Epochs</span>
                    <span className="text-purple-400">{epochs}</span>
                  </div>
                  <input
                    type="range"
                    min="20"
                    max="200"
                    step="10"
                    value={epochs}
                    onChange={(e) => setEpochs(parseInt(e.target.value))}
                    className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-purple-400"
                  />
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2">
                <Button
                  variant="primary"
                  size="md"
                  className="w-full"
                  icon={<RotateCcw className="w-4 h-4" />}
                  onClick={handleRetrain}
                >
                  Retrain Model Simulation
                </Button>
              </div>

              {/* Live Metric Badges */}
              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/10">
                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                  <span className="text-[11px] font-mono text-slate-400 block">Training Loss</span>
                  <span className="text-lg font-bold font-mono text-cyan-300">
                    {trainingLoss}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                  <span className="text-[11px] font-mono text-slate-400 block">Classification Acc</span>
                  <span className="text-lg font-bold font-mono text-emerald-400">
                    {accuracy}%
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Live Decision Surface Canvas */}
            <div className="lg:col-span-7">
              <div className="relative rounded-2xl bg-navy-950/90 border border-white/15 overflow-hidden shadow-2xl">
                {/* Header Bar */}
                <div className="flex items-center justify-between px-4 py-3 bg-navy-900/90 border-b border-white/10 text-xs font-mono text-slate-300">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                    <span>Decision Boundary 2D Map</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 text-indigo-300">
                      <span className="w-2 h-2 rounded-full bg-indigo-400" /> Class A
                    </span>
                    <span className="flex items-center gap-1 text-cyan-300">
                      <span className="w-2 h-2 rounded-full bg-cyan-400" /> Class B
                    </span>
                  </div>
                </div>

                {/* Canvas Box */}
                <div className="relative h-[340px] w-full flex items-center justify-center">
                  <canvas ref={canvasRef} className="w-full h-full" />
                </div>

                {/* Footer Status Bar */}
                <div className="px-4 py-2.5 bg-navy-900/80 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>Epoch: {currentStep} / {epochs}</span>
                  <span className="text-cyan-400">Loss: MSE & Softmax Active</span>
                </div>
              </div>
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
};
