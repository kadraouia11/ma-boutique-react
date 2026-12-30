import { formatPrice } from "../utils/formatPrice";

const ProductCard = ({ product }) => {
  return (
    <article className="product-card">
      <img src={product.image} alt={product.title} width="180" />
      <h3>{product.title}</h3>
      <p>{formatPrice(product.price)}</p>
    </article>
  );
};

export default ProductCard;
