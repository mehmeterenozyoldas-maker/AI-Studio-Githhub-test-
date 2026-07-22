import React, { useState } from 'react';
import { PapercraftTemplate, PapercraftSkin } from '../types';
import { soundSynth } from '../utils/audioSynth';
import {
  Printer,
  Download,
  Scissors,
  Layers,
  Palette,
  Maximize2,
  CheckCircle2,
  HelpCircle,
  Sparkles,
} from 'lucide-react';

export const PapercraftStudioView: React.FC = () => {
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>('fox_dock');
  const [paperSkin, setPaperSkin] = useState<PapercraftSkin>('kraft_cardboard');
  const [phoneSlotWidthMm, setPhoneSlotWidthMm] = useState<number>(78);
  const [selectedStepIndex, setSelectedStepIndex] = useState<number>(0);

  const templates: PapercraftTemplate[] = [
    {
      id: 'fox_dock',
      title: 'The Origami Fox Smartphone Stand',
      subtitle: 'Ideal for upcycling old iPhones & Galaxy phones',
      platformTarget: 'Smartphone',
      difficulty: 'Easy (5 min)',
      printDimensions: 'A4 / Letter (8.5" x 11")',
      paperSkin: 'origami_fox',
      description: 'A charming origami fox with folded ears that holds your phone vertically or horizontally on your desk.',
      assemblySteps: [
        'Print template on cardstock paper (160-220 gsm recommended).',
        'Cut along all solid black outer lines with scissors or craft knife.',
        'Fold along dotted lines 90° inward (mountain folds) and dashed lines outward (valley folds).',
        'Apply glue or double-sided tape to Glue Tabs A, B, and C.',
        'Insert your smartphone into the front slot and launch the AI Paper Pet app!',
      ],
      svgTemplate: '',
    },
    {
      id: 'monitor_clip',
      title: 'Monitor Clip-On Desktop Terrarium',
      subtitle: 'Attaches over laptop or desktop monitor bezel',
      platformTarget: 'Laptop Screen',
      difficulty: 'Medium (12 min)',
      printDimensions: 'A4 / Letter',
      paperSkin: 'minimal_white',
      description: 'A sleek paper frame that clips onto the top or corner of your computer monitor, giving your AI pet a physical perch.',
      assemblySteps: [
        'Print template on heavy cardboard or thick cardstock.',
        'Cut out screen cutout window according to your monitor bezel depth.',
        'Fold side clip tabs backward at 90° angle.',
        'Mount over top corner of monitor screen and launch Web Terrarium mode.',
      ],
      svgTemplate: '',
    },
    {
      id: 'tablet_cuboid',
      title: 'Tablet Cuboid Spatial Companion',
      subtitle: 'For upcycling old iPads & Fire tablets',
      platformTarget: 'Tablet',
      difficulty: 'Advanced (20 min)',
      printDimensions: 'A3 or 2x A4 Sheets',
      paperSkin: 'cyberpunk_newspaper',
      description: 'A robust cuboid cardboard frame that encloses old 10" or 8" tablets into permanent desk art robots.',
      assemblySteps: [
        'Print both Page 1 and Page 2 templates on thick cardboard.',
        'Cut tablet viewing window and rear power cable slot.',
        'Fold along heavy fold lines to form a 3D rectangular box.',
        'Slide tablet inside, plug in charger cable, and power on always-on display.',
      ],
      svgTemplate: '',
    },
  ];

  const currentTemplate = templates.find((t) => t.id === selectedTemplateId) || templates[0];

  const handlePrint = () => {
    soundSynth.playBleep(800, 0.08);
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Print Template - ${currentTemplate.title}</title>
          <style>
            body { font-family: monospace; padding: 20px; text-align: center; }
            svg { max-width: 100%; height: auto; border: 2px dashed #333; }
            .no-print { margin-bottom: 20px; }
            @media print { .no-print { display: none; } }
          </style>
        </head>
        <body>
          <div class="no-print">
            <button onclick="window.print()" style="padding: 10px 20px; font-weight: bold; cursor: pointer;">
              🖨️ Print Papercraft Template
            </button>
          </div>
          <h2>${currentTemplate.title}</h2>
          <p>Dimensions: ${currentTemplate.printDimensions} | Slot Width: ${phoneSlotWidthMm}mm</p>
          <div id="svg-container">
            <!-- Printable Vector Grid -->
            <svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg">
              <rect width="800" height="600" fill="#fdfbf7" stroke="#333" stroke-width="4"/>
              <text x="400" y="40" font-size="20" font-weight="bold" text-anchor="middle" fill="#222">
                ${currentTemplate.title.toUpperCase()}
              </text>
              <text x="400" y="65" font-size="12" text-anchor="middle" fill="#666">
                Print at 100% Scale (Do not scale to fit) • Cut Solid Lines • Fold Dotted Lines
              </text>
              
              <!-- Outer Cut Line -->
              <rect x="150" y="100" width="500" height="420" fill="none" stroke="#000" stroke-width="3" stroke-dasharray="0"/>
              
              <!-- Device Slot Cutout -->
              <rect x="${400 - phoneSlotWidthMm * 2}" y="200" width="${phoneSlotWidthMm * 4}" height="220" fill="#eee" stroke="#d97706" stroke-width="2" stroke-dasharray="6,4"/>
              <text x="400" y="310" font-size="14" text-anchor="middle" fill="#d97706">
                [ DEVICE SCREEN CUTOUT SLOT: ${phoneSlotWidthMm}mm ]
              </text>
              
              <!-- Fold Lines -->
              <line x1="150" y1="200" x2="650" y2="200" stroke="#0284c7" stroke-width="2" stroke-dasharray="4,4"/>
              <line x1="150" y1="420" x2="650" y2="420" stroke="#0284c7" stroke-width="2" stroke-dasharray="4,4"/>
              
              <!-- Glue Tabs -->
              <polygon points="100,120 150,100 150,200 100,200" fill="#fef3c7" stroke="#333" stroke-width="1.5"/>
              <text x="125" y="155" font-size="10" text-anchor="middle">GLUE TAB A</text>
              
              <polygon points="650,100 700,120 700,200 650,200" fill="#fef3c7" stroke="#333" stroke-width="1.5"/>
              <text x="675" y="155" font-size="10" text-anchor="middle">GLUE TAB B</text>
            </svg>
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto space-y-6">
      {/* Studio Header */}
      <div className="bg-gradient-to-r from-slate-900 via-amber-950/60 to-slate-900 border border-amber-800/60 rounded-2xl p-5 shadow-xl text-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/50 flex items-center justify-center text-amber-400 shrink-0">
            <Printer size={28} />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="font-bold text-lg text-white">Papercraft & Cardboard Template Studio</h2>
              <span className="px-2 py-0.5 text-[10px] font-mono bg-amber-950 text-amber-400 border border-amber-800 rounded-full">
                Vector SVG Generator
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
              Print out high-resolution origami blueprints and cardboard cutouts customized for your smartphone, tablet, or monitor size.
            </p>
          </div>
        </div>

        <button
          onClick={handlePrint}
          className="px-4 py-2.5 bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 rounded-xl font-bold text-xs flex items-center space-x-2 shadow-lg hover:brightness-110 transition-all shrink-0"
        >
          <Printer size={16} />
          <span>Print Vector Template</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Side: Template Selector & Settings (4 cols) */}
        <div className="lg:col-span-4 space-y-5">
          {/* Template Selection Cards */}
          <div className="bg-slate-900/80 rounded-2xl p-4 border border-slate-800 shadow-xl space-y-3">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
              Select Papercraft Template:
            </span>
            <div className="space-y-2">
              {templates.map((tpl) => {
                const isSelected = selectedTemplateId === tpl.id;
                return (
                  <button
                    key={tpl.id}
                    onClick={() => {
                      setSelectedTemplateId(tpl.id);
                      setSelectedStepIndex(0);
                      soundSynth.playBleep(650, 0.04);
                    }}
                    className={`w-full p-3 rounded-xl text-left border transition-all ${
                      isSelected
                        ? 'bg-amber-500/20 text-white border-amber-500 font-semibold shadow-md'
                        : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs">{tpl.title}</span>
                      <span className="text-[10px] font-mono bg-slate-900 px-1.5 py-0.5 rounded text-amber-400 border border-slate-800">
                        {tpl.difficulty}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">{tpl.description}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dimension Customizer */}
          <div className="bg-slate-900/80 rounded-2xl p-4 border border-slate-800 shadow-xl space-y-3">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              Device Cutout Customizer
            </span>
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-slate-300">
                <span>Phone/Tablet Slot Width:</span>
                <span className="font-mono font-bold text-amber-400">{phoneSlotWidthMm} mm</span>
              </div>
              <input
                type="range"
                min={60}
                max={120}
                value={phoneSlotWidthMm}
                onChange={(e) => setPhoneSlotWidthMm(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
              <span className="text-[10px] text-slate-400 block">
                Adjust width according to your device case thickness (Standard phone: ~78mm).
              </span>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Vector Template Preview & Assembly Instructions (8 cols) */}
        <div className="lg:col-span-8 bg-slate-900/80 rounded-2xl p-6 border border-slate-800 shadow-xl space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h3 className="font-bold text-slate-100 text-sm">{currentTemplate.title}</h3>
              <p className="text-xs text-slate-400">{currentTemplate.subtitle}</p>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={handlePrint}
                className="px-3 py-1.5 bg-amber-500 text-slate-950 rounded-lg text-xs font-bold hover:bg-amber-400 transition-colors flex items-center space-x-1"
              >
                <Download size={14} />
                <span>Export PDF/SVG</span>
              </button>
            </div>
          </div>

          {/* Rendered Blueprint Vector View */}
          <div className="bg-[#fdfbf7] rounded-xl p-4 border-2 border-slate-800 shadow-inner overflow-hidden text-slate-900 relative">
            <div className="absolute top-2 left-2 text-[10px] font-mono text-slate-500 bg-white/80 px-2 py-0.5 rounded border border-slate-300">
              VECTOR BLUEPRINT (SCALE 100%)
            </div>

            <svg viewBox="0 0 800 500" className="w-full h-auto">
              {/* Paper Grid Background */}
              <defs>
                <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e5e7eb" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="800" height="500" fill="url(#grid)" />

              {/* Main Outer Fold Envelope */}
              <rect x="180" y="80" width="440" height="340" fill="#fef3c7" stroke="#1e293b" strokeWidth="3" rx="8" />

              {/* Dotted Fold Lines */}
              <line x1="180" y1="180" x2="620" y2="180" stroke="#0284c7" strokeWidth="2" strokeDasharray="6,4" />
              <line x1="180" y1="320" x2="620" y2="320" stroke="#0284c7" strokeWidth="2" strokeDasharray="6,4" />

              {/* Phone Slot Cutout */}
              <rect
                x={400 - phoneSlotWidthMm * 2}
                y="200"
                width={phoneSlotWidthMm * 4}
                height="100"
                fill="#ffffff"
                stroke="#d97706"
                strokeWidth="2"
                strokeDasharray="4,2"
                rx="6"
              />
              <text x="400" y="255" fontSize="13" fontWeight="bold" textAnchor="middle" fill="#d97706">
                ✂ SCREEN SLOT CUTOUT ({phoneSlotWidthMm}mm)
              </text>

              {/* Origami Ears (Fox template specific) */}
              {selectedTemplateId === 'fox_dock' && (
                <g>
                  <polygon points="180,80 230,20 280,80" fill="#f97316" stroke="#1e293b" strokeWidth="2" />
                  <polygon points="520,80 570,20 620,80" fill="#f97316" stroke="#1e293b" strokeWidth="2" />
                </g>
              )}

              {/* Glue Tabs */}
              <polygon points="130,100 180,80 180,180 130,180" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
              <text x="155" y="145" fontSize="10" textAnchor="middle" fill="#334155">GLUE TAB A</text>

              <polygon points="620,80 670,100 670,180 620,180" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
              <text x="645" y="145" fontSize="10" textAnchor="middle" fill="#334155">GLUE TAB B</text>
            </svg>
          </div>

          {/* Interactive Step-By-Step Origami Assembly Instructions */}
          <div className="space-y-3">
            <h4 className="font-bold text-xs text-slate-200 uppercase tracking-wider flex items-center space-x-2">
              <Scissors size={14} className="text-amber-400" />
              <span>Assembly & Fold Instructions</span>
            </h4>

            <div className="space-y-2">
              {currentTemplate.assemblySteps.map((step, idx) => (
                <div
                  key={idx}
                  onClick={() => setSelectedStepIndex(idx)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer flex items-start space-x-3 ${
                    selectedStepIndex === idx
                      ? 'bg-amber-950/40 text-slate-100 border-amber-500/80 shadow-md'
                      : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200'
                  }`}
                >
                  <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="text-xs leading-relaxed">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
