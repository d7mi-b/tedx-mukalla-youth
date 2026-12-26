import { getTranslations } from "next-intl/server";
import { socialProfiles } from "@/config/site";
import styles from "../styles/landing-footer.module.css";

export async function LandingSocialLinks() {
  const t = await getTranslations("social");

  return (
    <ul className="flex flex-wrap items-center gap-3" dir="ltr">
      {socialProfiles.map(({ platform, href }) => (
        <li key={platform}>
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={t(platform)} className={styles.icon}>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <use href={`/assets/social-icons.svg#${platform}`} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
