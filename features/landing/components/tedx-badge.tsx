import { cn } from "@/lib/utils";
import styles from "@/components/styles/tedx-button.module.css";
import type { ReactNode } from "react";

export function TedxBadge({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn(styles.button, "cursor-default [--tedx-button-color:#f79031] [--tedx-button-text-color:#680000]", className)} data-size="sm">{children}</span>;
}
