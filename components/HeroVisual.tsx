"use client";

import React, { useEffect, useRef, useState } from "react";
import { PERSONAL_INFO } from "@/lib/constants";
import { 
  Terminal, 
  Sparkles, 
  Cpu, 
  BrainCircuit, 
  Code2, 
  Layers, 
  BookOpen, 
  Play, 
  Check, 
  Copy 
} from "lucide-react";

export const HeroVisual: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<"model.py" | "train.py">("model.py");

  const pythonCode = {
    "model.py": `# Neural Model Definition — Mathivanan
import torch
import torch.nn as nn

class MathiAIExplorer(nn.Module):
    def __init__(self, input_dim=128, hidden_dim=64):
        super().__init__()
        self.learning_layer = nn.Linear(input_dim, hidden_dim)
        self.curiosity_activation = nn.GELU()
        self.output_layer = nn.Linear(hidden_dim, 1)

    def forward(self, knowledge_tensor):
        x = self.learning_layer(knowledge_tensor)
        x = self.curiosity_activation(x)
        return torch.sigmoid(self.output_layer(x))

# Identity: 1st Year B.Tech AI & ML @ SRM Ramapuram
model = MathiAIExplorer()
print("Initialized AI Explorer with 100% curiosity.")`,
    "train.py": `# Continuous Learning Loop — 1st Year Journey
epoch = 1
max_epochs = 2029 # Graduation Year

while epoch <= max_epochs:
    daily_effort = explore_concepts(["Python", "Math", "ML", "Web"])
    experience += daily_effort.build_projects()
    curiosity = float("inf")
    
    print(f"Year {epoch}: Foundations solidifying...")
    epoch += 1

print("Ready to engineer tomorrow's AI systems.")`
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(pythonCode[activeTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Interactive Neural Sub-Canvas for the Hero visual
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 400);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 400);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener("resize", handleResize);

    // Neural nodes in 3 layers
    interface Node {
      x: number;
      y: number;
      layer: number;
      activity: number;
      pulseSpeed: number;
    }

    const nodes: Node[] = [];
    const layers = [3, 4, 4, 2];
    const layerSpacing = width / (layers.length + 1);

    layers.forEach((count, lIdx) => {
      const x = (lIdx + 1) * layerSpacing;
      const ySpacing = height / (count + 1);
      for (let i = 0; i < count; i++) {
        nodes.push({
          x: x + (Math.random() - 0.5) * 15,
          y: (i + 1) * ySpacing + (Math.random() - 0.5) * 15,
          layer: lIdx,
          activity: Math.random(),
          pulseSpeed: 0.02 + Math.random() * 0.03,
        });
      }
    });

    let time = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.03;

      // Update node activity
      nodes.forEach((n) => {
        n.activity = 0.4 + 0.6 * Math.sin(time * 2 + n.x + n.y);
      });

      // Draw connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const n1 = nodes[i];
          const n2 = nodes[j];

          if (n2.layer === n1.layer + 1) {
            const grad = ctx.createLinearGradient(n1.x, n1.y, n2.x, n2.y);
            const intensity = (n1.activity + n2.activity) / 2;
            grad.addColorStop(0, `rgba(79, 70, 229, ${0.15 * intensity})`);
            grad.addColorStop(0.5, `rgba(6, 182, 212, ${0.35 * intensity})`);
            grad.addColorStop(1, `rgba(124, 58, 237, ${0.15 * intensity})`);

            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.strokeStyle = grad;
            ctx.lineWidth = 1 + intensity * 1.5;
            ctx.stroke();

            // Animated signal packet along connection
            const packetPos = (time * 0.8 + (i + j) * 0.2) % 1;
            const px = n1.x + (n2.x - n1.x) * packetPos;
            const py = n1.y + (n2.y - n1.y) * packetPos;

            ctx.beginPath();
            ctx.arc(px, py, 2, 0, Math.PI * 2);
            ctx.fillStyle = "#22D3EE";
            ctx.shadowColor = "#22D3EE";
            ctx.shadowBlur = 6;
            ctx.fill();
            ctx.shadowBlur = 0;
          }
        }
      }

      // Draw nodes
      nodes.forEach((n) => {
        ctx.beginPath();
        ctx.arc(n.x, n.y, 4 + n.activity * 3, 0, Math.PI * 2);
        ctx.fillStyle = n.layer === 0 ? "#818CF8" : n.layer === 3 ? "#22D3EE" : "#C084FC";
        ctx.shadowColor = "#06B6D4";
        ctx.shadowBlur = 10 * n.activity;
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.beginPath();
        ctx.arc(n.x, n.y, 7 + n.activity * 4, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(34, 211, 238, ${0.3 * n.activity})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animId);
    };
  }, []);

  const floatingTechs = [
    { name: "Python", icon: Terminal, color: "text-amber-400 border-amber-500/30 bg-amber-500/10", top: "2%", right: "8%" },
    { name: "PyTorch", icon: Cpu, color: "text-red-400 border-red-500/30 bg-red-500/10", top: "28%", left: "-6%" },
    { name: "C++", icon: Code2, color: "text-blue-400 border-blue-500/30 bg-blue-500/10", bottom: "16%", left: "-4%" },
    { name: "React", icon: Layers, color: "text-cyan-400 border-cyan-500/30 bg-cyan-500/10", bottom: "-2%", right: "12%" },
    { name: "Jupyter", icon: BookOpen, color: "text-orange-400 border-orange-500/30 bg-orange-500/10", top: "45%", right: "-8%" },
  ];

  return (
    <div className="relative w-full max-w-xl mx-auto lg:max-w-none flex flex-col items-center">
      {/* Outer ambient glow */}
      <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-primary via-accent to-secondary opacity-30 blur-2xl animate-pulse-glow" />

      {/* Floating Technology Badges */}
      {floatingTechs.map((tech, i) => {
        const Icon = tech.icon;
        return (
          <div
            key={tech.name}
            style={{
              top: tech.top,
              right: tech.right,
              bottom: tech.bottom,
              left: tech.left,
              animationDelay: `${i * 1.2}s`,
            }}
            className={`absolute z-20 hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full border backdrop-blur-md text-xs font-mono font-medium shadow-lg animate-float ${tech.color}`}
          >
            <Icon className="w-3.5 h-3.5" />
            <span>{tech.name}</span>
          </div>
        );
      })}

      {/* Glass Profile Header Pill */}
      <div className="w-full mb-4 px-4 py-2.5 rounded-2xl bg-white/[0.06] backdrop-blur-xl border border-white/15 flex items-center justify-between shadow-lg shadow-black/30">
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-accent text-white text-xs font-bold font-mono shadow-md">
            M
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-navy-950" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs sm:text-sm font-bold text-white">Mathivanan</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 font-mono border border-cyan-500/30">
                1st Year Student
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-mono">
              SRM University Ramapuram • Chennai
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1 text-[11px] text-emerald-400 font-mono bg-emerald-500/10 px-2 py-1 rounded-md border border-emerald-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
          Active
        </div>
      </div>

      {/* Futuristic Code Editor Card */}
      <div className="relative w-full rounded-2xl bg-navy-900/90 backdrop-blur-2xl border border-white/15 shadow-2xl shadow-black/80 overflow-hidden">
        {/* Editor Window Bar */}
        <div className="flex items-center justify-between px-4 py-3 bg-navy-950/80 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
            </div>
            <div className="h-4 w-[1px] bg-white/10 mx-2" />
            <div className="flex gap-1">
              {(["model.py", "train.py"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`text-xs px-2.5 py-1 rounded-md font-mono transition-colors ${
                    activeTab === tab
                      ? "bg-white/10 text-cyan-300 font-semibold border border-cyan-500/30"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyCode}
              aria-label="Copy code snippet"
              className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Code Content Area with Synapse background overlay */}
        <div className="relative p-4 sm:p-5 font-mono text-xs sm:text-[13px] leading-relaxed text-slate-300 min-h-[220px]">
          {/* Subtle neural canvas behind code */}
          <div className="absolute inset-0 pointer-events-none opacity-20 overflow-hidden">
            <canvas ref={canvasRef} className="w-full h-full" />
          </div>

          <pre className="relative z-10 overflow-x-auto selection:bg-cyan-500/30 selection:text-white whitespace-pre-wrap">
            <code>{pythonCode[activeTab]}</code>
          </pre>
        </div>

        {/* Terminal Status Bar */}
        <div className="px-4 py-2 bg-navy-950/90 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-cyan-400">
              <Sparkles className="w-3 h-3" /> PyTorch v2.3.0
            </span>
            <span className="hidden sm:inline-block text-slate-500">|</span>
            <span className="hidden sm:inline-block text-slate-400">SRM AI/ML Lab</span>
          </div>
          <div className="flex items-center gap-2 text-emerald-400">
            <Play className="w-3 h-3 fill-emerald-400" /> Epoch: 1st Year (Exploring)
          </div>
        </div>
      </div>
    </div>
  );
};
