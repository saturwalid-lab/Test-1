// Statische Dateien neben den eigenständigen Server legen (.next/standalone ist dann komplett).
import { cpSync } from "node:fs";
cpSync("public", ".next/standalone/public", { recursive: true });
cpSync(".next/static", ".next/standalone/.next/static", { recursive: true });
