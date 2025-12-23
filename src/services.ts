    export type Service = {
  id: string;
  name: string;
  price: number;
};

export const SERVICES: Service[] = [
  { id: "meal", name: "Питание на борту", price: 890 },
  { id: "baggage", name: "Доп. багаж 10 кг", price: 1490 },
  { id: "seat", name: "Выбор места", price: 590 },
  { id: "priority", name: "Priority посадка", price: 790 },
  { id: "wifi", name: "Wi-Fi на борту", price: 990 },
];
