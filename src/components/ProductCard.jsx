import { formatPrice } from "../utils/formatPrice";

const ProductCard = ({ product }) => {
  return (
    <article className="product-card">
      <img src={product.image} alt={product.title} />
      <h2>{product.title}</h2>
      <p>{formatPrice(product.price)}</p>
    </article>
  );
};

export default ProductCard;
