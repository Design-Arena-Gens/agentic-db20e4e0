"use client";

import { useCallback, useMemo, useState } from "react";

type PromptConfig = {
  concept: string;
  mood: string;
  visualStyle: string;
  cameraMove: string;
  colorPalette: string;
  pacing: string;
  aspectRatio: string;
  reference: string;
  beats: string[];
};

const visualStyles = [
  "Cinematic realism",
  "Painterly animation",
  "Hyper-detailed 3D render",
  "Analog film grain",
  "Watercolor dreamscape",
];

const moods = [
  "Hopeful crescendo",
  "Noir mystery tension",
  "Melancholic nostalgia",
  "Triumphant reveal",
  "Ethereal calm",
];

const cameraMoves = [
  "Slow dolly-in with shallow depth of field",
  "Handheld tracking shot with organic sway",
  "Drone reveal rising through atmosphere",
  "360° orbit around focal subject",
  "Locked tripod with dramatic zoom",
];

const colorPalettes = [
  "Neon magenta and cyan with deep shadows",
  "Muted earth tones with warm highlights",
  "Soft pastels with cinematic contrast",
  "High-key monochrome with golden rim light",
  "Bioluminescent blues with luminous accents",
];

const pacingOptions = [
  "Measured 8 second arc, 2 key beats",
  "Quick 6 second burst with 3 micro beats",
  "Sweeping 12 second journey with lingering shots",
  "Dynamic 10 second rhythm with sharp transitions",
];

const aspectRatios = ["16:9", "9:16", "21:9", "1:1"];

const referenceBanks = [
  "Studio Ghibli ethereal motion",
  "Blade Runner 2049 lighting",
  "Apple Vision Pro launch spots",
  "A24 indie cinematography",
  "NASA deep space photography",
];

const beatOptions = [
  "Establish environment with atmospheric wide shot",
  "Introduce hero subject in medium framing",
  "Punch-in close-up on key detail or expression",
  "Environmental reaction showcasing scale",
  "Final hero reveal with title card motion",
];

const seedPrompts: PromptConfig[] = [
  {
    concept:
      "A lone explorer crossing a bioluminescent desert as auroras swirl overhead, sand transforms into shimmering glass dunes.",
    mood: "Ethereal calm",
    visualStyle: "Cinematic realism",
    cameraMove: "Slow dolly-in with shallow depth of field",
    colorPalette: "Bioluminescent blues with luminous accents",
    pacing: "Measured 8 second arc, 2 key beats",
    aspectRatio: "16:9",
    reference: "Blade Runner 2049 lighting",
    beats: [
      "Establish environment with atmospheric wide shot",
      "Final hero reveal with title card motion",
    ],
  },
  {
    concept:
      "A neon-drenched alleyway where holographic koi fish swim through rain, reflecting off polished chrome surfaces.",
    mood: "Noir mystery tension",
    visualStyle: "Hyper-detailed 3D render",
    cameraMove: "Handheld tracking shot with organic sway",
    colorPalette: "Neon magenta and cyan with deep shadows",
    pacing: "Dynamic 10 second rhythm with sharp transitions",
    aspectRatio: "9:16",
    reference: "A24 indie cinematography",
    beats: [
      "Introduce hero subject in medium framing",
      "Punch-in close-up on key detail or expression",
      "Environmental reaction showcasing scale",
    ],
  },
  {
    concept:
      "Miniature paper metropolis gradually unfolding itself at dawn as sunlight paints rooftops with soft gold.",
    mood: "Hopeful crescendo",
    visualStyle: "Painterly animation",
    cameraMove: "Drone reveal rising through atmosphere",
    colorPalette: "Soft pastels with cinematic contrast",
    pacing: "Sweeping 12 second journey with lingering shots",
    aspectRatio: "21:9",
    reference: "Studio Ghibli ethereal motion",
    beats: [
      "Establish environment with atmospheric wide shot",
      "Introduce hero subject in medium framing",
      "Final hero reveal with title card motion",
    ],
  },
];

