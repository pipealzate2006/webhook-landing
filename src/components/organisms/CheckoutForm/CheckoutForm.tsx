import type { FormEvent } from "react";
import type { Product } from "../../../types";
import { Button } from "../../atoms/Button";
import { Input } from "../../atoms/Input";
import { Spinner } from "../../atoms/Spinner";
import { CheckoutSummary } from "../../molecules/CheckoutSummary";
import "./CheckoutForm.css";

interface CheckoutFormProps {
  product: Product;
  orderId: string;
  customerName: string;
  phoneNumber: string;
  loading: boolean;
  onCustomerNameChange: (value: string) => void;
  onPhoneNumberChange: (value: string) => void;
  onSubmit: (e: FormEvent) => void;
  onCancel: () => void;
}

export function CheckoutForm({
  product,
  orderId,
  customerName,
  phoneNumber,
  loading,
  onCustomerNameChange,
  onPhoneNumberChange,
  onSubmit,
  onCancel,
}: CheckoutFormProps) {
  return (
    <form id="checkout" className="checkout-form" onSubmit={onSubmit}>
      <h2 className="checkout-form__title">Finalizar Compra</h2>

      <CheckoutSummary product={product} />

      <Input id="orderId" label="ID de Orden" value={orderId} readOnly />
      <Input
        id="customerName"
        label="Nombre del Cliente"
        placeholder="Juan Perez"
        value={customerName}
        onChange={(e) => onCustomerNameChange(e.target.value)}
        required
      />
      <Input
        id="phoneNumber"
        label="Teléfono"
        type="tel"
        placeholder="+573013237026"
        value={phoneNumber}
        onChange={(e) => onPhoneNumberChange(e.target.value)}
        required
      />

      <Button type="submit" variant="primary" disabled={loading}>
        {loading ? (
          <>
            <Spinner /> Procesando...
          </>
        ) : (
          "Confirmar Compra"
        )}
      </Button>
      <div className="checkout-form__cancel">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancelar
        </Button>
      </div>
    </form>
  );
}
