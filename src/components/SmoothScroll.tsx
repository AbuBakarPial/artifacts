import { useEffect } from "react";
import Lenis from "lenis";

/** Buttery inertial scrolling. Off for reduced-motion users. */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      lerp: 0.09,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
      anchors: true,
    });

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    // the boot overlay locks scroll — tell lenis so it doesn't fight it
    const lock = () => lenis.stop();
    const unlock = () => lenis.start();
    window.addEventListener("boot:lock", lock);
    window.addEventListener("boot:unlock", unlock);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      window.removeEventListener("boot:lock", lock);
      window.removeEventListener("boot:unlock", unlock);
    };
  }, []);

  return null;
}
