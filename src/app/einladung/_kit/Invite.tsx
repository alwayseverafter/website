"use client";

import { useState, type ReactNode } from "react";
import { MusicIcon } from "./MusicIcon";
import { useCover } from "./useCover";
import { useMusic } from "./useMusic";
import styles from "./kit.module.css";

/** The shell every German invitation shares: cover, opening tap, music, then the page. */
export function Invite({ className, cover, music, openLabel = "Einladung öffnen", children }: {
  className: string | undefined; cover: ReactNode; music?: string; openLabel?: string; children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const { audio, playing, start, toggle } = useMusic();
  const track = useCover(open);

  return (
    <div className={`${styles.root} ${className ?? ""}`}>
      <section ref={track} className={styles.track} data-open={open}>
        <div className={styles.pin}>
          {cover}
          <button type="button" className={styles.open} disabled={open} onClick={() => { setOpen(true); start(); }}>
            <span data-part="open">{openLabel}</span>
          </button>
        </div>
      </section>
      {open ? <main className={styles.sheet} data-part="sheet">{children}</main> : null}
      {music ? <audio ref={audio} src={music} loop preload="none" /> : null}
      {music && open ? (
        <button type="button" className={styles.music} onClick={toggle}
          aria-label={playing ? "Musik ausschalten" : "Musik einschalten"}>
          <MusicIcon playing={playing} />
        </button>
      ) : null}
    </div>
  );
}
