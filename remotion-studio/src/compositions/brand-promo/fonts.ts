import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

const { fontFamily: serifRegular } = loadPlayfair("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});

loadPlayfair("italic", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});

const { fontFamily: sansRegular } = loadInter("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const EDITORIAL_SERIF = serifRegular;
export const EDITORIAL_SANS = sansRegular;
