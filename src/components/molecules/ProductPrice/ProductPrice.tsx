import "./ProductPrice.css";

interface ProductPriceProps {
  price: number;
  currency: string;
}

export function ProductPrice({ price, currency }: ProductPriceProps) {
  return (
    <div className="product-price">
      {price.toLocaleString("es-CO", { minimumFractionDigits: 2 })}{" "}
      <span className="currency-tag">{currency}</span>
    </div>
  );
}
