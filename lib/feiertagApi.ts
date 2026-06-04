const API_BASE =
  "https://ipty.de/feiertag/api.php?do=isFeiertagInfo&datum=";

export type FeiertagApiPayload = {
  isFeiertag: number | string;
  title?: string;
  locs?: string[];
};

export function feiertagInfoUrl(datumDDMMYYYY: string): string {
  return `${API_BASE}${encodeURIComponent(datumDDMMYYYY)}`;
}
