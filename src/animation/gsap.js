import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const ERA_EASE = "power4.inOut";
export const ERA_REVEAL_EASE = "power3.out";

/**
 * Resolves public/ images cleanly whether stored in /images/<subfolder>/<file>,
 * /images/<file>, or directly at /<file>.
 */
export function resolveAsset(primaryPath, fallbacks = []) {
  return {
    src: primaryPath,
    onError: (e) => {
      const el = e.currentTarget;
      const idx = Number(el.dataset.fbIdx || 0);
      if (idx < fallbacks.length) {
        el.dataset.fbIdx = String(idx + 1);
        el.src = fallbacks[idx];
      }
    }
  };
}

export { gsap, ScrollTrigger };
