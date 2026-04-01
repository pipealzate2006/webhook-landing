export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  icon: string;
}

export type ToastType = "success" | "error";

export interface ToastData {
  type: ToastType;
  message: string;
}
