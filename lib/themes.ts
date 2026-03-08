export type ColorKey =
  | "blue"
  | "green"
  | "purple"
  | "rose"
  | "amber"
  | "orange"
  | "red"
  | "teal"
  | "indigo";

export interface ColorTheme {
  key: ColorKey;
  label: string;
  hex: string;
}

export const COLOR_THEMES: ColorTheme[] = [
  { key: "blue",   label: "Azul",    hex: "#3b82f6" },
  { key: "green",  label: "Verde",   hex: "#22c55e" },
  { key: "purple", label: "Roxo",    hex: "#a855f7" },
  { key: "rose",   label: "Rosa",    hex: "#f43f5e" },
  { key: "amber",  label: "Âmbar",   hex: "#f59e0b" },
  { key: "orange", label: "Laranja", hex: "#f97316" },
  { key: "red",    label: "Vermelho",hex: "#ef4444" },
  { key: "teal",   label: "Teal",    hex: "#14b8a6" },
  { key: "indigo", label: "Índigo",  hex: "#818cf8" },
];

export const DEFAULT_COLOR: ColorKey = "amber";
