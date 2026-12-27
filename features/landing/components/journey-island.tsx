import Image from "next/image";
import styles from "../styles/journey-motion.module.css";
export function JourneyIsland({ offset }: { offset: number }) {
  return <div data-journey-layer="island" className={styles.island} style={{ transform: `translate3d(var(--journey-island-x, ${offset}%),0,0)` }}><Image src="/assets/landing/reference/island.svg" alt="" width={600} height={490} unoptimized priority /></div>;
}