function generatePrompt(config: PromptConfig) {
  const { beats, ...rest } = config;
  const sanitizedBeats =
    beats.length > 0 ? beats : ["Single flowing shot, no cuts"];
  const conceptDetail =
    rest.concept.trim() || "describe the core subject, environment, and motion";
  return [
    `Create a ${rest.aspectRatio} text-to-video scene focused on: ${conceptDetail}.`,
    `Mood: ${rest.mood}. Visual style: ${rest.visualStyle}.`,
    `Camera: ${rest.cameraMove}. Color approach: ${rest.colorPalette}. Pacing: ${rest.pacing}.`,
    `Reference inspiration: ${rest.reference}.`,
    `Shot structure: ${sanitizedBeats
      .map((beat, index) => `Beat ${index + 1}: ${beat}.`)
      .join(" ")}`,
    "Deliver cinematic motion, cohesive lighting continuity, and avoid text overlays.",
  ]
    .filter(Boolean)
    .join(" ");
}

export default function Home() {
  const [config, setConfig] = useState<PromptConfig>({
    concept: "",
    mood: moods[0],
    visualStyle: visualStyles[0],
    cameraMove: cameraMoves[0],
    colorPalette: colorPalettes[0],
    pacing: pacingOptions[0],
    aspectRatio: aspectRatios[0],
    reference: referenceBanks[0],
    beats: [beatOptions[0], beatOptions[1]],
  });
  const [copied, setCopied] = useState(false);

  const prompt = useMemo(() => generatePrompt(config), [config]);

  const updateConfig = useCallback(
    (field: keyof PromptConfig, value: string | string[]) => {
      setConfig((prev) => ({
        ...prev,
        [field]: Array.isArray(value) ? value : value,
      }));
    },
    [],
  );

  const toggleBeat = useCallback((beat: string) => {
    setConfig((prev) => {
      const exists = prev.beats.includes(beat);
      return {
        ...prev,
        beats: exists
          ? prev.beats.filter((item) => item !== beat)
          : [...prev.beats, beat],
      };
    });
  }, []);

  const surprise = useCallback(() => {
    const seed = seedPrompts[Math.floor(Math.random() * seedPrompts.length)];
    setConfig({
      ...seed,
      beats: [...seed.beats],
    });
    setCopied(false);
  }, []);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch (error) {
      console.error("Unable to copy prompt", error);
    }
  }, [prompt]);

  return (
    <div className="min-h-screen bg-neutral-950 py-12 text-neutral-100">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-12 px-6">
        <header className="flex flex-col gap-3">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.28em] text-white/70">
            <span>Text → Video Prompt Forge</span>
          </div>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Build production-ready cinematic prompts in seconds.
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-neutral-300">
            Mix cinematic language, camera motion, and mood cues to guide AI
            video models. Tweak the ingredients, preview the structure, and copy
            a refined prompt crafted for temporal coherence.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={surprise}
              className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium transition hover:bg-white/20"
            >
              Surprise me
            </button>
          </div>
        </header>

        <section className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="flex flex-col gap-8 rounded-3xl border border-white/10 bg-white/[0.04] p-8 shadow-[0_40px_60px_-40px_rgba(0,0,0,0.45)] backdrop-blur">
            <div className="flex flex-col gap-3">
              <label className="text-sm uppercase tracking-[0.35em] text-white/50">
                Core Concept
              </label>
              <textarea
                value={config.concept}
                onChange={(event) => updateConfig("concept", event.target.value)}
                placeholder="Describe the scene, subjects, transformation, or emotional anchor..."
                className="min-h-[136px] rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-base text-neutral-100 outline-none transition focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-400/30"
              />
            </div>

            <OptionGroup
              label="Mood Palette"
              options={moods}
              value={config.mood}
              onChange={(value) => updateConfig("mood", value)}
            />

            <OptionGroup
              label="Visual Treatment"
              options={visualStyles}
              value={config.visualStyle}
              onChange={(value) => updateConfig("visualStyle", value)}
            />

            <OptionGroup
              label="Camera Motion"
              options={cameraMoves}
              value={config.cameraMove}
              onChange={(value) => updateConfig("cameraMove", value)}
            />

            <OptionGroup
              label="Color Script"
              options={colorPalettes}
              value={config.colorPalette}
              onChange={(value) => updateConfig("colorPalette", value)}
            />

            <OptionGroup
              label="Tempo & Duration"
              options={pacingOptions}
              value={config.pacing}
              onChange={(value) => updateConfig("pacing", value)}
            />

            <OptionGroup
              label="Aspect Ratio"
              options={aspectRatios}
              value={config.aspectRatio}
              onChange={(value) => updateConfig("aspectRatio", value)}
              pill
            />

            <OptionGroup
              label="Reference DNA"
              options={referenceBanks}
              value={config.reference}
              onChange={(value) => updateConfig("reference", value)}
            />

            <MultiSelectGroup
              active={config.beats}
              onToggle={toggleBeat}
              label="Beat Structure"
              options={beatOptions}
            />
          </div>

          <aside className="flex flex-col gap-5 rounded-3xl border border-emerald-400/20 bg-emerald-400/5 p-8 shadow-[0_40px_60px_-40px_rgba(20,255,153,0.35)] backdrop-blur">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold tracking-tight">
                Final Prompt
              </h2>
              <button
                onClick={handleCopy}
                className="rounded-full border border-emerald-400/50 px-3 py-1 text-xs font-medium uppercase tracking-[0.22em] text-emerald-200 transition hover:bg-emerald-400/10"
              >
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            <p className="rounded-2xl border border-white/10 bg-black/40 p-6 text-sm leading-6 text-neutral-100 shadow-inner">
              {prompt}
            </p>

            <div className="rounded-2xl border border-white/5 bg-black/30 p-6 text-xs leading-6 text-neutral-300">
              <h3 className="mb-3 text-sm font-semibold text-neutral-50">
                Delivery Checklist
              </h3>
              <ul className="flex list-disc flex-col gap-2 pl-4 text-left">
                <li>Maintain consistent lighting, exposure, and grain.</li>
                <li>Ensure motion transitions are fluid across beats.</li>
                <li>Avoid text overlays, logos, or embedded subtitles.</li>
                <li>
                  Resolve subject details before the final reveal beat triggers.
                </li>
              </ul>
            </div>
          </aside>
        </section>
      </div>
    </div>
  );
}

