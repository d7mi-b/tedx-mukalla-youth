import Image from "next/image";
import styles from "../styles/journey-entrance.module.css";

type JourneyEntranceLogoProps = { label: string; width: number };

export function JourneyEntranceLogo({ label, width }: JourneyEntranceLogoProps) {
  return (
    <div data-intro-logo-slot className={styles.logoSlot} style={{ width }}>
      <div className={styles.logoMotion}>
        <Image
          data-intro-solid
          src="/assets/landing/402e5bc4afac2a12.svg"
          alt={label}
          width={285}
          height={156}
          priority
          className={styles.solidLogo}
        />
        <Image
          data-intro-photo
          src="/assets/landing/reference/intro-town.webp"
          alt=""
          width={1160}
          height={624}
          unoptimized
          priority
          className={styles.photoLogo}
        />
      </div>
    </div>
  );
}
