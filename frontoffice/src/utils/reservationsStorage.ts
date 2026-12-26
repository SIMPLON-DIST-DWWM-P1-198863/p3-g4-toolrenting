export type ReservationItem = {
  id: number;
  name: string;
  prix_jour: number;
  photo_url: string | null;
  caution: number;
  jours: number;
  ajouteLe: string;
};

const STORAGE_KEY = "toolrenting_reservations";

function normalizeItem(raw: unknown): ReservationItem | null {
  if (!raw || typeof raw !== "object") return null;
  const obj = raw as Record<string, unknown>;

  const id = Number(obj.id);
  const name = typeof obj.name === "string" ? obj.name : "";
  const prix_jour = Number(obj.prix_jour);
  const caution = Number(obj.caution ?? 0);
  const jours = Math.max(1, Math.floor(Number(obj.jours ?? 1)));
  const photo_url = typeof obj.photo_url === "string" ? obj.photo_url : null;
  const ajouteLe =
    typeof obj.ajouteLe === "string" ? obj.ajouteLe : new Date().toISOString();

  if (!Number.isFinite(id) || !name || !Number.isFinite(prix_jour)) {
    return null;
  }

  return {
    id,
    name,
    prix_jour,
    photo_url,
    caution: Number.isFinite(caution) ? caution : 0,
    jours: Number.isFinite(jours) ? jours : 1,
    ajouteLe,
  };
}

export function getReservations(): ReservationItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map(normalizeItem)
      .filter((item): item is ReservationItem => item !== null);
  } catch {
    return [];
  }
}

export function addReservation(
  item: Omit<ReservationItem, "ajouteLe">,
): ReservationItem[] {
  const current = getReservations();
  const joursToAdd = Math.max(1, Math.floor(Number(item.jours) || 1));
  const existingIndex = current.findIndex((r) => r.id === item.id);

  let updated: ReservationItem[];
  if (existingIndex >= 0) {
    updated = current.map((r, index) =>
      index === existingIndex ? { ...r, jours: r.jours + joursToAdd } : r,
    );
  } else {
    updated = [
      ...current,
      {
        ...item,
        prix_jour: Number(item.prix_jour),
        caution: Number(item.caution ?? 0),
        jours: joursToAdd,
        ajouteLe: new Date().toISOString(),
      },
    ];
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export function removeReservation(id: number): ReservationItem[] {
  const updated = getReservations().filter((r) => r.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export function clearReservations(): void {
  localStorage.removeItem(STORAGE_KEY);
}
