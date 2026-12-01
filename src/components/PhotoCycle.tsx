"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { img, type ImgKey } from "@/data/images";

/** Crossfades through a set of project photos. The first image is server-rendered (and can be priority). */
export default function PhotoCycle({
  keys,
  sizes,
  interval = 5200,
  offset = 0,
  priority = false,
  className = "",
}: {
  keys: ImgKey[];
  sizes: string;
  interval?: number;
  offset?: number;
  priority?: boolean;
  className?: string;
}) {
  const [i, setI] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id: ReturnType<typeof setInterval> | undefined;
    const t = setTimeout(() => {
      setStarted(true);
      id = setInterval(() => setI((v) => (v + 1) % keys.length), interval);
    }, offset);
    return () => {
      clearTimeout(t);
      if (id) clearInterval(id);
    };
  }, [keys.length, interval, offset]);

  return (
    <div className={`xfade absolute inset-0 ${className}`}>
      {keys.map((k, n) =>
        n === 0 || started ? (
          <Image
            key={k}
            src={img[k].src}
            alt={n === i ? img[k].alt : ""}
            fill
            sizes={sizes}
            priority={priority && n === 0}
            className={`object-cover ${n === i ? "on" : ""}`}
          />
        ) : null,
      )}
    </div>
  );
}