type OptionGroupProps = {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  pill?: boolean;
};

function OptionGroup({
  label,
  options,
  value,
  onChange,
  pill = false,
}: OptionGroupProps) {
  return (
    <div className="flex flex-col gap-3">
      <span className="text-xs uppercase tracking-[0.35em] text-white/50">
        {label}
      </span>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {options.map((option) => {
          const isActive = option === value;
          return (
            <button
              key={option}
              type="button"
              onClick={() => onChange(option)}
              className={[
                "text-left text-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/40",
                pill
                  ? "rounded-full px-4 py-2"
                  : "rounded-2xl px-4 py-3 h-full",
                isActive
                  ? "border border-emerald-400/70 bg-emerald-400/10 text-emerald-100"
                  : "border border-white/10 bg-black/25 text-white/70 hover:border-white/30 hover:text-white/90",
              ].join(" ")}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}

type MultiSelectGroupProps = {
  label: string;
  options: string[];
  active: string[];
  onToggle: (option: string) => void;
};

function MultiSelectGroup({
  label,
  options,
  active,
  onToggle,
}: MultiSelectGroupProps) {
  return (
    <div className="flex flex-col gap-3">
      <span className="text-xs uppercase tracking-[0.35em] text-white/50">
        {label}
      </span>
      <div className="grid gap-2">
        {options.map((option) => {
          const isActive = active.includes(option);
          return (
            <button
              key={option}
              type="button"
              onClick={() => onToggle(option)}
              className={[
                "rounded-2xl px-4 py-3 text-left text-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/40",
                isActive
                  ? "border border-emerald-300/60 bg-emerald-400/10 text-emerald-100"
                  : "border border-white/10 bg-black/25 text-white/70 hover:border-white/30 hover:text-white/90",
              ].join(" ")}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}
