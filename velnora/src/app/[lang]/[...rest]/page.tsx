import type { Metadata } from "next";
import NotFound from "../not-found";

/** Alle unbekannten Adressen; den Status 404 setzt src/proxy.ts. */
export const metadata: Metadata = { robots: { index: false } };
export default NotFound;
