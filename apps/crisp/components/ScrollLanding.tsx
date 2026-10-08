/**
 * Hosts a self-contained 3D scroll page from /public/landing-pages in a full-bleed iframe.
 * The page owns its document scroll, fixed layers, import map and WebGL context, so it is
 * isolated in its own document instead of being inlined into the React tree.
 */
export default function ScrollLanding({ src, title }: { src: string; title: string }) {
  return (
    <iframe
      src={src}
      title={title}
      className="block h-full w-full border-0"
      allow="fullscreen; accelerometer; gyroscope"
    />
  );
}
