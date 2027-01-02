"use client";

import { useState } from "react";
import styles from "./extras.module.css";

/**
 * Map and directions. Google's map only loads on the guest's tap, because
 * loading it sends their address to Google. The route opens in Google Maps and
 * starts wherever the guest is.
 */
export function Route({ query }: { query: string }) {
  const [map, setMap] = useState(false);
  const place = encodeURIComponent(query);
  return (
    <div className={styles.route}>
      {map ? (
        <iframe className={styles.map} title={`Karte: ${query}`} loading="lazy" referrerPolicy="no-referrer"
          src={`https://www.google.com/maps?q=${place}&hl=de&z=13&output=embed`} />
      ) : (
        <button type="button" className={styles.mapOff} onClick={() => setMap(true)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.5s-7-6.3-7-11.7a7 7 0 0 1 14 0c0 5.4-7 11.7-7 11.7Z" /><circle cx="12" cy="9.8" r="2.5" /></svg>
          <b>Karte anzeigen</b>
          <small>Lädt Google Maps. Dabei gehen Daten an Google.</small>
        </button>
      )}
      <a className={styles.go} target="_blank" rel="noopener noreferrer"
        href={`https://www.google.com/maps/dir/?api=1&destination=${place}`}>Route mit Google Maps</a>
    </div>
  );
}
