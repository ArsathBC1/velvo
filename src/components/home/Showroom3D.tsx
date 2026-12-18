import { useEffect, useState } from 'react';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';

/** Lazily injects Google's <model-viewer> web component (once, app-wide). */
let loaderPromise: Promise<void> | null = null;
function loadModelViewer() {
  if (loaderPromise) return loaderPromise;
  loaderPromise = new Promise<void>((resolve) => {
    if (customElements.get('model-viewer')) return resolve();
    const s = document.createElement('script');
    s.type = 'module';
    s.src = 'https://unpkg.com/@google/model-viewer@4.0.0/dist/model-viewer.min.js';
    s.onload = () => resolve();
    s.onerror = () => resolve(); // fail soft — poster still shows
    document.head.appendChild(s);
  });
  return loaderPromise;
}

export default function Showroom3D() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    loadModelViewer().then(() => setReady(true));
  }, []);

  return (
    <section className="container-luxe py-24 md:py-32">
      <SectionHeading
        eyebrow="See it in 3D"
        title="Turn it. Study it. Love it."
        intro="Drag to spin the piece a full 360° and inspect every curve, seam and leg — exactly as it would sit in your home."
      />

      <Reveal className="mt-14">
        <div className="relative overflow-hidden rounded-xl3 bg-gradient-to-b from-sand/60 to-ivory shadow-soft">
          {/* @ts-expect-error — model-viewer is a web component */}
          <model-viewer
            src="/models/chair.glb"
            alt="Interactive 3D chair — drag to rotate"
            camera-controls
            auto-rotate
            auto-rotate-delay="800"
            rotation-per-second="18deg"
            interaction-prompt="auto"
            camera-orbit="25deg 78deg 110%"
            min-camera-orbit="auto 55deg auto"
            max-camera-orbit="auto 95deg auto"
            field-of-view="32deg"
            shadow-intensity="1.1"
            shadow-softness="0.9"
            exposure="1.05"
            environment-image="neutral"
            loading="lazy"
            reveal="auto"
            style={{
              width: '100%',
              height: 'min(70vh, 560px)',
              backgroundColor: 'transparent',
              '--poster-color': 'transparent',
            } as React.CSSProperties}
          />

          {!ready && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-sm text-walnut/40">
              Loading 3D preview…
            </div>
          )}

          {/* hint chip */}
          <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-walnut/80 px-4 py-1.5 text-xs font-medium tracking-wide text-ivory backdrop-blur">
            Drag to rotate · scroll to zoom
          </div>
        </div>
      </Reveal>
    </section>
  );
}
