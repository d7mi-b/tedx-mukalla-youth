import Image from "next/image";
import styles from "../styles/journey-motion.module.css";
export function JourneyCity({ offset }: { offset: number }) {
  return <div data-journey-layer="city" className={styles.city} style={{ transform: `translate3d(var(--journey-city-x, ${offset}%),0,0)` }}><Image src="/assets/landing/reference/city.svg" alt="" width={700} height={300} unoptimized priority /></div>;
}
