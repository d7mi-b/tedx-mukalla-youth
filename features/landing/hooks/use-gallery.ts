"use client";

import { useState } from "react";

export function useGallery(length: number) {
  const [index, setIndex] = useState(0);
  const advance = (direction: number) => setIndex((current) => (current + direction + length) % length);
  return { index, previous: () => advance(-1), next: () => advance(1) };
}
