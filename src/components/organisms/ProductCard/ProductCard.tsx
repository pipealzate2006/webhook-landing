import type { Product } from "../../../types";
import { Button } from "../../atoms/Button";
import { ProductPrice } from "../../molecules/ProductPrice";
import "./ProductCard.css";

interface ProductCardProps {
  product: Product;
  isActive: boolean;
  onBuy: (product: Product) => void;
}

export function ProductCard({ product, isActive, onBuy }: ProductCardProps) {
  return (
    <div className={`product-card ${isActive ? "product-card--active" : ""}`}>
      <span className="product-card__icon">{product.icon}</span>
      <h3 className="product-card__name">{product.name}</h3>
      <p className="product-card__desc">{product.description}</p>
      <ProductPrice price={product.price} currency={product.currency} />
      <Button variant="outline" onClick={() => onBuy(product)}>
        Comprar
      </Button>
    </div>
  );
}
