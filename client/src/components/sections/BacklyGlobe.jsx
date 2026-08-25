import { Section, Globe3D } from "../ui";

const sampleMarkers = [
  {
    lat: 40.7128,
    lng: -74.006,
    src: "https://assets.aceternity.com/avatars/1.webp",
    label: "New York, USA",
  },
  {
    lat: 51.5074,
    lng: -0.1278,
    src: "https://assets.aceternity.com/avatars/2.webp",
    label: "London, UK",
  },
  {
    lat: 35.6762,
    lng: 139.6503,
    src: "https://assets.aceternity.com/avatars/3.webp",
    label: "Tokyo, Japan",
  },
  {
    lat: -33.8688,
    lng: 151.2093,
    src: "https://assets.aceternity.com/avatars/4.webp",
    label: "Sydney, Australia",
  },
  {
    lat: 48.8566,
    lng: 2.3522,
    src: "https://assets.aceternity.com/avatars/5.webp",
    label: "Paris, France",
  },
  {
    lat: 28.6139,
    lng: 77.209,
    src: "https://assets.aceternity.com/avatars/6.webp",
    label: "New Delhi, India",
  },
  {
    lat: 55.7558,
    lng: 37.6173,
    src: "https://assets.aceternity.com/avatars/7.webp",
    label: "Moscow, Russia",
  },
  {
    lat: -22.9068,
    lng: -43.1729,
    src: "https://assets.aceternity.com/avatars/8.webp",
    label: "Rio de Janeiro, Brazil",
  },
  {
    lat: 31.2304,
    lng: 121.4737,
    src: "https://assets.aceternity.com/avatars/9.webp",
    label: "Shanghai, China",
  },
  {
    lat: 25.2048,
    lng: 55.2708,
    src: "https://assets.aceternity.com/avatars/10.webp",
    label: "Dubai, UAE",
  },
  {
    lat: -34.6037,
    lng: -58.3816,
    src: "https://assets.aceternity.com/avatars/11.webp",
    label: "Buenos Aires, Argentina",
  },
  {
    lat: 1.3521,
    lng: 103.8198,
    src: "https://assets.aceternity.com/avatars/12.webp",
    label: "Singapore",
  },
  {
    lat: 37.5665,
    lng: 126.978,
    src: "https://assets.aceternity.com/avatars/13.webp",
    label: "Seoul, South Korea",
  },
];

function BacklyGlobe() {
  return (
    <Section
      id="backly-globe"
      background="default"
      padding="py-16 md:py-24 lg:py-32"
    >
      <div className="max-w-3xl mx-auto text-center mb-12">
        <p className="font-mono text-xs uppercase tracking-widest text-accent font-medium mb-4">
          Global Community
        </p>
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
          Pin your city, country through Backly
        </h2>
        <p className="font-body text-lg text-muted leading-relaxed max-w-2xl mx-auto">
          Backly is used by backend engineers worldwide. Hover a pin to see the location, click to learn more.
          Add your city to the map by adopting Backly in your agent workflow.
        </p>
      </div>

      <div className="max-w-5xl mx-auto">
        <div className="bg-surface border-structural rounded-card shadow-card overflow-hidden">
          <Globe3D
            markers={sampleMarkers}
            config={{
              autoRotateSpeed: 0.15,
              enableZoom: true,
              enablePan: true,
              showAtmosphere: true,
              atmosphereColor: "#2F5D50",
              atmosphereIntensity: 0.8,
              atmosphereBlur: 3,
              bumpScale: 2,
            }}
            onMarkerClick={(marker) => {
              console.log("Clicked marker:", marker.label);
            }}
            onMarkerHover={(marker) => {
              if (marker) {
                console.log("Hovering:", marker.label);
              }
            }}
          />
        </div>

        <div className="mt-8 text-center">
          <p className="font-body text-sm text-muted mb-4">
            Using Backly in your city?{" "}
            <a href="#contribute" className="text-accent hover:underline font-medium">
              Let us know
            </a>
            {" "}and we'll add your pin to the globe.
          </p>
          <div className="flex flex-wrap justify-center gap-2 text-xs text-muted/70 font-mono">
            {sampleMarkers.map((marker) => (
              <span key={marker.label} className="px-2 py-1 bg-background-alt border border-hairline rounded-sm">
                {marker.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

export default BacklyGlobe;