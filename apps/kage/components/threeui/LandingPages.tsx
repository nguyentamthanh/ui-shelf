/* Extracted from ThreeUI `src/shaders/landing-pages/LandingPages.tsx`
   (SHA-256 4d379461ad00eb4de7900df312878035383de7e1ed4e13283b8143a2eea9d30a, MIT — see THREEUI_LICENSE).
   The upstream module exports every ThreeUI landing page and imports their sibling
   scenes; only the Kage export and the imports it uses are kept here, unchanged. */
import {
  splitTypographyProps,
  usePageTypography,
  type PageTypographyProps,
} from "./pageTypography";
import { LandingPageFrame, type LandingPageProps } from "./LandingPageFrame";
export { LandingPageFrame, applyBackgroundPresentation } from "./LandingPageFrame";
export type { LandingPageFrameProps, LandingPageProps } from "./LandingPageFrame";
import { KAGE_TYPOGRAPHY } from "./pageRecipes";

export function KageLandingPage(props: LandingPageProps & PageTypographyProps) {
  const [type, frame] = splitTypographyProps(props);
  const customization = usePageTypography(KAGE_TYPOGRAPHY, type);
  return <LandingPageFrame {...frame} customization={customization} title="Kage — Where stillness reveals the unseen" sourceUrl="/landing-pages/kage.html" />;
}
