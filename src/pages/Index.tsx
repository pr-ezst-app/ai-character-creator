import { useState } from "react";
import Icon from "@/components/ui/icon";

const FEATURES = [
  {
    icon: "Palette",
    title: "Appearance",
    desc: "Face, hair, body, outfits, accessories — every pixel yours.",
    color: "#FF6B7A",
    bg: "#FFF0F1",
    delay: "delay-100",
  },
  {
    icon: "Brain",
    title: "Personality",
    desc: "Define traits, quirks, emotional style and backstory.",
    color: "#B98FE8",
    bg: "#F5EFFF",
    delay: "delay-200",
  },
  {
    icon: "Sliders",
    title: "Behavior",
    desc: "Set reactions, dialogue tone, habits and decision patterns.",
    color: "#3ECFAF",
    bg: "#EDFAF7",
    delay: "delay-300",
  },
  {
    icon: "Zap",
    title: "Special Powers",
    desc: "Assign unique skills, abilities and signature moves.",
    color: "#FFD93D",
    bg: "#FFFBE6",
    delay: "delay-400",
  },
  {
    icon: "Users",
    title: "Relationships",
    desc: "Build bonds, rivalries and dynamic social connections.",
    color: "#6BC5F8",
    bg: "#EDF7FF",
    delay: "delay-500",
  },
  {
    icon: "Sparkles",
    title: "Lore & History",
    desc: "Write origin stories, secrets and world-building details.",
    color: "#FFB085",
    bg: "#FFF5EE",
    delay: "delay-600",
  },
];

const GALLERY = [
  { emoji: "🧙‍♂️", name: "Archmage Zyr", type: "Wizard", color: "#B98FE8" },
  { emoji: "🦸‍♀️", name: "Nova Flash", type: "Hero", color: "#FF6B7A" },
  { emoji: "🐉", name: "Drakko Jr.", type: "Dragon", color: "#3ECFAF" },
  { emoji: "🤖", name: "Unit-7X", type: "Android", color: "#6BC5F8" },
  { emoji: "🧚", name: "Blossom", type: "Fairy", color: "#FFD93D" },
];

const STATS = [
  { value: "200+", label: "Appearance options", icon: "Shirt" },
  { value: "50+", label: "Personality traits", icon: "Heart" },
  { value: "∞", label: "Unique combinations", icon: "Infinity" },
];

