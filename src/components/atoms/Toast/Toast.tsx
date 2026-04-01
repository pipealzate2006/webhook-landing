import type { ToastData } from "../../../types";
import "./Toast.css";

interface ToastProps {
  data: ToastData;
}

export function Toast({ data }: ToastProps) {
  return <div className={`toast toast--${data.type}`}>{data.message}</div>;
}
