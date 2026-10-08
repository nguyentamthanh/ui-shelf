"use client";

// Configured usage from ThreeUI (`import { KageLandingPage } from "@designcodeio/threeui"` +
// "@designcodeio/threeui/style.css"), wired to the vendored MIT source in components/threeui.
// style.css is the published package stylesheet (@designcodeio/threeui 1.2.0, lib-dist/style.css).
import { KageLandingPage } from "../components/threeui/LandingPages";
import "../components/threeui/style.css";

export default function Scene() {
  return (
    <div className="shader-frame">
      <KageLandingPage
        headingFont="onest"
        bodyFont="onest"
        headingWeight="400"
        bodyWeight="300"
        primaryColor="#e0231c"
        headingSize={46}
        bodySize={17}
        headingLetterSpacing={-0.012}
      />
    </div>
  );
}
