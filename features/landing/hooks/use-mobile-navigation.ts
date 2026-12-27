"use client";

import { useEffect, useRef, useState } from "react";

export function useMobileNavigation() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 768px)");
    const close = () => setOpen(false);
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !menuRef.current?.contains(event.target)) close();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        triggerRef.current?.focus({ preventScroll: true });
      }
    };
    const onBreakpoint = () => {
      if (desktop.matches) close();
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", close, { passive: true });
    desktop.addEventListener("change", onBreakpoint);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", close);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [open]);

  return {
    open,
    menuRef,
    triggerRef,
    toggle: () => setOpen((current) => !current),
    close: () => setOpen(false)
  };
}
