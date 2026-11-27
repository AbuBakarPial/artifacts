import {
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "framer-motion";

/** Scroll-velocity → eased skew angle. Physics feel for marquees. */
export function useVelocitySkew(maxDeg = 5): MotionValue<number> {
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { stiffness: 140, damping: 42, mass: 0.6 });
  return useTransform(smooth, [-3000, 0, 3000], [-maxDeg, 0, maxDeg]);
}
