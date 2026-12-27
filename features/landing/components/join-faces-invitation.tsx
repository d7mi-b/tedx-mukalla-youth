import type { LandingContent } from "../landing-content";
import { JoinInlineFramer } from "./join-inline-framer";
import styles from "../styles/join-section.module.css";

export function JoinFacesInvitation({ content }: { content: LandingContent }) {
  return (
    <div className={styles.invitation} data-faces-invitation inert aria-hidden="true">
      <JoinInlineFramer content={content} />
    </div>
  );
}
