import { tickerItems } from "../data/content";
import { useVelocitySkew } from "../hooks/useVelocitySkew";
import { motion } from "framer-motion";

export function Ticker() {
  const skew = useVelocitySkew(3);
  const row = [...tickerItems, ...tickerItems];

  return (
    <div className="ticker" aria-hidden="true">
      <motion.div style={{ skewX: skew }} className="ticker__skew">
        <div className="ticker__track">
          {row.map((item, i) => (
            <span className="ticker__item" key={i}>
              {item}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
