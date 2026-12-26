const waves = [
  {
    "src": "/assets/landing/12d65d86bec951e7.svg",
    "bottom": 98.44,
    "height": 87
  },
  {
    "src": "/assets/landing/a3615a285de55629.svg",
    "bottom": 76.44,
    "height": 87
  },
  {
    "src": "/assets/landing/60c57188c6a2c409.svg",
    "bottom": 49.44,
    "height": 87
  },
  {
    "src": "/assets/landing/b2ce194ef1c65906.svg",
    "bottom": 22.44,
    "height": 87
  },
  {
    "src": "/assets/landing/c9f152a3a5838f1d.svg",
    "bottom": -4.56,
    "height": 87
  },
  {
    "src": "/assets/landing/18c7dae04b21a266.svg",
    "bottom": -30,
    "height": 84.93
  }
] as const;

export function JourneyWaves({ layer, viewportWidth }: { layer: "back" | "front"; viewportWidth: number }) {
  const items = layer === "back" ? waves.slice(0, 2) : waves.slice(2);
  return (
    <div aria-hidden="true" className="absolute inset-0">
      {items.map((wave) => (
        <div key={wave.src} className="absolute left-1/2 -translate-x-1/2" style={{ bottom: wave.bottom, width: Math.max(1525.79, viewportWidth + 16), height: wave.height, backgroundImage: `url("${wave.src}")`, backgroundPosition: "center", backgroundSize: `1525.79px ${wave.height}px`, backgroundRepeat: "repeat-x" }} />
      ))}
    </div>
  );
}
