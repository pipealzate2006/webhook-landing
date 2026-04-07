import { useState } from "react";
import type { FormEvent } from "react";
import type { Product, ToastData } from "../../../types";
import { PRODUCTS } from "../../../data/products";
import { Toast } from "../../atoms/Toast";
import { ProductCard } from "../../organisms/ProductCard";
import { CheckoutForm } from "../../organisms/CheckoutForm";
import "./StorePage.css";

const API_URL =
  "https://svnnqvwoce.execute-api.us-east-1.amazonaws.com/dev/8239/appnol/archetype/api/v1/purchase";

export function StorePage() {
  const [selected, setSelected] = useState<Product | null>(null);
  const [orderId, setOrderId] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<ToastData | null>(null);

  const showToast = (type: ToastData["type"], message: string) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 4000);
  };

  const handleBuy = (product: Product) => {
    setSelected(product);
    setOrderId(`ORD-${Date.now().toString().slice(-6)}`);
    setTimeout(() => {
      document
        .getElementById("checkout")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    setLoading(true);

    try {
      const body = {
        orderId,
        customerName,
        phoneNumber: `+57${phoneNumber}`,
        productName: selected.name,
        amount: selected.price,
        currency: selected.currency,
        status: "SUCCESS",
      };

      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) throw new Error(`Error ${res.status}`);

      showToast("success", "Compra procesada correctamente ✓");
      setSelected(null);
      setCustomerName("");
      setPhoneNumber("");
      setOrderId("");
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Error al procesar",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => setSelected(null);

  return (
    <div className="store-page">
      <h1 className="store-page__title">Nuestra Tienda</h1>
      <p className="store-page__subtitle">
        Elige un producto y completa tu compra
      </p>

      <div className="store-page__grid">
        {PRODUCTS.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            isActive={selected?.id === p.id}
            onBuy={handleBuy}
          />
        ))}
      </div>

      {selected && (
        <CheckoutForm
          product={selected}
          orderId={orderId}
          customerName={customerName}
          phoneNumber={phoneNumber}
          loading={loading}
          onCustomerNameChange={setCustomerName}
          onPhoneNumberChange={setPhoneNumber}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      )}

      {toast && <Toast data={toast} />}
    </div>
  );
}
