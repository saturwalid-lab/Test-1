/**
 * Statisches Motiv: vorgerendertes Standbild des eigenen 3D-Modells des
 * Welfenschlosses (gleiche Frontalansicht wie der Start der 3D-Szene).
 * Ist immer im HTML vorhanden – ohne JS, ohne WebGL, auf schwachen Geräten
 * und bei reduzierter Bewegung – und liegt unter der 3D-Szene.
 * Neu erzeugen: siehe README, Abschnitt „Quellen und Lizenzen“.
 */
export function HeroFallback() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className="hero__fallback"
      src="/images/welfenschloss-modell.webp"
      srcSet="/images/welfenschloss-modell-1200.webp 1200w, /images/welfenschloss-modell.webp 2400w"
      sizes="(max-aspect-ratio: 1/1) 200vw, 100vw"
      width={2400}
      height={550}
      decoding="async"
      alt="Frontansicht des Welfenschlosses, Hauptgebäude der Leibniz Universität Hannover: hellgelber Sandsteinbau mit Arkadengalerie, zwei Rundbogenportalen, hohem Mittelturm, gedrungenem Eckturm links und Kuppelturm rechts, flankiert von niedrigen Flügeln mit Giebelpavillons – vereinfachtes eigenes 3D-Modell"
    />
  );
}
