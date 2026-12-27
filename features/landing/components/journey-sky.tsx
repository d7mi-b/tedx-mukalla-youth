import Image from "next/image";
import styles from "../styles/journey-motion.module.css";
export function JourneySky({ offsetX, offsetY }: { offsetX: number; offsetY: number }) {
  return <>
    <div data-journey-layer="sun" className={styles.sun} style={{ transform: `translate3d(var(--journey-sun-x, ${offsetX}px),var(--journey-sun-y, ${offsetY}px),0)` }}><Image src="/assets/landing/sun.svg" alt="" width={282} height={450} unoptimized priority className={styles.sunArt} /></div>
    <div data-journey-enter-part="birds" className={styles.birdsPair}><Image src="/assets/landing/reference/birds-pair.svg" alt="" width={180} height={90} unoptimized className={styles.birdArt} /></div>
    <div data-journey-enter-part="birds" className={styles.birds}><Image src="/assets/landing/reference/birds.svg" alt="" width={180} height={100} unoptimized className={styles.birdArt} /></div>
  </>;
}
