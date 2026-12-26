"use client";

import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { TedxButton } from "@/components/tedx-button";
import ImageFramer from "@/features/image-framer/components/image-framer";
import layout from "../styles/landing-layout.module.css";
import styles from "../styles/image-framer-dialog.module.css";

export function ImageFramerDialog({ label, className }: { label: string; className?: string }) {
  const t = useTranslations("framer");
  const locale = useLocale();

  return (
    <Dialog.Root>
      <Dialog.Trigger render={<TedxButton size="lg" className={className} />}>{label}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className={styles.backdrop} />
        <Dialog.Popup aria-modal="true" className={`${layout.landingRoot} ${styles.popup}`} dir={locale === "ar" ? "rtl" : "ltr"}>
          <Dialog.Close className={styles.close} aria-label={t("close")}>
            <X size={21} aria-hidden="true" />
          </Dialog.Close>
          <header className={styles.header}>
            <Dialog.Title className={styles.title}>{t("title")}</Dialog.Title>
            <Dialog.Description className={styles.description}>{t("subtitle")}</Dialog.Description>
          </header>
          <ImageFramer variant="landing" />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
