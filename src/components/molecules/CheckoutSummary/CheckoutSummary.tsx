import type { Product } from "../../../types";
import { Badge } from "../../atoms/Badge";
import { ProductPrice } from "../ProductPrice";
import "./CheckoutSummary.css";

interface CheckoutSummaryProps {
  product: Product;
}

export function CheckoutSummary({ product }: CheckoutSummaryProps) {
  return (
    <div className="checkout-summary">
      <span className="checkout-summary__icon">{product.icon}</span>
      <div className="checkout-summary__info">
        <strong>{product.name}</strong>
        <ProductPrice price={product.price} currency={product.currency} />
      </div>
      <Badge text="SUCCESS" />
    </div>
  );
}