export default function Index() {
  const [activeGallery, setActiveGallery] = useState(0);
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#FFFDF5] overflow-x-hidden font-body">

      {/* Decorative background blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-coral/10 blob animate-float" style={{ animationDelay: "0s" }} />
        <div className="absolute top-1/3 -left-24 w-72 h-72 bg-lavender/10 blob animate-float" style={{ animationDelay: "1.5s" }} />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-mint/10 blob animate-float" style={{ animationDelay: "3s" }} />
        <div className="absolute bottom-0 -left-16 w-80 h-80 bg-sunny/10 blob animate-float" style={{ animationDelay: "2s" }} />
      </div>

      {/* ── NAV ── */}
      <nav className="relative z-10 flex items-center justify-between px-6 md:px-12 py-5">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-coral to-lavender flex items-center justify-center shadow-md">
            <span className="text-white text-lg">✦</span>
          </div>
          <span className="font-display text-xl text-foreground tracking-wide">CharacterForge</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-muted-foreground">
          <a href="#features" className="hover:text-coral transition-colors">Features</a>
          <a href="#gallery" className="hover:text-coral transition-colors">Gallery</a>
          <a href="#tools" className="hover:text-coral transition-colors">Tools</a>
        </div>
        <button className="btn-bounce bg-coral text-white font-bold px-5 py-2.5 rounded-2xl shadow-md shadow-coral/30 text-sm">
          Start Creating →
        </button>
      </nav>

      {/* ── HERO ── */}
      <section className="relative z-10 px-6 md:px-12 pt-10 pb-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          
          {/* Left copy */}
          <div>
            <div className="inline-flex items-center gap-2 bg-sunny/30 border border-sunny/60 text-amber-700 font-bold text-xs px-4 py-2 rounded-full mb-6 animate-pop-in">
              <span>🎨</span> The most advanced character creator
            </div>

            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl leading-[1.05] text-foreground mb-6 animate-slide-up">
              Build the
              <br />
              <span className="shimmer-text">Character</span>
              <br />
              of Your Dreams
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed mb-8 animate-slide-up delay-200 max-w-md">
              Craft unique characters with deep appearance customization, rich personalities, and lifelike behavior — no design skills needed.
            </p>

            <div className="flex flex-wrap gap-4 animate-slide-up delay-300">
              <button className="btn-bounce animate-pulse-ring bg-coral text-white font-bold px-8 py-4 rounded-2xl shadow-xl shadow-coral/25 text-base flex items-center gap-2">
                <Icon name="Wand2" size={18} />
                Create Your Character
              </button>
              <button className="btn-bounce bg-white border-2 border-border text-foreground font-bold px-6 py-4 rounded-2xl text-base flex items-center gap-2 hover:border-lavender">
                <Icon name="Play" size={16} />
                Watch Demo
              </button>
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap gap-6 mt-10 animate-slide-up delay-400">
              {STATS.map((s) => (
                <div key={s.label} className="flex items-center gap-2">
                  <span className="font-display text-2xl text-coral">{s.value}</span>
                  <span className="text-xs text-muted-foreground font-semibold leading-tight max-w-[70px]">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right hero visual */}
          <div className="relative animate-pop-in delay-200">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="https://cdn.ezst.app/projects/f5622366-e31c-417b-8472-d44acb58a457/files/8fcfd869-9c93-47a4-8ee2-7e7024400249.jpg"
                alt="Character Creator"
                className="w-full object-cover aspect-square md:aspect-[4/3]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>

            {/* Floating badges */}
            <div className="absolute -top-4 -left-4 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-2 animate-float border border-border" style={{ animationDelay: "0.5s" }}>
              <span className="text-2xl">✨</span>
              <div>
                <div className="font-bold text-xs text-foreground">200+ Options</div>
                <div className="text-[10px] text-muted-foreground">appearance tools</div>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-2 animate-float border border-border" style={{ animationDelay: "1.2s" }}>
              <span className="text-2xl">🎭</span>
              <div>
                <div className="font-bold text-xs text-foreground">Deep Personality</div>
                <div className="text-[10px] text-muted-foreground">50+ traits</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES GRID ── */}
      <section id="features" className="relative z-10 px-6 md:px-12 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-mint/20 text-teal-700 font-bold text-xs px-4 py-2 rounded-full mb-4">
              <Icon name="Layers" size={14} /> Everything you need
            </div>
            <h2 className="font-display text-4xl md:text-5xl text-foreground">
              Advanced Creation Tools
            </h2>
            <p className="text-muted-foreground mt-3 max-w-lg mx-auto">Six powerful modules to shape every dimension of your character</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f, i) => (
              <div
                key={f.title}
                className={`card-hover animate-slide-up ${f.delay} opacity-0 rounded-3xl p-6 border-2 border-white cursor-pointer relative overflow-hidden`}
                style={{ background: f.bg, borderColor: hoveredFeature === i ? f.color + "60" : "white" }}
                onMouseEnter={() => setHoveredFeature(i)}
                onMouseLeave={() => setHoveredFeature(null)}
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 shadow-md"
                  style={{ background: f.color }}
                >
                  <Icon name={f.icon} size={22} className="text-white" />
                </div>
                <h3 className="font-display text-xl text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>

                <div
                  className="absolute bottom-0 right-0 w-20 h-20 rounded-tl-3xl opacity-10"
                  style={{ background: f.color }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CHARACTER GALLERY ── */}
      <section id="gallery" className="relative z-10 px-6 md:px-12 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-lavender/20 text-purple-700 font-bold text-xs px-4 py-2 rounded-full mb-4">
              <Icon name="Star" size={14} /> Community Creations
            </div>
            <h2 className="font-display text-4xl md:text-5xl text-foreground">
              Meet Some Characters
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {GALLERY.map((char, i) => (
              <button
                key={char.name}
                onClick={() => setActiveGallery(i)}
                className={`card-hover rounded-3xl p-6 border-2 text-center transition-all w-40 ${activeGallery === i ? "border-2 shadow-xl scale-105" : "border-white bg-white"}`}
                style={activeGallery === i ? { borderColor: char.color, background: char.color + "15" } : {}}
              >
                <div className="text-5xl mb-3 animate-wiggle" style={{ animationPlayState: activeGallery === i ? "running" : "paused" }}>
                  {char.emoji}
                </div>
                <div className="font-bold text-sm text-foreground">{char.name}</div>
                <div
                  className="text-xs font-semibold mt-1 px-2 py-0.5 rounded-full inline-block"
                  style={{ background: char.color + "25", color: char.color }}
                >
                  {char.type}
                </div>
              </button>
            ))}
          </div>

          {/* Active character detail */}
          <div
            className="rounded-3xl p-8 border-2 text-center max-w-sm mx-auto transition-all duration-300"
            style={{ borderColor: GALLERY[activeGallery].color + "50", background: GALLERY[activeGallery].color + "10" }}
          >
            <div className="text-8xl mb-4">{GALLERY[activeGallery].emoji}</div>
            <h3 className="font-display text-2xl text-foreground">{GALLERY[activeGallery].name}</h3>
            <span
              className="text-sm font-bold px-3 py-1 rounded-full mt-2 inline-block"
              style={{ background: GALLERY[activeGallery].color, color: "white" }}
            >
              {GALLERY[activeGallery].type}
            </span>
            <div className="mt-4 grid grid-cols-3 gap-3 text-xs">
              {["Brave", "Witty", "Loyal"].map((trait) => (
                <div key={trait} className="bg-white/60 rounded-xl py-2 font-semibold text-muted-foreground">{trait}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="tools" className="relative z-10 px-6 md:px-12 py-20">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-sky/20 text-sky-700 font-bold text-xs px-4 py-2 rounded-full mb-4">
              <Icon name="Rocket" size={14} /> How It Works
            </div>
            <h2 className="font-display text-4xl md:text-5xl text-foreground">
              Three Steps to Your Character
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Pick a Base", desc: "Choose a body type, race, and overall vibe as your starting canvas.", icon: "User", color: "#FF6B7A" },
              { step: "02", title: "Customize Deep", desc: "Dive into appearance, personality traits, and behavioral quirks.", icon: "Sliders", color: "#B98FE8" },
              { step: "03", title: "Export & Play", desc: "Save your creation and export it to any game, story, or platform.", icon: "Download", color: "#3ECFAF" },
            ].map((s, i) => (
              <div key={s.step} className="card-hover bg-white rounded-3xl p-8 border-2 border-border text-center">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg"
                  style={{ background: s.color }}
                >
                  <Icon name={s.icon} size={26} className="text-white" />
                </div>
                <div className="font-display text-5xl text-border mb-2">{s.step}</div>
                <h3 className="font-display text-xl text-foreground mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="relative z-10 px-6 md:px-12 py-16 pb-24">
        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden p-12 text-center" style={{ background: "linear-gradient(135deg, #FF6B7A 0%, #B98FE8 50%, #6BC5F8 100%)" }}>
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-4 left-8 text-6xl animate-float">⭐</div>
              <div className="absolute top-8 right-12 text-5xl animate-float" style={{ animationDelay: "1s" }}>🎨</div>
              <div className="absolute bottom-6 left-1/4 text-4xl animate-float" style={{ animationDelay: "2s" }}>✨</div>
              <div className="absolute bottom-4 right-1/4 text-5xl animate-float" style={{ animationDelay: "0.5s" }}>🌟</div>
            </div>
            <div className="relative">
              <h2 className="font-display text-4xl md:text-5xl text-white mb-4">
                Ready to Create?
              </h2>
              <p className="text-white/80 mb-8 text-lg max-w-md mx-auto">
                Join thousands of creators crafting unforgettable characters every day.
              </p>
              <button className="btn-bounce bg-white text-coral font-bold px-10 py-4 rounded-2xl shadow-2xl text-lg flex items-center gap-3 mx-auto">
                <Icon name="Wand2" size={20} />
                Start for Free
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="relative z-10 px-6 md:px-12 py-8 border-t border-border">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-coral to-lavender flex items-center justify-center">
              <span className="text-white text-sm">✦</span>
            </div>
            <span className="font-display text-lg text-foreground">CharacterForge</span>
          </div>
          <p className="text-xs text-muted-foreground">© 2026 CharacterForge · All rights reserved</p>
          <div className="flex gap-5 text-xs font-semibold text-muted-foreground">
            <a href="#" className="hover:text-coral transition-colors">Privacy</a>
            <a href="#" className="hover:text-coral transition-colors">Terms</a>
            <a href="#" className="hover:text-coral transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
