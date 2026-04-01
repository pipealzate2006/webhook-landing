import type { Product } from "../types";

export const PRODUCTS: Product[] = [
  {
    id: "PROD-001",
    name: "Suscripción Premium",
    description: "Acceso ilimitado a todas las funciones premium por 1 mes.",
    price: 50000,
    currency: "COP",
    icon: "👑",
  },
  {
    id: "PROD-002",
    name: "Plan Empresarial",
    description: "Solución completa para equipos de hasta 50 personas.",
    price: 199000,
    currency: "COP",
    icon: "🏢",
  },
  {
    id: "PROD-003",
    name: "Curso Avanzado",
    description: "Curso completo de desarrollo con certificación incluida.",
    price: 89.5,
    currency: "USD",
    icon: "🎓",
  },
  {
    id: "PROD-004",
    name: "Soporte Prioritario",
    description: "Atención 24/7 con tiempo de respuesta garantizado.",
    price: 30000,
    currency: "COP",
    icon: "🛟",
  },
  {
    id: "PROD-005",
    name: "Pack Starter",
    description: "Todo lo que necesitas para comenzar tu proyecto.",
    price: 15.0,
    currency: "USD",
    icon: "🚀",
  },
  {
    id: "PROD-006",
    name: "Almacenamiento Extra",
    description: "100 GB adicionales de almacenamiento en la nube.",
    price: 9.99,
    currency: "EUR",
    icon: "☁️",
  },
];
