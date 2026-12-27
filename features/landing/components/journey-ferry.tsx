import Image from "next/image";
import styles from "../styles/journey-motion.module.css";
export function JourneyFerry({ offset }: { offset: number }) {
  return <div data-journey-layer="ferry" className={styles.ferry} style={{ transform: `translate3d(var(--journey-ferry-x, ${offset}px),0,0)` }}><div className={styles.ferryCenter}><Image data-journey-float src="/assets/landing/reference/ferry.svg" alt="" width={395} height={466} unoptimized priority className={styles.ferryFloat} /></div></div>;
}
