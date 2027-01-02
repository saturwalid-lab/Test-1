export type RoiInput = {
  employees: number;
  hoursPerWeek: number; // manuelle Arbeitsstunden je Person und Woche
  hourlyCost: number;
  automatable: number; // Prozent 0–100
  systemCost: number; // pro Monat
  setupCost: number; // einmalig
};

const WEEKS_PER_MONTH = 52 / 12;

export function calcRoi(i: RoiInput) {
  const hoursMonth = i.employees * i.hoursPerWeek * WEEKS_PER_MONTH * (i.automatable / 100);
  const gross = hoursMonth * i.hourlyCost;
  const net = gross - i.systemCost;
  return {
    hoursMonth,
    gross,
    net,
    year: net * 12,
    /** Monate bis zur Deckung der Einführungskosten; null, wenn es sich rechnerisch nicht amortisiert. */
    payback: net > 0 ? i.setupCost / net : null,
  };
}
