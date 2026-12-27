"use client";

import { useId } from "react";
import { Menu, X } from "lucide-react";
import type { LandingContent } from "../landing-content";
import { useMobileNavigation } from "../hooks/use-mobile-navigation";
import { LandingNavigationLinks } from "./landing-navigation-links";
import styles from "../styles/landing-header.module.css";

export function LandingMobileNavigation({ content }: { content: LandingContent }) {
  const id = useId();
  const { open, menuRef, triggerRef, toggle, close } = useMobileNavigation();

  return (
    <div ref={menuRef} className={styles.mobileNavigation}>
      <button
        type="button"
        ref={triggerRef}
        aria-label={open ? content.closeMenu : content.openMenu}
        aria-expanded={open}
        aria-controls={id}
        className={styles.menuTrigger}
        onClick={toggle}
      >
        {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
      </button>
      <nav id={id} hidden={!open} dir="auto" aria-label={content.explore} className={styles.menuPanel}>
        <LandingNavigationLinks content={content} onNavigate={close} />
      </nav>
    </div>
  );
}
