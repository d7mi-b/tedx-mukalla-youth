import Image from "next/image";
import styles from "../styles/join-section.module.css";

const FACE_IMAGES = [
  "/assets/landing/faces/portrait-1.png",
  "/assets/landing/faces/portrait-3.png",
  "/assets/landing/faces/portrait-2.png",
  "/assets/landing/faces/portrait-abdulrahman.webp"
] as const;

export function JoinFacePortraits() {
  return (
    <div className={styles.cast} aria-hidden="true">
      {FACE_IMAGES.map((src, index) => (
        <div key={src} className={styles.face} data-face-portrait>
          <Image
            src={src}
            alt=""
            fill
            unoptimized
            loading="eager"
            sizes="(max-width: 740px) 45vw, 28vw"
            className={styles.faceImage}
            style={{ animationDelay: `${-0.7 * index}s` }}
          />
        </div>
      ))}
    </div>
  );
}
