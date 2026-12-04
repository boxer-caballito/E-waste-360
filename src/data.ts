export type Status =
  | "Por revisar"
  | "En reparación"
  | "Disponible"
  | "Reutilizado"
  | "Gestión especializada";
export type Equipment = {
  id: string;
  name: string;
  type: string;
  status: Status;
  location: string;
  weight: number;
  cost: number;
  replacement: number;
  destination: string;
  notes: string;
  origin: "demo" | "user";
  history: { date: string; text: string }[];
};
export const statuses: Status[] = [
  "Por revisar",
  "En reparación",
  "Disponible",
  "Reutilizado",
  "Gestión especializada",
];
export const types = [
  "Laptop",
  "Computadora",
  "Monitor",
  "Impresora",
  "Periférico",
  "Otro",
];
export const team = [
  { name: "Evan Alberto Aguilar Garcia", photo: "/team/1.jpg", color: "mint" },
  { name: "Karla Janet Cibrian Andrade", photo: "/team/2.jpg", color: "lilac" },
  {
    name: "Axel Giovanni Guerrero Rivera",
    photo: "/team/3.jpg",
    color: "peach",
  },
  { name: "Gonzalo Esparza Gómez", photo: "/team/4.jpg", color: "yellow" },
  { name: "Emiliano Sandoval Juárez", photo: "/team/5.jpg", color: "mint" },
];
const rows: [string, string, Status, string, number, number, number, string][] =
  [
    [
      "Dell Latitude 5490",
      "Laptop",
      "En reparación",
      "Laboratorio A",
      1.6,
      850,
      5200,
      "",
    ],
    [
      "HP ProDesk 400",
      "Computadora",
      "Reutilizado",
      "Biblioteca",
      5.2,
      600,
      4800,
      "Biblioteca · estación de consulta",
    ],
    [
      "Samsung 24 pulgadas",
      "Monitor",
      "Disponible",
      "Laboratorio B",
      3.1,
      0,
      1900,
      "",
    ],
    [
      "Lenovo ThinkPad T480",
      "Laptop",
      "Por revisar",
      "Laboratorio A",
      1.6,
      0,
      5000,
      "",
    ],
    [
      "Epson EcoTank L3150",
      "Impresora",
      "En reparación",
      "Administración",
      3.9,
      450,
      3200,
      "",
    ],
    [
      "Logitech K120",
      "Periférico",
      "Reutilizado",
      "Biblioteca",
      0.6,
      0,
      280,
      "Biblioteca · estación de consulta",
    ],
    [
      "Monitor LG Flatron",
      "Monitor",
      "Gestión especializada",
      "Almacén",
      4.2,
      0,
      0,
      "",
    ],
    [
      "HP EliteBook 840",
      "Laptop",
      "Disponible",
      "Laboratorio B",
      1.5,
      950,
      5600,
      "",
    ],
  ];
export const initialEquipment: Equipment[] = rows.map((r, i) => ({
  id: `EW-${String(i + 1).padStart(3, "0")}`,
  name: r[0],
  type: r[1],
  status: r[2],
  location: r[3],
  weight: r[4],
  cost: r[5],
  replacement: r[6],
  destination: r[7],
  notes: "Registro de demostración. Datos simulados para explorar el proyecto.",
  origin: "demo",
  history: [
    { date: "2026-11-07T12:00:00", text: "Registro de ejemplo creado." },
  ],
}));
export function validEquipment(v: unknown): v is Equipment[] {
  return (
    Array.isArray(v) &&
    v.every(
      (x) =>
        x &&
        typeof x.id === "string" &&
        typeof x.name === "string" &&
        types.includes(x.type) &&
        statuses.includes(x.status) &&
        typeof x.location === "string" &&
        typeof x.destination === "string" &&
        typeof x.notes === "string" &&
        ["demo", "user"].includes(x.origin) &&
        ["weight", "cost", "replacement"].every(
          (k) => typeof x[k] === "number" && Number.isFinite(x[k]) && x[k] >= 0,
        ) &&
        Array.isArray(x.history) &&
        x.history.every(
          (h: { date: unknown; text: unknown }) =>
            typeof h.date === "string" && typeof h.text === "string",
        ),
    )
  );
}
